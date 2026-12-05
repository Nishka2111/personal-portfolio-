"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Terminal } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { HeroScene } from "./HeroScene";
import { SITE_CONFIG } from "@/data/portfolio";

interface HeroProps {
  onMascotBoop: () => void;
  onLaunchGame: () => void;
  onOpenPalette: () => void;
  boopCount: number;
}

const MARQUEE_ITEMS = [
  { text: "PATCHWORK // RAG + LANGGRAPH", dot: "#F4CB63" },
  { text: "MINT // FINTECH AI COPILOT", dot: "#5478E5" },
  { text: "BANK NIFTY // QUANT ML", dot: "#E98278" },
  { text: "ADAPTIVE IRT // FASTAPI", dot: "#F4CB63" },
  { text: "F1 TELEMETRY // PODIUM ML", dot: "#5478E5" },
  { text: "PIP.BOT // PIXEL PLAYGROUND", dot: "#E98278" },
];

export function Hero({
  onMascotBoop,
  onLaunchGame,
  onOpenPalette,
  boopCount,
}: HeroProps) {
  return (
    <section
      id="top"
      className="relative border-b-2 border-[#222222] bg-[#F8F5ED] bg-paper-grid overflow-hidden"
    >
      {/* Subtle decorative pixel corner blocks */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:grid grid-cols-2 gap-1 absolute top-6 left-6 opacity-80"
      >
        <span className="h-2.5 w-2.5 bg-[#5478E5] border border-[#222222]" />
        <span className="h-2.5 w-2.5 bg-[#F4CB63] border border-[#222222]" />
        <span className="h-2.5 w-2.5 bg-[#E98278] border border-[#222222]" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Status Badge */}
            <div className="inline-flex flex-wrap items-center gap-2 border-2 border-[#222222] bg-[#FFFDF7] px-3 py-1.5 shadow-[4px_4px_0px_#5478E5]">
              <span className="h-2.5 w-2.5 bg-[#E98278] border border-[#222222]" />
              <span className="font-mono text-[11px] font-semibold tracking-wider text-[#222222]">
                NISHKA MEHTA · AI &amp; SOFTWARE ENGINEER
              </span>
              <span className="font-pixel text-xs bg-[#F4CB63] border border-[#222222] px-2 py-0.5 text-[#222222]">
                OPEN TO BUILD
              </span>
            </div>

            {/* Bold Editorial Display Heading */}
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.65rem] font-bold tracking-tight leading-[1.04] text-[#222222]">
              Engineering{" "}
              <span className="inline-block border-2 border-[#222222] bg-[#F4CB63] px-2.5 py-0.5 shadow-[3px_3px_0px_#222222] -rotate-1">
                AI systems
              </span>{" "}
              that reason, verify, and feel{" "}
              <span className="font-pixel text-[#5478E5] font-normal tracking-normal underline decoration-[#E98278] decoration-4 underline-offset-4">
                playful.
              </span>
            </h1>

            {/* Concise Bio */}
            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#222222]/80">
              I’m <strong className="font-semibold text-[#222222]">Nishka</strong>, a
              Computer Science engineer specializing in AI &amp; Data Science. I build
              evidence-backed RAG agents like{" "}
              <a
                href="#work"
                className="bg-[#5478E5]/15 px-1.5 py-0.5 border-b-2 border-[#5478E5] font-semibold text-[#222222] hover:bg-[#5478E5] hover:text-[#FFFDF7] transition-colors"
              >
                Patchwork
              </a>
              , financial AI copilots like{" "}
              <a
                href="#work"
                className="bg-[#E98278]/20 px-1.5 py-0.5 border-b-2 border-[#E98278] font-semibold text-[#222222] hover:bg-[#E98278] hover:text-[#FFFDF7] transition-colors"
              >
                Mint
              </a>
              , and machine learning experiments from first principles.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#work"
                className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#5478E5] px-5 py-3 text-sm font-semibold text-[#FFFDF7] shadow-[4px_4px_0px_#222222] transition hover:-translate-y-0.5 hover:bg-[#222222] hover:shadow-[4px_4px_0px_#F4CB63]"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenPalette}
                className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#F4CB63] px-4 py-3 font-mono text-xs font-semibold text-[#222222] shadow-[4px_4px_0px_#222222] transition hover:-translate-y-0.5 hover:bg-[#FFFDF7] cursor-pointer"
              >
                <Terminal className="h-3.5 w-3.5 text-[#222222]" />
                <span>Quick Jump (⌘K)</span>
              </button>

              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 border-2 border-[#222222] bg-[#FFFDF7] px-4 py-3 font-mono text-xs font-semibold text-[#222222] shadow-[3px_3px_0px_#E98278] transition hover:-translate-y-0.5 hover:bg-[#EFEAE0]"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>@{SITE_CONFIG.handle}</span>
              </a>
            </div>

            {/* Colorful Metadata Strip */}
            <div className="pt-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#FFFDF7] px-2.5 py-1 text-[#222222]">
                <span className="h-2 w-2 bg-[#F4CB63] border border-[#222222]" />
                LANGGRAPH &amp; RAG
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#FFFDF7] px-2.5 py-1 text-[#222222]">
                <span className="h-2 w-2 bg-[#5478E5] border border-[#222222]" />
                PYTORCH &amp; QUANT ML
              </span>
              <span className="inline-flex items-center gap-1.5 border border-[#222222] bg-[#FFFDF7] px-2.5 py-1 text-[#222222]">
                <span className="h-2 w-2 bg-[#E98278] border border-[#222222]" />
                17 PUBLIC REPOS
              </span>
            </div>
          </motion.div>

          {/* Right Column: Interactive Pixel Studio Diorama */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <HeroScene
              onMascotBoop={onMascotBoop}
              onLaunchGame={onLaunchGame}
              boopCount={boopCount}
            />
          </motion.div>
        </div>
      </div>

      {/* Crisp Charcoal & Butter Marquee Ticker */}
      <div className="border-t-2 border-[#222222] bg-[#222222] py-2.5 overflow-hidden select-none">
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{ duration: 24, repeat: Infinity, ease: "linear" }}
          className="flex w-max items-center gap-8 whitespace-nowrap"
        >
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-3 font-mono text-xs font-medium tracking-wider text-[#FFFDF7]"
            >
              <span
                className="h-2.5 w-2.5 border border-[#FFFDF7]/40"
                style={{ backgroundColor: item.dot }}
              />
              <span>{item.text}</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
