import { useStore } from '../context/StoreContext';
import { LANGUAGE_LABELS, TRANSLATIONS } from '../i18n/translations';
import { Language } from '../types';

const LANGUAGES: Language[] = ['uz', 'ru', 'en'];

export function Footer() {
  const { lang, setLang, setIsOrdersOpen } = useStore();
  const t = TRANSLATIONS[lang].footer;
  const navT = TRANSLATIONS[lang].nav;

  return (
    <footer id="contact" className="py-12 sm:py-16 bg-[#FAF7F2]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-[#E3D9C8]">
          <div className="md:col-span-5">
            <span className="font-display text-2xl font-bold text-[#1E1915]">Golden Crust</span>
            <p className="mt-3 text-sm text-[#6E6257] max-w-sm leading-relaxed">{t.tagline}</p>

            <div
              role="group"
              aria-label="Footer language selector"
              className="mt-5 inline-flex items-center p-1 bg-[#F2ECE1] rounded-lg border border-[#E3D9C8]"
            >
              {LANGUAGES.map((code) => {
                const active = lang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    onClick={() => setLang(code)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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

          <div className="md:col-span-3">
            <h3 className="font-sans text-xs font-semibold text-[#1E1915]">{t.addressTitle}</h3>
            <p className="mt-2 text-sm text-[#6E6257]">{t.addressValue}</p>
            <h3 className="mt-5 font-sans text-xs font-semibold text-[#1E1915]">{t.hoursTitle}</h3>
            <p className="mt-1.5 font-mono tabular-nums text-sm text-[#6E6257]">{t.hoursValue}</p>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-sans text-xs font-semibold text-[#1E1915]">{t.contactTitle}</h3>
            <p className="mt-2 font-mono tabular-nums text-sm text-[#1E1915]">{t.phoneValue}</p>
            <p className="mt-1 text-sm text-[#6E6257]">{t.emailValue}</p>
            <button
              type="button"
              onClick={() => setIsOrdersOpen(true)}
              className="mt-4 text-sm font-medium text-[#A85D1E] hover:underline cursor-pointer"
            >
              {navT.orders}
            </button>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-[#6E6257]">
          <p>{t.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
