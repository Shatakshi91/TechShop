import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3500,
          style: {
            background: '#0d1b5e',
            color: '#e2e8f0',
            borderRadius: '12px',
            border: '1px solid rgba(6,182,212,0.3)',
            boxShadow: '0 4px 24px rgba(6,182,212,0.15)',
            fontFamily: "'Inter', sans-serif",
            fontSize: '14px',
          },
          success: { iconTheme: { primary: '#22d3ee', secondary: '#060d3a' } },
          error:   { iconTheme: { primary: '#f87171', secondary: '#060d3a' } },
        }}
      />
    </BrowserRouter>
  </React.StrictMode>,
)
