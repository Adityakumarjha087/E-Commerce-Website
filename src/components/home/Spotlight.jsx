import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { motion } from 'framer-motion';
import { addToCart, openCart } from '../../store/slices/cartSlice';
import { categoryOf, money, shortTitle } from '../../lib/catalog';
import Rating from '../ui/Rating';

const Spotlight = ({ product }) => {
  const dispatch = useDispatch();
  const category = categoryOf(product);
  return (
    <div className="raised grid overflow-hidden rounded-[2.25rem] bg-tile text-white dark:border dark:border-line lg:grid-cols-2">
      <div className="order-2 flex flex-col items-start justify-center gap-5 p-8 sm:p-12 lg:order-1 lg:p-16">
        <h2 className="text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">The one people rate highest</h2>
        <p className="max-w-md text-lg font-semibold">{shortTitle(product.title)}</p>
        <p className="line-clamp-4 max-w-md leading-relaxed text-white/75">{product.description}</p>
        <div className="flex items-center gap-5">
          <span className="font-display text-3xl font-bold">{money(product.price)}</span>
          <Rating rating={product.rating} />
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="btn bg-accent text-tile hover:bg-white"
            onClick={() => {
              dispatch(addToCart(product));
              dispatch(openCart());
            }}
          >
            Add to cart
          </button>
          <Link to={`/products/${product.id}`} className="btn border border-white/30 hover:border-white">See details</Link>
        </div>
      </div>
      <div className="order-1 min-h-[20rem] overflow-hidden lg:order-2" style={{ backgroundColor: category.color }}>
        <motion.img
          src={product.image}
          alt={product.title}
          className="h-full max-h-[34rem] w-full object-contain p-12"
          initial={{ scale: 0.8, rotate: -8 }}
          whileInView={{ scale: 1, rotate: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ type: 'spring', stiffness: 80, damping: 14 }}
        />
      </div>
    </div>
  );
};

export default Spotlight;
