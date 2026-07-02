import React from 'react';
import { X, GitCompare, HelpCircle, ShoppingCart } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { Product, UserProfile } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface ComparisonModalProps {
  isOpen: boolean;
  onClose: () => void;
  comparisonList: Product[];
  userProfile: UserProfile | null;
  onRemoveFromComparison: (productId: string) => void;
  onClearComparison: () => void;
  onAddToCart: (product: Product) => void;
}

export const ComparisonModal: React.FC<ComparisonModalProps> = ({
  isOpen,
  onClose,
  comparisonList,
  userProfile,
  onRemoveFromComparison,
  onClearComparison,
  onAddToCart
}) => {
  const { language, t } = useLanguage();

  const isDealer = userProfile?.role === 'dealer' || userProfile?.role === 'admin';

  // Gather all unique specification names across all products compared
  const allSpecs = React.useMemo(() => {
    const specsMap = new Map<string, Record<string, string>>();
    comparisonList.forEach(prod => {
      prod.specifications.forEach(spec => {
        const specName = spec.name.az; // Use AZ name as key for unification
        if (!specsMap.has(specName)) {
          specsMap.set(specName, spec.name);
        }
      });
    });
    return Array.from(specsMap.values());
  }, [comparisonList]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
          {/* Backdrop */}
          <div className="fixed inset-0" onClick={onClose} />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#0c0e14] border border-gray-800 rounded-3xl w-full max-w-5xl max-h-[85vh] overflow-y-auto shadow-2xl relative z-10 p-6 sm:p-8 space-y-6"
            id="comparison-modal-panel"
          >
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-gray-900">
              <div className="flex items-center gap-2">
                <GitCompare className="w-5 h-5 text-amber-500" />
                <h3 className="text-white text-base font-bold uppercase tracking-wider font-sans">
                  {t('comparison')} ({comparisonList.length}/3)
                </h3>
              </div>
              <div className="flex items-center gap-3">
                {comparisonList.length > 0 && (
                  <button
                    onClick={onClearComparison}
                    className="text-xs text-gray-500 hover:text-red-400 font-sans"
                  >
                    {t('clearComparison')}
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-1.5 bg-gray-900 hover:bg-gray-850 border border-gray-800 hover:border-amber-500/30 rounded-lg text-gray-400 hover:text-white"
                >
                  <X className="w-4.5 h-4.5" />
                </button>
              </div>
            </div>

            {/* Comparison Grid Table */}
            {comparisonList.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <HelpCircle className="w-12 h-12 text-gray-600 mx-auto" />
                <p className="text-gray-400 text-sm font-sans">{t('noProductsToCompare')}</p>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Responsive column divider setup */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 items-start divide-y md:divide-y-0 md:divide-x divide-gray-900">
                  
                  {/* Column 1: Labels (Desktop only) */}
                  <div className="hidden md:block space-y-6 text-gray-500 text-xs uppercase tracking-wider font-mono font-bold pt-40">
                    <div className="h-10 flex items-center">Brend</div>
                    <div className="h-10 flex items-center">Kod</div>
                    <div className="h-10 flex items-center">Qiymət</div>
                    <div className="h-10 flex items-center">{t('stockStatus')}</div>
                    {allSpecs.map((s, idx) => (
                      <div key={idx} className="h-12 flex items-center leading-tight line-clamp-2 border-t border-gray-900">
                        {s[language] || s['az']}
                      </div>
                    ))}
                  </div>

                  {/* Columns 2, 3, 4: Products */}
                  {comparisonList.map((prod) => {
                    const price = isDealer ? prod.dealerPrice : prod.retailPrice;
                    return (
                      <div key={prod.id} className="space-y-6 pt-4 relative md:pl-6 first:pl-0">
                        {/* Remove from comparison floating btn */}
                        <button
                          onClick={() => onRemoveFromComparison(prod.id)}
                          className="absolute top-0 right-0 p-1 bg-gray-950 hover:bg-red-500/10 hover:text-red-400 border border-gray-900 rounded-lg text-gray-500 transition-colors cursor-pointer"
                          title="Sil"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>

                        {/* Product Header */}
                        <div className="space-y-3">
                          <img
                            src={prod.images[0]}
                            alt=""
                            className="w-24 h-24 object-cover rounded-xl border border-gray-800 bg-gray-950 mx-auto"
                            referrerPolicy="no-referrer"
                          />
                          <h4 className="text-white text-center font-sans font-bold text-xs sm:text-sm line-clamp-2 min-h-[36px] leading-snug">
                            {prod.name[language] || prod.name['az']}
                          </h4>
                          <button
                            onClick={() => onAddToCart(prod)}
                            className="w-full py-1.5 bg-amber-500 hover:bg-amber-450 text-black font-sans font-bold text-[10px] rounded-lg uppercase"
                          >
                            {t('addToCart')}
                          </button>
                        </div>

                        {/* Attribute Cells (Mobile label supported inline) */}
                        <div className="space-y-4 md:space-y-6">
                          {/* Brand */}
                          <div className="h-10 flex items-center justify-between md:justify-center border-b border-gray-900 md:border-b-0">
                            <span className="md:hidden text-gray-500 text-[10px] font-mono font-bold uppercase">Brend</span>
                            <span className="text-white text-xs font-mono font-bold">{prod.brand}</span>
                          </div>

                          {/* Code */}
                          <div className="h-10 flex items-center justify-between md:justify-center border-b border-gray-900 md:border-b-0">
                            <span className="md:hidden text-gray-500 text-[10px] font-mono font-bold uppercase">Kod</span>
                            <span className="text-gray-300 text-xs font-mono">{prod.code}</span>
                          </div>

                          {/* Price */}
                          <div className="h-10 flex items-center justify-between md:justify-center border-b border-gray-900 md:border-b-0">
                            <span className="md:hidden text-gray-500 text-[10px] font-mono font-bold uppercase">Qiymət</span>
                            <span className="text-amber-500 text-sm font-bold font-mono">{price} AZN</span>
                          </div>

                          {/* Stock */}
                          <div className="h-10 flex items-center justify-between md:justify-center border-b border-gray-900 md:border-b-0">
                            <span className="md:hidden text-gray-500 text-[10px] font-mono font-bold uppercase">{t('stockStatus')}</span>
                            {prod.stock === 0 ? (
                              <span className="text-red-500 text-[10px] font-bold uppercase">{t('outOfStock')}</span>
                            ) : (
                              <span className="text-emerald-400 text-[10px] font-bold uppercase">{t('inStock')}</span>
                            )}
                          </div>

                          {/* Specifications lists */}
                          {allSpecs.map((specLabel, idx) => {
                            // Find corresponding spec on this product
                            const foundSpec = prod.specifications.find(s => s.name.az === specLabel.az);
                            return (
                              <div key={idx} className="h-12 flex items-center justify-between md:justify-center text-xs border-b border-gray-900 md:border-b-0 pt-2 md:pt-0">
                                <span className="md:hidden text-gray-500 text-[10px] font-mono font-bold uppercase mr-4">
                                  {specLabel[language] || specLabel['az']}
                                </span>
                                <span className="text-gray-300 text-right md:text-center leading-tight max-w-[150px] truncate md:whitespace-normal">
                                  {foundSpec ? (foundSpec.value[language] || foundSpec.value['az']) : '-'}
                                </span>
                              </div>
                            );
                          })}
                        </div>

                      </div>
                    );
                  })}

                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
