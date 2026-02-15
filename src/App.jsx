import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [board, setBoard] = useState(Array(9).fill(null))
  const [xIsNext, setXIsNext] = useState(true)
  const [winner, setWinner] = useState(null)
  const [winningLine, setWinningLine] = useState([])
  const [scores, setScores] = useState({ x: 0, o: 0, draws: 0 })

  const winningLines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
    [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
    [0, 4, 8], [2, 4, 6]             // diagonals
  ]

  useEffect(() => {
    checkWinner()
  }, [board])

  const checkWinner = () => {
    for (let line of winningLines) {
      const [a, b, c] = line
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        if (!winner) {
          setWinner(board[a])
          setWinningLine(line)
          updateScore(board[a])
        }
        return
      }
    }
    if (!board.includes(null) && !winner) {
      setWinner('draw')
      updateScore('draw')
    }
  }

  const updateScore = (result) => {
    setScores(prev => ({
      ...prev,
      [result === 'draw' ? 'draws' : result.toLowerCase()]: 
        prev[result === 'draw' ? 'draws' : result.toLowerCase()] + 1
    }))
  }

  const handleClick = (index) => {
    if (board[index] || winner) return
    
    const newBoard = [...board]
    newBoard[index] = xIsNext ? 'X' : 'O'
    setBoard(newBoard)
    setXIsNext(!xIsNext)
  }

  const resetGame = () => {
    setBoard(Array(9).fill(null))
    setXIsNext(true)
    setWinner(null)
    setWinningLine([])
  }

  const getStatus = () => {
    if (winner === 'draw') return "It's a Draw! 🤝"
    if (winner) return `Winner: ${winner}! 🎉`
    return `Next Player: ${xIsNext ? 'X' : 'O'}`
  }

  return (
    <div className="game">
      <h1>✕ Tic-Tac-Toe ○</h1>
      
      <div className="scores">
        <div className="score x-score">
          <span className="label">Player X</span>
          <span className="value">{scores.x}</span>
        </div>
        <div className="score draws-score">
          <span className="label">Draws</span>
          <span className="value">{scores.draws}</span>
        </div>
        <div className="score o-score">
          <span className="label">Player O</span>
          <span className="value">{scores.o}</span>
        </div>
      </div>

      <div className={`status ${winner ? (winner === 'draw' ? 'draw' : 'win') : ''}`}>
        {getStatus()}
      </div>

      <div className="board">
        {board.map((square, index) => (
          <button
            key={index}
            className={`square ${square?.toLowerCase() || ''} ${winningLine.includes(index) ? 'winning' : ''}`}
            onClick={() => handleClick(index)}
            disabled={!!winner}
          >
            {square}
          </button>
        ))}
      </div>

      <button className="reset-btn" onClick={resetGame}>
        {winner ? 'Play Again' : 'Reset Game'}
      </button>
    </div>
  )
}

export default App
