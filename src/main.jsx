import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles/global.css';
import { initTranslation } from './services/translate';

// GitHub Pages SPA fallback: public/404.html stores the requested deep link, restore it here.
try {
  const redirect = sessionStorage.getItem('spa-redirect');
  if (redirect) {
    sessionStorage.removeItem('spa-redirect');
    window.history.replaceState(null, '', redirect);
  }
} catch {
  /* sessionStorage unavailable */
}

initTranslation();

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
