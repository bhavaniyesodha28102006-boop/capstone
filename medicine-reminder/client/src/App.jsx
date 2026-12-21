import { useState } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import ProtectedRoute from './components/ProtectedRoute.jsx';
import Login from './pages/Login.jsx';
import Register from './pages/Register.jsx';
import Dashboard from './pages/Dashboard.jsx';
import MedicineForm from './pages/MedicineForm.jsx';

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user') || 'null'));

  function handleLogin(data) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setUser(data.user);
  }

  function handleLogout() {
    localStorage.clear();
    setUser(null);
  }

  // Wrap a page so that only logged-in users can open it
  const protect = (page) => <ProtectedRoute user={user}>{page}</ProtectedRoute>;

  return (
    <>
      <Navbar user={user} onLogout={handleLogout} />
      <main className="container">
        <Routes>
          <Route path="/login" element={user ? <Navigate to="/" replace /> : <Login onLogin={handleLogin} />} />
          <Route path="/register" element={user ? <Navigate to="/" replace /> : <Register onLogin={handleLogin} />} />
          <Route path="/" element={protect(<Dashboard />)} />
          <Route path="/add" element={protect(<MedicineForm />)} />
          <Route path="/edit/:id" element={protect(<MedicineForm />)} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <footer>For learning purposes only. Not a medical product.</footer>
      <footer>
          <p>© 2026 Medicine Reminder Portal by <b>bhavani</b>, All rights reserved.</p> 
      </footer>
    </>
  );
}
