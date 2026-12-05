"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, RotateCcw, ArrowLeft, ArrowRight, Trophy } from "lucide-react";
import { PixelMascot } from "./PixelMascot";

interface PixelGameModalProps {
  open: boolean;
  onClose: () => void;
}

interface FallingItem {
  id: number;
  x: number;
  y: number;
  speed: number;
  kind: "embed" | "token" | "bug";
}

function PixelGameSession({
  highScore,
  onNewHighScore,
  onClose,
}: {
  highScore: number;
  onNewHighScore: (score: number) => void;
  onClose: () => void;
}) {
  const [playerX, setPlayerX] = useState(50);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(20);
  const [playing, setPlaying] = useState(true);
  const [items, setItems] = useState<FallingItem[]>([]);

  const playerXRef = useRef(50);
  const nextIdRef = useRef(1);

  const startGame = useCallback(() => {
    setScore(0);
    setTimeLeft(20);
    setItems([]);
    playerXRef.current = 50;
    setPlayerX(50);
    setPlaying(true);
  }, []);

  // Keyboard steering
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (!playing) return;
      if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") {
        playerXRef.current = Math.max(8, playerXRef.current - 9);
        setPlayerX(playerXRef.current);
      } else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") {
        playerXRef.current = Math.min(92, playerXRef.current + 9);
        setPlayerX(playerXRef.current);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [playing, onClose]);

  // Countdown timer
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setPlaying(false);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [playing]);

  // Game loop (spawn & update)
  useEffect(() => {
    if (!playing) return;

    const spawner = setInterval(() => {
      const r = Math.random();
      const kind: FallingItem["kind"] =
        r < 0.25 ? "bug" : r < 0.55 ? "token" : "embed";
      setItems((prev) => [
        ...prev,
        {
          id: nextIdRef.current++,
          x: 10 + Math.random() * 80,
          y: -5,
          speed: 2.3 + Math.random() * 1.8,
          kind,
        },
      ]);
    }, 520);

    const ticker = setInterval(() => {
      setItems((prev) => {
        const remaining: FallingItem[] = [];
        let delta = 0;

        for (const item of prev) {
          const nextY = item.y + item.speed;
          const caught =
            nextY >= 78 &&
            nextY <= 92 &&
            Math.abs(item.x - playerXRef.current) < 12;

          if (caught) {
            if (item.kind === "embed") delta += 10;
            else if (item.kind === "token") delta += 25;
            else delta -= 15;
          } else if (nextY < 102) {
            remaining.push({ ...item, y: nextY });
          }
        }

        if (delta !== 0) {
          setScore((s) => {
            const nextScore = Math.max(0, s + delta);
            onNewHighScore(nextScore);
            return nextScore;
          });
        }

        return remaining;
      });
    }, 50);

    return () => {
      clearInterval(spawner);
      clearInterval(ticker);
    };
  }, [playing, onNewHighScore]);

  const move = (dir: -1 | 1) => {
    if (!playing) return;
    playerXRef.current = Math.max(8, Math.min(92, playerXRef.current + dir * 11));
    setPlayerX(playerXRef.current);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, y: 12 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95, y: 10 }}
      onClick={(e) => e.stopPropagation()}
      className="w-full max-w-md border-2 border-[#222222] bg-[#FFFDF7] shadow-[8px_8px_0px_#222222] overflow-hidden"
    >
      {/* Header */}
      <div className="flex items-center justify-between border-b-2 border-[#222222] bg-[#F4CB63] px-4 py-2.5">
        <div className="font-pixel text-sm font-bold text-[#222222]">
          ★ SECRET: TOKEN CATCHER
        </div>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex h-7 w-7 items-center justify-center border border-[#222222] bg-[#FFFDF7] text-[#222222] cursor-pointer"
          aria-label="Close mini-game"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* HUD */}
      <div className="flex items-center justify-between border-b-2 border-[#222222] bg-[#EFEAE0] px-4 py-2 font-mono text-xs text-[#222222]">
        <span>SCORE: <strong>{score}</strong></span>
        <span>TIME: <strong>{timeLeft}s</strong></span>
        <span className="inline-flex items-center gap-1">
          <Trophy className="h-3.5 w-3.5 text-[#5478E5]" />
          BEST: <strong>{Math.max(highScore, score)}</strong>
        </span>
      </div>

      {/* Playfield */}
      <div className="relative h-64 w-full bg-[#F8F5ED] bg-paper-grid overflow-hidden select-none">
        {items.map((item) => (
          <div
            key={item.id}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
            className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          >
            {item.kind === "embed" && (
              <span className="inline-block border border-[#222222] bg-[#5478E5] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FFFDF7]">
                vec
              </span>
            )}
            {item.kind === "token" && (
              <span className="inline-block border border-[#222222] bg-[#F4CB63] px-1.5 py-0.5 font-pixel text-xs font-bold text-[#222222]">
                +25
              </span>
            )}
            {item.kind === "bug" && (
              <span className="inline-block border border-[#222222] bg-[#E98278] px-1.5 py-0.5 font-mono text-[10px] font-bold text-[#FFFDF7]">
                NaN
              </span>
            )}
          </div>
        ))}

        {/* Pip Catcher */}
        <div
          style={{ left: `${playerX}%` }}
          className="absolute bottom-2 -translate-x-1/2 transition-[left] duration-75"
        >
          <PixelMascot mood={playing ? "happy" : "idle"} size={52} interactive={false} />
        </div>

        {/* Game Over Overlay */}
        {!playing && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#FFFDF7]/90 p-5 text-center">
            <p className="font-pixel text-xl text-[#222222]">
              TIME UP! SCORE: {score}
            </p>
            <p className="mt-1 font-mono text-xs text-[#57554F]">
              Catch blue <span className="text-[#5478E5]">vec</span> &amp; yellow{" "}
              <span className="text-[#222222] bg-[#F4CB63] px-1">+25</span>, dodge{" "}
              <span className="text-[#E98278]">NaN</span>!
            </p>
            <button
              type="button"
              onClick={startGame}
              className="mt-4 inline-flex items-center gap-2 border-2 border-[#222222] bg-[#5478E5] px-4 py-2 font-mono text-xs font-semibold text-[#FFFDF7] shadow-[3px_3px_0px_#222222] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>PLAY AGAIN</span>
            </button>
          </div>
        )}
      </div>

      {/* Mobile + Desktop Controls */}
      <div className="flex items-center justify-between gap-3 border-t-2 border-[#222222] bg-[#FFFDF7] px-4 py-3">
        <span className="font-mono text-[11px] text-[#57554F]">
          Use ← → / A D keys or tap:
        </span>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => move(-1)}
            className="inline-flex h-9 w-12 items-center justify-center border-2 border-[#222222] bg-[#EFEAE0] active:bg-[#F4CB63] cursor-pointer"
            aria-label="Move Pip left"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            className="inline-flex h-9 w-12 items-center justify-center border-2 border-[#222222] bg-[#EFEAE0] active:bg-[#F4CB63] cursor-pointer"
            aria-label="Move Pip right"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function PixelGameModal({ open, onClose }: PixelGameModalProps) {
  const [highScore, setHighScore] = useState(0);

  const handleNewHighScore = useCallback((score: number) => {
    setHighScore((prev) => (score > prev ? score : prev));
  }, []);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Token Catcher Easter Egg"
        >
          <PixelGameSession
            highScore={highScore}
            onNewHighScore={handleNewHighScore}
            onClose={onClose}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
