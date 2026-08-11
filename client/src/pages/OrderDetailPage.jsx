import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatINR } from '../lib/api';

export default function OrderDetail() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    api
      .getOrder(id)
      .then(setOrder)
      .catch((err) => setError(err.message));
  }, [id]);

  if (error) {
    return (
      <main className="page">
        <p className="error">{error}</p>
        <Link to="/account/orders">Back to orders</Link>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="page">
        <p className="muted">Loading order…</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="page-intro">
        <p className="eyebrow">Order detail</p>
        <h1>#{order._id.slice(-8).toUpperCase()}</h1>
        <p className="muted">Placed on {new Date(order.createdAt).toLocaleString('en-IN')}</p>
        <Link to="/account/orders">← All orders</Link>
      </div>

      <div className="checkout-layout">
        <section className="form-panel">
          <h2>Items</h2>
          {order.items.map((item) => (
            <article key={`${item.product}-${item.name}`} className="cart-line">
              <img src={item.image} alt="" />
              <div>
                <h3>{item.name}</h3>
                <p>
                  {formatINR(item.price)} × {item.quantity}
                </p>
              </div>
              <strong>{formatINR(item.price * item.quantity)}</strong>
            </article>
          ))}
        </section>

        <aside className="cart-summary">
          <h2>Summary</h2>
          <div className="summary-row">
            <span>Status</span>
            <span className={`status-pill status-${order.status}`}>{order.status}</span>
          </div>
          <div className="summary-row">
            <span>Payment</span>
            <span>{order.paymentMethod.toUpperCase()}</span>
          </div>
          <div className="summary-row">
            <span>Shipping</span>
            <span>{order.shipping === 0 ? 'Free' : formatINR(order.shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(order.total)}</span>
          </div>
          <h3>Ship to</h3>
          <p className="muted">
            {order.customer.name}
            <br />
            {order.customer.address}
            <br />
            {order.customer.city} {order.customer.pincode}
            <br />
            {order.customer.phone}
          </p>
          {order.notes && (
            <>
              <h3>Notes</h3>
              <p className="muted">{order.notes}</p>
            </>
          )}
        </aside>
      </div>
    </main>
  );
}
