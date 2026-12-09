// app/games/tic-tac-toe/page.tsx
import type { Metadata } from "next";

import { SetPageTitle } from "@/components/layout/SetPageTitle";
import { TicTacToe } from "@/components/games/TicTacToe";

export const metadata: Metadata = {
  title: "Tic-Tac-Toe · My Site",
  description: "Two-player local Tic-Tac-Toe with a Matrix theme.",
};

export default function TicTacToePage() {
  return (
    // Fill the main pane: full width, full height, game stretches.
    <div className="flex h-full w-full flex-col">
      <SetPageTitle title="Tic-Tac-Toe" />
      <TicTacToe />
    </div>
  );
}