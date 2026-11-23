import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiHeart } from 'react-icons/fi';
import ProductGrid, { ProductGridSkeleton } from '../components/products/ProductGrid';
import ProductsError from '../components/products/ProductsError';
import EmptyState from '../components/ui/EmptyState';

const Wishlist = () => {
  const { products, status } = useSelector((s) => s.products);
  const ids = useSelector((s) => s.wishlist.ids);
  const saved = products.filter((p) => ids.includes(p.id));

  return (
    <div className="shell pb-24">
      <h1 className="mb-8 text-5xl font-extrabold tracking-tight sm:text-7xl">Saved</h1>
      {!ids.length ? (
        <EmptyState icon={FiHeart} title="Nothing saved yet" action={<Link to="/products" className="btn btn-primary">Browse products</Link>}>
          Tap the heart on any product to keep it here on this device.
        </EmptyState>
      ) : status === 'failed' ? (
        <ProductsError />
      ) : status !== 'succeeded' ? (
        <ProductGridSkeleton count={4} />
      ) : (
        <ProductGrid products={saved} />
      )}
    </div>
  );
};

export default Wishlist;
