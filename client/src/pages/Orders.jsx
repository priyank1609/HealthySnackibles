import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatINR } from '../lib/api';

export default function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .getMyOrders()
      .then(setOrders)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <main className="page">
      <div className="page-intro">
        <p className="eyebrow">Account</p>
        <h1>Order history</h1>
        <p className="muted">Track every CRAVELO order in one place.</p>
        <Link to="/account">← Back to account</Link>
      </div>

      {loading && <p className="muted">Loading orders…</p>}
      {!loading && orders.length === 0 && <p className="muted">No orders yet.</p>}

      <div className="orders-list">
        {orders.map((order) => (
          <article key={order._id} className="order-card">
            <div>
              <p className="product-meta">{new Date(order.createdAt).toLocaleString('en-IN')}</p>
              <h3>
                {order.items.length} item{order.items.length > 1 ? 's' : ''}
              </h3>
              <p className="muted">
                {order.items
                  .slice(0, 2)
                  .map((i) => i.name)
                  .join(' · ')}
                {order.items.length > 2 ? '…' : ''}
              </p>
            </div>
            <div className="order-card-side">
              <span className={`status-pill status-${order.status}`}>{order.status}</span>
              <strong>{formatINR(order.total)}</strong>
              <Link to={`/account/orders/${order._id}`}>View</Link>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
