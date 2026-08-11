import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api, formatINR } from '../lib/api';
import { useAuth } from '../context/AuthContext';

export default function Account() {
  const { user, signout } = useAuth();
  const [orders, setOrders] = useState([]);

  useEffect(() => {
    api.getMyOrders().then(setOrders).catch(console.error);
  }, []);

  const latest = orders[0];

  return (
    <main className="page account-page">
      <div className="page-intro">
        <p className="eyebrow">My account</p>
        <h1>Hello, {user.name.split(' ')[0]}</h1>
        <p className="muted">{user.email}</p>
      </div>

      <div className="account-grid">
        <section className="account-panel">
          <h2>Quick links</h2>
          <div className="account-links">
            <Link to="/account/orders">Order history</Link>
            <Link to="/account/profile">Profile & address</Link>
            <Link to="/shop">Continue shopping</Link>
            <button type="button" className="linkish" onClick={signout}>
              Sign out
            </button>
          </div>
        </section>

        <section className="account-panel">
          <h2>Latest order</h2>
          {!latest && <p className="muted">No orders yet.</p>}
          {latest && (
            <div className="order-preview">
              <div className="summary-row">
                <span>Status</span>
                <span className={`status-pill status-${latest.status}`}>{latest.status}</span>
              </div>
              <div className="summary-row">
                <span>Placed</span>
                <span>{new Date(latest.createdAt).toLocaleDateString('en-IN')}</span>
              </div>
              <div className="summary-row total">
                <span>Total</span>
                <span>{formatINR(latest.total)}</span>
              </div>
              <Link to={`/account/orders/${latest._id}`} className="btn btn-secondary">
                View details
              </Link>
            </div>
          )}
        </section>

        <section className="account-panel">
          <h2>Saved addresses</h2>
          {(user.addresses || []).length === 0 && (
            <p className="muted">No addresses saved yet.</p>
          )}
          <div className="account-address-list">
            {(user.addresses || []).map((addr) => (
              <p key={addr.id}>
                <strong>
                  {addr.label || 'Address'}
                  {addr.isDefault ? ' · Default' : ''}
                </strong>
                <br />
                {addr.line1}
                <br />
                {addr.city}
                {addr.state ? `, ${addr.state}` : ''} {addr.pincode}
              </p>
            ))}
          </div>
          <Link to="/account/profile" className="btn btn-ghost">
            Manage addresses
          </Link>
        </section>
      </div>
    </main>
  );
}
