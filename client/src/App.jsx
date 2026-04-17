import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import Game from './pages/Game'
import History from './pages/History'
import './index.css'

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <div className="nav-brand">
          <span className="logo">🎮</span>
          <h1>Stone Paper Scissors</h1>
        </div>
        <div className="nav-links">
          <Link to="/" className="nav-link">Play</Link>
          <Link to="/history" className="nav-link">History</Link>
        </div>
      </nav>
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/game" element={<Game />} />
          <Route path="/history" element={<History />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
