// components/games/TicTacToe.tsx
"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type MouseEvent,
} from "react";

// ---------- Types ----------

type Player = "X" | "O";
/** A cell is either empty or owned by a player. */
type CellValue = Player | "";
type Board = CellValue[]; // length 9, index 0..8

const WINNING_LINES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const EMPTY_BOARD: Board = Array<CellValue>(9).fill("");

// ---------- Matrix background (typed canvas) ----------

function MatrixBackground({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const parent = canvas.parentElement;
    if (!parent) return;

    let rafId = 0;
    let drops: number[] = [];
    const fontSize = 14;
    const chars = "01010101010101010101";

    const resize = () => {
      const rect = parent.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
      const columns = Math.floor(canvas.width / fontSize);
      drops = Array.from({ length: columns }, () =>
        Math.floor(Math.random() * -100),
      );
    };

    resize();

    const draw = () => {
      ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = "center";

      for (let i = 0; i < drops.length; i++) {
        const char = chars[Math.floor(Math.random() * chars.length)];
        const x = i * fontSize + fontSize / 2;
        const y = drops[i] * fontSize;
        const brightness = 0.3 + (drops[i] / canvas.height) * 0.7;
        ctx.fillStyle = `rgba(0, 150, 255, ${brightness})`;
        ctx.fillText(char, x, y);

        if (y > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }

      rafId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => resize();
    window.addEventListener("resize", onResize);

    // Cleanup: stop the loop and remove the listener (old code leaked both).
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
}

// ---------- Win detection (pure, testable) ----------

function findWinningCells(board: Board): [number, number, number] | null {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return [a, b, c];
    }
  }
  return null;
}

function isFull(board: Board): boolean {
  return board.every((cell) => cell !== "");
}

// ---------- The game ----------

export function TicTacToe() {
  const [board, setBoard] = useState<Board>(EMPTY_BOARD);
  const [currentPlayer, setCurrentPlayer] = useState<Player>("X");
  const [gameOver, setGameOver] = useState(false);
  const [winningCells, setWinningCells] = useState<
    [number, number, number] | null
  >(null);

  const status = gameOver
    ? winningCells
      ? `Player ${board[winningCells[0]]} wins!`
      : "It's a draw!"
    : `Player ${currentPlayer}'s turn`;

  const handleMove = useCallback(
    (index: number) => {
      if (gameOver || board[index] !== "") return;

      const next = board.slice();
      next[index] = currentPlayer;
      setBoard(next);

      const win = findWinningCells(next);
      if (win) {
        setWinningCells(win);
        setGameOver(true);
        return;
      }
      if (isFull(next)) {
        setGameOver(true);
        return;
      }
      setCurrentPlayer((p) => (p === "X" ? "O" : "X"));
    },
    [board, currentPlayer, gameOver],
  );

  const reset = useCallback(() => {
    setBoard(EMPTY_BOARD);
    setCurrentPlayer("X");
    setGameOver(false);
    setWinningCells(null);
  }, []);

  return (
    <div className="relative flex flex-1 flex-col overflow-hidden rounded-lg bg-black">
      <MatrixBackground className="pointer-events-none absolute inset-0 h-full w-full" />

      {/* Foreground panel — column, centered, stretches to fill the container. */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center gap-6 px-6 py-8">
        <header className="text-center">
          <h1 className="text-2xl font-bold tracking-wide text-[#0096ff] [text-shadow:0_0_20px_rgba(0,150,255,0.5)]">
            ❌ Tic-Tac-Toe
          </h1>
          <p className="mt-1 text-sm text-[#0096ff]/60">
            Two-player local game — pass the screen between turns.
          </p>
        </header>

        <div
          className="text-lg font-bold tracking-widest text-[#0096ff] [text-shadow:0_0_15px_rgba(0,150,255,0.6)]"
          aria-live="polite"
        >
          {status}
        </div>

        {/*
          Board: the key change. Instead of fixed clamp() cells, the board is
          an aspect-square box that shrinks to fit whichever axis is smaller
          (width or height), then the 3x3 grid fills it. Cells become
          `h-full w-full` so they share that square.
        */}
        <div
          className="grid aspect-square w-full max-w-[min(80vh,560px)] grid-cols-3 grid-rows-3 gap-2"
          aria-label="Tic-Tac-Toe board"
          role="grid"
        >
          {board.map((value, index) => {
            const isWinning = winningCells?.includes(index) ?? false;
            return (
              <button
                key={index}
                type="button"
                role="gridcell"
                aria-label={`Cell ${index + 1}${value ? `, ${value}` : ""}`}
                disabled={gameOver || value !== ""}
                onClick={() => handleMove(index)}
                className={[
                  "flex h-full w-full items-center justify-center",
                  "rounded border-2 text-3xl font-bold backdrop-blur-sm transition",
                  "border-[#0096ff]/50 text-[#0096ff] [text-shadow:0_0_10px_rgba(0,150,255,0.5)]",
                  "enabled:hover:scale-[1.03] enabled:hover:border-[#0096ff] enabled:hover:bg-[#0096ff]/15 enabled:hover:shadow-[0_0_20px_rgba(0,150,255,0.3)]",
                  isWinning
                    ? "border-[#0096ff] bg-[#0096ff]/20 shadow-[0_0_30px_rgba(0,150,255,0.5)] animate-pulse"
                    : "bg-black/70",
                ].join(" ")}
              >
                {value}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={reset}
          className="shrink-0 rounded border-2 border-[#0096ff] bg-[#0096ff]/10 px-4 py-2 font-semibold text-[#0096ff] transition hover:scale-[1.02] hover:bg-[#0096ff]/20 hover:shadow-[0_0_30px_rgba(0,150,255,0.3)] active:scale-95"
        >
          New Game
        </button>
      </div>
    </div>
  );
}