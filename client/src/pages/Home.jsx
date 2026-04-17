import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function Home() {
  const [player1Name, setPlayer1Name] = useState('')
  const [player2Name, setPlayer2Name] = useState('')
  const navigate = useNavigate()

  const handleStartGame = (e) => {
    e.preventDefault()
    if (player1Name.trim() && player2Name.trim()) {
      navigate('/game', {
        state: {
          player1: player1Name.trim(),
          player2: player2Name.trim()
        }
      })
    }
  }

  const isValid = player1Name.trim() && player2Name.trim()

  return (
    <div className="home-page">
      <h1 className="page-title">Stone Paper Scissors</h1>

      <div className="player-form">
        <h2 className="form-title">Enter Player Names</h2>
        <form onSubmit={handleStartGame}>
          <div className="input-group">
            <label htmlFor="player1">Player 1 Name</label>
            <input
              type="text"
              id="player1"
              placeholder="Enter first player name"
              value={player1Name}
              onChange={(e) => setPlayer1Name(e.target.value)}
              autoFocus
            />
          </div>

          <div className="input-group">
            <label htmlFor="player2">Player 2 Name</label>
            <input
              type="text"
              id="player2"
              placeholder="Enter second player name"
              value={player2Name}
              onChange={(e) => setPlayer2Name(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary"
            disabled={!isValid}
          >
            Start Game
          </button>
        </form>
      </div>

      <div className="game-rules" style={{ textAlign: 'center', marginTop: '2rem', color: 'var(--text-secondary)' }}>
        <p>🪨 Stone beats Scissors</p>
        <p>✂️ Scissors beats Paper</p>
        <p>📄 Paper beats Stone</p>
        <p style={{ marginTop: '1rem', fontWeight: '600' }}>6 Rounds per Game!</p>
      </div>
    </div>
  )
}

export default Home
