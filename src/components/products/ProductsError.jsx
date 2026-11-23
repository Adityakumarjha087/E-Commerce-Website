import { useDispatch } from 'react-redux';
import { FiWifiOff } from 'react-icons/fi';
import { fetchProducts } from '../../store/slices/productsSlice';
import EmptyState from '../ui/EmptyState';

const ProductsError = () => {
  const dispatch = useDispatch();
  return (
    <EmptyState
      icon={FiWifiOff}
      title="Products did not load"
      action={
        <button type="button" className="btn btn-primary" onClick={() => dispatch(fetchProducts())}>
          Try again
        </button>
      }
    >
      The catalogue service could not be reached. Check your connection and try again.
    </EmptyState>
  );
};

export default ProductsError;
