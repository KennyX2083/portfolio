"use client";
import { useState } from "react";
import { Dialog } from "./Dialog";
import { EXCUSES } from "@/data/content";

const COLORS = { 3: "#6fa8ff", 4: "#b98cff", 5: "#ffd35c" } as const;
const GAMES = Object.keys(EXCUSES);

type Result = { game: string; stars: 3 | 4 | 5; text: string; n: number };

export function useExcuseRoll() {
  const [game, setGame] = useState("Any game");
  const [result, setResult] = useState<Result | null>(null);
  const roll = () => {
    const g = game === "Any game" ? GAMES[Math.floor(Math.random() * GAMES.length)] : game;
    const x = Math.random();
    const stars = x < 0.12 ? 5 : x < 0.45 ? 4 : 3;
    const hit = EXCUSES[g].find((e) => e[0] === stars)!;
    setResult({ game: g, stars, text: hit[1], n: (result?.n ?? 0) + 1 });
  };
  return { game, setGame, result, roll, close: () => setResult(null) };
}

export function GamePicker({ game, setGame }: { game: string; setGame: (g: string) => void }) {
  return (
    <div className="pick" role="group" aria-label="Game for the roll">
      {["Any game", ...GAMES].map((g) => (
        <button key={g} aria-pressed={g === game} onClick={() => setGame(g)}>
          {g}
        </button>
      ))}
    </div>
  );
}

export function RollDialog({ result, onAgain, onClose }: { result: Result | null; onAgain: () => void; onClose: () => void }) {
  const c = result ? COLORS[result.stars] : "#fff";
  return (
    <Dialog open={!!result} onClose={onClose} label="Excuse roll" className="roll">
      {result && (
        <div className="rollstage" key={result.n}>
          <div className="streak" style={{ background: `linear-gradient(90deg,transparent,${c})` }} />
          <div className="burst" style={{ background: `radial-gradient(${c},transparent 70%)` }} />
          <div className="card frame" aria-live="polite">
            <div className="stars" aria-label={`${result.stars} stars`}>
              {"★".repeat(result.stars)}
            </div>
            <div className="small">{result.game}</div>
            <p className="ex">{result.text}</p>
            <div className="row">
              <button className="btn" onClick={onAgain} autoFocus>
                Roll again
              </button>
              <button className="btn ghost" onClick={onClose}>
                Close
              </button>
            </div>
            <p className="small">Sample lines for now. The live version will call the Excuse Queue API.</p>
          </div>
        </div>
      )}
    </Dialog>
  );
}
