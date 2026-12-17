import { useEffect, useState } from 'react';
import MedicineCard from '../components/MedicineCard.jsx';
import { api } from '../api.js';
import { formatTime, getLabel, todayString } from '../utils/reminder.js';

export default function Dashboard() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [showAll, setShowAll] = useState(false);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    async function load() {
      try {
        setMedicines(await api('/medicines'));
      } catch (error) {
        setMessage(error.message);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Refresh the reminder labels regularly (at least once every minute)
  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(timer);
  }, []);

  async function markTaken(id) {
    try {
      const updated = await api(`/medicines/${id}`, { method: 'PUT', body: { status: 'Taken' } });
      setMedicines((list) => list.map((m) => (m._id === id ? updated : m)));
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function deleteMedicine(id) {
    if (!window.confirm('Delete this medicine?')) return;
    try {
      await api(`/medicines/${id}`, { method: 'DELETE' });
      setMedicines((list) => list.filter((m) => m._id !== id));
    } catch (error) {
      setMessage(error.message);
    }
  }

  // The server already returns medicines sorted by date and time
  const today = todayString(now);
  const todays = medicines.filter((m) => m.date.slice(0, 10) === today);
  const visible = showAll ? medicines : todays;
  const due = todays.filter((m) => getLabel(m, now) === 'Due Now');

  if (loading) return <p>Loading...</p>;

  return (
    <section>
      <h1>{showAll ? 'All Medicines' : "Today's Medicines"}</h1>
      {message && <p className="alert">{message}</p>}

      {due.length > 0 && (
        <div className="reminder" role="alert">
          <strong>⏰ Time to take your medicine</strong>
          {due.map((m) => (
            <div key={m._id}>{m.medicineName} ({m.dosage}) at {formatTime(m.time)}</div>
          ))}
        </div>
      )}

      <div className="tabs">
        <button className={showAll ? 'btn secondary' : 'btn'} onClick={() => setShowAll(false)}>Today</button>
        <button className={showAll ? 'btn' : 'btn secondary'} onClick={() => setShowAll(true)}>All</button>
      </div>

      {visible.length === 0 ? (
        <p>No medicines {showAll ? 'added yet' : 'for today'}. Use “+ Add Medicine”.</p>
      ) : (
        <ul className="list">
          {visible.map((m) => (
            <MedicineCard
              key={m._id}
              medicine={m}
              label={getLabel(m, now)}
              showDate={showAll}
              onTaken={markTaken}
              onDelete={deleteMedicine}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
