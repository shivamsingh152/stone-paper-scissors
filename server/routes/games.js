import express from 'express'
import Game from '../models/Game.js'

const router = express.Router()

router.get('/', async (req, res) => {
  try {
    const games = await Game.find()
      .sort({ playedAt: -1 })
      .limit(50)
    res.json(games)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch games', error: error.message })
  }
})

router.get('/:id', async (req, res) => {
  try {
    const game = await Game.findById(req.params.id)
    if (!game) {
      return res.status(404).json({ message: 'Game not found' })
    }
    res.json(game)
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch game', error: error.message })
  }
})

router.post('/', async (req, res) => {
  try {
    const { player1, player2, winner, result, rounds, playedAt } = req.body

    const game = new Game({
      player1: {
        name: player1.name,
        score: player1.score
      },
      player2: {
        name: player2.name,
        score: player2.score
      },
      winner,
      result,
      rounds,
      playedAt: playedAt ? new Date(playedAt) : new Date()
    })

    const savedGame = await game.save()
    res.status(201).json(savedGame)
  } catch (error) {
    res.status(400).json({ message: 'Failed to save game', error: error.message })
  }
})

router.delete('/:id', async (req, res) => {
  try {
    const game = await Game.findByIdAndDelete(req.params.id)
    if (!game) {
      return res.status(404).json({ message: 'Game not found' })
    }
    res.json({ message: 'Game deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete game', error: error.message })
  }
})

export default router
