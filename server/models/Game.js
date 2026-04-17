import mongoose from 'mongoose'

const roundSchema = new mongoose.Schema({
  round: { type: Number, required: true },
  player1Choice: { type: String, required: true },
  player2Choice: { type: String, required: true },
  result: { type: String, enum: ['player1', 'player2', 'tie'], required: true }
}, { _id: false })

const gameSchema = new mongoose.Schema({
  player1: {
    name: { type: String, required: true },
    score: { type: Number, required: true }
  },
  player2: {
    name: { type: String, required: true },
    score: { type: Number, required: true }
  },
  winner: { type: String, required: true },
  result: { type: String, enum: ['player1', 'player2', 'tie'], required: true },
  rounds: [roundSchema],
  playedAt: { type: Date, default: Date.now }
})

gameSchema.index({ playedAt: -1 })

const Game = mongoose.model('Game', gameSchema)

export default Game
