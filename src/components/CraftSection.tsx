import { useStore } from '../context/StoreContext';
import { TRANSLATIONS } from '../i18n/translations';
import { BakeWindowKey } from '../types';

const WINDOWS: BakeWindowKey[] = ['morning', 'midday', 'evening'];

export function CraftSection() {
  const { lang } = useStore();
  const t = TRANSLATIONS[lang].craft;

  return (
    <section id="craft" className="py-14 sm:py-20 border-b border-[#E3D9C8] bg-[#F2ECE1]/50">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915] tracking-tight">
            {t.heading}
          </h2>
          <p className="mt-3 text-base text-[#6E6257] leading-relaxed">{t.subheading}</p>
        </div>

        {/* 3-Step Craft Method with clean editorial numbering */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {t.steps.map((step) => (
            <div
              key={step.index}
              className="p-6 rounded-xl bg-[#FFFDF9] border border-[#E3D9C8]"
            >
              <span className="font-mono tabular-nums text-sm font-semibold text-[#A85D1E]">
                {step.index}
              </span>
              <h3 className="mt-2 font-display text-xl font-semibold text-[#1E1915]">
                {step.title}
              </h3>
              <p className="mt-2.5 text-sm text-[#6E6257] leading-relaxed">{step.body}</p>
            </div>
          ))}
        </div>

        {/* Daily Oven & Delivery Windows */}
        <div className="mt-12 pt-10 border-t border-[#E3D9C8]">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <h3 className="font-display text-2xl font-semibold text-[#1E1915]">
                {t.scheduleHeading}
              </h3>
              <p className="mt-1.5 text-sm text-[#6E6257] max-w-xl">{t.scheduleDesc}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-5">
            {WINDOWS.map((key) => {
              const win = t.windows[key];
              return (
                <div
                  key={key}
                  className="p-5 rounded-xl bg-[#FAF7F2] border border-[#E3D9C8] flex flex-col justify-between gap-2"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="font-semibold text-sm text-[#1E1915]">{win.title}</span>
                    <span className="font-mono tabular-nums text-sm font-semibold text-[#A85D1E]">
                      {win.time}
                    </span>
                  </div>
                  <p className="text-sm text-[#6E6257]">{win.batches}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
