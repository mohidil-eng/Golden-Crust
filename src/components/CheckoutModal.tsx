import { FormEvent, useEffect, useState } from 'react';
import { AlertCircle, ArrowLeft, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatUZS, TRANSLATIONS } from '../i18n/translations';
import { BakeWindowKey, FulfillmentMethod, PaymentMethod } from '../types';

const BAKE_WINDOWS: BakeWindowKey[] = ['morning', 'midday', 'evening'];

export function CheckoutModal() {
  const {
    lang,
    isCheckoutOpen,
    setIsCheckoutOpen,
    setIsCartOpen,
    subtotal,
    deliveryFee,
    total,
    placeOrder,
  } = useStore();

  const t = TRANSLATIONS[lang].checkout;
  const craftT = TRANSLATIONS[lang].craft;
  const cartT = TRANSLATIONS[lang].cart;

  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [fulfillmentMethod, setFulfillmentMethod] = useState<FulfillmentMethod>('delivery');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [bakeWindow, setBakeWindow] = useState<BakeWindowKey>('morning');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [notes, setNotes] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});

  useEffect(() => {
    if (!isCheckoutOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCheckoutOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCheckoutOpen, setIsCheckoutOpen]);

  if (!isCheckoutOpen) return null;

  const finalDeliveryFee = fulfillmentMethod === 'pickup' ? 0 : deliveryFee;
  const finalTotal = subtotal + finalDeliveryFee;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; address?: string } = {};

    if (!customerName.trim()) {
      nextErrors.name = t.errors.nameRequired;
    }

    const digitsOnly = customerPhone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = t.errors.phoneInvalid;
    }

    if (fulfillmentMethod === 'delivery' && !deliveryAddress.trim()) {
      nextErrors.address = t.errors.addressRequired;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    placeOrder({
      customerName,
      customerPhone,
      fulfillmentMethod,
      deliveryAddress,
      bakeWindow,
      paymentMethod,
      notes,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1915]/50 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setIsCheckoutOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div
        className="w-full max-w-2xl bg-[#FAF7F2] border border-[#E3D9C8] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-5 border-b border-[#E3D9C8] flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setIsCheckoutOpen(false);
                setIsCartOpen(true);
              }}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6E6257] hover:text-[#1E1915] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.backToCart}</span>
            </button>
          </div>
          <h2 id="checkout-modal-title" className="font-display text-2xl font-semibold text-[#1E1915]">
            {t.title}
          </h2>
          <button
            type="button"
            onClick={() => setIsCheckoutOpen(false)}
            aria-label="Close checkout"
            className="w-10 h-10 rounded-lg border border-[#E3D9C8] flex items-center justify-center text-[#6E6257] hover:text-[#1E1915] hover:bg-[#F2ECE1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="checkout-name" className="block text-xs font-semibold text-[#1E1915] mb-1.5">
                {t.customerName}
              </label>
              <input
                id="checkout-name"
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder={t.customerNamePlaceholder}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#FFFDF9] border border-[#E3D9C8] text-sm text-[#1E1915] focus:outline-none focus:ring-2 focus:ring-[#A85D1E]"
              />
              {errors.name && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.name}</span>
                </p>
              )}
            </div>

            <div>
              <label htmlFor="checkout-phone" className="block text-xs font-semibold text-[#1E1915] mb-1.5">
                {t.customerPhone}
              </label>
              <input
                id="checkout-phone"
                type="tel"
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                placeholder={t.customerPhonePlaceholder}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#FFFDF9] border border-[#E3D9C8] text-sm font-mono tabular-nums text-[#1E1915] focus:outline-none focus:ring-2 focus:ring-[#A85D1E]"
              />
              {errors.phone && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.phone}</span>
                </p>
              )}
            </div>
          </div>

          {/* Fulfillment Method */}
          <div>
            <p className="text-xs font-semibold text-[#1E1915] mb-2">{t.fulfillmentLabel}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['delivery', 'pickup'] as FulfillmentMethod[]).map((method) => {
                const active = fulfillmentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setFulfillmentMethod(method)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFFDF9] border-[#A85D1E] ring-1 ring-[#A85D1E] text-[#1E1915]'
                        : 'bg-[#F2ECE1]/60 border-[#E3D9C8] text-[#6E6257] hover:text-[#1E1915]'
                    }`}
                  >
                    {method === 'delivery' ? t.deliveryOption : t.pickupOption}
                  </button>
                );
              })}
            </div>
          </div>

          {fulfillmentMethod === 'delivery' ? (
            <div>
              <label htmlFor="checkout-address" className="block text-xs font-semibold text-[#1E1915] mb-1.5">
                {t.deliveryAddress}
              </label>
              <input
                id="checkout-address"
                type="text"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                placeholder={t.deliveryAddressPlaceholder}
                className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#FFFDF9] border border-[#E3D9C8] text-sm text-[#1E1915] focus:outline-none focus:ring-2 focus:ring-[#A85D1E]"
              />
              {errors.address && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-red-700 font-medium">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.address}</span>
                </p>
              )}
            </div>
          ) : (
            <div className="p-3.5 rounded-lg bg-[#F2ECE1] border border-[#E3D9C8] text-xs text-[#1E1915]">
              {t.pickupAddressNote}
            </div>
          )}

          {/* Bake Window */}
          <div>
            <p className="text-xs font-semibold text-[#1E1915] mb-2">{t.bakeWindowLabel}</p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {BAKE_WINDOWS.map((winKey) => {
                const win = craftT.windows[winKey];
                const active = bakeWindow === winKey;
                return (
                  <button
                    key={winKey}
                    type="button"
                    onClick={() => setBakeWindow(winKey)}
                    className={`p-3 rounded-lg border text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFFDF9] border-[#A85D1E] ring-1 ring-[#A85D1E]'
                        : 'bg-[#F2ECE1]/60 border-[#E3D9C8] hover:bg-[#F2ECE1]'
                    }`}
                  >
                    <span className="block text-xs font-semibold text-[#1E1915]">{win.title}</span>
                    <span className="mt-0.5 block font-mono tabular-nums text-xs text-[#A85D1E]">
                      {win.time}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <p className="text-xs font-semibold text-[#1E1915] mb-2">{t.paymentLabel}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {(['cash', 'card_on_delivery'] as PaymentMethod[]).map((method) => {
                const active = paymentMethod === method;
                return (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`px-4 py-3 rounded-lg border text-sm font-medium text-left transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#FFFDF9] border-[#A85D1E] ring-1 ring-[#A85D1E] text-[#1E1915]'
                        : 'bg-[#F2ECE1]/60 border-[#E3D9C8] text-[#6E6257] hover:text-[#1E1915]'
                    }`}
                  >
                    {method === 'cash' ? t.cashOption : t.cardOption}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label htmlFor="checkout-notes" className="block text-xs font-semibold text-[#1E1915] mb-1.5">
              {t.notesLabel}
            </label>
            <input
              id="checkout-notes"
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t.notesPlaceholder}
              className="w-full min-h-[42px] px-3.5 py-2 rounded-lg bg-[#FFFDF9] border border-[#E3D9C8] text-sm text-[#1E1915] focus:outline-none focus:ring-2 focus:ring-[#A85D1E]"
            />
          </div>

          {/* Summary & Confirm */}
          <div className="p-4 rounded-xl bg-[#F2ECE1] border border-[#E3D9C8] space-y-2">
            <div className="flex items-center justify-between text-xs text-[#6E6257]">
              <span>{cartT.subtotal}</span>
              <span className="font-mono tabular-nums text-[#1E1915]">
                {formatUZS(subtotal, lang)}
              </span>
            </div>
            <div className="flex items-center justify-between text-xs text-[#6E6257]">
              <span>{cartT.deliveryLabel}</span>
              <span className="font-mono tabular-nums text-[#1E1915]">
                {finalDeliveryFee === 0 ? cartT.freeLabel : formatUZS(finalDeliveryFee, lang)}
              </span>
            </div>
            <div className="pt-2 border-t border-[#E3D9C8] flex items-center justify-between">
              <span className="text-sm font-semibold text-[#1E1915]">{cartT.total}</span>
              <span className="font-mono tabular-nums text-base font-semibold text-[#1E1915]">
                {formatUZS(finalTotal, lang)}
              </span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] px-6 py-3 rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E]"
          >
            {t.submitOrder} · {formatUZS(finalTotal, lang)}
          </button>
        </form>
      </div>
    </div>
  );
}
