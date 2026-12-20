// data/games.ts
import type { GameSummary } from "@/lib/types";

export const games: GameSummary[] = [
  {
    slug: "tic-tac-toe",
    name: "Tic-Tac-Toe",
    description: "Two-player local Tic-Tac-Toe with a Matrix theme.",
  },
];

export function getGameBySlug(slug: string): GameSummary | undefined {
  return games.find((g) => g.slug === slug);
}