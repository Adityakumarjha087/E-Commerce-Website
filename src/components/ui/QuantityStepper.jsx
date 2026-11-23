import { FiMinus, FiPlus } from 'react-icons/fi';
import { MAX_QTY } from '../../store/slices/cartSlice';

const QuantityStepper = ({ value, onChange, label, small }) => {
  const size = small ? 'h-9 w-9' : 'h-12 w-12';
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-full border border-line">
      <button type="button" aria-label="Decrease quantity" disabled={value <= 1} onClick={() => onChange(value - 1)} className={`${size} inline-flex items-center justify-center rounded-full hover:bg-surface disabled:opacity-30`}>
        <FiMinus aria-hidden="true" />
      </button>
      <span aria-live="polite" className="w-7 text-center font-semibold tabular-nums">{value}</span>
      <button type="button" aria-label="Increase quantity" disabled={value >= MAX_QTY} onClick={() => onChange(value + 1)} className={`${size} inline-flex items-center justify-center rounded-full hover:bg-surface disabled:opacity-30`}>
        <FiPlus aria-hidden="true" />
      </button>
    </div>
  );
};

export default QuantityStepper;
