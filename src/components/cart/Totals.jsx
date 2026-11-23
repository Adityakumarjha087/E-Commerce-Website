import { money } from '../../lib/catalog';

const Totals = ({ amount }) => (
  <dl className="space-y-2">
    <div className="flex justify-between text-muted">
      <dt>Subtotal</dt>
      <dd className="tabular-nums">{money(amount)}</dd>
    </div>
    <div className="flex justify-between text-muted">
      <dt>Shipping</dt>
      <dd>Free</dd>
    </div>
    <div className="flex items-baseline justify-between pt-2">
      <dt className="font-semibold">Total</dt>
      <dd className="font-display text-3xl font-bold tabular-nums">{money(amount)}</dd>
    </div>
  </dl>
);

export default Totals;
