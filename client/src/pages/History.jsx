import { useState, useEffect } from 'react'
import axios from 'axios'

function History() {
  const [games, setGames] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetchGames()
  }, [])

  const fetchGames = async () => {
    try {
      setLoading(true)
      const response = await axios.get('/api/games')
      setGames(response.data)
      setError(null)
    } catch (err) {
      console.error('Failed to fetch games:', err)
      setError('Failed to load game history. Make sure the server is running.')
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const getWinnerClass = (result) => {
    if (result === 'tie') return 'tie'
    if (result === 'player1') return 'player1'
    return 'player2'
  }

  const getWinnerDisplay = (result, winner) => {
    if (result === 'tie') return 'Tie'
    return winner
  }

  if (loading) {
    return (
      <div className="history-page">
        <h1 className="page-title">Game History</h1>
        <div className="loading">
          <div className="spinner"></div>
          <p>Loading game history...</p>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="history-page">
        <h1 className="page-title">Game History</h1>
        <div className="history-empty">
          <div className="history-empty-icon">⚠️</div>
          <h3>Unable to Load History</h3>
          <p>{error}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="history-page">
      <h1 className="page-title">Game History</h1>

      {games.length === 0 ? (
        <div className="history-empty">
          <div className="history-empty-icon">🎮</div>
          <h3>No Games Played Yet</h3>
          <p>Start playing to see your game history here!</p>
        </div>
      ) : (
        <div className="history-list">
          {games.map((game) => (
            <div key={game._id} className="history-card">
              <div className="history-card-header">
                <span className="history-date">{formatDate(game.playedAt)}</span>
                <span className={`history-winner ${getWinnerClass(game.result, game.player1.name, game.player2.name, game.winner)}`}>
                  {getWinnerDisplay(game.result, game.player1.name, game.player2.name, game.winner)} Wins
                </span>
              </div>

              <div className="history-players">
                <div className="history-player">
                  <div className="history-player-name">{game.player1.name}</div>
                  <div className="history-player-score">{game.player1.score}</div>
                </div>
                <div className="history-vs">VS</div>
                <div className="history-player">
                  <div className="history-player-name">{game.player2.name}</div>
                  <div className="history-player-score">{game.player2.score}</div>
                </div>
              </div>

              <div className="history-rounds">
                {game.rounds.map((round, index) => (
                  <div key={index} className="round-badge">
                    <div className="round-badge-label">R{index + 1}</div>
                    <div className={`round-badge-result ${round.result === 'player1' ? 'win' : round.result === 'player2' ? 'lose' : 'tie'}`}>
                      {round.result === 'tie' ? 'Tie' : round.result === 'player1' ? game.player1.name.charAt(0) : game.player2.name.charAt(0)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default History
