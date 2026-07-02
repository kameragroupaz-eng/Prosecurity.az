import React from 'react';
import { X, Trash2, ShoppingCart, MessageSquare, Plus, Minus, ArrowRight } from 'lucide-react';
import { useLanguage } from './LanguageContext';
import { CartItem, UserProfile, Order } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { db, doc, setDoc, logActivity } from '../lib/firebase';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  userProfile: UserProfile | null;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  userProfile,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  const { language, t } = useLanguage();

  const isDealer = userProfile?.role === 'dealer' || userProfile?.role === 'admin';

  // Calculate cart total amount
  const subtotal = cartItems.reduce((sum, item) => {
    const price = isDealer ? item.product.dealerPrice : item.product.retailPrice;
    return sum + price * item.quantity;
  }, 0);

  // Generate automated Azerbaijani order message for WhatsApp and save to Firestore
  const handleCheckout = async () => {
    if (cartItems.length === 0) return;

    const orderId = `ord-${Date.now()}`;
    const orderItems = cartItems.map(item => ({
      productId: item.product.id,
      name: item.product.name[language] || item.product.name['az'],
      code: item.product.code,
      price: isDealer ? item.product.dealerPrice : item.product.retailPrice,
      quantity: item.quantity,
      variantSelected: item.variantSelected || undefined
    }));

    const orderData: Order = {
      id: orderId,
      userId: userProfile?.uid || 'guest',
      customerName: userProfile?.fullName || 'Qonaq Sifarişçi',
      customerPhone: userProfile?.phone || 'Telefon qeyd edilməyib',
      customerEmail: userProfile?.email || 'guest@prosecurity.az',
      customerRole: userProfile?.role || 'customer',
      items: orderItems,
      totalAmount: subtotal,
      status: 'pending',
      createdAt: new Date().toISOString(),
      channel: 'whatsapp'
    };

    try {
      await setDoc(doc(db, 'orders', orderId), orderData);
      await logActivity(
        'Sifariş Yaradıldı',
        `${orderData.customerName} tərəfindən yeni sifariş yaradıldı. Sifariş ID: ${orderId}, Məbləğ: ${subtotal} AZN`,
        userProfile?.email || 'guest@prosecurity.az'
      );
    } catch (err) {
      console.error("Error saving order to Firestore:", err);
    }

    let itemsText = '';
    cartItems.forEach((item, index) => {
      const price = isDealer ? item.product.dealerPrice : item.product.retailPrice;
      itemsText += `${index + 1}. Məhsul: ${item.product.name[language] || item.product.name['az']}
   Qiymət: ${price} AZN
   Kod: ${item.product.code}
   Miqdar: ${item.quantity}
   ${item.variantSelected ? `Seçim: ${item.variantSelected}` : ''}
\n`;
    });

    const msg = `Salam. Mən aşağıdakı məhsulu sifariş etmək istəyirəm:

${itemsText}
Ümumi Məbləğ: ${subtotal} AZN
Sifariş Kodu: ${orderId}

Əlaqə saxlayın.`;

    const encodedMsg = encodeURIComponent(msg);
    window.open(`https://wa.me/994776117780?text=${encodedMsg}`, '_blank');
    onClearCart();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
            id="cart-backdrop"
          />

          {/* Sliding Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: 'easeOut' }}
            className="fixed inset-y-0 right-0 w-full max-w-md bg-[#0c0f16] border-l border-gray-850 z-50 flex flex-col justify-between shadow-2xl"
            id="cart-drawer-panel"
          >
            {/* Drawer Header */}
            <div className="p-6 border-b border-gray-900 flex items-center justify-between">
              <div className="flex items-center gap-2 text-white">
                <ShoppingCart className="w-5 h-5 text-amber-500" />
                <span className="font-sans font-extrabold uppercase tracking-wider text-sm">{t('cart')}</span>
                <span className="text-xs text-gray-500 font-mono">({cartItems.length})</span>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 hover:bg-gray-900 border border-transparent hover:border-gray-800 rounded-lg text-gray-400 hover:text-white transition-all cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Cart Items List */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {cartItems.length === 0 ? (
                <div className="text-center py-20 space-y-3">
                  <ShoppingCart className="w-12 h-12 text-gray-600 mx-auto" />
                  <p className="text-gray-400 text-sm font-sans">{t('cartEmpty')}</p>
                </div>
              ) : (
                cartItems.map((item) => {
                  const itemPrice = isDealer ? item.product.dealerPrice : item.product.retailPrice;
                  return (
                    <div
                      key={item.product.id}
                      className="p-3 bg-black/35 border border-gray-900 rounded-xl flex gap-3 relative group overflow-hidden"
                    >
                      <img
                        src={item.product.images[0]}
                        alt=""
                        className="w-16 h-16 object-cover rounded-lg border border-gray-950 bg-gray-950"
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 space-y-1 pr-6">
                        <div className="text-gray-500 text-[9px] font-mono uppercase tracking-wider">{item.product.brand}</div>
                        <h4 className="text-white font-sans font-bold text-xs line-clamp-1 leading-snug">
                          {item.product.name[language] || item.product.name['az']}
                        </h4>
                        {item.variantSelected && (
                          <span className="inline-block px-1.5 py-0.5 bg-amber-500/10 text-amber-400 font-mono text-[9px] rounded uppercase">
                            {item.variantSelected}
                          </span>
                        )}

                        <div className="flex items-center justify-between pt-2">
                          <div className="flex items-center border border-gray-900 rounded bg-gray-950 overflow-hidden scale-90 origin-left">
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="px-2 py-0.5 hover:bg-gray-900 text-gray-400 transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-white text-xs font-mono font-bold">{item.quantity}</span>
                            <button
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="px-2 py-0.5 hover:bg-gray-900 text-gray-400 transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="text-amber-500 font-bold font-mono text-xs">
                            {itemPrice * item.quantity} AZN
                          </div>
                        </div>
                      </div>

                      {/* Remove item button */}
                      <button
                        onClick={() => onRemoveItem(item.product.id)}
                        className="absolute top-3 right-3 text-gray-600 hover:text-red-500 transition-colors"
                        title="Sil"
                      >
                        <Trash2 className="w-4.5 h-4.5" />
                      </button>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-gray-900 bg-black/20 space-y-4">
                <div className="flex justify-between items-baseline">
                  <span className="text-gray-400 text-sm font-sans">{t('subtotal')}</span>
                  <span className="text-amber-500 text-2xl font-black font-mono">{subtotal} AZN</span>
                </div>

                <div className="flex flex-col gap-2 pt-2">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3.5 bg-green-650 hover:bg-green-600 text-white font-sans font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-lg"
                    id="cart-whatsapp-checkout-btn"
                  >
                    <MessageSquare className="w-4.5 h-4.5" />
                    <span>{t('checkoutWhatsApp')}</span>
                  </button>

                  <button
                    onClick={onClearCart}
                    className="w-full py-2 bg-transparent hover:bg-red-500/10 border border-gray-900 hover:border-red-500/20 text-gray-500 hover:text-red-400 font-sans text-[11px] uppercase tracking-wider rounded-xl transition-all"
                  >
                    {t('clearCart')}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
