import { FaStar } from 'react-icons/fa';

const Rating = ({ rating, className = '' }) => (
  <span className={`inline-flex items-center gap-1.5 text-sm ${className}`}>
    <FaStar className="text-accent" aria-hidden="true" />
    <span className="font-semibold">
      <span className="sr-only">Rated </span>
      {rating.rate.toFixed(1)}
    </span>
    <span className="opacity-70">
      ({rating.count}
      <span className="sr-only"> ratings</span>)
    </span>
  </span>
);

export default Rating;
