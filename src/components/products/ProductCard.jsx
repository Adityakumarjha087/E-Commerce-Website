import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiPlus } from 'react-icons/fi';
import { addToCart, openCart } from '../../store/slices/cartSlice';
import { categoryOf, money, shortTitle } from '../../lib/catalog';
import Rating from '../ui/Rating';
import WishlistButton from './WishlistButton';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  const category = categoryOf(product);

  const add = () => {
    dispatch(addToCart(product));
    dispatch(openCart());
  };

  return (
    <article className="lift group relative">
      <div className="raised relative aspect-[4/5] overflow-hidden rounded-tile" style={{ backgroundColor: category.color }}>
        <img
          src={product.image}
          alt=""
          loading="lazy"
          className="absolute inset-0 h-full w-full object-contain p-8 transition-transform duration-500 ease-out group-hover:-rotate-3 group-hover:scale-110 sm:p-10"
        />
      </div>
      <div className="mt-4 flex flex-col justify-between gap-x-3 gap-y-1 sm:flex-row sm:items-start">
        <h3 className="font-sans font-semibold leading-snug">
          {/* Stretched link: the whole card opens the product. */}
          <Link to={`/products/${product.id}`} title={product.title} className="line-clamp-2 after:absolute after:inset-0 after:rounded-tile">
            {shortTitle(product.title)}
          </Link>
        </h3>
        <p className="font-display text-lg font-bold tabular-nums">{money(product.price)}</p>
      </div>
      <Rating rating={product.rating} className="mt-1.5" />
      <WishlistButton product={product} className="absolute right-3 top-3 z-10" />
      <div className="pointer-events-none absolute inset-x-0 top-0 z-10 flex aspect-[4/5] items-end p-3">
        <button
          type="button"
          onClick={add}
          aria-label={`Add ${product.title} to cart`}
          className="btn pointer-events-auto ml-auto h-12 w-12 bg-tile !p-0 text-white hover:bg-accent lg:w-full lg:translate-y-3 lg:opacity-0 lg:transition-all lg:group-focus-within:translate-y-0 lg:group-focus-within:opacity-100 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
        >
          <FiPlus size={20} aria-hidden="true" />
          <span className="hidden lg:inline">Add to cart</span>
        </button>
      </div>
    </article>
  );
};

export default ProductCard;
