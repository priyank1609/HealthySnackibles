import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../lib/api';
import { useAuth } from '../context/AuthContext';

const emptyAddress = {
  label: 'Home',
  line1: '',
  city: '',
  state: '',
  pincode: '',
  isDefault: false,
};

export default function Profile() {
  const { user, refreshUser } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    phone: user?.phone || '',
  });
  const [addressForm, setAddressForm] = useState(emptyAddress);
  const [editingId, setEditingId] = useState(null);
  const [passwords, setPasswords] = useState({
    currentPassword: '',
    newPassword: '',
  });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [addrMessage, setAddrMessage] = useState('');
  const [addrError, setAddrError] = useState('');
  const [passMessage, setPassMessage] = useState('');
  const [passError, setPassError] = useState('');
  const [savingAddr, setSavingAddr] = useState(false);

  useEffect(() => {
    if (!user) return;
    setForm({
      name: user.name || '',
      phone: user.phone || '',
    });
  }, [user]);

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const onAddressChange = (e) => {
    const { name, value, type, checked } = e.target;
    setAddressForm((prev) => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const saveProfile = async (e) => {
    e.preventDefault();
    setError('');
    setMessage('');
    try {
      await api.updateProfile({
        name: form.name,
        phone: form.phone,
      });
      await refreshUser();
      setMessage('Profile updated');
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = (addr) => {
    setEditingId(addr.id);
    setAddressForm({
      label: addr.label || 'Home',
      line1: addr.line1 || '',
      city: addr.city || '',
      state: addr.state || '',
      pincode: addr.pincode || '',
      isDefault: !!addr.isDefault,
    });
    setAddrMessage('');
    setAddrError('');
  };

  const resetAddressForm = () => {
    setEditingId(null);
    setAddressForm(emptyAddress);
  };

  const saveAddress = async (e) => {
    e.preventDefault();
    setAddrError('');
    setAddrMessage('');
    setSavingAddr(true);
    try {
      if (editingId) {
        await api.updateAddress(editingId, addressForm);
        setAddrMessage('Address updated');
      } else {
        await api.addAddress(addressForm);
        setAddrMessage('Address saved');
      }
      await refreshUser();
      resetAddressForm();
    } catch (err) {
      setAddrError(err.message);
    } finally {
      setSavingAddr(false);
    }
  };

  const makeDefault = async (id) => {
    setAddrError('');
    try {
      await api.setDefaultAddress(id);
      await refreshUser();
      setAddrMessage('Default address updated');
    } catch (err) {
      setAddrError(err.message);
    }
  };

  const removeAddress = async (id) => {
    if (!window.confirm('Remove this address?')) return;
    setAddrError('');
    try {
      await api.deleteAddress(id);
      await refreshUser();
      if (editingId === id) resetAddressForm();
      setAddrMessage('Address removed');
    } catch (err) {
      setAddrError(err.message);
    }
  };

  const savePassword = async (e) => {
    e.preventDefault();
    setPassError('');
    setPassMessage('');
    try {
      await api.updatePassword(passwords);
      setPasswords({ currentPassword: '', newPassword: '' });
      setPassMessage('Password updated');
    } catch (err) {
      setPassError(err.message);
    }
  };

  const addresses = user?.addresses || [];

  return (
    <main className="page">
      <div className="page-intro">
        <p className="eyebrow">Account</p>
        <h1>Profile & addresses</h1>
        <Link to="/account">← Back to account</Link>
      </div>

      <div className="profile-grid">
        <form className="form-panel" onSubmit={saveProfile}>
          <h2>Personal details</h2>
          <div className="form-grid">
            <label>
              Full name
              <input name="name" required value={form.name} onChange={onChange} />
            </label>
            <label>
              Phone
              <input name="phone" value={form.phone} onChange={onChange} />
            </label>
            <label className="full">
              Email
              <input value={user.email} disabled />
            </label>
          </div>
          {message && <p className="success">{message}</p>}
          {error && <p className="error">{error}</p>}
          <button type="submit" className="btn btn-primary">
            Save profile
          </button>
        </form>

        <form className="form-panel" onSubmit={savePassword}>
          <h2>Change password</h2>
          <label>
            Current password
            <input
              type="password"
              required
              value={passwords.currentPassword}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, currentPassword: e.target.value }))
              }
            />
          </label>
          <label>
            New password
            <input
              type="password"
              required
              minLength={6}
              value={passwords.newPassword}
              onChange={(e) =>
                setPasswords((prev) => ({ ...prev, newPassword: e.target.value }))
              }
            />
          </label>
          {passMessage && <p className="success">{passMessage}</p>}
          {passError && <p className="error">{passError}</p>}
          <button type="submit" className="btn btn-secondary">
            Update password
          </button>
        </form>
      </div>

      <section className="form-panel address-manager">
        <div className="address-manager-head">
          <h2>Saved addresses</h2>
          <p className="muted">Add multiple delivery addresses and set one as default.</p>
        </div>

        <div className="saved-address-grid">
          {addresses.length === 0 && <p className="muted">No addresses saved yet.</p>}
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className={`saved-address-card${addr.isDefault ? ' is-default' : ''}`}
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
              <div className="saved-address-actions">
                <button type="button" className="text-btn" onClick={() => startEdit(addr)}>
                  Edit
                </button>
                {!addr.isDefault && (
                  <button type="button" className="text-btn" onClick={() => makeDefault(addr.id)}>
                    Make default
                  </button>
                )}
                <button type="button" className="text-btn danger" onClick={() => removeAddress(addr.id)}>
                  Remove
                </button>
              </div>
            </article>
          ))}
        </div>

        <form className="address-form" onSubmit={saveAddress}>
          <h3>{editingId ? 'Edit address' : 'Add new address'}</h3>
          <div className="form-grid">
            <label>
              Label
              <input
                name="label"
                placeholder="Home, Office…"
                value={addressForm.label}
                onChange={onAddressChange}
              />
            </label>
            <label className="full">
              Address
              <textarea
                name="line1"
                required
                rows={2}
                value={addressForm.line1}
                onChange={onAddressChange}
              />
            </label>
            <label>
              City
              <input name="city" required value={addressForm.city} onChange={onAddressChange} />
            </label>
            <label>
              State
              <input name="state" value={addressForm.state} onChange={onAddressChange} />
            </label>
            <label>
              Pincode
              <input
                name="pincode"
                required
                value={addressForm.pincode}
                onChange={onAddressChange}
              />
            </label>
            <label className="checkbox-row full">
              <input
                type="checkbox"
                name="isDefault"
                checked={addressForm.isDefault}
                onChange={onAddressChange}
              />
              Set as default address
            </label>
          </div>
          {addrMessage && <p className="success">{addrMessage}</p>}
          {addrError && <p className="error">{addrError}</p>}
          <div className="cta-row">
            <button type="submit" className="btn btn-primary" disabled={savingAddr}>
              {savingAddr ? 'Saving…' : editingId ? 'Update address' : 'Add address'}
            </button>
            {editingId && (
              <button type="button" className="btn btn-ghost" onClick={resetAddressForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>
    </main>
  );
}
