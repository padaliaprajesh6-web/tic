import React, { useState } from "react";
import "./App.css";

const App = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [winningLine, setWinningLine] = useState([]);

  const handleClick = (index) => {
    if (board[index] || winningLine.length) return;

    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);

    const winnerResult = calculateWinner(newBoard);
    if (winnerResult) {
      setWinningLine(winnerResult.line);
    }

    setIsXNext(!isXNext);
  };

  const renderSquare = (index) => (
    <div
      className={`square ${winningLine.includes(index) ? "win" : ""}`}
      onClick={() => handleClick(index)}
    >
      {board[index]}
    </div>
  );

  const winnerResult = calculateWinner(board);
  const winner = winnerResult ? winnerResult.player : null;

  const status = winner
    ? `Winner: ${winner}`
    : board.every(Boolean)
    ? "Draw!"
    : `Next Player: ${isXNext ? "X" : "O"}`;

  const resetGame = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setWinningLine([]);
  };

  return (
    <div className="game">
      <h1>Tic Tac Toe</h1>
      <div className="status">{status}</div>
      <div className="board">{board.map((_, index) => renderSquare(index))}</div>
      <button className="reset" onClick={resetGame}>
        Reset Game
      </button>
    </div>
  );
};

// Updated calculateWinner to also return winning line
const calculateWinner = (squares) => {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8], // rows
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8], // columns
    [0, 4, 8],
    [2, 4, 6], // diagonals
  ];

  for (let line of lines) {
    const [a, b, c] = line;
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { player: squares[a], line };
    }
  }
  return null;
};

export default App;
