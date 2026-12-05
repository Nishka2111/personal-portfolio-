"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  SKILL_GROUPS,
  CURRENTLY_BUILDING,
  CurrentBuildItem,
} from "@/data/portfolio";
import { Activity, Sparkles } from "lucide-react";

const ACCENT_BG: Record<CurrentBuildItem["accent"], string> = {
  butter: "bg-[#F4CB63] text-[#222222]",
  cobalt: "bg-[#5478E5] text-[#FFFDF7]",
  coral: "bg-[#E98278] text-[#FFFDF7]",
};

const SEGMENT_COLOR: Record<CurrentBuildItem["accent"], string> = {
  butter: "bg-[#F4CB63]",
  cobalt: "bg-[#5478E5]",
  coral: "bg-[#E98278]",
};

export function AboutSection() {
  const [activeId, setActiveId] = useState(CURRENTLY_BUILDING[0].id);
  const current =
    CURRENTLY_BUILDING.find((item) => item.id === activeId) ??
    CURRENTLY_BUILDING[0];

  const totalBlocks = 10;
  const filledBlocks = Math.round((current.progress / 100) * totalBlocks);

  return (
    <section
      id="about"
      className="border-b-2 border-[#222222] bg-[#F8F5ED] bg-paper-grid py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left: Bio + Skills */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#222222] bg-[#F4CB63] px-2.5 py-1 font-mono text-xs font-semibold text-[#222222] mb-3 shadow-[2px_2px_0px_#222222]">
                <span>03 / ABOUT</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#222222]">
                Curious about models,{" "}
                <span className="font-pixel font-normal text-[#5478E5]">
                  obsessed with craft.
                </span>
              </h2>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-[#222222]/85">
              <p>
                I’m <strong className="font-semibold text-[#222222]">Nishka Mehta</strong>, a
                Computer Science engineer specializing in{" "}
                <span className="bg-[#F4CB63] border border-[#222222] px-1.5 py-0.5 font-semibold text-[#222222]">
                  AI &amp; Data Science
                </span>
                . I love the intersection where messy real-world data turns into
                grounded, dependable software.
              </p>
              <p>
                Whether it’s orchestrating a multi-step LangGraph investigator that
                verifies every answer with line citations, designing conversational
                finance flows for Grow Mint, or testing quantitative signals on Bank
                Nifty options, I care deeply about systems that are inspectable—not
                black boxes.
              </p>
              <p className="text-sm text-[#57554F]">
                Outside models and APIs: editorial typography, motorsport telemetry,
                tiny CLI games, and making software feel unexpectedly warm.
              </p>
            </div>

            {/* Structured Stack Matrix with Bold Color Headers */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
              {SKILL_GROUPS.map((group) => (
                <div
                  key={group.label}
                  className="border-2 border-[#222222] bg-[#FFFDF7] shadow-[4px_4px_0px_#222222] overflow-hidden"
                >
                  <div
                    className={`flex items-center gap-2 px-3.5 py-2 border-b-2 border-[#222222] ${
                      ACCENT_BG[group.accent]
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold tracking-wider">
                      {group.label}
                    </span>
                  </div>
                  <div className="p-3.5 flex flex-wrap gap-1.5">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="border border-[#222222]/30 bg-[#F8F5ED] px-2 py-0.5 font-mono text-[11px] text-[#222222]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Dynamic Currently Building Widget */}
          <div className="lg:col-span-5">
            <div className="border-2 border-[#222222] bg-[#FFFDF7] pixel-card-shadow overflow-hidden">
              {/* Cobalt Header */}
              <div className="flex items-center justify-between border-b-2 border-[#222222] bg-[#5478E5] px-4 py-3 text-[#FFFDF7]">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#F4CB63] opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 bg-[#F4CB63] border border-[#222222]" />
                  </span>
                  <span>CURRENTLY BUILDING</span>
                </div>
                <span className="font-mono text-[10px] bg-[#222222] text-[#F4CB63] px-1.5 py-0.5">
                  LIVE LOG
                </span>
              </div>

              {/* Selectable Tabs */}
              <div className="grid grid-cols-3 border-b-2 border-[#222222] bg-[#EFEAE0]">
                {CURRENTLY_BUILDING.map((item, idx) => {
                  const isActive = item.id === current.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`px-2.5 py-2.5 font-mono text-[10px] font-semibold tracking-wide transition cursor-pointer ${
                        idx < 2 ? "border-r border-[#222222]/25" : ""
                      } ${
                        isActive
                          ? "bg-[#F4CB63] text-[#222222]"
                          : "text-[#57554F] hover:text-[#222222]"
                      }`}
                    >
                      {item.tag}
                    </button>
                  );
                })}
              </div>

              {/* Active Build Details */}
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
                className="p-5 sm:p-6 space-y-5 bg-[#FFFDF7]"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <span
                      className={`inline-block border border-[#222222] px-2 py-0.5 font-mono text-[10px] font-semibold ${
                        ACCENT_BG[current.accent]
                      }`}
                    >
                      {current.status}
                    </span>
                    <h3 className="mt-2 font-display text-xl font-bold text-[#222222]">
                      {current.title}
                    </h3>
                  </div>
                  <Activity className="h-5 w-5 text-[#5478E5] shrink-0 mt-1" />
                </div>

                <p className="text-sm leading-relaxed text-[#57554F]">
                  {current.note}
                </p>

                {/* Stepped Pixel Progress Meter */}
                <div>
                  <div className="flex items-center justify-between font-mono text-[11px] mb-1.5">
                    <span className="text-[#57554F]">MILESTONE PROGRESS</span>
                    <span className="font-semibold text-[#222222]">
                      {current.progress}%
                    </span>
                  </div>
                  <div className="grid grid-cols-10 gap-1">
                    {Array.from({ length: totalBlocks }).map((_, idx) => (
                      <div
                        key={idx}
                        className={`h-3.5 border border-[#222222] transition-colors ${
                          idx < filledBlocks
                            ? SEGMENT_COLOR[current.accent]
                            : "bg-[#EFEAE0]"
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#222222]/10">
                  {current.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#222222]/25 bg-[#F8F5ED] px-2 py-0.5 font-mono text-[10px] text-[#222222]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>

              <div className="border-t-2 border-[#222222] bg-[#EFEAE0] px-4 py-2.5 flex items-center justify-between font-mono text-[11px] text-[#222222]">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5 text-[#5478E5]" />
                  <span>Click tabs above to inspect active tracks</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
