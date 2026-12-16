import { useState } from "react";
function Matrix() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [currentPlayer, setCurrentPlayer] = useState("X");
  const [winner, setWinner] = useState(null);

  const winningPatterns = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],

    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],

    [0, 4, 8],
    [2, 4, 6],
  ];

  function checkWinner(newBoard) {
    for (let pattern of winningPatterns) {
      const [a, b, c] = pattern;
      if (
        newBoard[a] &&
        newBoard[a] === newBoard[b] &&
        newBoard[b] === newBoard[c]
      ) {
        return newBoard[a];
      }
    }
    return null;
  }

  function switchPlayer() {
    const switchValue = currentPlayer === "X" ? "O" : "X";
    setCurrentPlayer(switchValue);
  }

  function setBoardValue(ceil) {
    const newBoard = [...board];
    newBoard[ceil] = currentPlayer;
    setBoard(newBoard);
    return newBoard;
  }

  function isDraw(board) {
    return board.every((ceil) => ceil !== null);
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setCurrentPlayer("X");
    setWinner(null);
  }

  function handleClick(ceil) {
    if (winner) return;
    if (board[ceil] !== null) return;

    const newBoard = setBoardValue(ceil);
    const result = checkWinner(newBoard);
    if (result) {
      setWinner(result);
      return;
    }
    const isGameDraw = isDraw(newBoard);
    if (isGameDraw) {
      setWinner("Draw");
      return;
    }
    switchPlayer();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#080b12] px-4 py-12 text-white selection:bg-violet-500/30">
      <section className="w-full max-w-md overflow-hidden rounded-[2rem] border border-white/[0.08] bg-[#10141f] p-6 shadow-[0_32px_100px_-40px_rgba(99,102,241,0.38)] sm:p-9">
        <header className="mb-8 text-center">
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.3em] text-violet-300">
            The strategy classic
          </p>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Tic Tac Toe
          </h1>
          <p className="mt-3 text-sm text-slate-400">
            Three in a row. Make your move.
          </p>
        </header>

        <div className="mb-5 flex items-center justify-between rounded-2xl border border-white/[0.07] bg-white/[0.03] px-4 py-3">
          <div>
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-slate-500">
              {winner === "Draw"
                ? "Game status"
                : winner
                  ? "Winner"
                  : "Your turn"}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-200">
              {winner === "Draw"
                ? "It's a draw"
                : winner
                  ? `Player ${winner} wins`
                  : "Make your move"}
            </p>
          </div>
          {!winner && (
            <span
              className={`flex h-10 w-10 items-center justify-center rounded-xl text-lg font-bold ${
                currentPlayer === "X"
                  ? "bg-violet-400/10 text-violet-300"
                  : "bg-cyan-400/10 text-cyan-300"
              }`}
            >
              {currentPlayer}
            </span>
          )}
        </div>

        <div
          aria-label="Tic Tac Toe board"
          className="grid grid-cols-3 gap-3"
          role="group"
        >
          {board.map((val, index) => (
            <button
              aria-label={`Square ${index + 1}${val ? `, ${val}` : ", empty"}`}
              className={`aspect-square rounded-2xl border text-4xl font-semibold transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#10141f] ${
                val
                  ? "border-white/[0.08] bg-white/[0.04] cursor-default"
                  : "border-white/[0.07] bg-[#171c29] text-slate-300 hover:-translate-y-0.5 hover:border-violet-400/40 hover:bg-violet-400/[0.08] active:translate-y-0"
              } ${
                val === "X"
                  ? "text-violet-300"
                  : val === "O"
                    ? "text-cyan-300"
                    : ""
              }`}
              key={index}
              disabled={Boolean(val) || Boolean(winner)}
              onClick={() => handleClick(index)}
            >
              {val}
            </button>
          ))}
        </div>

        <button
          className="mt-6 w-full rounded-xl border border-white/10 bg-white/[0.06] px-4 py-3 text-sm font-semibold text-slate-200 transition hover:border-violet-300/30 hover:bg-violet-400/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          onClick={resetGame}
        >
          New game
        </button>
      </section>
    </main>
  );
}
export default Matrix;
