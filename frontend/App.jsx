import React, { useState, useRef, useEffect } from 'react'
// import './App.css'
import Chat from './components/Chat'

function App() {
  const [connected, setConnected] = useState(false)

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
          <div className={`status ${connected ? 'connected' : 'disconnected'}`}>
            <span className="status-indicator"></span>
            {connected ? 'Connected' : 'Disconnected'}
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
