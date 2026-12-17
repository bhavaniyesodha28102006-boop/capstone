import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { api } from '../api.js';

export default function Login({ onLogin }) {
  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email';
    if (!form.password) found.password = 'Password is required';
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    setMessage('');
    try {
      onLogin(await api('/auth/login', { method: 'POST', body: form }));
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h1>Login</h1>
      {message && <p className="alert">{message}</p>}
      <FormField label="Email" type="email" name="email" value={form.email} onChange={handleChange} error={errors.email} />
      <FormField label="Password" type="password" name="password" value={form.password} onChange={handleChange} error={errors.password} />
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Login'}</button>
      <p>New user? <Link to="/register">Register here</Link></p>
    </form>
  );
}
