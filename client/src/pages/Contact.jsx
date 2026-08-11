import { useState } from 'react';
import { api } from '../lib/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const [error, setError] = useState('');

  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const onSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setStatus('');
    try {
      const res = await api.contact(form);
      setStatus(res.message);
      setForm({ name: '', email: '', message: '' });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="page contact-page">
      <div className="page-intro">
        <h1>Contact us</h1>
        <p>Need help with an order or have a question? We usually reply within one business day.</p>
      </div>

      <form className="contact-form" onSubmit={onSubmit}>
        <label>
          Name
          <input name="name" required value={form.name} onChange={onChange} />
        </label>
        <label>
          Email
          <input type="email" name="email" required value={form.email} onChange={onChange} />
        </label>
        <label>
          Message
          <textarea name="message" required rows={5} value={form.message} onChange={onChange} />
        </label>
        {status && <p className="success">{status}</p>}
        {error && <p className="error">{error}</p>}
        <button type="submit" className="btn btn-primary">
          Send message
        </button>
      </form>
    </main>
  );
}
