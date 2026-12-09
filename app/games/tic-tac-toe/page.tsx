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
    <div className="mx-auto max-w-2xl">
      <SetPageTitle title="Tic-Tac-Toe" />
      <TicTacToe />
    </div>
  );
}