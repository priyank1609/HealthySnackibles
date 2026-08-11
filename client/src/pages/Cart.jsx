import { Link } from 'react-router-dom';
import { formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { items, updateQuantity, removeItem, subtotal, shipping, total } = useCart();

  if (items.length === 0) {
    return (
      <main className="page">
        <div className="page-intro">
          <h1>Your cart</h1>
          <p>Cart is empty. Discover natural sweetness in the shop.</p>
          <Link to="/shop" className="btn btn-primary">
            Browse products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="page cart-page">
      <div className="page-intro">
        <h1>Your cart</h1>
        <p>Free shipping unlocks at ₹499.</p>
      </div>

      <div className="cart-layout">
        <div className="cart-lines">
          {items.map((item) => (
            <article key={item.productId} className="cart-line">
              <img src={item.image} alt="" />
              <div>
                <Link to={`/product/${item.slug}`}>
                  <h3>{item.name}</h3>
                </Link>
                <p>{formatINR(item.price)}</p>
                <div className="qty-controls">
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1)}>
                    −
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1)}>
                    +
                  </button>
                  <button type="button" className="linkish" onClick={() => removeItem(item.productId)}>
                    Remove
                  </button>
                </div>
              </div>
              <strong>{formatINR(item.price * item.quantity)}</strong>
            </article>
          ))}
        </div>

        <aside className="cart-summary">
          <h2>Order summary</h2>
          <div className="summary-row">
            <span>Subtotal</span>
            <span>{formatINR(subtotal)}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
          <Link to="/checkout" className="btn btn-primary block">
            Checkout
          </Link>
        </aside>
      </div>
    </main>
  );
}
