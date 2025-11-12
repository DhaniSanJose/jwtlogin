// ===== Login.jsx =====
// 📘 Page para mag-login at kumuha ng JWT token

import { useState } from 'react';
import axios from 'axios';

export default function Login() {
  // 🧠 Local state para sa username at password
  const [form, setForm] = useState({ username: '', password: '' });

  // 🔐 Function kapag nag-submit ng form
  const handleSubmit = async e => {
    e.preventDefault(); // ❌ Para di mag-refresh
    try {
      // 📤 Ipadala credentials sa backend
      const res = await axios.post('http://localhost:5000/api/login', form);

      // 💾 I-save ang token sa localStorage para magamit sa protected routes
      localStorage.setItem('token', res.data.token);

      alert('✅ Login successful!');
    } catch (err) {
      alert('❌ Invalid credentials');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>🔑 Login</h2>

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
      <button type="submit">Login</button>
    </form>
  );
}
