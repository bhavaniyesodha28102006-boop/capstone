import { Link } from 'react-router-dom';

export default function Navbar({ user, onLogout }) {
  return (
    <header className="navbar">
      <Link to="/" className="brand">💊 Medicine Reminder</Link>
      {user && (
        <nav>
          <span>Hello, {user.name}</span>
          <Link to="/add" className="btn">+ Add Medicine</Link>
          <button className="btn secondary" onClick={onLogout}>Logout</button>
        </nav>
      )}
    </header>
  );
}
