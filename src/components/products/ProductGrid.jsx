import ProductCard from './ProductCard';

const gridClass = 'grid grid-cols-2 gap-x-3 gap-y-9 sm:gap-x-5 lg:grid-cols-4';

export const ProductGridSkeleton = ({ count = 8 }) => (
  <div className={gridClass} role="status" aria-label="Loading products">
    {Array.from({ length: count }, (_, i) => (
      <div key={i}>
        <div className="skeleton aspect-[4/5] rounded-tile" />
        <div className="skeleton mt-4 h-5 w-3/4 rounded-full" />
        <div className="skeleton mt-2 h-4 w-1/3 rounded-full" />
      </div>
    ))}
  </div>
);

const ProductGrid = ({ products }) => (
  <div className={gridClass}>
    {products.map((p) => (
      <ProductCard key={p.id} product={p} />
    ))}
  </div>
);

export default ProductGrid;
