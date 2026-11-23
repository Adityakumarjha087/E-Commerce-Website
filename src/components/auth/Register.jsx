import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import AuthShell from './AuthShell';

const fields = [
  { name: 'name', label: 'Full name', type: 'text', autoComplete: 'name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', label: 'Password (6 characters or more)', type: 'password', autoComplete: 'new-password', minLength: 6 },
  { name: 'confirm', label: 'Repeat password', type: 'password', autoComplete: 'new-password', minLength: 6 },
];

const Register = () => {
  const { register } = useAuth();
  const { state } = useLocation();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirm) return setError('The two passwords are different.');
    setBusy(true);
    setError('');
    const { name, email, password } = form;
    const result = await register({ name, email, password });
    // On success the route redirects and this form unmounts.
    if (!result.success) {
      setError(result.error);
      setBusy(false);
    }
  };

  return (
    <AuthShell
      title="Create account"
      productId={17}
      color="#FFC9C2"
      intro={
        <>
          Already registered?{' '}
          <Link to="/login" state={state} className="font-semibold text-ink underline underline-offset-4">Sign in</Link>
        </>
      }
    >
      <form onSubmit={submit} className="space-y-5">
        {fields.map(({ name, label, ...rest }) => (
          <div key={name}>
            <label htmlFor={name} className="label">{label}</label>
            <input id={name} name={name} required value={form[name]} onChange={(e) => setForm((f) => ({ ...f, [name]: e.target.value }))} className="field" {...rest} />
          </div>
        ))}
        {error && <p role="alert" className="rounded-2xl bg-accent/15 px-4 py-3 text-sm font-semibold">{error}</p>}
        <button type="submit" disabled={busy} className="btn btn-primary w-full py-4">{busy ? 'Creating account' : 'Create account'}</button>
      </form>
    </AuthShell>
  );
};

export default Register;
