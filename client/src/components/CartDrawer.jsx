import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { Link, useNavigate } from 'react-router-dom';
import { api, formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function CartDrawer() {
  const navigate = useNavigate();
  const {
    isOpen,
    closeCart,
    items,
    count,
    subtotal,
    updateQuantity,
    removeItem,
    addItem,
  } = useCart();
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen, closeCart]);

  useEffect(() => {
    if (!isOpen) return;
    api
      .getProducts({ featured: 'true' })
      .then((products) => {
        const inCart = new Set(items.map((i) => i.productId));
        setSuggestions(products.filter((p) => !inCart.has(p._id)).slice(0, 3));
      })
      .catch(console.error);
  }, [isOpen, items]);

  if (!isOpen) return null;

  const checkout = () => {
    closeCart();
    navigate('/checkout');
  };

  return createPortal(
    <div className="cart-overlay" onClick={closeCart} role="presentation">
      <aside
        className="cart-drawer"
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="cart-drawer-head">
          <h2>Cart {count > 0 ? `(${count})` : ''}</h2>
          <button type="button" className="cart-close" onClick={closeCart}>
            CLOSE <span aria-hidden="true">×</span>
          </button>
        </header>

        <div className="cart-drawer-body">
          {items.length === 0 ? (
            <p className="cart-empty">Your cart is currently empty.</p>
          ) : (
            <div className="cart-drawer-lines">
              {items.map((item) => (
                <article key={item.productId} className="cart-drawer-line">
                  <Link to={`/product/${item.slug}`} onClick={closeCart}>
                    <img src={item.image} alt="" />
                  </Link>
                  <div className="cart-drawer-line-info">
                    <Link to={`/product/${item.slug}`} onClick={closeCart}>
                      <h3>{item.name}</h3>
                    </Link>
                    <div className="cart-qty">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <button
                      type="button"
                      className="cart-remove"
                      onClick={() => removeItem(item.productId)}
                    >
                      Remove
                    </button>
                  </div>
                  <strong>{formatINR(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
          )}

          {items.length > 0 && suggestions.length > 0 && (
            <section className="cart-suggest">
              <h3>You might also like</h3>
              <div className="cart-suggest-grid">
                {suggestions.map((product) => {
                  const save =
                    product.compareAtPrice && product.compareAtPrice > product.price
                      ? product.compareAtPrice - product.price
                      : 0;
                  return (
                    <article key={product._id} className="cart-suggest-card">
                      <Link to={`/product/${product.slug}`} onClick={closeCart}>
                        <img src={product.images?.[0]} alt={product.name} />
                      </Link>
                      <h4>{product.name}</h4>
                      <div className="price-row">
                        <strong>{formatINR(product.price)}</strong>
                        {save > 0 && <s>{formatINR(product.compareAtPrice)}</s>}
                      </div>
                      {save > 0 && <p className="save-inline">Save {formatINR(save)}</p>}
                      <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={() => addItem(product)}
                      >
                        Add
                      </button>
                    </article>
                  );
                })}
              </div>
            </section>
          )}
        </div>

        {items.length > 0 && (
          <footer className="cart-drawer-foot">
            <div className="summary-row total">
              <span>Subtotal</span>
              <span>{formatINR(subtotal)}</span>
            </div>
            <button type="button" className="btn cart-checkout-btn" onClick={checkout}>
              Check out
            </button>
            <p className="muted tiny">
              Shipping, taxes, and discount codes calculated at checkout.
            </p>
          </footer>
        )}
      </aside>
    </div>,
    document.body
  );
}
