import React, { useState } from 'react';
import { Camera, Shield, ArrowLeft, ShoppingCart, Star, HelpCircle, Check, MessageSquare, Heart, GitCompare } from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Product, UserProfile } from '../types';
import { motion } from 'motion/react';

interface ProductDetailViewProps {
  product: Product | null;
  userProfile: UserProfile | null;
  setCurrentView: (view: string) => void;
  onAddToCart: (product: Product, quantity: number, variant?: string) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: string[];
  onToggleCompare: (product: Product) => void;
  comparisonList: Product[];
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  userProfile,
  setCurrentView,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  onToggleCompare,
  comparisonList
}) => {
  const { language, t } = useLanguage();

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <HelpCircle className="w-16 h-16 text-gray-500 mx-auto mb-4" />
        <p className="text-gray-400">Məhsul seçilməyib. Zəhmət olmasa məhsullar siyahısına qayıdın.</p>
        <button
          onClick={() => setCurrentView('products')}
          className="mt-4 px-6 py-2.5 bg-amber-500 text-black font-sans font-bold rounded-xl"
        >
          Məhsullara Qayıt
        </button>
      </div>
    );
  }

  const [activeImage, setActiveImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants && product.variants[0] ? product.variants[0].options[0] : ''
  );

  const isDealer = userProfile?.role === 'dealer' || userProfile?.role === 'admin';
  const displayPrice = isDealer ? product.dealerPrice : product.retailPrice;
  const isWishlisted = wishlist.includes(product.id);
  const isCompared = comparisonList.some(p => p.id === product.id);

  // WhatsApp automatic order text compiler
  const handleWhatsAppOrder = () => {
    const waPhone = '0776117780';
    const msg = `Salam. Mən aşağıdakı məhsulu sifariş etmək istəyirəm:

Məhsul: ${product.name[language] || product.name['az']}
Qiymət: ${displayPrice} AZN
Kod: ${product.code}
Miqdar: ${quantity}
${selectedVariant ? `Seçim: ${selectedVariant}` : ''}

Əlaqə saxlayın.`;

    const encodedMsg = encodeURIComponent(msg);
    window.open(`https://wa.me/994776117780?text=${encodedMsg}`, '_blank');
  };

  return (
    <div id={`product-detail-${product.id}`} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 relative z-10">
      
      {/* Back navigation */}
      <button
        onClick={() => setCurrentView('products')}
        className="flex items-center gap-2 text-gray-400 hover:text-amber-500 font-sans text-sm font-medium mb-8 group transition-colors"
        id="detail-back-btn"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Geri qayıt</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column - Dynamic Photo Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square w-full rounded-2xl bg-gray-950 border border-gray-850 overflow-hidden flex items-center justify-center p-4 relative group">
            <img
              src={activeImage}
              alt={product.name[language]}
              className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
              referrerPolicy="no-referrer"
            />
            {product.badge && (
              <span className="absolute top-4 left-4 px-3 py-1 bg-amber-500 text-black text-[10px] font-extrabold uppercase tracking-widest rounded-full shadow-md">
                {product.badge}
              </span>
            )}
          </div>

          {/* Thumbnails list */}
          {product.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl bg-gray-950 border p-1 shrink-0 flex items-center justify-center overflow-hidden transition-all ${
                    activeImage === img ? 'border-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.2)]' : 'border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <img src={img} alt="Thumbnail" className="max-h-full max-w-full object-contain" referrerPolicy="no-referrer" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column - Purchase Card & Specifications */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-amber-500 text-xs font-mono tracking-widest uppercase font-bold">
                {product.brand}
              </span>
              <span className="text-gray-500 text-xs font-mono">
                {t('productCode')}: <span className="text-gray-300 font-bold">{product.code}</span>
              </span>
            </div>

            <h1 className="text-white font-sans font-extrabold text-xl sm:text-2xl lg:text-3xl tracking-tight leading-tight uppercase">
              {product.name[language] || product.name['az']}
            </h1>
          </div>

          {/* Pricing Model */}
          <div className="p-5 bg-gradient-to-br from-[#0c0f16] to-[#06080c] border border-gray-850 rounded-2xl">
            {isDealer ? (
              <div className="grid grid-cols-2 gap-4 divide-x divide-gray-800">
                <div className="space-y-1">
                  <span className="text-gray-500 text-[10px] uppercase tracking-wider font-mono font-bold block">{t('dealerPrice')}</span>
                  <span className="text-amber-400 text-2xl font-black font-mono">{product.dealerPrice} AZN</span>
                  <span className="text-emerald-500 text-[10px] font-sans block">Dilər imtiyazı aktivdir</span>
                </div>
                <div className="space-y-1 pl-4">
                  <span className="text-gray-500 text-[10px] uppercase tracking-wider font-mono font-bold block">{t('dealerRefPrice')}</span>
                  <span className="text-gray-400 text-lg font-bold font-mono">{product.retailPrice} AZN</span>
                </div>
              </div>
            ) : (
              <div className="space-y-1">
                <span className="text-gray-500 text-[10px] uppercase tracking-wider font-mono font-bold block">{t('retailPrice')}</span>
                <span className="text-amber-500 text-3xl font-black font-mono">{product.retailPrice} AZN</span>
              </div>
            )}
          </div>

          {/* Stock Levels */}
          <div className="flex items-center gap-2">
            <span className="text-gray-400 text-xs font-sans">{t('stockStatus')}:</span>
            {product.stock === 0 ? (
              <span className="px-2.5 py-0.5 bg-red-600/10 border border-red-600/20 text-red-400 text-[10px] font-bold uppercase rounded-full">
                {t('outOfStock')}
              </span>
            ) : product.stock < 5 ? (
              <span className="px-2.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-bold uppercase rounded-full animate-pulse">
                {t('lowStock')} ({product.stock} ədəd)
              </span>
            ) : (
              <span className="px-2.5 py-0.5 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase rounded-full">
                {t('inStock')}
              </span>
            )}
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-white text-xs uppercase tracking-wider font-mono font-bold">Məhsul haqqında</h3>
            <p className="text-gray-400 text-sm leading-relaxed font-sans">
              {product.description[language] || product.description['az']}
            </p>
          </div>

          {/* Variants Selectors if applicable */}
          {product.variants && product.variants.map((v, idx) => (
            <div key={idx} className="space-y-2.5">
              <label className="text-gray-400 text-xs uppercase tracking-wider font-mono font-bold block">
                {v.name[language] || v.name['az']}
              </label>
              <div className="flex flex-wrap gap-2">
                {v.options.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setSelectedVariant(opt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-mono tracking-wider border transition-all ${
                      selectedVariant === opt
                        ? 'border-amber-500 text-amber-400 bg-amber-500/5'
                        : 'border-gray-800 text-gray-500 hover:border-gray-700'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          {/* Controls Panel */}
          <div className="pt-6 border-t border-gray-900 space-y-4">
            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-800 rounded-xl bg-gray-950 overflow-hidden">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="px-4 py-2 hover:bg-gray-900 text-gray-400 transition-colors cursor-pointer text-lg font-bold"
                >
                  -
                </button>
                <span className="w-10 text-center text-white text-sm font-mono font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="px-4 py-2 hover:bg-gray-900 text-gray-400 transition-colors cursor-pointer text-lg font-bold"
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={() => onAddToCart(product, quantity, selectedVariant)}
                disabled={product.stock === 0}
                className={`flex-1 py-3 bg-amber-500 hover:bg-amber-400 text-black font-sans font-bold text-sm rounded-xl transition-all uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer shadow-md ${
                  product.stock === 0 ? 'bg-gray-900 border border-gray-800 text-gray-600 cursor-not-allowed' : ''
                }`}
                id="detail-add-cart-btn"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{t('addToCart')}</span>
              </button>
            </div>

            {/* Ordering Buttons (Dual path: cart & WhatsApp direct) */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* WhatsApp direct order */}
              <button
                onClick={handleWhatsAppOrder}
                className="flex-1 flex items-center justify-center gap-2 py-3 bg-green-600 hover:bg-green-500 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md"
                id="detail-whatsapp-order-btn"
              >
                <MessageSquare className="w-4.5 h-4.5" />
                <span>{t('whatsappOrder')}</span>
              </button>

              {/* Toggle Comparison */}
              <button
                onClick={() => onToggleCompare(product)}
                className={`flex-1 py-3 border rounded-xl font-sans font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 cursor-pointer ${
                  isCompared
                    ? 'border-amber-500/50 bg-amber-500/10 text-amber-400'
                    : 'border-gray-800 hover:border-amber-500/30 text-gray-400 hover:text-white'
                }`}
                id="detail-compare-btn"
              >
                <GitCompare className="w-4.5 h-4.5" />
                <span>{isCompared ? t('removeFromComparison') : t('compareNow')}</span>
              </button>

              {/* Wishlist Toggle */}
              <button
                onClick={() => onAddToWishlist(product)}
                className={`py-3 px-4 border rounded-xl transition-all flex items-center justify-center cursor-pointer ${
                  isWishlisted
                    ? 'border-red-500/50 bg-red-500/10 text-red-400'
                    : 'border-gray-800 hover:border-amber-500/30 text-gray-400 hover:text-white'
                }`}
                id="detail-wishlist-btn"
              >
                <Heart className={`w-4.5 h-4.5 ${isWishlisted ? 'fill-current text-red-400' : ''}`} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Specifications Table Section */}
      <section className="mt-16 pt-12 border-t border-gray-900">
        <h2 className="font-sans font-extrabold text-lg sm:text-xl text-white uppercase tracking-tight mb-6">
          {t('specs')}
        </h2>

        {product.specifications.length === 0 ? (
          <p className="text-gray-500 text-sm font-sans">{t('noSpecs')}</p>
        ) : (
          <div className="bg-gradient-to-br from-gray-950 to-[#0c0e14] border border-gray-850 rounded-2xl overflow-hidden max-w-3xl">
            <table className="w-full text-left font-sans text-xs sm:text-sm">
              <tbody className="divide-y divide-gray-900">
                {product.specifications.map((spec, index) => (
                  <tr key={index} className="hover:bg-gray-900/30 transition-colors">
                    <td className="px-6 py-4 font-bold text-gray-400 w-1/3 border-r border-gray-900 bg-black/20 uppercase tracking-wider font-mono text-[10px]">
                      {spec.name[language] || spec.name['az']}
                    </td>
                    <td className="px-6 py-4 text-white">
                      {spec.value[language] || spec.value['az']}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

    </div>
  );
};
