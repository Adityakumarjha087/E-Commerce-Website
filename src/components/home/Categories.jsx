import { Link } from 'react-router-dom';
import { FiArrowUpRight } from 'react-icons/fi';
import { categories } from '../../lib/catalog';

// Colour panels that widen on hover.
const Categories = ({ products }) => (
  <div className="flex flex-col gap-3 sm:grid sm:grid-cols-2 lg:flex lg:h-[30rem] lg:flex-row">
    {categories.map((c) => {
      const items = products.filter((p) => p.category === c.id);
      const cover = items.find((p) => p.id === c.coverId) ?? items[0];
      return (
        <Link
          key={c.id}
          to={`/products?category=${c.slug}`}
          style={{ backgroundColor: c.color }}
          className="raised group relative h-44 overflow-hidden rounded-tile p-6 text-tile transition-[flex-grow] duration-500 ease-out sm:h-72 lg:h-full lg:flex-1 lg:hover:grow-[1.7] lg:focus-visible:grow-[1.7]"
        >
          <span className="relative z-10 flex items-start justify-between">
            <span>
              <span className="block font-display text-3xl font-extrabold tracking-tight">{c.label}</span>
              {items.length > 0 && <span className="text-sm">{items.length} products</span>}
            </span>
            <FiArrowUpRight size={26} aria-hidden="true" className="transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
          </span>
          {cover && (
            <img
              src={cover.image}
              alt=""
              loading="lazy"
              className="absolute -bottom-6 right-4 h-[95%] w-1/2 object-contain transition-transform duration-500 ease-out group-hover:-translate-y-4 group-hover:rotate-3 sm:inset-x-0 sm:-bottom-4 sm:mx-auto sm:h-3/4 sm:w-3/4"
            />
          )}
        </Link>
      );
    })}
  </div>
);

export default Categories;
