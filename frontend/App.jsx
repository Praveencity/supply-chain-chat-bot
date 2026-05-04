import React, { useState, useRef, useEffect } from 'react'
// import './App.css'
import Chat from './components/Chat'

function App() {
  const [connected, setConnected] = useState(false)
  const [theme, setTheme] = useState('dark')

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark')
  }

  useEffect(() => {
    // Check if backend is available
    fetch('http://localhost:8000/health')
      .then(res => res.ok ? setConnected(true) : setConnected(false))
      .catch(() => setConnected(false))
  }, [])

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <h1>🏭 Supply Chain Chatbot</h1>
          <div style={{display: 'flex', gap: '16px', alignItems: 'center'}}>
            <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
              <span className="status-indicator"></span>
              {connected ? 'Connected' : 'Disconnected'}
            </div>
            <button 
              onClick={toggleTheme}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: '1px solid var(--border-glass)',
                color: 'var(--text-main)',
                cursor: 'pointer',
                padding: '8px 12px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s ease'
              }}
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? '☀️' : '🌙'}
            </button>
          </div>
        </div>
      </header>
      
      <main className="app-main">
        {connected ? (
          <Chat />
        ) : (
          <div className="error-container">
            <h2>Connection Error</h2>
            <p>Unable to connect to backend. Please ensure:</p>
            <ul>
              <li>Backend server is running on http://localhost:8000</li>
              <li>PostgreSQL database is configured</li>
              <li>Environment variables are set correctly</li>
            </ul>
            <button onClick={() => window.location.reload()}>Retry</button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
