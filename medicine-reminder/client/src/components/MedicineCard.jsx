import { Link } from 'react-router-dom';
import { formatTime } from '../utils/reminder.js';

export default function MedicineCard({ medicine, label, showDate, onTaken, onDelete }) {
  const cssClass = label.toLowerCase().replace(' ', '-');

  return (
    <li className={`card ${cssClass}`}>
      <div>
        <div className="time">
          {formatTime(medicine.time)}
          {showDate && <small> · {medicine.date.slice(0, 10).split('-').reverse().join('-')}</small>}
        </div>
        <h3>{medicine.medicineName}</h3>
        <p>{medicine.dosage}{medicine.notes && ` · ${medicine.notes}`}</p>
      </div>
      <div className="actions">
        <span className={`badge ${cssClass}`}>{label}</span>
        {medicine.status !== 'Taken' && (
          <button className="btn" onClick={() => onTaken(medicine._id)}>Mark as Taken</button>
        )}
        <Link className="btn secondary" to={`/edit/${medicine._id}`}>Edit</Link>
        <button className="btn danger" onClick={() => onDelete(medicine._id)}>Delete</button>
      </div>
    </li>
  );
}
