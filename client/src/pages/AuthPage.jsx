import { useEffect, useState } from 'react';
import { Navigate, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const emptySignIn = { email: '', password: '' };
const emptySignUp = {
  name: '',
  email: '',
  phone: '',
  password: '',
  confirmPassword: '',
};

export default function AuthPage() {
  const { signin, signup, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [params] = useSearchParams();
  const defaultTab =
    location.pathname.includes('signup') || params.get('tab') === 'signup' ? 'signup' : 'signin';
  const [tab, setTab] = useState(defaultTab);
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
    setTab(defaultTab);
    resetForms();
  }, [location.pathname, location.key, defaultTab]);

  if (user) return <Navigate to="/account" replace />;

  const goAfter = () => navigate(location.state?.from || '/account', { replace: true });

  const onSignIn = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');
    try {
      await signin(signInForm.email, signInForm.password);
      resetForms();
      goAfter();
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
      resetForms();
      goAfter();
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

  return (
    <main className="page auth-page">
      <div className="auth-card">
        <div className="auth-tabs" role="tablist">
          <button
            type="button"
            className={tab === 'signin' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchTab('signin')}
          >
            Sign in
          </button>
          <button
            type="button"
            className={tab === 'signup' ? 'auth-tab active' : 'auth-tab'}
            onClick={() => switchTab('signup')}
          >
            Sign up
          </button>
        </div>

        {tab === 'signin' ? (
          <form key={`signin-${formKey}`} className="auth-form" onSubmit={onSignIn} autoComplete="off">
            <h1>Welcome back</h1>
            <p className="muted">Access your orders, profile, and faster checkout.</p>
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
            <h1>Create account</h1>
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
    </main>
  );
}
