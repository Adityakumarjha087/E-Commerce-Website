import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';
import { FiChevronRight, FiSearch, FiShare2 } from 'react-icons/fi';
import { addToCart, openCart } from '../store/slices/cartSlice';
import { categoryOf, money, shortTitle } from '../lib/catalog';
import EmptyState from '../components/ui/EmptyState';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import QuantityStepper from '../components/ui/QuantityStepper';
import Rating from '../components/ui/Rating';
import ProductGrid from '../components/products/ProductGrid';
import ProductsError from '../components/products/ProductsError';
import WishlistButton from '../components/products/WishlistButton';

const ProductDetails = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const { products, status } = useSelector((s) => s.products);
  const [quantity, setQuantity] = useState(1);
  const [origin, setOrigin] = useState(null);

  if (status === 'failed') return <div className="shell pb-24"><ProductsError /></div>;
  if (status !== 'succeeded') return <LoadingSpinner />;

  const product = products.find((p) => String(p.id) === id);
  if (!product) {
    return (
      <div className="shell pb-24">
        <EmptyState icon={FiSearch} title="Product not found" action={<Link to="/products" className="btn btn-primary">Browse products</Link>}>
          This product is not in the catalogue.
        </EmptyState>
      </div>
    );
  }

  const category = categoryOf(product);
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const share = async () => {
    const data = { title: product.title, url: window.location.href };
    try {
      if (navigator.share) await navigator.share(data);
      else {
        await navigator.clipboard.writeText(data.url);
        toast.success('Link copied');
      }
    } catch (err) {
      if (err.name !== 'AbortError') toast.error('Could not share this product');
    }
  };

  // Follow the pointer to zoom into the photo.
  const onMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    setOrigin(`${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`);
  };

  return (
    <div className="shell space-y-24 pb-24">
      <div>
        <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-1.5 text-sm text-muted">
          <Link to="/products" className="hover:text-ink">Everything</Link>
          <FiChevronRight aria-hidden="true" />
          <Link to={`/products?category=${category.slug}`} className="hover:text-ink">{category.label}</Link>
        </nav>

        <div className="grid gap-8 lg:grid-cols-12 lg:gap-14">
          <div
            className="relative aspect-square overflow-hidden rounded-[2.25rem] lg:col-span-7 lg:aspect-auto lg:min-h-[40rem]"
            style={{ backgroundColor: category.color }}
            onPointerMove={onMove}
            onPointerLeave={() => setOrigin(null)}
          >
            <motion.div
              key={product.id}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 0.85, rotate: -6 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 90, damping: 15 }}
            >
              <img
                src={product.image}
                alt={product.title}
                className="h-full w-full object-contain p-12 transition-transform duration-300 lg:p-20"
                style={origin ? { transform: 'scale(1.8)', transformOrigin: origin } : undefined}
              />
            </motion.div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-5">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl">{shortTitle(product.title)}</h1>
            {shortTitle(product.title) !== product.title && <p className="mt-3 text-muted">{product.title}</p>}
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              <span className="font-display text-4xl font-bold tabular-nums">{money(product.price)}</span>
              <Rating rating={product.rating} />
            </div>
            <p className="mt-6 max-w-prose text-lg leading-relaxed text-muted first-letter:uppercase">{product.description}</p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <QuantityStepper value={quantity} onChange={setQuantity} label={product.title} />
              <button
                type="button"
                className="btn btn-primary min-w-[12rem] flex-1 py-4"
                onClick={() => {
                  dispatch(addToCart({ ...product, quantity }));
                  dispatch(openCart());
                }}
              >
                Add to cart, {money(product.price * quantity)}
              </button>
            </div>
            <div className="mt-4 flex gap-2">
              <WishlistButton product={product} className="!bg-surface !text-ink" />
              <button type="button" onClick={share} className="icon-btn bg-surface" aria-label="Share this product">
                <FiShare2 size={18} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section>
          <h2 className="mb-8 text-4xl font-extrabold tracking-tight">More in {category.label.toLowerCase()}</h2>
          <ProductGrid products={related} />
        </section>
      )}
    </div>
  );
};

export default ProductDetails;
