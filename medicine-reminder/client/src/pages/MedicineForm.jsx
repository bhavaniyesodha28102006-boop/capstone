import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import FormField from '../components/FormField.jsx';
import { api } from '../api.js';
import { todayString } from '../utils/reminder.js';

const emptyForm = () => ({ medicineName: '', dosage: '', date: todayString(), time: '', notes: '', status: 'Pending' });

// One page for both Add and Edit: an id in the URL means Edit
export default function MedicineForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [form, setForm] = useState(emptyForm);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const [busy, setBusy] = useState(Boolean(id));

  useEffect(() => {
    setErrors({});
    setMessage('');
    if (!id) {
      setForm(emptyForm());
      setBusy(false);
      return;
    }
    async function load() {
      try {
        const m = await api(`/medicines/${id}`);
        setForm({ medicineName: m.medicineName, dosage: m.dosage, date: m.date.slice(0, 10), time: m.time, notes: m.notes, status: m.status });
        setBusy(false);
      } catch (error) {
        setMessage(error.message); // Save stays disabled if loading fails
      }
    }
    load();
  }, [id]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    const found = {};
    if (!form.medicineName.trim()) found.medicineName = 'Medicine name is required';
    if (!form.dosage.trim()) found.dosage = 'Dosage is required';
    if (!form.date) found.date = 'Date is required';
    if (!form.time) found.time = 'Time is required';
    setErrors(found);
    if (Object.keys(found).length) return;

    setBusy(true);
    try {
      await api(id ? `/medicines/${id}` : '/medicines', { method: id ? 'PUT' : 'POST', body: form });
      navigate('/');
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <h1>{id ? 'Edit Medicine' : 'Add Medicine'}</h1>
      {message && <p className="alert">{message}</p>}
      <FormField label="Medicine Name" name="medicineName" value={form.medicineName} onChange={handleChange} error={errors.medicineName} />
      <FormField label="Dosage" name="dosage" placeholder="1 tablet or 5 ml" value={form.dosage} onChange={handleChange} error={errors.dosage} />
      <FormField label="Date" type="date" name="date" value={form.date} onChange={handleChange} error={errors.date} />
      <FormField label="Time" type="time" name="time" value={form.time} onChange={handleChange} error={errors.time} />
      <FormField label="Notes (optional)" name="notes" placeholder="after food" value={form.notes} onChange={handleChange} />
      {id && (
        <label className="field">
          <span>Status</span>
          <select name="status" value={form.status} onChange={handleChange}>
            <option>Pending</option>
            <option>Taken</option>
          </select>
        </label>
      )}
      <button className="btn" disabled={busy}>{id ? 'Update' : 'Save'}</button>
      <button type="button" className="btn secondary" onClick={() => navigate('/')}>Cancel</button>
    </form>
  );
}
