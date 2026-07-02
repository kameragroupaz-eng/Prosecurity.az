import React, { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ArrowUpDown, Eye, ShoppingCart, Star, Heart, Check, X, GitCompare } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Product, Category, UserProfile } from '../types';
import { motion } from 'motion/react';

interface ProductsViewProps {
  products: Product[];
  categories: Category[];
  userProfile: UserProfile | null;
  setCurrentView: (view: string) => void;
  setSelectedProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: string[];
  comparisonList: Product[];
  onToggleCompare: (product: Product) => void;
  initialFilter?: string | null;
  initialCategory?: string | null;
}

export const ProductsView: React.FC<ProductsViewProps> = ({
  products,
  categories,
  userProfile,
  setCurrentView,
  setSelectedProduct,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  comparisonList,
  onToggleCompare,
  initialFilter,
  initialCategory
}) => {
  const { language, t } = useLanguage();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory || 'all');
  const [selectedBrand, setSelectedBrand] = useState<string>('all');
  const [maxPrice, setMaxPrice] = useState<number>(1200);
  const [sortBy, setSortBy] = useState<string>('default');
  const [stockOnly, setStockOnly] = useState<boolean>(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState<boolean>(false);

  // Determine user role
  const isDealer = userProfile?.role === 'dealer' || userProfile?.role === 'admin';

  // Extract all unique brands for filter
  const brands = useMemo(() => {
    const list = products.map(p => p.brand);
    return ['all', ...Array.from(new Set(list))];
  }, [products]);

  // Handle wishlist filter if navigated from wishlist header icon
  const showWishlistOnly = initialFilter === 'wishlist';

  // Core Filtering Logic
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Filter by Wishlist
    if (showWishlistOnly) {
      result = result.filter(p => wishlist.includes(p.id));
    }

    // Filter by Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Filter by Brand
    if (selectedBrand !== 'all') {
      result = result.filter(p => p.brand.toLowerCase() === selectedBrand.toLowerCase());
    }

    // Filter by Stock status
    if (stockOnly) {
      result = result.filter(p => p.stock > 0);
    }

    // Filter by Price (for Dealer check dealer price, for customer check retail price)
    result = result.filter(p => {
      const pPrice = isDealer ? p.dealerPrice : p.retailPrice;
      return pPrice <= maxPrice;
    });

    // Real-Time Search Query (search by name, brand, specifications, code)
    if (searchQuery.trim() !== '') {
      const queryLower = searchQuery.toLowerCase();
      result = result.filter(p => {
        const nameMatch = p.name[language]?.toLowerCase().includes(queryLower) || p.name['az']?.toLowerCase().includes(queryLower);
        const brandMatch = p.brand.toLowerCase().includes(queryLower);
        const codeMatch = p.code.toLowerCase().includes(queryLower);
        const specMatch = p.specifications.some(spec => 
          spec.name[language]?.toLowerCase().includes(queryLower) || 
          spec.value[language]?.toLowerCase().includes(queryLower)
        );
        return nameMatch || brandMatch || codeMatch || specMatch;
      });
    }

    // Sorting Logic
    if (sortBy === 'price-asc') {
      result.sort((a, b) => (isDealer ? a.dealerPrice - b.dealerPrice : a.retailPrice - b.retailPrice));
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => (isDealer ? b.dealerPrice - a.dealerPrice : b.retailPrice - a.retailPrice));
    } else if (sortBy === 'name') {
      result.sort((a, b) => (a.name[language] || a.name['az']).localeCompare(b.name[language] || b.name['az']));
    }

    return result;
  }, [products, selectedCategory, selectedBrand, maxPrice, stockOnly, searchQuery, sortBy, isDealer, language, showWishlistOnly, wishlist]);

  return (
    <div id="products-catalog-view" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Search Bar & Stats Header */}
      <div className="flex flex-col lg:flex-row justify-between items-stretch lg:items-center gap-4 mb-8">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
          <input
            type="text"
            placeholder={t('searchPlaceholder')}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-gray-950 border border-gray-850 rounded-2xl text-white text-sm focus:outline-none focus:border-amber-500 transition-all font-sans"
            id="product-search-input"
          />
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="absolute right-4 top-3.5 text-gray-500 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-3 justify-between items-center">
          {/* Mobile Filter Toggle */}
          <button
            onClick={() => setShowFiltersMobile(!showFiltersMobile)}
            className="lg:hidden flex items-center gap-2 px-4 py-3 bg-gray-950 border border-gray-850 rounded-xl text-gray-300 text-sm hover:text-white"
            id="mobile-filter-toggle"
          >
            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
            <span>Süzgəclər</span>
          </button>

          {/* Sorter Dropdown */}
          <div className="flex items-center gap-2 bg-gray-950 border border-gray-850 rounded-xl px-3 py-2">
            <ArrowUpDown className="w-4 h-4 text-gray-400" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="bg-transparent text-gray-300 text-xs font-sans focus:outline-none border-none pr-6 cursor-pointer"
              id="sort-select"
            >
              <option value="default">{t('sortBy')}</option>
              <option value="price-asc">{t('sortPriceAsc')}</option>
              <option value="price-desc">{t('sortPriceDesc')}</option>
              <option value="name">{t('sortName')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Filter Column (Desktop Only) */}
        <div className="hidden lg:block lg:col-span-3 bg-gradient-to-br from-gray-950 to-gray-900 border border-gray-850 rounded-2xl p-6 space-y-6">
          <div className="flex justify-between items-center pb-4 border-b border-gray-800">
            <h3 className="text-white text-sm font-bold uppercase tracking-wider font-sans">
              Süzgəclər
            </h3>
            <SlidersHorizontal className="w-4 h-4 text-amber-500" />
          </div>

          {/* Categories list */}
          <div className="space-y-2">
            <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block mb-1">
              {t('category')}
            </label>
            <button
              onClick={() => setSelectedCategory('all')}
              className={`w-full text-left px-3 py-2 rounded-xl text-xs font-sans transition-all flex items-center justify-between ${
                selectedCategory === 'all' ? 'bg-amber-500/10 text-amber-400 font-bold border-l-2 border-amber-500' : 'text-gray-400 hover:bg-gray-900 hover:text-white'
              }`}
            >
              <span>{t('allCategories')}</span>
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-sans transition-all flex items-center justify-between ${
                  selectedCategory === cat.id ? 'bg-amber-500/10 text-amber-400 font-bold border-l-2 border-amber-500' : 'text-gray-400 hover:bg-gray-900 hover:text-white'
                }`}
              >
                <span>{cat.name[language] || cat.name['az']}</span>
              </button>
            ))}
          </div>

          {/* Brand list */}
          <div className="space-y-2">
            <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block mb-1">
              {t('brand')}
            </label>
            <div className="grid grid-cols-2 gap-2">
              {brands.map((b) => (
                <button
                  key={b}
                  onClick={() => setSelectedBrand(b)}
                  className={`px-2.5 py-1.5 rounded-lg border text-[10px] font-mono tracking-wide uppercase transition-all ${
                    selectedBrand === b 
                      ? 'border-amber-500 text-amber-400 bg-amber-500/5' 
                      : 'border-gray-800 text-gray-500 hover:border-gray-700 hover:text-white'
                  }`}
                >
                  {b === 'all' ? 'Bütün' : b}
                </button>
              ))}
            </div>
          </div>

          {/* Price range filter */}
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold">
                {t('filterByPrice')}
              </label>
              <span className="text-amber-500 font-bold font-mono text-xs">{maxPrice} AZN</span>
            </div>
            <input
              type="range"
              min="50"
              max="2000"
              step="50"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-amber-500 h-1 bg-gray-800 rounded-lg cursor-pointer"
            />
          </div>

          {/* Stock only check */}
          <div className="flex items-center gap-2.5 pt-2">
            <input
              type="checkbox"
              id="stockOnly-chk"
              checked={stockOnly}
              onChange={(e) => setStockOnly(e.target.checked)}
              className="w-4 h-4 rounded accent-amber-500"
            />
            <label htmlFor="stockOnly-chk" className="text-gray-400 text-xs font-sans select-none cursor-pointer">
              {t('inStock')} ({t('availability')})
            </label>
          </div>
        </div>

        {/* Mobile Filters Overlay */}
        {showFiltersMobile && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex flex-col justify-end">
            <div className="bg-[#0e1219] rounded-t-3xl border-t border-gray-800 p-6 space-y-6 max-h-[85vh] overflow-y-auto">
              <div className="flex justify-between items-center pb-4 border-b border-gray-800">
                <h3 className="text-white text-base font-bold uppercase tracking-wider font-sans">Süzgəclər</h3>
                <button onClick={() => setShowFiltersMobile(false)} className="text-gray-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Categories list */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block mb-1">{t('category')}</label>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => { setSelectedCategory('all'); }}
                    className={`px-3 py-1.5 rounded-xl text-xs font-sans border ${
                      selectedCategory === 'all' ? 'border-amber-500 text-amber-400 bg-amber-500/5' : 'border-gray-800 text-gray-400'
                    }`}
                  >
                    {t('allCategories')}
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => { setSelectedCategory(cat.id); }}
                      className={`px-3 py-1.5 rounded-xl text-xs font-sans border ${
                        selectedCategory === cat.id ? 'border-amber-500 text-amber-400 bg-amber-500/5' : 'border-gray-800 text-gray-400'
                      }`}
                    >
                      {cat.name[language] || cat.name['az']}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand list */}
              <div className="space-y-2">
                <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block mb-1">{t('brand')}</label>
                <div className="flex flex-wrap gap-2">
                  {brands.map((b) => (
                    <button
                      key={b}
                      onClick={() => setSelectedBrand(b)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-sans border uppercase ${
                        selectedBrand === b ? 'border-amber-500 text-amber-400 bg-amber-500/5' : 'border-gray-800 text-gray-400'
                      }`}
                    >
                      {b === 'all' ? 'Bütün' : b}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range filter */}
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold">{t('filterByPrice')}</label>
                  <span className="text-amber-500 font-bold font-mono text-sm">{maxPrice} AZN</span>
                </div>
                <input
                  type="range"
                  min="50"
                  max="2000"
                  step="50"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="w-full accent-amber-500 h-1 bg-gray-800 rounded-lg"
                />
              </div>

              {/* Stock check & confirm */}
              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center gap-2.5">
                  <input
                    type="checkbox"
                    id="stockOnly-chk-mob"
                    checked={stockOnly}
                    onChange={(e) => setStockOnly(e.target.checked)}
                    className="w-4 h-4 rounded accent-amber-500"
                  />
                  <label htmlFor="stockOnly-chk-mob" className="text-gray-400 text-xs font-sans">
                    {t('inStock')} ({t('availability')})
                  </label>
                </div>
                <button
                  onClick={() => setShowFiltersMobile(false)}
                  className="px-6 py-2 bg-amber-500 text-black font-sans font-bold text-xs rounded-xl uppercase"
                >
                  Tətbiq Et
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Right Products List Column */}
        <div className="lg:col-span-9 space-y-6">
          
          {showWishlistOnly && (
            <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-xs px-4 py-3 rounded-xl font-sans flex items-center justify-between">
              <span>Yalnız İstək siyahınızdakı məhsullar göstərilir.</span>
              <button 
                onClick={() => setCurrentView('products')}
                className="font-bold underline uppercase tracking-wider"
              >
                Hamısını göstər
              </button>
            </div>
          )}

          {/* Grid Layout (Desktop: 4 columns, Tablet: 2 columns, Mobile: 1 column) */}
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 bg-gray-950/20 border border-gray-850 rounded-2xl">
              <SlidersHorizontal className="w-12 h-12 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-sm font-sans">
                {t('noProductsFound')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((prod) => {
                const isWishlisted = wishlist.includes(prod.id);
                const isCompared = comparisonList.some(p => p.id === prod.id);

                return (
                  <motion.div
                    key={prod.id}
                    layout
                    id={`product-card-${prod.id}`}
                    whileHover={{ y: -6 }}
                    className="bg-gradient-to-b from-[#0e1219] to-[#07090d] border border-gray-850 rounded-2xl overflow-hidden shadow-md hover:shadow-[0_12px_35px_rgba(0,0,0,0.55)] transition-all flex flex-col group relative"
                  >
                    {/* Badge */}
                    {prod.badge && (
                      <span className={`absolute top-3.5 left-3.5 z-10 px-2.5 py-0.5 text-[8px] font-extrabold uppercase tracking-widest rounded-full ${
                        prod.badge === 'new' ? 'bg-blue-600 text-white' :
                        prod.badge === 'hot' ? 'bg-red-600 text-white' :
                        prod.badge === 'sale' ? 'bg-amber-500 text-black' : 'bg-emerald-600 text-white'
                      }`}>
                        {prod.badge}
                      </span>
                    )}

                    {/* Stock indicator badge */}
                    {prod.stock === 0 ? (
                      <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-0.5 text-[8px] font-extrabold bg-gray-900 text-gray-500 border border-gray-800 uppercase tracking-widest rounded-full">
                        {t('outOfStock')}
                      </span>
                    ) : prod.stock < 5 ? (
                      <span className="absolute top-3.5 right-3.5 z-10 px-2.5 py-0.5 text-[8px] font-extrabold bg-amber-500/10 text-amber-400 border border-amber-500/20 uppercase tracking-widest rounded-full animate-pulse">
                        {t('lowStock')}
                      </span>
                    ) : null}

                    {/* Product Image Area */}
                    <div 
                      onClick={() => { setSelectedProduct(prod); setCurrentView('product-detail'); }}
                      className="relative aspect-square w-full overflow-hidden bg-gray-950 flex items-center justify-center cursor-pointer"
                    >
                      <img
                        src={prod.images[0]}
                        alt={prod.name[language]}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <span className="p-2 bg-gray-900 border border-gray-700 hover:border-amber-500 rounded-full text-white transition-all text-xs flex items-center gap-1">
                          <Eye className="w-4 h-4" />
                        </span>
                      </div>
                    </div>

                    {/* Card Description & Price */}
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <span className="text-gray-500 text-[9px] font-mono uppercase">{prod.brand}</span>
                          <span className="text-gray-500 text-[9px] font-mono">{prod.code}</span>
                        </div>
                        <h3 
                          onClick={() => { setSelectedProduct(prod); setCurrentView('product-detail'); }}
                          className="text-white font-sans font-bold text-xs sm:text-sm line-clamp-2 hover:text-amber-500 transition-colors cursor-pointer leading-snug"
                        >
                          {prod.name[language] || prod.name['az']}
                        </h3>
                      </div>

                      <div className="mt-4 pt-4 border-t border-gray-800/80">
                        {/* Dual Pricing logic */}
                        {isDealer ? (
                          <div className="space-y-1 mb-3">
                            <div className="flex justify-between items-center">
                              <span className="text-gray-500 text-[10px] font-sans">{t('dealerPrice')}</span>
                              <span className="text-amber-400 text-base font-extrabold font-mono">{prod.dealerPrice} AZN</span>
                            </div>
                            <div className="flex justify-between items-center text-[10px] text-gray-500">
                              <span>{t('dealerRefPrice')}</span>
                              <span className="font-mono">{prod.retailPrice} AZN</span>
                            </div>
                          </div>
                        ) : (
                          <div className="flex justify-between items-baseline mb-3">
                            <span className="text-gray-500 text-[10px] font-sans">{t('retailPrice')}</span>
                            <span className="text-amber-500 text-base font-extrabold font-mono">{prod.retailPrice} AZN</span>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <button
                            onClick={() => onAddToCart(prod)}
                            disabled={prod.stock === 0}
                            className={`flex-1 py-2 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-[11px] rounded-xl transition-all cursor-pointer text-center uppercase ${
                              prod.stock === 0 ? 'bg-gray-900 border border-gray-800 text-gray-600 cursor-not-allowed' : ''
                            }`}
                          >
                            {prod.stock === 0 ? t('outOfStock') : t('addToCart')}
                          </button>

                          {/* Compare Button */}
                          <button
                            onClick={() => onToggleCompare(prod)}
                            className={`p-2 border rounded-xl transition-all cursor-pointer ${
                              isCompared 
                                ? 'border-amber-500/50 bg-amber-500/10 text-amber-400' 
                                : 'border-gray-800 hover:border-amber-500/40 text-gray-400 hover:text-white'
                            }`}
                            title={t('compareNow')}
                          >
                            <GitCompare className="w-4 h-4" />
                          </button>

                          {/* Wishlist Button */}
                          <button
                            onClick={() => onAddToWishlist(prod)}
                            className={`p-2 border rounded-xl transition-all cursor-pointer ${
                              isWishlisted 
                                ? 'border-red-500/50 bg-red-500/10 text-red-400' 
                                : 'border-gray-800 hover:border-amber-500/40 text-gray-400 hover:text-white'
                            }`}
                            title="İstək Siyahısı"
                          >
                            <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
