import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AuthShell from './AuthShell';

const Login = () => {
  const { login } = useAuth();
  const { state } = useLocation();
  const [form, setForm] = useState({ email: '', password: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const set = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    setBusy(true);
    setError('');
    const result = await login(form);
    // On success the route redirects and this form unmounts.
    if (!result.success) {
      setError(result.error);
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Sign in"
      productId={3}
      color="#C9E4B4"
      intro={
        <>
          {state?.from === '/checkout' ? 'Sign in to finish your order. ' : ''}New here?{' '}
          <Link to="/register" state={state} className="font-semibold text-ink underline underline-offset-4">Create an account</Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        <div>
          <label htmlFor="email" className="label">Email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={set} className="field" />
        </div>
        <div>
          <label htmlFor="password" className="label">Password</label>
          <input id="password" name="password" type="password" autoComplete="current-password" required value={form.password} onChange={set} className="field" />
        </div>
        {error && <p role="alert" className="rounded-2xl bg-accent/15 px-4 py-3 text-sm font-semibold">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full py-4">{busy ? 'Signing in' : 'Sign in'}</button>
      </form>
    </AuthShell>
  );
};

export default Login;
