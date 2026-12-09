import { useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { TRANSLATIONS } from '../i18n/translations';

export function Navbar() {
  const { lang, cartCount, setIsCartOpen, setIsOrdersOpen } = useStore();
  const t = TRANSLATIONS[lang].nav;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-sm border-b border-[#E3D9C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1E1915] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] rounded-sm"
        >
          Golden Crust
        </a>

        {/* Zone 2: Concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#6E6257]">
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('catalog');
            }}
            className="hover:text-[#1E1915] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] rounded-sm"
          >
            {t.catalog}
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('craft');
            }}
            className="hover:text-[#1E1915] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] rounded-sm"
          >
            {t.craft}
          </a>
          <button
            type="button"
            onClick={() => setIsOrdersOpen(true)}
            className="hover:text-[#1E1915] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] rounded-sm"
          >
            {t.orders}
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="hover:text-[#1E1915] transition-colors whitespace-nowrap shrink-0 underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] rounded-sm"
          >
            {t.contact}
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsCartOpen(true)}
            className="inline-flex items-center gap-2.5 px-4 py-2.5 min-h-[40px] rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FAF7F2]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>{t.bag}</span>
            <span className="font-mono tabular-nums text-xs px-1.5 py-0.5 rounded bg-[#FAF7F2]/20">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#E3D9C8] text-[#1E1915] hover:bg-[#F2ECE1] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E3D9C8] bg-[#FAF7F2] px-4 py-3 flex flex-col gap-1">
          <a
            href="#catalog"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('catalog');
            }}
            className="py-2.5 px-2 text-sm font-medium text-[#1E1915] rounded-md hover:bg-[#F2ECE1]"
          >
            {t.catalog}
          </a>
          <a
            href="#craft"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('craft');
            }}
            className="py-2.5 px-2 text-sm font-medium text-[#1E1915] rounded-md hover:bg-[#F2ECE1]"
          >
            {t.craft}
          </a>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              setIsOrdersOpen(true);
            }}
            className="py-2.5 px-2 text-left text-sm font-medium text-[#1E1915] rounded-md hover:bg-[#F2ECE1] cursor-pointer"
          >
            {t.orders}
          </button>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('contact');
            }}
            className="py-2.5 px-2 text-sm font-medium text-[#1E1915] rounded-md hover:bg-[#F2ECE1]"
          >
            {t.contact}
          </a>
        </div>
      )}
    </header>
  );
}
