// ===== Register.jsx =====
// 📘 Page para mag-register ng bagong user

import { useState } from 'react';
import axios from 'axios';

export default function Register() {
  // 🧠 useState — para ma-store ang input values ng form
  const [form, setForm] = useState({ username: '', password: '' });

  // 💾 Function para isend ang registration data sa backend
  const handleSubmit = async e => {
    e.preventDefault(); // ❌ Iwas page reload
    try {
      // 📤 Ipadala ang username at password sa backend
      const res = await axios.post('http://localhost:5000/api/register', form);
      alert(res.data.message); // ✅ Ipakita message galing sa backend
    } catch (err) {
      alert('❌ Error sa registration');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>📝 Register</h2>

      {/* 📥 Username input */}
      <input
        placeholder="Username"
        onChange={e => setForm({ ...form, username: e.target.value })}
      /><br/>

      {/* 🔒 Password input */}
      <input
        type="password"
        placeholder="Password"
        onChange={e => setForm({ ...form, password: e.target.value })}
      /><br/>

      {/* 🔘 Submit button */}
      <button type="submit">Register</button>
    </form>
  );
}
