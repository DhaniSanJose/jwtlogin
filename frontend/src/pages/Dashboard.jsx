// ===== Dashboard.jsx =====
// 📘 Protected page na nagpapakita ng listahan ng users
// 🧠 Kailangan ng valid JWT token bago makuha ang data

import { useEffect, useState } from 'react';
import axios from 'axios';

export default function Dashboard() {
  // 📦 State para i-store ang listahan ng users
  const [users, setUsers] = useState([]);

  // 🧭 useEffect — magra-run kapag unang load ng page
  useEffect(() => {
    const token = localStorage.getItem('token'); // 🔑 Kunin ang JWT token

    // 📡 Ipadala ang GET request para makuha ang users
    axios.get('http://localhost:5000/api/users', {
      headers: { Authorization: token } // 🪪 Ipadala ang token sa header
    })
    .then(res => {
      setUsers(res.data); // ✅ I-store ang listahan ng users
    })
    .catch(() => {
      alert('🚫 Unauthorized! Mag-login muna.');
    });
  }, []);

  return (
    <div>
      <h2>📋 User Dashboard</h2>

      {/* 🧑‍🤝‍🧑 Listahan ng mga registered users */}
      <ul>
        {users.map(u => (
          <li key={u.id}>{u.username}</li>
        ))}
      </ul>
    </div>
  );
}
