import { useDispatch, useSelector } from 'react-redux';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { toggleWishlist } from '../../store/slices/wishlistSlice';

const WishlistButton = ({ product, className = '' }) => {
  const dispatch = useDispatch();
  const saved = useSelector((s) => s.wishlist.ids.includes(product.id));
  return (
    <button
      type="button"
      aria-pressed={saved}
      aria-label={`Save ${product.title}`}
      onClick={() => dispatch(toggleWishlist(product.id))}
      className={`inline-flex h-11 w-11 items-center justify-center rounded-full bg-white/80 text-tile transition hover:bg-white active:scale-90 ${className}`}
    >
      {saved ? <FaHeart className="bump text-accent" aria-hidden="true" /> : <FaRegHeart aria-hidden="true" />}
    </button>
  );
};

export default WishlistButton;
