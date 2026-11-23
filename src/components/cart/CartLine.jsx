import { Link } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { FiTrash2 } from 'react-icons/fi';
import { removeFromCart, updateQuantity } from '../../store/slices/cartSlice';
import { categoryOf, money, shortTitle } from '../../lib/catalog';
import QuantityStepper from '../ui/QuantityStepper';

const CartLine = ({ item, onNavigate }) => {
  const dispatch = useDispatch();
  return (
    <li className="flex gap-4 py-5">
      <Link to={`/products/${item.id}`} onClick={onNavigate} className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl" style={{ backgroundColor: categoryOf(item).color }}>
        <img src={item.image} alt="" className="h-full w-full object-contain p-3" />
      </Link>
      <div className="flex min-w-0 grow flex-col justify-between">
        <div className="flex justify-between gap-3">
          <Link to={`/products/${item.id}`} onClick={onNavigate} title={item.title} className="line-clamp-2 font-semibold leading-snug hover:underline">
            {shortTitle(item.title)}
          </Link>
          <span className="font-display font-bold tabular-nums">{money(item.price * item.quantity)}</span>
        </div>
        <div className="flex items-center justify-between">
          <QuantityStepper small value={item.quantity} label={item.title} onChange={(quantity) => dispatch(updateQuantity({ id: item.id, quantity }))} />
          <button type="button" aria-label={`Remove ${item.title}`} onClick={() => dispatch(removeFromCart(item.id))} className="icon-btn text-muted hover:text-ink">
            <FiTrash2 size={18} aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
};

export default CartLine;
