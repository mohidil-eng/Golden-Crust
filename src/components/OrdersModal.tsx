import { useEffect } from 'react';
import { CheckCircle2, Receipt, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatUZS, TRANSLATIONS } from '../i18n/translations';

export function OrdersModal() {
  const {
    lang,
    orders,
    isOrdersOpen,
    setIsOrdersOpen,
    latestOrderNumber,
    clearLatestOrderBanner,
  } = useStore();
  const t = TRANSLATIONS[lang].orders;
  const craftT = TRANSLATIONS[lang].craft;
  const cartT = TRANSLATIONS[lang].cart;

  useEffect(() => {
    if (!isOrdersOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        clearLatestOrderBanner();
        setIsOrdersOpen(false);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOrdersOpen, setIsOrdersOpen, clearLatestOrderBanner]);

  if (!isOrdersOpen) return null;

  const handleClose = () => {
    clearLatestOrderBanner();
    setIsOrdersOpen(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1915]/50 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={handleClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="orders-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-[#FAF7F2] border border-[#E3D9C8] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E3D9C8] flex items-center justify-between gap-4">
          <h2 id="orders-modal-title" className="font-display text-2xl font-semibold text-[#1E1915]">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close orders"
            className="w-10 h-10 rounded-lg border border-[#E3D9C8] flex items-center justify-center text-[#6E6257] hover:text-[#1E1915] hover:bg-[#F2ECE1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[75vh] overflow-y-auto space-y-5">
          {latestOrderNumber && (
            <div className="p-4 rounded-xl bg-[#F2ECE1] border border-[#A85D1E]/40 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-[#A85D1E] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-sm font-semibold text-[#1E1915]">
                  {t.confirmedBanner} ·{' '}
                  <span className="font-mono tabular-nums">#{latestOrderNumber}</span>
                </p>
                <p className="mt-1 text-xs text-[#6E6257]">{t.confirmedDesc}</p>
              </div>
            </div>
          )}

          {orders.length === 0 ? (
            <div className="py-12 text-center">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F2ECE1] border border-[#E3D9C8] flex items-center justify-center text-[#A85D1E]">
                <Receipt className="w-5 h-5" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-[#1E1915]">
                {t.emptyTitle}
              </h3>
              <p className="mt-2 text-sm text-[#6E6257] max-w-xs mx-auto">{t.emptyDesc}</p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-6 px-5 py-2.5 min-h-[42px] rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-medium transition-colors cursor-pointer"
              >
                {t.continueShopping}
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => {
                const win = craftT.windows[order.bakeWindow];
                const dateFormatted = new Date(order.createdAtISO).toLocaleString(
                  lang === 'ru' ? 'ru-RU' : lang === 'en' ? 'en-US' : 'uz-UZ',
                  { dateStyle: 'medium', timeStyle: 'short' }
                );

                return (
                  <article
                    key={order.orderNumber}
                    className="p-5 rounded-xl bg-[#FFFDF9] border border-[#E3D9C8] space-y-3"
                  >
                    <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E3D9C8]">
                      <div>
                        <span className="font-mono tabular-nums text-sm font-semibold text-[#A85D1E]">
                          #{order.orderNumber}
                        </span>
                        <span className="mx-2 text-[#6E6257]" aria-hidden="true">
                          ·
                        </span>
                        <span className="text-xs text-[#6E6257]">{dateFormatted}</span>
                      </div>
                      <span className="font-mono tabular-nums text-base font-semibold text-[#1E1915]">
                        {formatUZS(order.total, lang)}
                      </span>
                    </div>

                    <div className="text-xs text-[#6E6257] space-y-1">
                      <p className="text-[#1E1915] font-medium">
                        {order.customerName} ·{' '}
                        <span className="font-mono tabular-nums">{order.customerPhone}</span>
                      </p>
                      <p>
                        {order.fulfillmentMethod === 'delivery'
                          ? `${t.fulfillmentDelivery}: ${order.deliveryAddress}`
                          : t.fulfillmentPickup}
                      </p>
                      <p>
                        {win.title} (<span className="font-mono tabular-nums">{win.time}</span>) ·{' '}
                        {order.paymentMethod === 'cash' ? t.paymentCash : t.paymentCard}
                      </p>
                    </div>

                    <ul className="pt-2 border-t border-[#E3D9C8] space-y-1.5 text-sm">
                      {order.items.map((item, idx) => (
                        <li
                          key={`${order.orderNumber}-${idx}`}
                          className="flex items-center justify-between gap-4"
                        >
                          <span className="text-[#1E1915]">
                            <span className="font-mono tabular-nums text-xs text-[#6E6257] mr-2">
                              {item.quantity}x
                            </span>
                            {item.productName[lang]}{' '}
                            <span className="text-xs text-[#6E6257]">
                              ({item.variantLabel[lang]})
                            </span>
                          </span>
                          <span className="font-mono tabular-nums text-xs font-medium text-[#1E1915] shrink-0">
                            {formatUZS(item.unitPrice * item.quantity, lang)}
                          </span>
                        </li>
                      ))}
                      {order.deliveryFee > 0 && (
                        <li className="flex items-center justify-between gap-4 text-xs text-[#6E6257]">
                          <span>{cartT.deliveryLabel}</span>
                          <span className="font-mono tabular-nums">
                            {formatUZS(order.deliveryFee, lang)}
                          </span>
                        </li>
                      )}
                    </ul>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
