import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiArrowRight } from 'react-icons/fi';
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import Spotlight from '../components/home/Spotlight';
import ProductGrid, { ProductGridSkeleton } from '../components/products/ProductGrid';
import ProductsError from '../components/products/ProductsError';

const score = (p) => p.rating.rate * 1000 + p.rating.count / 1000;

const Home = () => {
  const { products, status } = useSelector((s) => s.products);
  const ranked = [...products].sort((a, b) => score(b) - score(a));
  const [best, ...others] = ranked;

  return (
    <div className="space-y-24 pb-24 lg:space-y-32">
      <Hero products={products} />

      <section className="shell">
        <h2 className="mb-8 text-4xl font-extrabold tracking-tight sm:text-5xl">Shop by category</h2>
        <Categories products={products} />
      </section>

      <section className="shell">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Top rated</h2>
          <Link to="/products?sort=rating" className="inline-flex items-center gap-2 font-semibold underline-offset-4 hover:underline">
            See all by rating <FiArrowRight aria-hidden="true" />
          </Link>
        </div>
        {status === 'failed' ? <ProductsError /> : products.length ? <ProductGrid products={others.slice(0, 8)} /> : <ProductGridSkeleton />}
      </section>

      {best && (
        <section className="shell">
          <Spotlight product={best} />
        </section>
      )}
    </div>
  );
};

export default Home;
