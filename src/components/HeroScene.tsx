"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PixelMascot, MascotMood } from "./PixelMascot";
import { Sparkles, Sun, Moon, Gamepad2 } from "lucide-react";

interface HeroSceneProps {
  onMascotBoop: () => void;
  onLaunchGame: () => void;
  boopCount: number;
}

const MONITOR_STATES = [
  { label: "PATCHWORK", line: "cite: retriever.py:L142", color: "#5478E5" },
  { label: "MINT AGENT", line: "intent: cashflow_delta", color: "#F4CB63" },
  { label: "BNK-NIFTY", line: "p(regime_shift) = 0.81", color: "#E98278" },
  { label: "PIP.OS", line: "status: caffeinated", color: "#5478E5" },
];

const QUIPS = [
  "hi! i'm pip — poke me!",
  "indexing repos w/ rag...",
  "zero neon gradients here.",
  "press ⌘K to warp!",
  "one more poke? 👀",
];

export function HeroScene({
  onMascotBoop,
  onLaunchGame,
  boopCount,
}: HeroSceneProps) {
  const [nightDesk, setNightDesk] = useState(false);
  const [monitorIdx, setMonitorIdx] = useState(0);
  const [sipCount, setSipCount] = useState(0);
  const [quip, setQuip] = useState(QUIPS[0]);
  const [mascotMood, setMascotMood] = useState<MascotMood>("idle");

  useEffect(() => {
    const t = setInterval(() => {
      setMonitorIdx((prev) => (prev + 1) % MONITOR_STATES.length);
    }, 3200);
    return () => clearInterval(t);
  }, []);

  const handlePipClick = () => {
    onMascotBoop();
    const nextIdx = (boopCount + 1) % QUIPS.length;
    setQuip(QUIPS[nextIdx]);
    setMascotMood("happy");
    setTimeout(() => setMascotMood("idle"), 1100);
  };

  const handleCoffeeClick = () => {
    setSipCount((c) => c + 1);
    setMascotMood("coding");
    setQuip("espresso + embeddings = ⚡");
    setTimeout(() => setMascotMood("idle"), 1500);
  };

  const currentScreen = MONITOR_STATES[monitorIdx];

  return (
    <div className="relative w-full">
      {/* Offset editorial shadow backdrop */}
      <div className="relative border-2 border-[#222222] bg-[#FFFDF7] pixel-card-shadow overflow-hidden">
        {/* Top Studio Window Bar */}
        <div className="flex items-center justify-between border-b-2 border-[#222222] bg-[#EFEAE0] px-3.5 py-2">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-[#E98278] border border-[#222222]" />
            <span className="h-2.5 w-2.5 bg-[#F4CB63] border border-[#222222]" />
            <span className="h-2.5 w-2.5 bg-[#5478E5] border border-[#222222]" />
            <span className="ml-2 font-mono text-[11px] font-medium tracking-wider text-[#222222]">
              SCENE // STUDIO_DESK.PX
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setNightDesk((v) => !v)}
              title="Toggle desk lighting"
              className="inline-flex items-center gap-1 border border-[#222222] bg-[#FFFDF7] px-2 py-0.5 font-mono text-[10px] font-medium text-[#222222] transition hover:bg-[#F4CB63] cursor-pointer"
            >
              {nightDesk ? (
                <>
                  <Sun className="h-3 w-3" />
                  <span>DAY</span>
                </>
              ) : (
                <>
                  <Moon className="h-3 w-3" />
                  <span>DUSK</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Diorama Viewport */}
        <div
          className={`relative h-[320px] sm:h-[360px] w-full overflow-hidden transition-colors duration-500 ${
            nightDesk ? "bg-[#262833] text-[#F8F5ED]" : "bg-[#F8F5ED] text-[#222222]"
          }`}
        >
          {/* Subtle grid background inside diorama */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              backgroundImage: nightDesk
                ? "linear-gradient(to right, rgba(248,245,237,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(248,245,237,0.06) 1px, transparent 1px)"
                : "linear-gradient(to right, rgba(34,34,34,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,34,34,0.055) 1px, transparent 1px)",
              backgroundSize: "20px 20px",
            }}
          />

          {/* Pixel Window Frame (Top Left) */}
          <div
            className={`absolute left-5 top-5 w-28 sm:w-32 h-24 border-2 border-[#222222] overflow-hidden transition-colors duration-500 ${
              nightDesk ? "bg-[#1C2340]" : "bg-[#DDE7FF]"
            }`}
          >
            {/* Sun / Moon Pixel */}
            <motion.div
              animate={{ y: [0, -2, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute right-3 top-3"
            >
              <svg width="20" height="20" viewBox="0 0 8 8" shapeRendering="crispEdges">
                {nightDesk ? (
                  <>
                    <rect x="2" y="1" width="4" height="6" fill="#F4CB63" />
                    <rect x="1" y="2" width="6" height="4" fill="#F4CB63" />
                    <rect x="4" y="2" width="3" height="3" fill="#1C2340" />
                  </>
                ) : (
                  <>
                    <rect x="2" y="1" width="4" height="6" fill="#F4CB63" />
                    <rect x="1" y="2" width="6" height="4" fill="#F4CB63" />
                    <rect x="2" y="2" width="4" height="4" fill="#FFF2B2" />
                  </>
                )}
              </svg>
            </motion.div>

            {/* Drifting Pixel Cloud or Stars */}
            {nightDesk ? (
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 32 24"
                shapeRendering="crispEdges"
                className="opacity-90"
              >
                <rect x="4" y="5" width="1" height="1" fill="#FFFDF7" />
                <rect x="10" y="11" width="1" height="1" fill="#F4CB63" />
                <rect x="15" y="4" width="1" height="1" fill="#FFFDF7" />
                <rect x="6" y="16" width="1" height="1" fill="#E98278" />
              </svg>
            ) : (
              <motion.svg
                width="44"
                height="24"
                viewBox="0 0 16 8"
                shapeRendering="crispEdges"
                className="absolute left-2 top-5"
                animate={{ x: [0, 8, 0] }}
                transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              >
                <rect x="3" y="2" width="6" height="2" fill="#FFFDF7" />
                <rect x="1" y="3" width="10" height="3" fill="#FFFDF7" />
              </motion.svg>
            )}

            {/* Window crossbars */}
            <div className="absolute inset-y-0 left-1/2 w-[2px] -translate-x-1/2 bg-[#222222]/30" />
            <div className="absolute inset-x-0 top-1/2 h-[2px] -translate-y-1/2 bg-[#222222]/30" />
          </div>

          {/* Sticky Note on Wall (Top Right) */}
          <motion.div
            whileHover={{ rotate: 0, scale: 1.04 }}
            className="absolute right-5 top-5 rotate-2 border-2 border-[#222222] bg-[#F4CB63] px-3 py-2 text-[#222222] shadow-[2px_2px_0px_#222222]"
          >
            <p className="font-pixel text-xs leading-tight tracking-wide">
              TODO:
            </p>
            <p className="font-mono text-[10px] leading-snug">
              ship agents,
              <br />
              stay curious
            </p>
          </motion.div>

          {/* Desk Surface (Bottom) */}
          <div
            className={`absolute bottom-0 inset-x-0 h-[84px] border-t-2 border-[#222222] transition-colors duration-500 ${
              nightDesk ? "bg-[#343230]" : "bg-[#EFEAE0]"
            }`}
          >
            {/* Subtle desk edge highlight */}
            <div className="h-1 w-full bg-[#222222]/10" />
          </div>

          {/* Pixel Monitor on Desk (Left-Center) */}
          <div className="absolute bottom-[68px] left-5 sm:left-8 flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                setMonitorIdx((prev) => (prev + 1) % MONITOR_STATES.length)
              }
              title="Cycle monitor telemetry"
              className="group relative w-[156px] sm:w-[178px] border-2 border-[#222222] bg-[#222222] p-1.5 text-left shadow-[3px_3px_0px_#5478E5] cursor-pointer transition-transform hover:-translate-y-0.5"
            >
              <div className="bg-[#18191F] p-2.5 min-h-[82px] flex flex-col justify-between border border-[#3A3C47]">
                <div className="flex items-center justify-between">
                  <span
                    className="font-mono text-[9px] font-semibold tracking-widest px-1 py-0.5 text-[#222222]"
                    style={{ backgroundColor: currentScreen.color }}
                  >
                    {currentScreen.label}
                  </span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F4CB63] animate-pulse" />
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentScreen.line}
                    initial={{ opacity: 0, y: 3 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -3 }}
                    transition={{ duration: 0.2 }}
                    className="mt-2 font-mono text-[10px] sm:text-[11px] text-[#F8F5ED]"
                  >
                    <span className="text-[#5478E5] mr-1">&gt;</span>
                    {currentScreen.line}
                  </motion.div>
                </AnimatePresence>
                <div className="mt-2 flex items-center gap-1">
                  <span className="h-1 w-6 bg-[#5478E5]" />
                  <span className="h-1 w-3 bg-[#F4CB63]" />
                  <span className="h-1 w-2 bg-[#E98278]" />
                </div>
              </div>
            </button>
            {/* Monitor Stand */}
            <div className="h-3 w-5 border-x-2 border-[#222222] bg-[#C8C1B2]" />
            <div className="h-2 w-12 border-2 border-[#222222] bg-[#FFFDF7]" />
          </div>

          {/* Pixel Coffee Mug (Center-Right) */}
          <button
            type="button"
            onClick={handleCoffeeClick}
            title="Sip coffee"
            className="absolute bottom-[74px] right-[122px] sm:right-[148px] group cursor-pointer"
          >
            {/* Animated Steam Pixels */}
            <motion.svg
              key={sipCount}
              width="24"
              height="18"
              viewBox="0 0 12 9"
              shapeRendering="crispEdges"
              className="mx-auto mb-0.5"
              animate={{ y: [0, -3, 0], opacity: [0.45, 0.9, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity }}
            >
              <rect x="3" y="5" width="1" height="2" fill={nightDesk ? "#F8F5ED" : "#222222"} />
              <rect x="4" y="3" width="1" height="2" fill={nightDesk ? "#F8F5ED" : "#222222"} />
              <rect x="7" y="4" width="1" height="3" fill="#E98278" />
              <rect x="8" y="2" width="1" height="2" fill="#E98278" />
            </motion.svg>
            <svg width="34" height="28" viewBox="0 0 11 9" shapeRendering="crispEdges">
              <rect x="1" y="1" width="6" height="1" fill="#222222" />
              <rect x="1" y="2" width="1" height="5" fill="#222222" />
              <rect x="6" y="2" width="1" height="5" fill="#222222" />
              <rect x="2" y="2" width="4" height="5" fill="#FFFDF7" />
              <rect x="2" y="4" width="4" height="2" fill="#E98278" />
              <rect x="1" y="7" width="6" height="1" fill="#222222" />
              {/* Handle */}
              <rect x="7" y="3" width="2" height="1" fill="#222222" />
              <rect x="8" y="4" width="1" height="1" fill="#222222" />
              <rect x="7" y="5" width="2" height="1" fill="#222222" />
            </svg>
          </button>

          {/* Pip the Pixel Mascot (Right Side of Desk) */}
          <div className="absolute bottom-[68px] right-4 sm:right-8 flex flex-col items-center">
            {/* Speech Bubble */}
            <AnimatePresence mode="wait">
              <motion.div
                key={quip}
                initial={{ opacity: 0, y: 6, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2 }}
                className="mb-2 max-w-[165px] border-2 border-[#222222] bg-[#FFFDF7] px-2.5 py-1 text-center font-pixel text-xs text-[#222222] shadow-[2px_2px_0px_#222222]"
              >
                {quip}
              </motion.div>
            </AnimatePresence>

            <PixelMascot
              mood={mascotMood}
              size={84}
              onClick={handlePipClick}
            />
          </div>

          {/* Tiny Pixel Potted Plant (Bottom Far Left) */}
          <div className="hidden sm:block absolute bottom-[74px] left-[216px]">
            <svg width="26" height="32" viewBox="0 0 9 11" shapeRendering="crispEdges">
              {/* Leaves */}
              <rect x="4" y="1" width="1" height="4" fill="#5478E5" />
              <rect x="2" y="2" width="2" height="2" fill="#5478E5" />
              <rect x="5" y="3" width="2" height="2" fill="#F4CB63" />
              {/* Pot */}
              <rect x="2" y="6" width="5" height="1" fill="#222222" />
              <rect x="2" y="7" width="5" height="3" fill="#E98278" />
              <rect x="3" y="10" width="3" height="1" fill="#222222" />
            </svg>
          </div>
        </div>

        {/* Bottom Interactive Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[#222222] bg-[#FFFDF7] px-3.5 py-2.5">
          <div className="flex items-center gap-2 font-mono text-[11px] text-[#57554F]">
            <Sparkles className="h-3.5 w-3.5 text-[#5478E5]" />
            <span>
              Click monitor, mug, or <strong className="text-[#222222]">Pip</strong>
              {boopCount > 0 && ` (${boopCount}/5)`}
            </span>
          </div>
          <button
            type="button"
            onClick={onLaunchGame}
            className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#F4CB63] px-2.5 py-1 font-pixel text-xs font-semibold text-[#222222] transition hover:bg-[#5478E5] hover:text-[#FFFDF7] cursor-pointer"
          >
            <Gamepad2 className="h-3.5 w-3.5" />
            <span>PLAY MINI-GAME</span>
          </button>
        </div>
      </div>
    </div>
  );
}
