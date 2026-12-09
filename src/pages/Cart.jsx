import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiShoppingBag } from 'react-icons/fi';
import { clearCart } from '../store/slices/cartSlice';
import CartLine from '../components/cart/CartLine';
import Totals from '../components/cart/Totals';
import EmptyState from '../components/ui/EmptyState';

const Cart = () => {
  const dispatch = useDispatch();
  const { items, totalAmount, totalQuantity } = useSelector((s) => s.cart);

  return (
    <div className="shell pb-24">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <h1 className="text-5xl font-extrabold tracking-tight sm:text-7xl">Cart{totalQuantity > 0 && ` (${totalQuantity})`}</h1>
        {items.length > 0 && (
          <button type="button" onClick={() => dispatch(clearCart())} className="text-sm font-semibold underline underline-offset-4">Empty cart</button>
        )}
      </div>
      {items.length ? (
        <div className="grid gap-10 lg:grid-cols-12">
          <ul className="divide-y divide-line border-y border-line lg:col-span-7">
            {items.map((item) => <CartLine key={item.id} item={item} />)}
          </ul>
          <aside className="lg:col-span-5">
            <div className="raised rounded-tile bg-surface p-7 lg:sticky lg:top-28">
              <Totals amount={totalAmount} />
              <Link to="/checkout" className="btn btn-primary mt-6 w-full py-4">Checkout</Link>
              <Link to="/products" className="mt-3 block py-2 text-center text-sm font-semibold underline-offset-4 hover:underline">Keep shopping</Link>
            </div>
          </aside>
        </div>
      ) : (
        <EmptyState icon={FiShoppingBag} title="Your cart is empty" action={<Link to="/products" className="btn btn-primary">Start shopping</Link>}>
          Add something you like and it will be saved here on this device.
        </EmptyState>
      )}
    </div>
  );
};

export default Cart;
