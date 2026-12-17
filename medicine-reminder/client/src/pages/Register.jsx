import { useState } from 'react';
import { Link } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { api } from '../api.js';

export default function Register({ onLogin }) {
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.name.trim()) found.name = 'Name is required';
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) found.email = 'Enter a valid email';
    if (form.password.length < 6) found.password = 'Password must be at least 6 characters';
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    setMessage('');
    try {
      onLogin(await api('/auth/register', { method: 'POST', body: form }));
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h1>Register</h1>
      {message && <p className="alert">{message}</p>}
      <FormField label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
      <FormField label="Email" type="email" name="email" value={form.email} onChange={handleChange} error={errors.email} />
      <FormField label="Password" type="password" name="password" value={form.password} onChange={handleChange} error={errors.password} />
      <button className="btn" disabled={busy}>{busy ? 'Please wait...' : 'Register'}</button>
      <p>Already registered? <Link to="/login">Login</Link></p>
    </form>
  );
}
