import { useEffect } from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { FREE_DELIVERY_THRESHOLD_UZS, PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatUZS, TRANSLATIONS } from '../i18n/translations';
import { BreadMedia } from './BreadMedia';

export function CartDrawer() {
  const {
    lang,
    cart,
    isCartOpen,
    setIsCartOpen,
    setIsCheckoutOpen,
    updateQuantity,
    removeFromCart,
    subtotal,
    deliveryFee,
    total,
  } = useStore();
  const t = TRANSLATIONS[lang].cart;

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  if (!isCartOpen) return null;

  const remainingForFreeDelivery = Math.max(0, FREE_DELIVERY_THRESHOLD_UZS - subtotal);
  const progressPct = Math.min(100, Math.round((subtotal / FREE_DELIVERY_THRESHOLD_UZS) * 100));

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1915]/45 backdrop-blur-[2px] flex justify-end"
      onClick={() => setIsCartOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <aside
        className="w-full max-w-md bg-[#FAF7F2] h-full border-l border-[#E3D9C8] flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E3D9C8] flex items-center justify-between gap-4">
          <h2 id="cart-drawer-title" className="font-display text-2xl font-semibold text-[#1E1915]">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={() => setIsCartOpen(false)}
            aria-label="Close bag"
            className="w-10 h-10 rounded-lg border border-[#E3D9C8] flex items-center justify-center text-[#6E6257] hover:text-[#1E1915] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
            <div className="w-14 h-14 rounded-full bg-[#F2ECE1] border border-[#E3D9C8] flex items-center justify-center text-[#A85D1E]">
              <ShoppingBag className="w-6 h-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-[#1E1915]">
              {t.emptyTitle}
            </h3>
            <p className="mt-2 text-sm text-[#6E6257] max-w-xs">{t.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                setIsCartOpen(false);
                document.getElementById('catalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="mt-6 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-medium transition-colors cursor-pointer"
            >
              {t.browseAction}
            </button>
          </div>
        ) : (
          <>
            {/* Free delivery threshold */}
            <div className="px-6 py-3.5 bg-[#F2ECE1] border-b border-[#E3D9C8]">
              <p className="text-xs font-medium text-[#1E1915]">
                {remainingForFreeDelivery === 0
                  ? t.freeDeliveryUnlocked
                  : t.freeDeliveryRemaining.replace(
                      '{amount}',
                      formatUZS(remainingForFreeDelivery, lang)
                    )}
              </p>
              <div className="mt-2 h-1.5 w-full rounded-full bg-[#E3D9C8] overflow-hidden">
                <div
                  className="h-full bg-[#A85D1E] transition-all duration-300"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4 divide-y divide-[#E3D9C8]">
              {cart.map((item) => {
                const product = PRODUCTS.find((p) => p.id === item.productId);
                const variant = product?.variants.find((v) => v.key === item.variantKey);
                if (!product || !variant) return null;

                return (
                  <div
                    key={`${item.productId}-${item.variantKey}`}
                    className="py-4 flex items-start gap-4"
                  >
                    <div className="w-20 h-16 rounded-lg overflow-hidden border border-[#E3D9C8] shrink-0">
                      <BreadMedia
                        imagePath={product.imagePath}
                        customArtwork={product.customArtwork}
                        alt={product.name[lang]}
                        className="w-full h-full"
                      />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-base font-semibold text-[#1E1915] truncate">
                          {product.name[lang]}
                        </h3>
                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.variantKey)}
                          aria-label={t.remove}
                          className="p-1 text-[#6E6257] hover:text-[#1E1915] transition-colors cursor-pointer shrink-0"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>

                      <p className="mt-0.5 text-xs text-[#6E6257]">
                        {variant.label[lang]} ·{' '}
                        <span className="font-mono tabular-nums">{variant.weightGrams} g</span>
                      </p>

                      <div className="mt-3 flex items-center justify-between gap-2">
                        <div className="inline-flex items-center border border-[#E3D9C8] rounded-md bg-[#FFFDF9]">
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.variantKey, -1)}
                            aria-label="Decrease item quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#1E1915] hover:bg-[#F2ECE1] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-8 text-center font-mono tabular-nums text-xs font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(item.productId, item.variantKey, 1)}
                            aria-label="Increase item quantity"
                            className="w-8 h-8 flex items-center justify-center text-[#1E1915] hover:bg-[#F2ECE1] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <span className="font-mono tabular-nums text-sm font-semibold text-[#1E1915]">
                          {formatUZS(variant.priceUZS * item.quantity, lang)}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Footer Totals & Checkout CTA */}
            <div className="p-6 bg-[#F2ECE1] border-t border-[#E3D9C8] space-y-3">
              <div className="flex items-center justify-between text-sm text-[#6E6257]">
                <span>{t.subtotal}</span>
                <span className="font-mono tabular-nums text-[#1E1915]">
                  {formatUZS(subtotal, lang)}
                </span>
              </div>
              <div className="flex items-center justify-between text-sm text-[#6E6257]">
                <span>{t.deliveryLabel}</span>
                <span className="font-mono tabular-nums text-[#1E1915]">
                  {deliveryFee === 0 ? t.freeLabel : formatUZS(deliveryFee, lang)}
                </span>
              </div>
              <div className="pt-3 border-t border-[#E3D9C8] flex items-center justify-between">
                <span className="font-semibold text-base text-[#1E1915]">{t.total}</span>
                <span className="font-mono tabular-nums text-lg font-semibold text-[#1E1915]">
                  {formatUZS(total, lang)}
                </span>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsCartOpen(false);
                  setIsCheckoutOpen(true);
                }}
                className="mt-2 w-full min-h-[44px] px-6 py-3 rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E]"
              >
                {t.proceedCheckout}
              </button>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
