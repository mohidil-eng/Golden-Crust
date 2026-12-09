import { useMemo, useState } from 'react';
import { Check, Plus, Search, X } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { useStore } from '../context/StoreContext';
import { formatUZS, TRANSLATIONS } from '../i18n/translations';
import { BreadCategory, BreadProduct } from '../types';
import { BreadMedia } from './BreadMedia';

const CATEGORIES: BreadCategory[] = ['all', 'classic', 'seeded', 'specialty', 'bundles'];

function ProductCard({ product }: { product: BreadProduct }) {
  const { lang, addToCart, setSelectedProduct } = useStore();
  const t = TRANSLATIONS[lang].catalog;
  const [justAdded, setJustAdded] = useState(false);

  const defaultVariant = product.variants[0];

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product.id, defaultVariant.key, 1);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article
      onClick={() => setSelectedProduct(product)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setSelectedProduct(product);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`${product.name[lang]} — ${t.viewDetails}`}
      className="group flex flex-col bg-[#FFFDF9] border border-[#E3D9C8] rounded-xl overflow-hidden transition-transform duration-150 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] cursor-pointer text-left"
    >
      <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E3D9C8]">
        <BreadMedia
          imagePath={product.imagePath}
          customArtwork={product.customArtwork}
          alt={product.name[lang]}
          className="w-full h-full transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>

      <div className="p-5 flex-1 flex flex-col">
        {/* Clean unboxed metadata with typographic separators (no pills) */}
        <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-[#6E6257] font-mono tabular-nums">
          <span>{defaultVariant.weightGrams} g</span>
          <span aria-hidden="true">·</span>
          <span>
            {product.fermentationHours} {t.hoursShort}
          </span>
          <span aria-hidden="true">·</span>
          <span>
            {product.hydrationPercent}% {t.hydrationShort}
          </span>
          {product.tag && (
            <>
              <span aria-hidden="true">·</span>
              <span className="font-sans font-semibold text-[#A85D1E]">{product.tag[lang]}</span>
            </>
          )}
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold text-[#1E1915] leading-snug">
          {product.name[lang]}
        </h3>

        <p className="mt-1 text-xs font-medium text-[#6E6257]">{product.subtitle[lang]}</p>

        <p className="mt-2.5 text-sm text-[#6E6257] leading-relaxed line-clamp-2 flex-1">
          {product.description[lang]}
        </p>

        <div className="mt-5 pt-4 border-t border-[#E3D9C8] flex items-center justify-between gap-3">
          <div>
            <span className="block text-[11px] text-[#6E6257]">{defaultVariant.label[lang]}</span>
            <span className="font-mono tabular-nums text-base font-semibold text-[#1E1915]">
              {formatUZS(defaultVariant.priceUZS, lang)}
            </span>
          </div>

          <button
            type="button"
            onClick={handleQuickAdd}
            className={`inline-flex items-center gap-1.5 px-4 py-2 min-h-[40px] rounded-lg text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] ${
              justAdded
                ? 'bg-[#1E1915] text-[#FAF7F2]'
                : 'bg-[#F2ECE1] hover:bg-[#A85D1E] text-[#1E1915] hover:text-[#FAF7F2]'
            }`}
          >
            {justAdded ? (
              <>
                <Check className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addedFeedback}</span>
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t.addToCart}</span>
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}

export function CatalogSection() {
  const { lang } = useStore();
  const t = TRANSLATIONS[lang].catalog;
  const [activeCategory, setActiveCategory] = useState<BreadCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (activeCategory !== 'all' && product.category !== activeCategory) {
        return false;
      }
      if (!query) return true;
      const searchable = [
        product.name[lang],
        product.subtitle[lang],
        product.description[lang],
        ...product.ingredients[lang],
      ]
        .join(' ')
        .toLowerCase();
      return searchable.includes(query);
    });
  }, [activeCategory, searchQuery, lang]);

  return (
    <section id="catalog" className="py-14 sm:py-20 border-b border-[#E3D9C8]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1915] tracking-tight">
              {t.heading}
            </h2>
            <p className="mt-2 text-base text-[#6E6257] max-w-[60ch]">{t.subheading}</p>
          </div>
        </div>

        {/* Category Filter Tabs + Search */}
        <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Bread categories"
            className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F2ECE1] rounded-xl border border-[#E3D9C8] w-fit"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 min-h-[38px] text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A85D1E] ${
                    isActive
                      ? 'bg-[#FFFDF9] text-[#1E1915] shadow-xs'
                      : 'text-[#6E6257] hover:text-[#1E1915]'
                  }`}
                >
                  {t.categories[category]}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search
              className="w-4 h-4 text-[#6E6257] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full min-h-[42px] pl-10 pr-9 py-2 rounded-xl bg-[#FFFDF9] border border-[#E3D9C8] text-sm text-[#1E1915] placeholder:text-[#6E6257]/70 focus:outline-none focus:ring-2 focus:ring-[#A85D1E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6E6257] hover:text-[#1E1915] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="mt-10 py-14 px-6 rounded-xl border border-[#E3D9C8] bg-[#F2ECE1]/60 text-center">
            <h3 className="font-display text-xl font-semibold text-[#1E1915]">{t.emptyTitle}</h3>
            <p className="mt-2 text-sm text-[#6E6257] max-w-md mx-auto">{t.emptyDesc}</p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('all');
                setSearchQuery('');
              }}
              className="mt-5 inline-flex items-center px-5 py-2.5 min-h-[40px] rounded-lg bg-[#A85D1E] hover:bg-[#8C4B15] text-[#FAF7F2] text-sm font-medium transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
