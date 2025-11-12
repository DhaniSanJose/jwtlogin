// ===== Navbar.jsx =====
// 📘 Simpleng navigation bar para lumipat ng page

import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    // 🎨 Simple navigation bar
    <nav style={{ background: '#eee', padding: '10px' }}>
      {/* 🧭 Mga Link papunta sa iba't ibang route */}
      <Link to="/">Login</Link> |{' '}
      <Link to="/register">Register</Link> |{' '}
      <Link to="/dashboard">Dashboard</Link>
    </nav>
  );
}
