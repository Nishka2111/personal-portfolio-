"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export type MascotMood = "idle" | "happy" | "curious" | "coding" | "waving" | "walking";

interface PixelMascotProps {
  mood?: MascotMood;
  size?: number;
  interactive?: boolean;
  facing?: "left" | "right";
  walkFrame?: 0 | 1;
  onClick?: () => void;
  className?: string;
  showSparkles?: boolean;
}

/**
 * "Pip" — Original 16x16 pixel-art AI desk cat-bot mascot.
 * Supports idle blinking, happy sparkles, coding visor, waving paw,
 * directional facing, and 2-frame pixel walking cycle.
 */
export function PixelMascot({
  mood = "idle",
  size = 88,
  interactive = true,
  facing = "right",
  walkFrame = 0,
  onClick,
  className = "",
  showSparkles = false,
}: PixelMascotProps) {
  const [isBlinking, setIsBlinking] = useState(false);
  const [booped, setBooped] = useState(false);

  useEffect(() => {
    if (mood === "happy") return;
    const interval = setInterval(() => {
      setIsBlinking(true);
      const t = setTimeout(() => setIsBlinking(false), 160);
      return () => clearTimeout(t);
    }, 3400);
    return () => clearInterval(interval);
  }, [mood]);

  const handleClick = () => {
    if (!interactive) return;
    setBooped(true);
    setTimeout(() => setBooped(false), 550);
    onClick?.();
  };

  const activeMood: MascotMood = booped ? "happy" : mood;
  const isWalking = activeMood === "walking";

  return (
    <motion.div
      onClick={handleClick}
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? "cursor-pointer" : ""
      } ${className}`}
      animate={{
        y:
          activeMood === "happy"
            ? [0, -8, 0]
            : isWalking
            ? walkFrame === 0
              ? 0
              : -3
            : [0, -2.5, 0],
        rotate: activeMood === "curious" ? -5 : 0,
      }}
      transition={{
        y: {
          duration: activeMood === "happy" ? 0.4 : isWalking ? 0.16 : 2.5,
          repeat: activeMood === "happy" || isWalking ? 0 : Infinity,
          ease: "easeInOut",
        },
        rotate: { duration: 0.25 },
      }}
      whileHover={interactive ? { scale: 1.08 } : undefined}
      whileTap={interactive ? { scale: 0.92 } : undefined}
      role={interactive ? "button" : undefined}
      aria-label={interactive ? "Interact with Pip the pixel mascot" : "Pip the pixel mascot"}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={(e) => {
        if (interactive && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      {/* Floating pixel sparkles */}
      <AnimatePresence>
        {(booped || showSparkles || activeMood === "happy") && (
          <motion.svg
            initial={{ opacity: 0, scale: 0.6, y: 4 }}
            animate={{ opacity: 1, scale: 1, y: -5 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ duration: 0.28 }}
            viewBox="0 0 20 12"
            className="pointer-events-none absolute -top-4 left-1/2 -translate-x-1/2 w-10 h-6"
            shapeRendering="crispEdges"
          >
            <rect x="2" y="4" width="2" height="2" fill="#F4CB63" />
            <rect x="1" y="5" width="4" height="1" fill="#F4CB63" />
            <rect x="14" y="2" width="2" height="2" fill="#E98278" />
            <rect x="17" y="2" width="2" height="2" fill="#E98278" />
            <rect x="14" y="4" width="5" height="2" fill="#E98278" />
            <rect x="15" y="6" width="3" height="1" fill="#E98278" />
            <rect x="16" y="7" width="1" height="1" fill="#E98278" />
          </motion.svg>
        )}
      </AnimatePresence>

      <svg
        width={size}
        height={size}
        viewBox="0 0 16 16"
        shapeRendering="crispEdges"
        style={{
          transform: facing === "left" ? "scaleX(-1)" : undefined,
        }}
        className="pixelated drop-shadow-[2px_2px_0px_rgba(34,34,34,0.22)]"
      >
        {/* Antenna stem + spark */}
        <rect x="7" y="1" width="2" height="1" fill={activeMood === "coding" ? "#5478E5" : "#F4CB63"} />
        <rect x="7" y="2" width="1" height="1" fill="#222222" />

        {/* Ears */}
        <rect x="2" y="2" width="2" height="1" fill="#222222" />
        <rect x="12" y="2" width="2" height="1" fill="#222222" />
        <rect x="2" y="3" width="1" height="2" fill="#222222" />
        <rect x="3" y="3" width="1" height="1" fill="#5478E5" />
        <rect x="4" y="3" width="1" height="1" fill="#222222" />
        <rect x="11" y="3" width="1" height="1" fill="#222222" />
        <rect x="12" y="3" width="1" height="1" fill="#5478E5" />
        <rect x="13" y="3" width="1" height="2" fill="#222222" />

        {/* Head Outline & Fill */}
        <rect x="5" y="3" width="6" height="1" fill="#222222" />
        <rect x="3" y="4" width="10" height="6" fill="#FFFDF7" />
        <rect x="3" y="4" width="2" height="1" fill="#5478E5" />
        <rect x="11" y="4" width="2" height="1" fill="#5478E5" />

        <rect x="2" y="5" width="1" height="4" fill="#222222" />
        <rect x="13" y="5" width="1" height="4" fill="#222222" />
        <rect x="3" y="9" width="1" height="1" fill="#222222" />
        <rect x="12" y="9" width="1" height="1" fill="#222222" />

        {/* Eyes & Visor */}
        {activeMood === "coding" ? (
          <>
            <rect x="4" y="6" width="8" height="2" fill="#222222" />
            <rect x="5" y="6" width="2" height="1" fill="#5478E5" />
            <rect x="9" y="6" width="2" height="1" fill="#F4CB63" />
          </>
        ) : activeMood === "happy" ? (
          <>
            <rect x="5" y="6" width="1" height="1" fill="#222222" />
            <rect x="4" y="7" width="1" height="1" fill="#222222" />
            <rect x="6" y="7" width="1" height="1" fill="#222222" />
            <rect x="10" y="6" width="1" height="1" fill="#222222" />
            <rect x="9" y="7" width="1" height="1" fill="#222222" />
            <rect x="11" y="7" width="1" height="1" fill="#222222" />
          </>
        ) : isBlinking ? (
          <>
            <rect x="4" y="7" width="2" height="1" fill="#222222" />
            <rect x="10" y="7" width="2" height="1" fill="#222222" />
          </>
        ) : (
          <>
            <rect x="4" y="6" width="2" height="2" fill="#222222" />
            <rect x="4" y="6" width="1" height="1" fill="#FFFDF7" />
            <rect x="10" y="6" width="2" height="2" fill="#222222" />
            <rect x="10" y="6" width="1" height="1" fill="#FFFDF7" />
          </>
        )}

        {/* Cheeks & Mouth */}
        <rect x="3" y="8" width="1" height="1" fill="#E98278" />
        <rect x="12" y="8" width="1" height="1" fill="#E98278" />
        <rect x="7" y="8" width="2" height="1" fill="#222222" />

        {/* Coral Scarf & Bell */}
        <rect x="4" y="10" width="8" height="1" fill="#222222" />
        <rect x="4" y="11" width="8" height="1" fill="#E98278" />
        <rect x="7" y="11" width="2" height="1" fill="#F4CB63" />

        {/* Little Tail (wags when walking) */}
        <rect x="1" y={isWalking && walkFrame === 1 ? "11" : "12"} width="2" height="1" fill="#222222" />
        <rect x="2" y={isWalking && walkFrame === 1 ? "12" : "13"} width="1" height="1" fill="#5478E5" />

        {/* Body */}
        <rect x="3" y="11" width="1" height="3" fill="#222222" />
        <rect x="12" y="11" width="1" height="3" fill="#222222" />
        <rect x="4" y="12" width="8" height="2" fill="#FFFDF7" />
        <rect x="6" y="12" width="4" height="2" fill="#5478E5" />
        <rect x="7" y="12" width="2" height="1" fill="#F4CB63" />

        {/* Waving Paw */}
        {activeMood === "waving" && (
          <>
            <rect x="13" y="10" width="2" height="2" fill="#FFFDF7" />
            <rect x="14" y="9" width="1" height="1" fill="#222222" />
            <rect x="15" y="10" width="1" height="2" fill="#222222" />
            <rect x="13" y="12" width="2" height="1" fill="#222222" />
          </>
        )}

        {/* Animated Walking Feet */}
        {isWalking ? (
          walkFrame === 0 ? (
            <>
              <rect x="3" y="14" width="3" height="1" fill="#222222" />
              <rect x="10" y="13" width="3" height="1" fill="#222222" />
            </>
          ) : (
            <>
              <rect x="4" y="13" width="3" height="1" fill="#222222" />
              <rect x="9" y="14" width="3" height="1" fill="#222222" />
            </>
          )
        ) : (
          <>
            <rect x="4" y="14" width="3" height="1" fill="#222222" />
            <rect x="9" y="14" width="3" height="1" fill="#222222" />
          </>
        )}
      </svg>
    </motion.div>
  );
}
