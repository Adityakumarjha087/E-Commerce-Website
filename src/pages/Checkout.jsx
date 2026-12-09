import { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { PayPalScriptProvider, PayPalButtons, usePayPalScriptReducer } from '@paypal/react-paypal-js';
import { toast } from 'react-hot-toast';
import { FiCheck } from 'react-icons/fi';
import { clearCart } from '../store/slices/cartSlice';
import { useAuth } from '../contexts/AuthContext';
import { categoryOf, money, shortTitle } from '../lib/catalog';
import Totals from '../components/cart/Totals';

const clientId = import.meta.env.VITE_PAYPAL_CLIENT_ID;

const PayPalPanel = ({ amount, onPaid }) => {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();

  if (isRejected) return <p role="alert" className="font-semibold">PayPal could not be loaded. Refresh the page or try again later.</p>;
  return (
    <>
      {isPending && <div className="skeleton h-12 rounded-full" role="status" aria-label="Loading PayPal" />}
      <PayPalButtons
        style={{ layout: 'vertical', shape: 'pill' }}
        forceReRender={[amount]}
        createOrder={(_, actions) =>
          actions.order.create({
            intent: 'CAPTURE',
            purchase_units: [{ amount: { value: amount.toFixed(2), currency_code: 'USD' } }],
          })
        }
        onApprove={async (_, actions) => {
          try {
            onPaid(await actions.order.capture());
          } catch {
            toast.error('The payment did not go through. Please try again.');
          }
        }}
        onError={() => toast.error('PayPal reported a problem. Please try again.')}
        onCancel={() => toast('Payment cancelled')}
      />
    </>
  );
};

const Checkout = () => {
  const dispatch = useDispatch();
  const { currentUser } = useAuth();
  const { items, totalAmount } = useSelector((s) => s.cart);
  const [paid, setPaid] = useState(null);

  if (paid) {
    return (
      <div className="shell flex flex-col items-center pb-24 pt-10 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-accent text-tile"><FiCheck size={40} aria-hidden="true" /></span>
        <h1 className="mt-7 text-5xl font-extrabold tracking-tight sm:text-6xl">Payment received</h1>
        <p className="mt-4 text-muted">PayPal transaction {paid}</p>
        <Link to="/products" className="btn btn-primary mt-8">Keep shopping</Link>
      </div>
    );
  }

  if (!items.length) return <Navigate to="/cart" replace />;

  const onPaid = (details) => {
    setPaid(details.id);
    dispatch(clearCart());
  };

  return (
    <div className="shell pb-24">
      <h1 className="mb-8 text-5xl font-extrabold tracking-tight sm:text-7xl">Checkout</h1>
      <div className="grid gap-10 lg:grid-cols-12">
        <section className="lg:col-span-7">
          <h2 className="text-2xl font-bold">Pay with PayPal</h2>
          <p className="mb-6 mt-1 text-muted">Signed in as {currentUser.email}</p>
          {/* PayPal renders its own light buttons */}
          <div className="rounded-tile border border-line bg-white p-6 text-tile">
            {clientId ? (
              <PayPalScriptProvider options={{ clientId, components: 'buttons', currency: 'USD', disableFunding: 'credit,card' }}>
                <PayPalPanel amount={totalAmount} onPaid={onPaid} />
              </PayPalScriptProvider>
            ) : (
              <p role="alert">Payments are not configured on this deployment, so orders cannot be placed yet.</p>
            )}
          </div>
        </section>
        <aside className="lg:col-span-5">
          <div className="raised rounded-tile bg-surface p-7 lg:sticky lg:top-28">
            <h2 className="text-2xl font-bold">Your order</h2>
            <ul className="my-5 divide-y divide-line border-y border-line">
              {items.map((item) => (
                <li key={item.id} className="flex items-center gap-4 py-3">
                  <span className="h-14 w-14 shrink-0 rounded-xl" style={{ backgroundColor: categoryOf(item).color }}>
                    <img src={item.image} alt="" className="h-full w-full object-contain p-2" />
                  </span>
                  <span className="min-w-0 grow">
                    <span className="line-clamp-1 font-semibold">{shortTitle(item.title)}</span>
                    <span className="text-sm text-muted">Quantity {item.quantity}</span>
                  </span>
                  <span className="tabular-nums">{money(item.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <Totals amount={totalAmount} />
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
