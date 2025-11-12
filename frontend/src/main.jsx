// ===== main.jsx =====
// 📘 Entry point ng React app — dito nagsisimula ang buong frontend

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';

// 🧩 I-render ang App component papunta sa HTML element na may id="root"
ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App /> {/* Main component ng ating app */}
  </React.StrictMode>,
);
