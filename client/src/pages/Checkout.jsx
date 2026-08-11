import { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { api, formatINR } from '../lib/api';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const blankCustomer = {
  name: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
};

function customerFromAddress(user, addr) {
  return {
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: addr?.line1 || '',
    city: addr?.city || '',
    state: addr?.state || '',
    pincode: addr?.pincode || '',
  };
}

export default function Checkout() {
  const navigate = useNavigate();
  const { user, loading, refreshUser } = useAuth();
  const { items, subtotal, shipping, total, clearCart } = useCart();
  const addresses = user?.addresses || [];
  const defaultAddr = addresses.find((a) => a.isDefault) || addresses[0] || null;

  const [selectedAddressId, setSelectedAddressId] = useState('new');
  const [customer, setCustomer] = useState(blankCustomer);
  const [saveNewAddress, setSaveNewAddress] = useState(false);
  const [newLabel, setNewLabel] = useState('Home');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) return;
    if (defaultAddr) {
      setSelectedAddressId(defaultAddr.id);
      setCustomer(customerFromAddress(user, defaultAddr));
      setSaveNewAddress(false);
    } else {
      setSelectedAddressId('new');
      setCustomer({
        ...blankCustomer,
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
      });
    }
  }, [user]);

  if (loading) {
    return (
      <main className="page">
        <p className="muted">Loading…</p>
      </main>
    );
  }

  if (!user) {
    return <Navigate to="/signin" replace state={{ from: '/checkout' }} />;
  }

  if (items.length === 0) {
    return (
      <main className="page">
        <p>Your cart is empty.</p>
        <Link to="/shop">Go to shop</Link>
      </main>
    );
  }

  const usingSaved = selectedAddressId !== 'new';

  const selectSaved = (addr) => {
    setSelectedAddressId(addr.id);
    setCustomer(customerFromAddress(user, addr));
    setSaveNewAddress(false);
    setError('');
  };

  const selectNew = () => {
    setSelectedAddressId('new');
    setCustomer({
      name: user.name || '',
      email: user.email || '',
      phone: user.phone || '',
      address: '',
      city: '',
      state: '',
      pincode: '',
    });
  };

  const onChange = (e) => {
    setCustomer((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      if (!usingSaved && saveNewAddress) {
        await api.addAddress({
          label: newLabel || 'Home',
          line1: customer.address,
          city: customer.city,
          state: customer.state || '',
          pincode: customer.pincode,
          isDefault: addresses.length === 0,
        });
        await refreshUser();
      }

      const order = await api.createOrder({
        customer: {
          name: customer.name,
          email: customer.email,
          phone: customer.phone,
          address: customer.address,
          city: customer.city,
          pincode: customer.pincode,
        },
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
        paymentMethod,
        notes,
      });
      clearCart();
      navigate(`/account/orders/${order._id}`);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="page checkout-page">
      <div className="page-intro">
        <h1>Checkout</h1>
        <p>Signed in as {user.email}. Choose a saved address or enter a new one.</p>
      </div>

      <form className="checkout-layout" onSubmit={onSubmit}>
        <div className="form-panel">
          <h2>Delivery address</h2>

          {addresses.length > 0 && (
            <div className="address-picker">
              {addresses.map((addr) => (
                <button
                  key={addr.id}
                  type="button"
                  className={`address-pick-card${selectedAddressId === addr.id ? ' active' : ''}`}
                  onClick={() => selectSaved(addr)}
                >
                  <div className="saved-address-top">
                    <strong>{addr.label || 'Address'}</strong>
                    {addr.isDefault && <span className="default-pill">Default</span>}
                  </div>
                  <p>
                    {addr.line1}
                    <br />
                    {addr.city}
                    {addr.state ? `, ${addr.state}` : ''} {addr.pincode}
                  </p>
                </button>
              ))}
              <button
                type="button"
                className={`address-pick-card address-pick-new${selectedAddressId === 'new' ? ' active' : ''}`}
                onClick={selectNew}
              >
                <strong>+ New address</strong>
                <p>Deliver to a different location</p>
              </button>
            </div>
          )}

          <div className="form-grid">
            <label>
              Full name
              <input name="name" required value={customer.name} onChange={onChange} />
            </label>
            <label>
              Email
              <input type="email" name="email" required value={customer.email} onChange={onChange} />
            </label>
            <label>
              Phone
              <input name="phone" required value={customer.phone} onChange={onChange} />
            </label>
            <label className="full">
              Address
              <textarea
                name="address"
                required
                rows={3}
                value={customer.address}
                onChange={onChange}
                readOnly={usingSaved}
              />
            </label>
            <label>
              City
              <input
                name="city"
                required
                value={customer.city}
                onChange={onChange}
                readOnly={usingSaved}
              />
            </label>
            <label>
              State
              <input
                name="state"
                value={customer.state}
                onChange={onChange}
                readOnly={usingSaved}
              />
            </label>
            <label>
              Pincode
              <input
                name="pincode"
                required
                value={customer.pincode}
                onChange={onChange}
                readOnly={usingSaved}
              />
            </label>
          </div>

          {!usingSaved && (
            <div className="save-address-row">
              <label className="checkbox-row">
                <input
                  type="checkbox"
                  checked={saveNewAddress}
                  onChange={(e) => setSaveNewAddress(e.target.checked)}
                />
                Save this address for next time
              </label>
              {saveNewAddress && (
                <label>
                  Address label
                  <input
                    value={newLabel}
                    onChange={(e) => setNewLabel(e.target.value)}
                    placeholder="Home, Office…"
                  />
                </label>
              )}
            </div>
          )}

          {addresses.length === 0 && (
            <p className="muted tiny">
              Tip: you can also manage addresses anytime from{' '}
              <Link to="/account/profile">Profile & addresses</Link>.
            </p>
          )}

          <h2>Payment</h2>
          <div className="payment-options">
            <label className={paymentMethod === 'cod' ? 'pay active' : 'pay'}>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              Cash on Delivery
            </label>
            <label className={paymentMethod === 'upi' ? 'pay active' : 'pay'}>
              <input
                type="radio"
                name="payment"
                checked={paymentMethod === 'upi'}
                onChange={() => setPaymentMethod('upi')}
              />
              UPI (pay on confirmation)
            </label>
          </div>

          <label>
            Order notes
            <textarea rows={3} value={notes} onChange={(e) => setNotes(e.target.value)} />
          </label>
        </div>

        <aside className="cart-summary">
          <h2>Your order</h2>
          {items.map((i) => (
            <div className="summary-row" key={i.productId}>
              <span>
                {i.name} × {i.quantity}
              </span>
              <span>{formatINR(i.price * i.quantity)}</span>
            </div>
          ))}
          <div className="summary-row">
            <span>Shipping</span>
            <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>{formatINR(total)}</span>
          </div>
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn btn-primary block" disabled={submitting}>
            {submitting ? 'Placing order…' : `Place order · ${formatINR(total)}`}
          </button>
          <p className="muted tiny">Subtotal {formatINR(subtotal)}</p>
        </aside>
      </form>
    </main>
  );
}
