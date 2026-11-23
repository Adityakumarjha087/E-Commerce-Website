import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { FiHeart, FiLogOut, FiMenu, FiSearch, FiShoppingBag, FiUser, FiX } from 'react-icons/fi';
import { useAuth } from '../../contexts/AuthContext';
import { openCart } from '../../store/slices/cartSlice';
import { categories } from '../../lib/catalog';
import Dialog from '../ui/Dialog';
import ThemeToggle from '../ui/ThemeToggle';
import SearchDialog from './SearchDialog';

const links = [
  { to: '/products', label: 'Everything' },
  ...categories.map((c) => ({ to: `/products?category=${c.slug}`, label: c.label, color: c.color })),
];

export const Wordmark = () => (
  <span className="inline-flex items-center gap-2 font-display text-2xl font-extrabold tracking-tight">
    <img src="/favicon.svg" alt="" className="h-8 w-8" />
    Shopkart
  </span>
);

const Badge = ({ count }) =>
  count > 0 ? (
    <span key={count} aria-hidden="true" className="bump absolute right-0 top-0 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-accent px-1 text-xs font-bold text-tile">
      {count}
    </span>
  ) : null;

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const { currentUser, logout } = useAuth();
  const quantity = useSelector((s) => s.cart.totalQuantity);
  const saved = useSelector((s) => s.wishlist.ids.length);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const category = new URLSearchParams(search).get('category');
  const isCurrent = (to) => pathname === '/products' && (new URLSearchParams(to.split('?')[1]).get('category') ?? null) === category;
  const closeMenu = () => setMenuOpen(false);

  const signOut = () => {
    closeMenu();
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 bg-paper/85 backdrop-blur-lg">
      <div className="shell flex h-20 items-center justify-between gap-4">
        <Link to="/" aria-label="Shopkart home"><Wordmark /></Link>

        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <Link
              key={l.to}
              to={l.to}
              aria-current={isCurrent(l.to) ? 'page' : undefined}
              style={isCurrent(l.to) && l.color ? { backgroundColor: l.color, color: '#14130F' } : undefined}
              className={`rounded-full px-4 py-2.5 text-[0.95rem] font-semibold leading-none transition-colors ${isCurrent(l.to) ? 'bg-ink text-paper' : 'hover:bg-surface'}`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center">
          <button type="button" onClick={() => setSearchOpen(true)} className="icon-btn" aria-label="Search">
            <FiSearch size={20} aria-hidden="true" />
          </button>
          <span className="hidden sm:inline-flex"><ThemeToggle /></span>
          <Link to="/wishlist" className="icon-btn hidden sm:inline-flex" aria-label={`Saved products, ${saved}`}>
            <FiHeart size={20} aria-hidden="true" />
            <Badge count={saved} />
          </Link>
          {currentUser ? (
            <button type="button" onClick={signOut} className="icon-btn hidden sm:inline-flex" aria-label={`Sign out ${currentUser.name}`} title={`Sign out ${currentUser.name}`}>
              <FiLogOut size={20} aria-hidden="true" />
            </button>
          ) : (
            <Link to="/login" className="icon-btn hidden sm:inline-flex" aria-label="Sign in">
              <FiUser size={20} aria-hidden="true" />
            </Link>
          )}
          <button type="button" onClick={() => dispatch(openCart())} className="icon-btn" aria-label={`Open cart, ${quantity} items`}>
            <FiShoppingBag size={20} aria-hidden="true" />
            <Badge count={quantity} />
          </button>
          <button type="button" onClick={() => setMenuOpen(true)} className="icon-btn lg:hidden" aria-label="Open menu">
            <FiMenu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <SearchDialog open={searchOpen} onClose={() => setSearchOpen(false)} />

      <Dialog open={menuOpen} onClose={closeMenu} label="Menu" className="drawer text-ink">
        <div className="flex h-full flex-col overflow-y-auto p-5">
          <div className="mb-4 flex items-center justify-between">
            <Wordmark />
            <button type="button" onClick={closeMenu} className="icon-btn -mr-2" aria-label="Close menu">
              <FiX size={22} aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {links.map((l) => (
              <Link key={l.to} to={l.to} onClick={closeMenu} style={{ backgroundColor: l.color ?? '#E9E5DC' }} className="rounded-2xl px-5 py-4 font-display text-2xl font-extrabold tracking-tight text-tile">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto flex items-center gap-2 pt-6">
            <Link to="/wishlist" onClick={closeMenu} className="btn btn-outline grow"><FiHeart aria-hidden="true" /> Saved</Link>
            {currentUser ? (
              <button type="button" onClick={signOut} className="btn btn-outline grow">Sign out</button>
            ) : (
              <Link to="/login" onClick={closeMenu} className="btn btn-outline grow">Sign in</Link>
            )}
            <ThemeToggle />
          </div>
        </div>
      </Dialog>
    </header>
  );
};

export default Navbar;
