import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiChevronDown, FiSearch } from 'react-icons/fi';
import { categories, categoryBySlug, money } from '../lib/catalog';
import ProductGrid, { ProductGridSkeleton } from '../components/products/ProductGrid';
import ProductsError from '../components/products/ProductsError';
import EmptyState from '../components/ui/EmptyState';

const sorts = {
  featured: { label: 'Featured', fn: () => 0 },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  rating: { label: 'Highest rated', fn: (a, b) => b.rating.rate - a.rating.rate || b.rating.count - a.rating.count },
};

const PRICE_CAP = 1000;

const SelectBox = ({ label, value, onChange, children }) => (
  <label className="relative">
    <span className="sr-only">{label}</span>
    <select value={value} onChange={onChange} className="select">{children}</select>
    <FiChevronDown aria-hidden="true" className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2" />
  </label>
);

const Products = () => {
  const { products, status } = useSelector((s) => s.products);
  // Filters live in the URL so results can be shared and the back button works.
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const category = categoryBySlug(params.get('category'));
  const sort = sorts[params.get('sort')] ? params.get('sort') : 'featured';
  const minRating = Number(params.get('rating')) || 0;
  const maxPrice = Number(params.get('max')) || PRICE_CAP;

  const set = (key, value) =>
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (value) next.set(key, value);
        else next.delete(key);
        return next;
      },
      { replace: true }
    );

  const results = useMemo(() => {
    const term = q.trim().toLowerCase();
    return products
      .filter(
        (p) =>
          (!category || p.category === category.id) &&
          p.rating.rate >= minRating &&
          p.price <= maxPrice &&
          (!term || `${p.title} ${p.description} ${p.category}`.toLowerCase().includes(term))
      )
      .sort(sorts[sort].fn);
  }, [products, q, category, minRating, maxPrice, sort]);

  const filtered = q || category || minRating || maxPrice < PRICE_CAP;

  return (
    <div className="shell pb-24">
      <header
        className="mb-8 rounded-[2.25rem] px-6 py-12 text-tile transition-colors duration-500 sm:px-12 sm:py-16"
        style={{ backgroundColor: category?.color ?? '#E9E5DC' }}
      >
        <h1 className="text-[clamp(2.5rem,13vw,6rem)] font-extrabold leading-none tracking-tight">{category?.label ?? 'Everything'}</h1>
        <p role="status" className="mt-4 font-semibold">
          {status === 'succeeded' ? `${results.length} ${results.length === 1 ? 'product' : 'products'}${q ? ` for “${q}”` : ''}` : ' '}
        </p>
      </header>

      <div className="mb-10 flex flex-col gap-4">
        <div role="group" aria-label="Category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
          <button type="button" aria-pressed={!category} onClick={() => set('category', '')} className={`chip shrink-0 ${!category ? 'chip-on' : ''}`}>All</button>
          {categories.map((c) => (
            <button key={c.id} type="button" aria-pressed={category === c} onClick={() => set('category', c.slug)} className={`chip flex shrink-0 items-center gap-2 ${category === c ? 'chip-on' : ''}`}>
              <span className="h-3 w-3 rounded-full" style={{ backgroundColor: c.color }} />
              {c.label}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:w-72">
            <FiSearch aria-hidden="true" className="absolute left-4 top-1/2 -translate-y-1/2 text-muted" />
            <input type="search" aria-label="Search products" placeholder="Search products" value={q} onChange={(e) => set('q', e.target.value)} className="field rounded-full py-2.5 pl-11 text-sm" />
          </div>
          <SelectBox label="Sort by" value={sort} onChange={(e) => set('sort', e.target.value === 'featured' ? '' : e.target.value)}>
            {Object.entries(sorts).map(([k, s]) => <option key={k} value={k}>{s.label}</option>)}
          </SelectBox>
          <SelectBox label="Minimum rating" value={minRating} onChange={(e) => set('rating', e.target.value === '0' ? '' : e.target.value)}>
            <option value="0">Any rating</option>
            <option value="3">3 stars and up</option>
            <option value="4">4 stars and up</option>
            <option value="4.5">4.5 stars and up</option>
          </SelectBox>
          <label className="flex min-w-[15rem] grow items-center gap-3 text-sm font-semibold sm:max-w-xs">
            <span className="whitespace-nowrap tabular-nums">Up to {money(maxPrice).replace('.00', '')}</span>
            <input type="range" min="10" max={PRICE_CAP} step="10" value={maxPrice} onChange={(e) => set('max', Number(e.target.value) >= PRICE_CAP ? '' : e.target.value)} className="range" />
          </label>
          {filtered ? (
            <button type="button" onClick={() => setParams({}, { replace: true })} className="text-sm font-semibold underline underline-offset-4">Clear filters</button>
          ) : null}
        </div>
      </div>

      {status === 'failed' ? (
        <ProductsError />
      ) : status !== 'succeeded' ? (
        <ProductGridSkeleton />
      ) : results.length ? (
        <ProductGrid products={results} />
      ) : (
        <EmptyState
          icon={FiSearch}
          title="Nothing matches"
          action={<button type="button" className="btn btn-primary" onClick={() => setParams({}, { replace: true })}>Clear filters</button>}
        >
          Try a different word, a higher price or another category.
        </EmptyState>
      )}
    </div>
  );
};

export default Products;
