import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FiSearch, FiX } from 'react-icons/fi';
import Dialog from '../ui/Dialog';
import { categories, categoryOf, money, shortTitle } from '../../lib/catalog';

const SearchPanel = ({ onClose }) => {
  const navigate = useNavigate();
  const products = useSelector((s) => s.products.products);
  const [term, setTerm] = useState('');
  const q = term.trim().toLowerCase();
  const results = q ? products.filter((p) => `${p.title} ${p.category}`.toLowerCase().includes(q)).slice(0, 5) : [];

  const submit = (e) => {
    e.preventDefault();
    if (!q) return;
    onClose();
    navigate(`/products?q=${encodeURIComponent(term.trim())}`);
  };

  return (
    <div className="shell py-6">
      <form onSubmit={submit} role="search" className="flex items-center gap-3">
        <FiSearch size={24} aria-hidden="true" />
        <input
          autoFocus
          type="search"
          aria-label="Search products"
          placeholder="What are you looking for?"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className="w-full border-0 bg-transparent py-3 font-display text-2xl font-bold tracking-tight placeholder:text-muted focus:outline-none focus:ring-0 sm:text-4xl"
        />
        <button type="button" onClick={onClose} className="icon-btn shrink-0" aria-label="Close search">
          <FiX size={22} aria-hidden="true" />
        </button>
      </form>
      <div className="max-h-[60dvh] overflow-y-auto pt-4">
        {!q && (
          <div className="flex flex-wrap gap-2 pb-3">
            {categories.map((c) => (
              <Link key={c.id} to={`/products?category=${c.slug}`} onClick={onClose} style={{ backgroundColor: c.color }} className="rounded-full px-5 py-3 font-semibold leading-none text-tile">
                {c.label}
              </Link>
            ))}
          </div>
        )}
        <ul>
          {results.map((p) => (
            <li key={p.id}>
              <Link to={`/products/${p.id}`} onClick={onClose} className="flex items-center gap-4 rounded-2xl p-2 hover:bg-surface">
                <span className="h-14 w-14 shrink-0 rounded-xl" style={{ backgroundColor: categoryOf(p).color }}>
                  <img src={p.image} alt="" className="h-full w-full object-contain p-2" />
                </span>
                <span className="min-w-0 grow truncate font-semibold">{shortTitle(p.title)}</span>
                <span className="font-display font-bold tabular-nums">{money(p.price)}</span>
              </Link>
            </li>
          ))}
        </ul>
        <p role="status" className="px-2 text-muted">{q && !results.length ? `No products match “${term.trim()}”.` : ''}</p>
      </div>
    </div>
  );
};

const SearchDialog = ({ open, onClose }) => (
  <Dialog open={open} onClose={onClose} label="Search" className="sheet text-ink">
    <SearchPanel onClose={onClose} />
  </Dialog>
);

export default SearchDialog;
