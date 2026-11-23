import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingBag, FiX } from 'react-icons/fi';
import { closeCart } from '../../store/slices/cartSlice';
import Dialog from '../ui/Dialog';
import CartLine from './CartLine';
import Totals from './Totals';

const CartDrawer = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { items, totalAmount, totalQuantity, isOpen } = useSelector((s) => s.cart);
  const close = () => dispatch(closeCart());

  const go = (path) => {
    close();
    navigate(path);
  };

  return (
    <Dialog open={isOpen} onClose={close} label="Cart" className="drawer text-ink">
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between border-b border-line px-6 py-4">
          <h2 className="text-2xl font-extrabold tracking-tight">Cart ({totalQuantity})</h2>
          <button type="button" onClick={close} className="icon-btn -mr-2" aria-label="Close cart">
            <FiX size={22} aria-hidden="true" />
          </button>
        </div>
        {items.length ? (
          <>
            <ul className="grow divide-y divide-line overflow-y-auto overscroll-contain px-6">
              {items.map((item) => <CartLine key={item.id} item={item} onNavigate={close} />)}
            </ul>
            <div className="border-t border-line p-6">
              <Totals amount={totalAmount} />
              <button type="button" onClick={() => go('/checkout')} className="btn btn-primary mt-5 w-full py-4">Checkout</button>
              <Link to="/cart" onClick={close} className="mt-3 block py-2 text-center text-sm font-semibold underline-offset-4 hover:underline">View cart</Link>
            </div>
          </>
        ) : (
          <div className="flex grow flex-col items-center justify-center gap-4 px-6 text-center">
            <FiShoppingBag size={40} aria-hidden="true" />
            <p className="text-lg font-semibold">Your cart is empty</p>
            <button type="button" onClick={() => go('/products')} className="btn btn-primary">Start shopping</button>
          </div>
        )}
      </div>
    </Dialog>
  );
};

export default CartDrawer;
