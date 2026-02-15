import React from 'react'
import ReactDOM from 'react-dom/client'
import App from '@/App.jsx'
import '@/index.css'
import emailjs from '@emailjs/browser';

// Inserisci questo subito dopo gli import
emailjs.init("LA_TUA_PUBLIC_KEY");

ReactDOM.createRoot(document.getElementById('root')).render(
  <App />
)
