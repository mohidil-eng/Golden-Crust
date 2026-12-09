import { useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatUZS, TRANSLATIONS } from '../i18n/translations';
import { BreadVariantKey } from '../types';
import { BreadMedia } from './BreadMedia';

export function ProductModal() {
  const { lang, selectedProduct, setSelectedProduct, addToCart, setIsCartOpen } = useStore();
  const t = TRANSLATIONS[lang].pdp;

  const [variantKey, setVariantKey] = useState<BreadVariantKey>('whole');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (selectedProduct) {
      setVariantKey(selectedProduct.variants[0]?.key ?? 'whole');
      setQuantity(1);
    }
  }, [selectedProduct]);

  useEffect(() => {
    if (!selectedProduct) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProduct(null);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedProduct, setSelectedProduct]);

  if (!selectedProduct) return null;

  const activeVariant =
    selectedProduct.variants.find((v) => v.key === variantKey) ?? selectedProduct.variants[0];

  const handleAdd = () => {
    addToCart(selectedProduct.id, activeVariant.key, quantity);
    setSelectedProduct(null);
    setIsCartOpen(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1E1915]/50 backdrop-blur-[2px] flex items-center justify-center p-4 overflow-y-auto"
      onClick={() => setSelectedProduct(null)}
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
    >
      <div
        className="w-full max-w-4xl bg-[#FAF7F2] border border-[#E3D9C8] rounded-2xl overflow-hidden shadow-2xl my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Visual & Craft Specs */}
          <div className="md:col-span-6 bg-[#F2ECE1] p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#E3D9C8]">
            <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[#E3D9C8]">
              <BreadMedia
                imagePath={selectedProduct.imagePath}
                customArtwork={selectedProduct.customArtwork}
                alt={selectedProduct.name[lang]}
                className="w-full h-full"
              />
            </div>

            <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#E3D9C8] text-sm">
              <div>
                <dt className="text-xs text-[#6E6257]">{t.fermentation}</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-semibold text-[#1E1915]">
                  {selectedProduct.fermentationHours} {t.hoursUnit}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6E6257]">{t.hydration}</dt>
                <dd className="mt-0.5 font-mono tabular-nums font-semibold text-[#1E1915]">
                  {selectedProduct.hydrationPercent}%
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6E6257]">{t.flour}</dt>
                <dd className="mt-0.5 font-medium text-[#1E1915]">
                  {selectedProduct.flourOrigin[lang]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#6E6257]">{t.bakeTime}</dt>
                <dd className="mt-0.5 font-medium text-[#1E1915]">
                  {selectedProduct.bakeShift[lang]}
                </dd>
              </div>
            </dl>
          </div>

          {/* Right: Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-[#6E6257]">
                    {selectedProduct.subtitle[lang]}
                  </p>
                  <h2
                    id="pdp-title"
                    className="mt-1 font-display text-2xl sm:text-3xl font-semibold text-[#1E1915] leading-tight"
                  >
                    {selectedProduct.name[lang]}
                  </h2>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  aria-label={t.close}
                  className="w-10 h-10 rounded-lg border border-[#E3D9C8] flex items-center justify-center text-[#6E6257] hover:text-[#1E1915] hover:bg-[#F2ECE1] transition-colors shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="mt-4 text-sm text-[#1E1915] leading-relaxed">
                {selectedProduct.description[lang]}
              </p>
              <p className="mt-2 text-sm text-[#6E6257] leading-relaxed">
                {selectedProduct.story[lang]}
              </p>

              {/* Format / Variant Selector */}
              <div className="mt-6">
                <p className="text-xs font-semibold text-[#1E1915] mb-2.5">{t.selectFormat}</p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {selectedProduct.variants.map((variant) => {
                    const active = variant.key === activeVariant.key;
                    return (
                      <button
                        key={variant.key}
                        type="button"
                        onClick={() => setVariantKey(variant.key)}
                        className={`p-3 rounded-lg border text-left transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] ${
                          active
                            ? 'bg-[#FFFDF9] border-[#A85D1E] ring-1 ring-[#A85D1E]'
                            : 'bg-[#F2ECE1]/60 border-[#E3D9C8] hover:bg-[#F2ECE1]'
                        }`}
                      >
                        <span className="block text-xs font-semibold text-[#1E1915]">
                          {variant.label[lang]}
                        </span>
                        <span className="mt-0.5 block font-mono tabular-nums text-[11px] text-[#6E6257]">
                          {variant.weightGrams} g · {formatUZS(variant.priceUZS, lang)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Ingredients */}
              <div className="mt-6 pt-5 border-t border-[#E3D9C8]">
                <p className="text-xs font-semibold text-[#1E1915] mb-2">{t.ingredientsTitle}</p>
                <p className="text-sm text-[#6E6257] leading-relaxed">
                  {selectedProduct.ingredients[lang].join(' · ')}
                </p>
              </div>
            </div>

            {/* Bottom Quantity + Primary CTA */}
            <div className="mt-8 pt-5 border-t border-[#E3D9C8] flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center border border-[#E3D9C8] rounded-lg bg-[#FFFDF9]">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-11 flex items-center justify-center text-[#1E1915] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-mono tabular-nums text-sm font-semibold text-[#1E1915]">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-11 flex items-center justify-center text-[#1E1915] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 min-h-[44px] px-6 py-3 rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-semibold transition-colors flex items-center justify-center gap-3 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E]"
              >
                <span>{t.addToBag}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums">
                  {formatUZS(activeVariant.priceUZS * quantity, lang)}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
