// ===== App.jsx =====
// 📘 Main layout ng ating React app — naglalaman ng routing at navigation

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import Navbar from './components/Navbar';

// 🧭 BrowserRouter — para gumana ang navigation (SPA style)
function App() {
  return (
    <BrowserRouter>
      {/* 📍 Navbar — para sa links sa taas */}
      <Navbar />

      {/* 📜 Routes — dito natin dinefine kung anong component ang lalabas per URL */}
      <Routes>
        <Route path="/" element={<Login />} />          {/* Default: Login page */}
        <Route path="/register" element={<Register />} />{/* Register page */}
        <Route path="/dashboard" element={<Dashboard />} />{/* Protected dashboard */}
      </Routes>
    </BrowserRouter>
  );
}

export default App;
