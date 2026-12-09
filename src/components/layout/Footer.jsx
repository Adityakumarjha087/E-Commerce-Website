import { Link } from 'react-router-dom';
import { categories } from '../../lib/catalog';

const Footer = () => (
  <footer className="mt-auto overflow-hidden bg-tile text-white dark:border-t dark:border-line">
    <div className="shell flex flex-wrap justify-between gap-10 pt-16">
      <p className="max-w-xs text-lg leading-relaxed text-white/75">
        A demo store built with React, Redux Toolkit, Tailwind CSS and an Express API.
      </p>
      <nav aria-label="Footer" className="flex gap-16">
        <ul className="space-y-3">
          <li><Link to="/products" className="hover:underline">Everything</Link></li>
          {categories.map((c) => (
            <li key={c.id}><Link to={`/products?category=${c.slug}`} className="hover:underline">{c.label}</Link></li>
          ))}
        </ul>
        <ul className="space-y-3">
          <li><Link to="/cart" className="hover:underline">Cart</Link></li>
          <li><Link to="/wishlist" className="hover:underline">Saved</Link></li>
          <li><Link to="/login" className="hover:underline">Sign in</Link></li>
          <li><a href="https://github.com/Adityakumarjha087/E-Commerce-Website" target="_blank" rel="noopener noreferrer" className="hover:underline">Source code</a></li>
        </ul>
      </nav>
    </div>
    <p aria-hidden="true" className="-mb-[0.2em] mt-12 select-none text-center font-display text-[25vw] font-extrabold leading-none tracking-tight text-accent">
      Shopkart
    </p>
  </footer>
);

export default Footer;
