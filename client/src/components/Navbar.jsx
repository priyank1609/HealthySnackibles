import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { BagIcon, UserIcon } from './Icons';
import AuthModal from './AuthModal';
import CartDrawer from './CartDrawer';

const links = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { count, openCart } = useCart();
  const { user, signout } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [menuOpen]);

  return (
    <header className="site-header">
      <div className="nav-shell">
        <Link to="/" className="brand" aria-label="CRAVELO">
          <img
            src="/cravelo-logo.png"
            alt="CRAVELO"
            className="brand-logo"
            width="2048"
            height="1364"
            decoding="async"
          />
        </Link>

        <nav className="nav-links" aria-label="Primary">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav-actions">
          <div className="icon-menu-wrap" ref={menuRef}>
            {user ? (
              <>
                <button
                  type="button"
                  className="icon-btn"
                  aria-label="Account menu"
                  aria-expanded={menuOpen}
                  onClick={() => setMenuOpen((v) => !v)}
                >
                  <UserIcon />
                </button>
                {menuOpen && (
                  <div className="account-dropdown">
                    <p className="account-dropdown-name">Hi, {user.name.split(' ')[0]}</p>
                    <Link to="/account" onClick={() => setMenuOpen(false)}>
                      My account
                    </Link>
                    <Link to="/account/orders" onClick={() => setMenuOpen(false)}>
                      Orders
                    </Link>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        signout();
                      }}
                    >
                      Sign out
                    </button>
                  </div>
                )}
              </>
            ) : (
              <button
                type="button"
                className="icon-btn"
                aria-label="Sign in or sign up"
                onClick={() => setAuthOpen(true)}
              >
                <UserIcon />
              </button>
            )}
          </div>

          <button
            type="button"
            className="icon-btn cart-icon-btn"
            aria-label={count > 0 ? `Cart with ${count} items` : 'Cart'}
            onClick={openCart}
          >
            <BagIcon />
            {count > 0 && <span className="cart-badge">{count}</span>}
          </button>
        </div>
      </div>

      <AuthModal open={authOpen} onClose={() => setAuthOpen(false)} />
      <CartDrawer />
    </header>
  );
}
