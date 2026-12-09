import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/products';
import { useStore } from '../context/StoreContext';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types';
import { BreadMedia } from './BreadMedia';

const LANGUAGES: Language[] = ['uz', 'ru', 'en'];

export function Hero() {
  const { lang, setLang } = useStore();
  const t = TRANSLATIONS[lang].hero;

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16 border-b border-[#E3D9C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        {/* Sub-header Utility Strip: Regional eyebrow & Trilingual Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-8 border-b border-[#E3D9C8]">
          <p className="text-sm text-[#6E6257] font-medium">{t.eyebrow}</p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center p-1 bg-[#F2ECE1] rounded-lg border border-[#E3D9C8]"
          >
            {LANGUAGES.map((code) => {
              const active = lang === code;
              return (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] ${
                    active
                      ? 'bg-[#FFFDF9] text-[#1E1915] shadow-xs'
                      : 'text-[#6E6257] hover:text-[#1E1915]'
                  }`}
                >
                  {LANGUAGE_LABELS[code]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center py-2">
            <h1
              className="font-display font-semibold tracking-tight text-[#1E1915] leading-[1.12] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.5rem)' }}
            >
              {t.headline}
            </h1>

            <p className="mt-5 text-base sm:text-lg text-[#6E6257] leading-relaxed max-w-[54ch]">
              {t.lead}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollTo('catalog')}
                className="inline-flex items-center gap-2.5 px-6 py-3 min-h-[44px] rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('craft')}
                className="inline-flex items-center px-5 py-3 min-h-[44px] rounded-lg border border-[#E3D9C8] bg-[#FFFDF9] hover:bg-[#F2ECE1] text-[#1E1915] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E]"
              >
                {t.ctaSecondary}
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] lg:aspect-auto lg:h-full min-h-[280px] rounded-xl overflow-hidden border border-[#E3D9C8]">
              <BreadMedia
                imagePath={HERO_IMAGE_PATH}
                alt="Golden Crust freshly baked sourdough loaves on oak bakery table"
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Craft Metric Strip below Hero Split */}
        <div className="mt-10 pt-8 border-t border-[#E3D9C8] grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="text-xs text-[#6E6257]">{t.statFermentLabel}</p>
            <p className="mt-1 font-mono tabular-nums text-base sm:text-lg font-semibold text-[#1E1915]">
              {t.statFermentValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6E6257]">{t.statFlourLabel}</p>
            <p className="mt-1 font-display text-base sm:text-lg font-semibold text-[#1E1915]">
              {t.statFlourValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6E6257]">{t.statBakeLabel}</p>
            <p className="mt-1 font-mono tabular-nums text-base sm:text-lg font-semibold text-[#1E1915]">
              {t.statBakeValue}
            </p>
          </div>
          <div>
            <p className="text-xs text-[#6E6257]">{t.statYeastLabel}</p>
            <p className="mt-1 font-mono tabular-nums text-base sm:text-lg font-semibold text-[#1E1915]">
              {t.statYeastValue}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
