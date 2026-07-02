import React, { useState, useEffect } from 'react';
import { 
  Shield, Eye, Camera, ShieldAlert, Flame, Cpu, Phone, ArrowRight, 
  UserCheck, Star, Clock, Zap, HelpCircle, Monitor, Heart, Play, Activity 
} from 'lucide-react';
import { useLanguage } from '../components/LanguageContext';
import { Product, Category, SiteSettings } from '../types';
import { motion } from 'motion/react';

interface HomeViewProps {
  products: Product[];
  categories: Category[];
  settings: SiteSettings;
  setCurrentView: (view: string) => void;
  setSelectedProduct: (product: Product) => void;
  onAddToCart: (product: Product) => void;
  onAddToWishlist: (product: Product) => void;
  wishlist: string[];
  comparisonList?: Product[];
  onToggleComparison?: (product: Product) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({
  products,
  categories,
  settings,
  setCurrentView,
  setSelectedProduct,
  onAddToCart,
  onAddToWishlist,
  wishlist,
  comparisonList = [],
  onToggleComparison
}) => {
  const { language, t } = useLanguage();
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  // Filter featured products
  const featuredProducts = products.filter(p => p.badge === 'featured' || p.badge === 'hot').slice(0, 4);
  const displayProducts = featuredProducts.length > 0 ? featuredProducts : products.slice(0, 4);

  // Dynamic testimonial slider
  const testimonials = [
    {
      name: 'Tural Məmmədov',
      company: 'M-Group Construction',
      text: {
        az: 'Bütün yaşayış kompleksimiz üçün Hikvision kamera sistemləri və biometrik keçid turniketləri quraşdırdılar. İşlərin sürətindən və son dərəcə peşəkar yanaşmalarından razıyıq.',
        en: 'They integrated full-scale Hikvision CCTV and biometric turnstiles for our residential complex. Absolutely premium quality and professional system planning.',
        ru: 'Они установили камеры Hikvision и биометрические турникеты для нашего ЖК. Очень довольны скоростью работы и высокопрофессиональным подходом.'
      },
      stars: 5
    },
    {
      name: 'Elnur İbrahimov',
      company: 'Baku Logistics Center',
      text: {
        az: 'PROSECURITY.AZ-dan aldığımız yanğın siqnalizasiya sistemləri və Cisco switch-ləri sayəsində anbar təhlükəsizliyimiz tam səviyyədə qorunur. Dilər qiymətləri olduqca əlverişlidir.',
        en: 'The fire warning panels and Cisco switches from PROSECURITY.AZ keep our warehouses safe. Their dealer pricing models are highly cost-efficient.',
        ru: 'Благодаря пожарным сигнализациям и коммутаторам Cisco от PROSECURITY.AZ наш склад полностью защищен. Дилерские цены очень выгодные.'
      },
      stars: 5
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  return (
    <div id="homepage-view" className="relative">
      
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center overflow-hidden py-16 px-4">
        {/* Background ambient radial glow */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-amber-500/5 dark:bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[10px] uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(245,158,11,0.05)]"
            >
              <Shield className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 animate-pulse" />
              <span>Enterprise-Level Security Partner</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="font-sans font-extrabold text-3xl sm:text-4xl lg:text-5xl xl:text-6xl tracking-tight text-zinc-900 dark:text-white leading-tight uppercase"
            >
              {(language === 'az' && settings?.heroTitleAz) ? settings.heroTitleAz : t('heroTitle')}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="font-sans text-base sm:text-lg text-zinc-650 dark:text-gray-400 leading-relaxed max-w-xl mx-auto lg:mx-0"
            >
              {(language === 'az' && settings?.heroSubtitleAz) ? settings.heroSubtitleAz : t('heroSubtitle')}
            </motion.p>

            {/* CTA buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <button
                onClick={() => setCurrentView('products')}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-900 text-white hover:bg-zinc-800 dark:bg-gradient-to-r dark:from-amber-500/20 dark:via-amber-500/5 dark:to-transparent border border-zinc-800 dark:border-amber-500/30 dark:text-amber-400 font-sans font-bold text-sm tracking-wider rounded-full hover:shadow-[0_0_25px_rgba(245,158,11,0.2)] dark:hover:border-amber-400 hover:text-white transition-all uppercase group cursor-pointer"
                id="hero-explore-btn"
              >
                <span>{t('exploreSystems')}</span>
                <ArrowRight className="w-4 h-4 text-zinc-900 dark:text-amber-400 group-hover:translate-x-1 transition-transform" />
              </button>

              <button
                onClick={() => setCurrentView('contact')}
                className="flex items-center justify-center gap-2 px-8 py-3.5 bg-zinc-150 hover:bg-zinc-200 dark:bg-zinc-950/40 dark:hover:bg-zinc-900/40 border border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-white font-sans font-bold text-sm tracking-wider rounded-full transition-all uppercase cursor-pointer"
                id="hero-contact-btn"
              >
                <span>{t('contactUs')}</span>
              </button>
            </motion.div>

            {/* PROSECURITY.AZ INTEGRATED PARTNER BAR */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="max-w-xl mx-auto lg:mx-0 p-4 bg-zinc-100/80 dark:bg-zinc-900/30 border border-zinc-200 dark:border-zinc-800/60 rounded-2xl flex items-center gap-4 shadow-sm backdrop-blur-md"
            >
              <div className="p-3 bg-white dark:bg-amber-500/10 border border-zinc-200 dark:border-amber-500/20 rounded-xl">
                <Shield className="w-5 h-5 text-amber-500" />
              </div>
              <div className="text-left">
                <div className="font-sans font-extrabold text-sm text-zinc-800 dark:text-zinc-200 tracking-wider">
                  PROSECURITY.AZ - YOUR INTEGRATED SECURITY PARTNER
                </div>
                <div className="font-mono text-[9px] text-zinc-500 dark:text-gray-500 uppercase tracking-widest mt-0.5">
                  Full-scale encryptions protect and guide client transactions
                </div>
              </div>
            </motion.div>
          </div>

          {/* Hero Image Banner with Mockup elements (spectacular 3D stacked devices composition) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative mx-auto max-w-[420px] lg:max-w-full aspect-[4/3] bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-zinc-800/80 rounded-3xl p-6 shadow-xl dark:shadow-2xl dark:shadow-black/80 flex items-center justify-center overflow-hidden group">
              {/* Grid backdrop */}
              <div className="absolute inset-0 bg-[linear-gradient(rgba(0,0,0,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.02)_1px,transparent_1px)] dark:bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:30px_30px]" />
              
              {/* Stacked Devices Mockup */}
              <div className="relative w-full h-full flex items-center justify-center">
                {/* 1. Server Rack Backdrop (Represented as elegant dark mesh panels with blinking LED indicators) */}
                <div className="absolute right-0 top-4 bottom-4 w-1/3 bg-zinc-800/10 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-3 flex flex-col gap-2 justify-between overflow-hidden shadow-inner">
                  <div className="font-mono text-[8px] text-zinc-400 dark:text-zinc-600 uppercase tracking-widest">Rack-01</div>
                  <div className="flex-1 flex flex-col gap-1.5 justify-center">
                    {[1, 2, 3, 4, 5].map((idx) => (
                      <div key={idx} className="flex items-center justify-between border-b border-zinc-200/50 dark:border-zinc-800/50 pb-1">
                        <div className="w-1.5 h-1.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <div className="flex gap-1">
                          <span className={`w-1 h-1 rounded-full bg-green-500 ${idx % 2 === 0 ? 'animate-pulse' : ''}`} />
                          <span className={`w-1 h-1 rounded-full bg-blue-500 ${idx % 3 === 0 ? 'animate-pulse' : ''}`} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="w-full h-1 bg-amber-500/20 rounded" />
                </div>

                {/* 2. Fingerprint Biometric Access Panel */}
                <div className="absolute left-4 bottom-6 w-36 p-3 bg-white dark:bg-[#0c1017] border border-zinc-200 dark:border-zinc-800/80 rounded-2xl shadow-xl z-20 flex flex-col gap-2 group-hover:-translate-y-1 transition-transform duration-500">
                  <div className="h-10 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-center overflow-hidden relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-transparent animate-pulse" />
                    <Cpu className="w-5 h-5 text-blue-500 dark:text-blue-400 animate-pulse" />
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[8px] text-zinc-500 uppercase tracking-wider">Access Panel</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                  </div>
                </div>

                {/* 3. Dome Security Camera (floating in center) */}
                <div className="absolute left-1/3 top-6 p-4 bg-white/95 dark:bg-[#0c1017]/95 border border-zinc-200 dark:border-zinc-800/80 rounded-full shadow-2xl z-20 group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
                  <div className="relative">
                    <img
                      src="https://images.unsplash.com/photo-1549488344-1f9b8d2bd1f3?auto=format&fit=crop&w=150&q=80"
                      alt="Dome Camera"
                      className="w-16 h-16 object-cover rounded-full border border-zinc-200 dark:border-zinc-700/50"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 rounded-full border-2 border-amber-500/30 animate-ping" style={{ animationDuration: '3s' }} />
                  </div>
                </div>

                {/* 4. Sleek Bullet Security Camera (large and dominant, looking right) */}
                <div className="absolute right-12 top-16 w-48 p-2 bg-white/95 dark:bg-[#0c1017]/95 border border-zinc-200 dark:border-zinc-800/80 rounded-2xl shadow-2xl z-10 group-hover:translate-x-2 transition-transform duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=400&q=80"
                    alt="Bullet Camera"
                    className="w-full h-24 object-cover rounded-xl border border-zinc-200 dark:border-zinc-800/50"
                    referrerPolicy="no-referrer"
                  />
                  <div className="mt-1.5 flex justify-between items-center px-1">
                    <span className="font-sans font-extrabold text-[9px] text-zinc-800 dark:text-zinc-200">Bullet Pro 4K</span>
                    <span className="px-1.5 py-0.5 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[8px] uppercase font-bold rounded">AI Wiz</span>
                  </div>
                </div>

                {/* Ambient glows and stickers */}
                <div className="absolute top-4 left-6 p-2 bg-white/80 dark:bg-black/60 border border-zinc-200 dark:border-amber-500/10 rounded-xl backdrop-blur-md shadow-sm">
                  <Eye className="w-4 h-4 text-amber-500 dark:text-amber-400 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CATEGORY BENTO-GRID */}
      <section className="py-20 px-4 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-white uppercase tracking-tight">
            OUR CATEGORIES / KATEQORİYALARIMIZ
          </h2>
          <div className="w-16 h-1 bg-amber-500 dark:bg-amber-400 mx-auto rounded-full" />
          <p className="text-zinc-600 dark:text-gray-400 text-sm font-sans">
            Müasir texnologiyalar ilə təchiz olunmuş geniş avadanlıq çeşidlərimizi kəşf edin.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat, idx) => {
            // Pick corresponding icon
            const getIcon = (iconName: string) => {
              switch (iconName) {
                case 'Camera': return <Camera className="w-8 h-8 text-amber-600 dark:text-amber-400" />;
                case 'ShieldAlert': return <ShieldAlert className="w-8 h-8 text-amber-600 dark:text-amber-400" />;
                case 'Flame': return <Flame className="w-8 h-8 text-amber-600 dark:text-amber-400" />;
                case 'Cpu': return <Cpu className="w-8 h-8 text-amber-600 dark:text-amber-400" />;
                default: return <Shield className="w-8 h-8 text-amber-600 dark:text-amber-400" />;
              }
            };

            return (
              <motion.div
                key={cat.id}
                whileHover={{ y: -6, borderColor: 'rgba(245, 158, 11, 0.4)' }}
                onClick={() => setCurrentView(`products?category=${cat.id}`)}
                className="p-6 bg-white dark:bg-gradient-to-br dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-gray-800/80 rounded-2xl cursor-pointer transition-all hover:shadow-[0_8px_30px_rgba(245,158,11,0.08)] flex flex-col items-center text-center group"
              >
                <div className="p-4 bg-zinc-50 dark:bg-gray-900 border border-zinc-200 dark:border-gray-800 rounded-2xl mb-4 group-hover:bg-amber-500/10 group-hover:border-amber-500/30 transition-all">
                  {getIcon(cat.icon)}
                </div>
                <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-lg mb-2 uppercase tracking-wide">
                  {cat.name[language] || cat.name['az']}
                </h3>
                <p className="text-zinc-650 dark:text-gray-400 text-xs leading-relaxed font-sans mt-1">
                  {cat.description[language] || cat.description['az']}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS (SLIDER/GRID) */}
      <section className="py-20 bg-zinc-50 dark:bg-gray-950/40 border-y border-zinc-200 dark:border-gray-900/60 relative z-10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-4">
            <div className="text-center sm:text-left space-y-2">
              <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-white uppercase tracking-tight">
                {t('featuredSolutions')}
              </h2>
              <div className="w-16 h-1 bg-amber-500 dark:bg-amber-400 rounded-full mx-auto sm:mx-0" />
            </div>
            
            <div className="flex items-center gap-3">
              {/* Slider simulation arrows as seen in the screenshot */}
              <div className="hidden sm:flex items-center gap-2 mr-4">
                <button className="p-2 border border-zinc-300 dark:border-zinc-800 hover:border-amber-500 rounded-full text-zinc-500 hover:text-amber-500 transition-colors bg-white dark:bg-black/40" aria-label="Previous">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 19l-7-7 7-7" /></svg>
                </button>
                <button className="p-2 border border-zinc-300 dark:border-zinc-800 hover:border-amber-500 rounded-full text-zinc-500 hover:text-amber-500 transition-colors bg-white dark:bg-black/40" aria-label="Next">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 5l7 7-7 7" /></svg>
                </button>
              </div>
              <button
                onClick={() => setCurrentView('products')}
                className="text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 text-sm font-sans font-semibold tracking-wider flex items-center gap-1 group transition-all"
              >
                <span>{t('allCategories')}</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayProducts.map((prod) => {
              const isWishlisted = wishlist.includes(prod.id);
              const isCompared = comparisonList.some(p => p.id === prod.id);
              
              return (
                <motion.div
                  key={prod.id}
                  id={`featured-${prod.id}`}
                  whileHover={{ y: -8, borderColor: 'rgba(245, 158, 11, 0.4)' }}
                  className="bg-white dark:bg-gradient-to-b dark:from-[#0e1219] dark:to-[#07090d] border border-zinc-200 dark:border-gray-800/80 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl dark:hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all flex flex-col group relative"
                >
                  {/* Badges */}
                  {prod.badge && (
                    <span className={`absolute top-4 left-4 z-10 px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-widest rounded-full ${
                      prod.badge === 'new' ? 'bg-blue-600 text-white animate-pulse' :
                      prod.badge === 'hot' ? 'bg-amber-600 text-white' :
                      prod.badge === 'sale' ? 'bg-zinc-800 text-white dark:bg-zinc-300 dark:text-black' : 'bg-emerald-600 text-white'
                    }`}>
                      {prod.badge}
                    </span>
                  )}

                  {/* Comparison select checkbox (as seen in the top right of cards in screenshot) */}
                  <div className="absolute top-4 right-4 z-10">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        if (onToggleComparison) onToggleComparison(prod);
                      }}
                      className={`w-6 h-6 rounded-md border flex items-center justify-center transition-all shadow-md ${
                        isCompared 
                          ? 'bg-amber-500 border-amber-400 text-white' 
                          : 'bg-white/80 dark:bg-black/60 border-zinc-300 dark:border-zinc-700 hover:border-amber-500 text-transparent hover:text-amber-500/50'
                      }`}
                      title={t('compareNow')}
                    >
                      <svg className="w-4 h-4 stroke-current" fill="none" viewBox="0 0 24 24" strokeWidth="3">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </button>
                  </div>

                  {/* Product Image */}
                  <div 
                    onClick={() => { setSelectedProduct(prod); setCurrentView('product-detail'); }}
                    className="relative aspect-square w-full overflow-hidden bg-zinc-50 dark:bg-gray-950 flex items-center justify-center cursor-pointer border-b border-zinc-100 dark:border-zinc-900"
                  >
                    <img
                      src={prod.images[0]}
                      alt={prod.name[language]}
                      className="w-4/5 h-4/5 object-contain group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3">
                      <span className="p-2.5 bg-zinc-900 border border-zinc-800 hover:border-amber-400 rounded-full text-white transition-all text-xs flex items-center gap-1.5 font-sans font-bold shadow-lg">
                        <Eye className="w-4 h-4 text-amber-500" />
                        {t('details')}
                      </span>
                    </div>
                  </div>

                  {/* Product Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-center gap-2 mb-1.5">
                        <span className="text-zinc-500 dark:text-zinc-400 text-[10px] font-mono uppercase tracking-wider">{prod.brand}</span>
                        <span className="text-zinc-400 dark:text-zinc-500 text-[10px] font-mono">{prod.code}</span>
                      </div>
                      <h3 
                        onClick={() => { setSelectedProduct(prod); setCurrentView('product-detail'); }}
                        className="text-zinc-900 dark:text-white font-sans font-bold text-sm line-clamp-2 hover:text-amber-600 dark:hover:text-amber-400 transition-colors cursor-pointer"
                      >
                        {prod.name[language] || prod.name['az']}
                      </h3>
                    </div>

                    <div className="mt-4 pt-4 border-t border-zinc-100 dark:border-zinc-900">
                      <div className="flex items-baseline justify-between mb-3">
                        <span className="text-amber-600 dark:text-amber-400 text-lg font-bold font-mono">
                          {prod.retailPrice} AZN
                        </span>
                        <span className="text-zinc-400 dark:text-zinc-500 text-[10px] font-sans">
                          {t('retailPrice')}
                        </span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => onAddToCart(prod)}
                          className="flex-1 py-2 bg-zinc-950 text-white hover:bg-zinc-800 dark:bg-transparent dark:hover:bg-amber-500/10 border border-zinc-800 dark:border-amber-500/30 dark:text-amber-400 font-sans font-bold text-xs rounded-full transition-all cursor-pointer text-center uppercase tracking-wider hover:shadow-[0_0_15px_rgba(245,158,11,0.15)] dark:hover:border-amber-400"
                        >
                          {t('addToCart')}
                        </button>
                        <button
                          onClick={() => onAddToWishlist(prod)}
                          className={`p-2 border rounded-full transition-all cursor-pointer ${
                            isWishlisted 
                              ? 'border-red-500/50 bg-red-500/10 text-red-500' 
                              : 'border-zinc-200 dark:border-zinc-800 hover:border-amber-500 text-zinc-400 hover:text-zinc-700 dark:hover:text-white'
                          }`}
                        >
                          <Star className={`w-4 h-4 ${isWishlisted ? 'fill-current text-red-500' : ''}`} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. WHY CHOOSE US */}
      <section className="py-20 px-4 max-w-7xl mx-auto relative z-10">
        <div className="text-center max-w-xl mx-auto mb-16 space-y-3">
          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-white uppercase tracking-tight">
            {t('whyChooseUs')}
          </h2>
          <div className="w-16 h-1 bg-amber-500 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 bg-white dark:bg-gradient-to-br dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-gray-800/60 rounded-2xl space-y-4 hover:border-amber-500/30 transition-all shadow-sm">
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
              <Shield className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-lg">Yüksək Etibarlılıq</h3>
            <p className="text-zinc-600 dark:text-gray-400 text-xs leading-relaxed font-sans">
              Bütün məhsullarımıza rəsmi istehsalçı zəmanəti təqdim edilir. Sizin təhlükəsizliyiniz bizim rəsmi təminatımız altındadır.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gradient-to-br dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-gray-800/60 rounded-2xl space-y-4 hover:border-amber-500/30 transition-all shadow-sm">
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
              <UserCheck className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-lg">Peşəkar Mühəndis Heyəti</h3>
            <p className="text-zinc-600 dark:text-gray-400 text-xs leading-relaxed font-sans">
              İT Mütəxəssisimiz Təbriz İbrahimov və komandamız sistemlərinizin tam dürüstlüklə qurulması və inteqrasiyasını təmin edir.
            </p>
          </div>

          <div className="p-6 bg-white dark:bg-gradient-to-br dark:from-gray-950 dark:to-gray-900 border border-zinc-200 dark:border-gray-800/60 rounded-2xl space-y-4 hover:border-amber-500/30 transition-all shadow-sm">
            <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center">
              <Clock className="w-6 h-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-lg">Xüsusi Dilər Proqramı</h3>
            <p className="text-zinc-600 dark:text-gray-400 text-xs leading-relaxed font-sans">
              Topdan alıcılar və montaj mütəxəssisləri üçün xüsusi endirimli Dilər Qiymətləri, asan sifariş və təhvil alətləri.
            </p>
          </div>
        </div>
      </section>

      {/* 5. STATISTICS COUNTER */}
      <section className="py-16 bg-zinc-100 dark:bg-[#080b11] border-y border-zinc-200 dark:border-gray-900 relative z-10 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="text-center space-y-2">
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">10+</div>
            <div className="text-zinc-600 dark:text-gray-400 text-xs uppercase tracking-widest font-sans">{t('yearsExperience')}</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">500+</div>
            <div className="text-zinc-600 dark:text-gray-400 text-xs uppercase tracking-widest font-sans">{t('projectsCompleted')}</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">200+</div>
            <div className="text-zinc-600 dark:text-gray-400 text-xs uppercase tracking-widest font-sans">{t('happyCustomers')}</div>
          </div>
          <div className="text-center space-y-2">
            <div className="text-3xl sm:text-4xl font-extrabold text-amber-600 dark:text-amber-400 font-mono">24/7</div>
            <div className="text-zinc-600 dark:text-gray-400 text-xs uppercase tracking-widest font-sans">{t('supportHours')}</div>
          </div>
        </div>
      </section>

      {/* 6. TESTIMONIALS SLIDER */}
      <section className="py-20 px-4 max-w-5xl mx-auto relative z-10 text-center">
        <div className="text-center mb-12 space-y-3">
          <h2 className="font-sans font-extrabold text-xl sm:text-2xl text-zinc-900 dark:text-white uppercase tracking-tight">
            {t('testimonials')}
          </h2>
          <div className="w-12 h-1 bg-amber-500 dark:bg-amber-400 mx-auto rounded-full" />
        </div>

        <div className="relative min-h-[160px] flex items-center justify-center px-4">
          <div className="space-y-4">
            <p className="text-zinc-800 dark:text-gray-300 font-sans italic text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              "{testimonials[activeTestimonial].text[language] || testimonials[activeTestimonial].text['az']}"
            </p>
            <div>
              <div className="text-zinc-900 dark:text-zinc-350 font-bold text-sm tracking-wide">
                {testimonials[activeTestimonial].name}
              </div>
              <div className="text-zinc-500 dark:text-gray-500 text-[11px] uppercase tracking-wider mt-0.5">
                {testimonials[activeTestimonial].company}
              </div>
            </div>
          </div>
        </div>

        {/* Sliders indicator */}
        <div className="flex justify-center gap-2 mt-6">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveTestimonial(idx)}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                activeTestimonial === idx ? 'bg-amber-500 w-6' : 'bg-zinc-300 dark:bg-gray-800'
              }`}
            />
          ))}
        </div>
      </section>

      {/* 7. WHY YOU NEED HOME CAMERAS SECTION */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-zinc-50 dark:from-[#080b11] dark:to-[#04060a] relative z-10 border-t border-zinc-200 dark:border-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[9px] uppercase tracking-wider rounded-full">
              <HelpCircle className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Ev Təhlükəsizliyi
            </div>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-zinc-900 dark:text-white tracking-tight uppercase">
              Ev üçün Təhlükəsizlik Kameraları Niyə Vacibdir?
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-600 dark:text-gray-400 leading-relaxed">
              Müasir dünyada ailənizin və mülkünüzün təhlükəsizliyini təmin etmək lüks deyil, mütləq ehtiyacdır. Budur əsas səbəblər:
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Card 1 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-[#0b0e14] border border-zinc-200 dark:border-gray-850 rounded-2xl p-6 space-y-4 hover:border-amber-500/30 transition-all shadow-sm dark:shadow-lg"
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Shield className="w-6 h-6" />
              </div>
              <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-base uppercase tracking-tight">Aktiv Çəkindirmə</h3>
              <p className="text-zinc-600 dark:text-gray-400 text-xs font-sans leading-relaxed">
                Görünən kameralar cinayətkarların və yad şəxslərin evinizə yaxınlaşmasının qarşısını 90%-dən çox halda dərhal alır.
              </p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-[#0b0e14] border border-zinc-200 dark:border-gray-850 rounded-2xl p-6 space-y-4 hover:border-amber-500/30 transition-all shadow-sm dark:shadow-lg"
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-base uppercase tracking-tight">7/24 Canlı Nəzarət</h3>
              <p className="text-zinc-600 dark:text-gray-400 text-xs font-sans leading-relaxed">
                Dünyanın harasında olursunuzsa olun, mobil telefonunuzla evinizə, övladlarınıza və ev heyvanlarınıza dərhal nəzarət edin.
              </p>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-[#0b0e14] border border-zinc-200 dark:border-gray-850 rounded-2xl p-6 space-y-4 hover:border-amber-500/30 transition-all shadow-sm dark:shadow-lg"
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-base uppercase tracking-tight">Ağıllı Siqnallar</h3>
              <p className="text-zinc-600 dark:text-gray-400 text-xs font-sans leading-relaxed">
                Süni intellekt sayəsində yalnız insan və ya avtomobil daxil olduqda telefonunuza dərhal xəbərdarlıq göndərilir.
              </p>
            </motion.div>

            {/* Card 4 */}
            <motion.div
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-[#0b0e14] border border-zinc-200 dark:border-gray-850 rounded-2xl p-6 space-y-4 hover:border-amber-500/30 transition-all shadow-sm dark:shadow-lg"
            >
              <div className="w-12 h-12 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center text-amber-600 dark:text-amber-400">
                <Monitor className="w-6 h-6" />
              </div>
              <h3 className="text-zinc-900 dark:text-white font-sans font-bold text-base uppercase tracking-tight">Hüquqi və Sığorta Sübutu</h3>
              <p className="text-zinc-600 dark:text-gray-400 text-xs font-sans leading-relaxed">
                Hər hansı xoşagəlməz hadisə baş verdikdə yüksək keyfiyyətli video yazılar hüquq-mühafizə və sığorta üçün əvəzedilməz sübutdur.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 8. WORLD SECURITY BRANDS POSTERS SECTION */}
      <section className="py-20 px-4 bg-zinc-50 dark:bg-[#04060a] relative z-10 border-t border-zinc-200 dark:border-gray-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[9px] uppercase tracking-wider rounded-full">
              <Zap className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              Brendlər və Postərlər
            </div>
            <h2 className="font-sans font-extrabold text-2xl sm:text-3xl lg:text-4xl text-zinc-900 dark:text-white tracking-tight uppercase">
              Dünya Brendləri Eksklüziv Kampaniyaları
            </h2>
            <p className="font-sans text-xs sm:text-sm text-zinc-650 dark:text-gray-400 leading-relaxed">
              Sənaye lideri istehsalçıların Azərbaycandakı rəsmi təchizatçısı olaraq sizə ən unikal topdan satış qiymətlərini və zəmanət xidmətlərini təqdim edirik.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Poster 1: Hikvision */}
            <div className="relative group overflow-hidden rounded-3xl border border-zinc-200 dark:border-gray-850 bg-white dark:bg-[#080a10] flex flex-col h-[320px] justify-between p-8 transition-all hover:border-red-500/30 shadow-sm">
              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,rgba(239,68,68,0.1),transparent_70%) pointer-events-none" />
              <div>
                <span className="px-3 py-1 bg-red-600/10 border border-red-500/20 text-red-600 dark:text-red-500 font-mono text-[9px] uppercase font-bold rounded-full tracking-wider">HIKVISION</span>
                <h3 className="text-zinc-900 dark:text-white font-sans font-extrabold text-xl mt-4 leading-tight uppercase">Smart AcuSense Pro</h3>
                <p className="text-zinc-650 dark:text-gray-400 text-xs font-sans mt-2 leading-relaxed">
                  İnsan və avtomobil hədəflərini mükəmməl şəkildə təsnif edən, yalan siqnalları 95% azaldan AI texnologiyası.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-gray-900">
                <span className="text-zinc-455 dark:text-gray-500 font-mono text-xs">AcuSense Seriyası</span>
                <span className="text-zinc-800 dark:text-zinc-300 font-bold text-sm uppercase tracking-wider font-sans cursor-pointer flex items-center gap-1 group-hover:translate-x-1 transition-transform" onClick={() => setCurrentView('products')}>Məhsullara bax <ArrowRight className="w-4 h-4 text-amber-500" /></span>
              </div>
            </div>

            {/* Poster 2: Dahua */}
            <div className="relative group overflow-hidden rounded-3xl border border-zinc-200 dark:border-gray-850 bg-white dark:bg-[#080a10] flex flex-col h-[320px] justify-between p-8 transition-all hover:border-blue-500/30 shadow-sm">
              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.1),transparent_70%) pointer-events-none" />
              <div>
                <span className="px-3 py-1 bg-blue-600/10 border border-blue-500/20 text-blue-600 dark:text-blue-500 font-mono text-[9px] uppercase font-bold rounded-full tracking-wider">DAHUA TECHNOLOGY</span>
                <h3 className="text-zinc-900 dark:text-white font-sans font-extrabold text-xl mt-4 leading-tight uppercase">WizSense Full-Color</h3>
                <p className="text-zinc-650 dark:text-gray-400 text-xs font-sans mt-2 leading-relaxed">
                  Tam qaranlıqda belə real rəngli, 4K ayırdetməli və ultra-aydın gecəgörmə təmin edən professional optika sistemləri.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-gray-900">
                <span className="text-zinc-455 dark:text-gray-500 font-mono text-xs">WizSense Solutions</span>
                <span className="text-zinc-800 dark:text-zinc-300 font-bold text-sm uppercase tracking-wider font-sans cursor-pointer flex items-center gap-1 group-hover:translate-x-1 transition-transform" onClick={() => setCurrentView('products')}>Kəşf Et <ArrowRight className="w-4 h-4 text-amber-500" /></span>
              </div>
            </div>

            {/* Poster 3: Avitel / RVT */}
            <div className="relative group overflow-hidden rounded-3xl border border-zinc-200 dark:border-gray-850 bg-white dark:bg-[#080a10] flex flex-col h-[320px] justify-between p-8 transition-all hover:border-zinc-500/30 shadow-sm">
              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,rgba(245,158,11,0.05),transparent_70%) pointer-events-none" />
              <div>
                <span className="px-3 py-1 bg-amber-500/10 border border-amber-500/20 text-amber-600 dark:text-amber-400 font-mono text-[9px] uppercase font-bold rounded-full tracking-wider">AVITEL / RVT</span>
                <h3 className="text-zinc-900 dark:text-white font-sans font-extrabold text-xl mt-4 leading-tight uppercase">Böyük Dilər Kampaniyası</h3>
                <p className="text-zinc-650 dark:text-gray-400 text-xs font-sans mt-2 leading-relaxed">
                  Quraşdırıcı dilərlərə xüsusi 15%-dək əlavə endirimlər, sürətli servis və yerindəcə birbaşa rəsmi texniki zəmanət.
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-zinc-100 dark:border-gray-900">
                <span className="text-amber-600 dark:text-amber-400 font-mono text-xs font-bold">-15% XÜSUSİ ENDİRİM</span>
                <span className="text-zinc-800 dark:text-zinc-300 font-bold text-sm uppercase tracking-wider font-sans cursor-pointer flex items-center gap-1 group-hover:translate-x-1 transition-transform" onClick={() => setCurrentView('contact')}>Əlaqə <ArrowRight className="w-4 h-4 text-amber-500" /></span>
              </div>
            </div>

            {/* Poster 4: TP-Link */}
            <div className="relative group overflow-hidden rounded-3xl border border-zinc-200 dark:border-gray-850 bg-white dark:bg-[#080a10] flex flex-col h-[320px] justify-between p-8 transition-all hover:border-teal-500/30 md:col-span-2 lg:col-span-3 shadow-sm">
              <div className="absolute inset-0 bg-radial-gradient(ellipse_at_top_right,rgba(20,184,166,0.1),transparent_70%) pointer-events-none" />
              <div className="max-w-xl">
                <span className="px-3 py-1 bg-teal-600/10 border border-teal-500/20 text-teal-600 dark:text-teal-500 font-mono text-[9px] uppercase font-bold rounded-full tracking-wider">TP-LINK TAPO / VIGI</span>
                <h3 className="text-zinc-900 dark:text-white font-sans font-extrabold text-2xl mt-4 leading-tight uppercase">Mükəmməl Kabelsiz Smart İnteqrasiya</h3>
                <p className="text-zinc-650 dark:text-gray-400 text-xs sm:text-sm font-sans mt-2 leading-relaxed">
                  Heç bir kabel və ya quraşdırıcı ehtiyacı olmadan, saniyələr ərzində qoşulub işləyən bulud yaddaşlı, hərəkətli, ikitərəfli səs əlaqəli wifi kameralar. Evlər, bağlar və ofislər üçün mükəmməldir.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-6 border-t border-zinc-100 dark:border-gray-900 mt-6">
                <span className="text-zinc-455 dark:text-gray-500 font-mono text-xs">Self-Install Smart Cameras</span>
                <span className="text-zinc-800 dark:text-zinc-300 font-bold text-sm uppercase tracking-wider font-sans cursor-pointer flex items-center gap-1 group-hover:translate-x-1 transition-transform" onClick={() => setCurrentView('products')}>İndi Sifariş Et <ArrowRight className="w-4 h-4 text-amber-500" /></span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. QUICK CONTACT CTA */}
      <section className="py-20 px-4 bg-gradient-to-b from-transparent to-zinc-50 dark:to-[#05070a] relative z-10 border-t border-zinc-200 dark:border-gray-950 transition-colors duration-300">
        <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-gray-800/80 rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl dark:shadow-2xl relative overflow-hidden">
          {/* Subtle glowing mesh */}
          <div className="absolute inset-0 bg-radial-gradient(ellipse_at_center,rgba(245,158,11,0.03),transparent_70%) pointer-events-none" />

          <h2 className="font-sans font-extrabold text-2xl sm:text-3xl text-zinc-900 dark:text-white uppercase leading-tight">
            {t('contactCTA')}
          </h2>
          <p className="text-zinc-600 dark:text-gray-400 text-sm font-sans max-w-xl mx-auto">
            Hər hansı layihə və ya toplu alım tələbləriniz üçün bizə müraciət edin. Peşəkar mühəndislərimiz sizə ən optimal həlli və qiymət təklifini hazırlayacaqlar.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <a
              href="tel:0776117780"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-900 dark:hover:bg-zinc-850 border border-zinc-800 rounded-xl font-sans font-bold text-sm transition-all shadow-md"
            >
              <Phone className="w-4 h-4 text-amber-400" />
              <span>Zəng edin: 077 611 77 80</span>
            </a>

            <a
              href="https://wa.me/994776117780"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-6 py-3 bg-green-600 hover:bg-green-500 rounded-xl text-white font-sans font-bold text-sm transition-all shadow-md"
            >
              {/* WhatsApp icon */}
              <svg className="w-4 h-4 fill-current text-white" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.623-1.023-5.086-2.884-6.948C16.59 1.993 14.12 1.01 11.493 1.01c-5.41 0-9.821 4.363-9.824 9.795a9.697 9.697 0 0 0 1.549 5.254L2.17 21.83l5.83-1.51c.361.21.706.395 1.047.534z" />
              </svg>
              <span>{t('getInTouch')}</span>
            </a>
          </div>
        </div>
      </section>

    </div>
  );
};
