import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { api, formatINR } from '../lib/api';

export default function OrderSuccess() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);

  useEffect(() => {
    api.getOrder(id).then(setOrder).catch(console.error);
  }, [id]);

  if (!order) {
    return (
      <main className="page">
        <p className="muted">Loading order…</p>
      </main>
    );
  }

  return (
    <main className="page">
      <div className="success-panel">
        <p className="eyebrow">Order confirmed</p>
        <h1>Thank you, {order.customer.name}!</h1>
        <p>
          Order <strong>{order._id}</strong> is {order.status}. We’ll reach out at {order.customer.email}.
        </p>
        <div className="summary-row total">
          <span>Total paid / payable</span>
          <span>{formatINR(order.total)}</span>
        </div>
        <div className="cta-row">
          <Link to="/shop" className="btn btn-primary">
            Continue shopping
          </Link>
          <Link to="/" className="btn btn-ghost">
            Home
          </Link>
        </div>
      </div>
    </main>
  );
}
