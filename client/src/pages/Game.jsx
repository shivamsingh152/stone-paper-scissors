import { useState, useEffect } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import axios from 'axios'

const CHOICES = ['stone', 'paper', 'scissors']
const CHOICE_EMOJI = {
  stone: '🪨',
  paper: '📄',
  scissors: '✂️'
}
const TOTAL_ROUNDS = 6

function Game() {
  const location = useLocation()
  const navigate = useNavigate()

  const { player1, player2 } = location.state || {}

  const [currentRound, setCurrentRound] = useState(1)
  const [player1Score, setPlayer1Score] = useState(0)
  const [player2Score, setPlayer2Score] = useState(0)
  const [player1Choice, setPlayer1Choice] = useState(null)
  const [player2Choice, setPlayer2Choice] = useState(null)
  const [roundHistory, setRoundHistory] = useState([])
  const [roundResult, setRoundResult] = useState(null)
  const [gameOver, setGameOver] = useState(false)
  const [currentTurn, setCurrentTurn] = useState(1)
  const [waitingForPlayer2, setWaitingForPlayer2] = useState(false)

  useEffect(() => {
    if (!player1 || !player2) {
      navigate('/')
    }
  }, [player1, player2, navigate])

  const determineWinner = (p1, p2) => {
    if (p1 === p2) return 'tie'
    if (
      (p1 === 'stone' && p2 === 'scissors') ||
      (p1 === 'scissors' && p2 === 'paper') ||
      (p1 === 'paper' && p2 === 'stone')
    ) {
      return 'player1'
    }
    return 'player2'
  }

  const handleChoice = (choice) => {
    if (currentTurn === 1) {
      setPlayer1Choice(choice)
      setCurrentTurn(2)
      setWaitingForPlayer2(true)
    } else {
      setPlayer2Choice(choice)
      processRound(choice)
    }
  }

  const processRound = (player2Chosen) => {
    const result = determineWinner(player1Choice, player2Chosen)
    const newHistory = [...roundHistory, {
      round: currentRound,
      player1Choice,
      player2Choice: player2Chosen,
      result
    }]
    setRoundHistory(newHistory)

    if (result === 'player1') {
      setPlayer1Score(prev => prev + 1)
      setRoundResult({ winner: player1, result: 'win', resultText: `${player1} Wins!` })
    } else if (result === 'player2') {
      setPlayer2Score(prev => prev + 1)
      setRoundResult({ winner: player2, result: 'lose', resultText: `${player2} Wins!` })
    } else {
      setRoundResult({ winner: null, result: 'tie', resultText: "It's a Tie!" })
    }

    setWaitingForPlayer2(false)

    if (currentRound >= TOTAL_ROUNDS) {
      setTimeout(() => {
        setGameOver(true)
        saveGame(getOverallResult())
      }, 2000)
    } else {
      setTimeout(() => {
        nextRound()
      }, 2000)
    }
  }

  const nextRound = () => {
    setCurrentRound(prev => prev + 1)
    setPlayer1Choice(null)
    setPlayer2Choice(null)
    setRoundResult(null)
    setCurrentTurn(1)
  }

  const saveGame = async (finalResult) => {
    const gameData = {
      player1: {
        name: player1,
        score: player1Score
      },
      player2: {
        name: player2,
        score: player2Score
      },
      winner: finalResult === 'tie' ? 'Tie' : finalResult === 'player1' ? player1 : player2,
      result: finalResult,
      rounds: roundHistory,
      playedAt: new Date()
    }

    try {
      await axios.post('/api/games', gameData)
    } catch (error) {
      console.error('Failed to save game:', error)
    }
  }

  const getOverallResult = () => {
    if (player1Score > player2Score) return 'player1'
    if (player2Score > player1Score) return 'player2'
    return 'tie'
  }

  const getGameWinner = () => {
    const result = getOverallResult()
    if (result === 'tie') return 'Tie'
    if (result === 'player1') return player1
    return player2
  }

  const getGameResultClass = () => {
    if (player1Score > player2Score) return ''
    if (player2Score > player1Score) return ''
    return 'tie-title'
  }

  const handlePlayAgain = () => {
    setCurrentRound(1)
    setPlayer1Score(0)
    setPlayer2Score(0)
    setPlayer1Choice(null)
    setPlayer2Choice(null)
    setRoundHistory([])
    setRoundResult(null)
    setGameOver(false)
    setCurrentTurn(1)
    setWaitingForPlayer2(false)
  }

  const handleGoHome = () => {
    navigate('/')
  }

  if (!player1 || !player2) {
    return null
  }

  return (
    <div className="game-page">
      <div className="game-info">
        <div className="round-info">Round {currentRound} / {TOTAL_ROUNDS}</div>
        <div className="player-info">
          <div className="player-name">{player1}</div>
          <div className="player-score">{player1Score}</div>
        </div>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '1.5rem', fontWeight: '700', color: 'var(--secondary)' }}>VS</div>
        </div>
        <div className="player-info">
          <div className="player-name">{player2}</div>
          <div className="player-score">{player2Score}</div>
        </div>
      </div>

      {gameOver ? (
        <div className="game-over">
          <h2 className={getGameResultClass()}>
            {getGameWinner() === 'Tie' ? "It's a Tie!" : `${getGameWinner()} Wins!`}
          </h2>
          <div className="final-score">
            <span>{player1}</span> {player1Score} - {player2Score} <span>{player2}</span>
          </div>
          <div className="history-rounds" style={{ marginBottom: '2rem' }}>
            {roundHistory.map((round, index) => (
              <div key={index} className="round-badge">
                <div className="round-badge-label">R{index + 1}</div>
                <div className={`round-badge-result ${round.result === 'player1' ? 'win' : round.result === 'player2' ? 'lose' : 'tie'}`}>
                  {round.result === 'tie' ? 'Tie' : round.result === 'player1' ? player1.charAt(0) : player2.charAt(0)}
                </div>
              </div>
            ))}
          </div>
          <div className="game-over-buttons">
            <button onClick={handlePlayAgain} className="btn btn-primary">
              Play Again
            </button>
            <button onClick={handleGoHome} className="btn btn-secondary">
              Home
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="game-area">
            <div className="player-panel">
              <h3>{player1} ({currentTurn === 1 ? 'Your Turn' : 'Waiting...'})</h3>
              <div className={`selection-display ${roundResult?.result === 'player1' ? 'winner' : ''}`}>
                {player1Choice ? CHOICE_EMOJI[player1Choice] : '?'}
              </div>
              <div className="selection-label">
                {currentTurn === 1 ? 'Choose your move!' : 'Choice locked'}
              </div>
            </div>

            <div className="vs-display">VS</div>

            <div className="player-panel">
              <h3>{player2} ({currentTurn === 2 ? 'Your Turn' : waitingForPlayer2 ? 'Ready' : 'Waiting...'})</h3>
              <div className={`selection-display ${roundResult?.result === 'player2' ? 'winner' : ''}`}>
                {player2Choice ? CHOICE_EMOJI[player2Choice] : waitingForPlayer2 ? '✅' : '?'}
              </div>
              <div className="selection-label">
                {currentTurn === 2 ? 'Choose your move!' : waitingForPlayer2 ? 'P1 chose - Go!' : 'Waiting for P1'}
              </div>
            </div>
          </div>

          {roundResult && (
            <div className={`round-result ${roundResult.result}`}>
              <h4>Round {currentRound} Result</h4>
              <div className={`round-result-text ${roundResult.result}`}>
                {roundResult.resultText}
              </div>
            </div>
          )}

          {!roundResult && (
            <p className="instruction-text">
              {currentTurn === 1
                ? `${player1}, select your choice!`
                : `${player2}, select your choice!`}
            </p>
          )}

          <div className="choice-buttons">
            {CHOICES.map((choice) => (
              <button
                key={choice}
                className={`choice-btn ${choice}`}
                onClick={() => handleChoice(choice)}
                disabled={roundResult !== null}
              >
                {CHOICE_EMOJI[choice]}
              </button>
            ))}
          </div>

          {roundHistory.length > 0 && (
            <div className="history-rounds" style={{ marginTop: '2rem' }}>
              {roundHistory.map((round, index) => (
                <div key={index} className="round-badge">
                  <div className="round-badge-label">R{index + 1}</div>
                  <div className={`round-badge-result ${round.result === 'player1' ? 'win' : round.result === 'player2' ? 'lose' : 'tie'}`}>
                    {round.result === 'tie' ? 'Tie' : round.result === 'player1' ? 'P1' : 'P2'}
                  </div>
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  )
}

export default Game
