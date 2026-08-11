import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const emptySignIn = { email: '', password: '' };
const emptySignUp = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export default function AuthModal({ open, onClose, initialTab = 'signin' }) {
  const { signin, signup } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [tab, setTab] = useState(initialTab);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formKey, setFormKey] = useState(0);
  const [signInForm, setSignInForm] = useState(emptySignIn);
  const [signUpForm, setSignUpForm] = useState(emptySignUp);

  const resetForms = () => {
    setSignInForm(emptySignIn);
    setSignUpForm(emptySignUp);
    setError('');
    setSubmitting(false);
    setFormKey((k) => k + 1);
  };

  useEffect(() => {
    if (open) {
      setTab(initialTab);
      resetForms();
    }
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  const afterAuth = () => {
    resetForms();
    onClose();
    navigate(location.state?.from || '/account', { replace: true });
  };

  const onSignIn = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await signin(signInForm.email, signInForm.password);
      afterAuth();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const onSignUp = async (e) => {
    e.preventDefault();
    setError('');
    if (signUpForm.password !== signUpForm.confirmPassword) {
      setError('Passwords do not match');
      return;
    }
    setSubmitting(true);
    try {
      await signup({
        name: signUpForm.name,
        email: signUpForm.email,
        phone: signUpForm.phone,
        password: signUpForm.password,
      });
      afterAuth();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  };

  const switchTab = (next) => {
    setTab(next);
    resetForms();
  };

  const handleClose = () => {
    resetForms();
    onClose();
  };

  return createPortal(
    <div className="auth-overlay" onClick={handleClose} role="presentation">
      <div
        className="auth-modal"
        role="dialog"
        aria-modal="true"
        aria-label="Account access"
        onClick={(e) => e.stopPropagation()}
      >
        <button type="button" className="auth-close" onClick={handleClose} aria-label="Close">
          ×
        </button>

        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'signin'}
            className={tab === 'signin' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchTab('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'signup'}
            className={tab === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchTab('signup')}
          >
            Sign up
          </button>
        </div>

        {tab === 'signin' ? (
          <form key={`signin-${formKey}`} className="auth-form" onSubmit={onSignIn} autoComplete="off">
            <h2>Welcome back</h2>
            <p className="muted">Access orders, profile, and faster checkout.</p>
            <label>
              Email
              <input
                type="email"
                name="signin-email"
                required
                autoComplete="off"
                value={signInForm.email}
                onChange={(e) => setSignInForm((p) => ({ ...p, email: e.target.value }))}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="signin-password"
                required
                autoComplete="new-password"
                value={signInForm.password}
                onChange={(e) => setSignInForm((p) => ({ ...p, password: e.target.value }))}
              />
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn btn-primary block" disabled={submitting}>
              {submitting ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        ) : (
          <form key={`signup-${formKey}`} className="auth-form" onSubmit={onSignUp} autoComplete="off">
            <h2>Create account</h2>
            <p className="muted">Save addresses, track orders, and checkout faster.</p>
            <label>
              Full name
              <input
                name="signup-name"
                required
                autoComplete="off"
                value={signUpForm.name}
                onChange={(e) => setSignUpForm((p) => ({ ...p, name: e.target.value }))}
              />
            </label>
            <label>
              Email
              <input
                type="email"
                name="signup-email"
                required
                autoComplete="off"
                value={signUpForm.email}
                onChange={(e) => setSignUpForm((p) => ({ ...p, email: e.target.value }))}
              />
            </label>
            <label>
              Phone
              <input
                name="signup-phone"
                autoComplete="off"
                value={signUpForm.phone}
                onChange={(e) => setSignUpForm((p) => ({ ...p, phone: e.target.value }))}
              />
            </label>
            <label>
              Password
              <input
                type="password"
                name="signup-password"
                required
                minLength={6}
                autoComplete="new-password"
                value={signUpForm.password}
                onChange={(e) => setSignUpForm((p) => ({ ...p, password: e.target.value }))}
              />
            </label>
            <label>
              Confirm password
              <input
                type="password"
                name="signup-confirm"
                required
                minLength={6}
                autoComplete="new-password"
                value={signUpForm.confirmPassword}
                onChange={(e) =>
                  setSignUpForm((p) => ({ ...p, confirmPassword: e.target.value }))
                }
              />
            </label>
            {error && <p className="error">{error}</p>}
            <button type="submit" className="btn btn-primary block" disabled={submitting}>
              {submitting ? 'Creating…' : 'Sign up'}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body
  );
}
