"use client";

import React from "react";
import { FeaturedProject } from "@/data/portfolio";

interface ProjectArtworkProps {
  variant: FeaturedProject["artwork"];
}

export function ProjectArtwork({ variant }: ProjectArtworkProps) {
  if (variant === "patchwork") {
    return (
      <div className="relative h-full w-full bg-[#1F2024] text-[#F8F5ED] p-4 sm:p-5 flex flex-col justify-between overflow-hidden border-b-2 lg:border-b-0 lg:border-r-2 border-[#222222]">
        <div className="flex items-center justify-between border-b border-white/15 pb-2.5">
          <div className="flex items-center gap-1.5 font-mono text-[10px] text-[#F4CB63]">
            <span className="h-2 w-2 bg-[#5478E5] inline-block" />
            <span>LANGGRAPH_AGENT // EVIDENCE_TRACE</span>
          </div>
          <span className="font-mono text-[10px] text-white/55">CHROMA_DB</span>
        </div>

        {/* Code snippet + verified line citations */}
        <div className="my-4 space-y-2 font-mono text-[11px] sm:text-xs">
          <div className="flex items-center gap-2 text-white/60">
            <span className="text-[#E98278]">140</span>
            <span>def retrieve_context(query: str):</span>
          </div>
          <div className="flex items-center gap-2 bg-[#5478E5]/25 border-l-2 border-[#5478E5] px-2 py-1 text-[#FFFDF7]">
            <span className="text-[#F4CB63]">141</span>
            <span>hits = chroma.query(embed_local(query), k=6)</span>
          </div>
          <div className="flex items-center gap-2 bg-[#F4CB63]/15 border-l-2 border-[#F4CB63] px-2 py-1 text-[#FFFDF7]">
            <span className="text-[#F4CB63]">142</span>
            <span>return verify_citations(hits, ast_spans)</span>
          </div>
        </div>

        {/* Pipeline Nodes */}
        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-white/15 font-mono text-[10px]">
          <span className="bg-[#5478E5] text-[#FFFDF7] px-2 py-0.5">LOCAL EMBED</span>
          <span className="text-white/50">→</span>
          <span className="bg-[#EFEAE0] text-[#222222] px-2 py-0.5">CHROMADB</span>
          <span className="text-white/50">→</span>
          <span className="bg-[#F4CB63] text-[#222222] px-2 py-0.5">LINE CITE</span>
        </div>
      </div>
    );
  }

  if (variant === "mint") {
    return (
      <div className="relative h-48 w-full bg-[#EFEAE0] bg-dot-matrix p-4 flex flex-col justify-between border-b-2 border-[#222222] overflow-hidden">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] font-semibold bg-[#FFFDF7] border border-[#222222] px-2 py-0.5">
            GROW MINT // CHAT
          </span>
          <span className="font-pixel text-xs text-[#5478E5]">AI COPILOT</span>
        </div>

        <div className="space-y-2 my-auto">
          <div className="ml-auto max-w-[82%] border border-[#222222] bg-[#5478E5] text-[#FFFDF7] px-3 py-1.5 text-xs font-medium shadow-[2px_2px_0px_#222222]">
            How did my SIP & cashflow shift this quarter?
          </div>
          <div className="mr-auto max-w-[88%] border border-[#222222] bg-[#FFFDF7] text-[#222222] px-3 py-2 text-xs shadow-[2px_2px_0px_#222222]">
            <div className="flex items-center gap-2 font-mono text-[10px] text-[#57554F] mb-1">
              <span className="inline-block h-1.5 w-1.5 bg-[#F4CB63] border border-[#222222]" />
              <span>MINT ASSISTANT</span>
            </div>
            <p className="leading-snug">
              Savings rate rose <strong className="bg-[#F4CB63] px-1">+11.4%</strong>; recurring SIPs stayed on target.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (variant === "bank-nifty") {
    const candles = [
      { h: 28, y: 40, color: "#5478E5" },
      { h: 42, y: 24, color: "#5478E5" },
      { h: 22, y: 36, color: "#E98278" },
      { h: 52, y: 16, color: "#F4CB63" },
      { h: 36, y: 28, color: "#5478E5" },
      { h: 46, y: 18, color: "#F4CB63" },
      { h: 26, y: 32, color: "#E98278" },
      { h: 56, y: 10, color: "#5478E5" },
    ];
    return (
      <div className="relative h-48 w-full bg-[#222222] p-4 flex flex-col justify-between border-b-2 border-[#222222] text-[#F8F5ED]">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="text-[#F4CB63]">BANKNIFTY // OPT_ML</span>
          <span className="border border-white/25 px-1.5 py-0.5 text-[9px]">
            WALK-FORWARD
          </span>
        </div>

        {/* Pixel Candle Signal Matrix */}
        <div className="flex items-end justify-between gap-2 h-24 px-2 pt-3 border-b border-white/15">
          {candles.map((c, idx) => (
            <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
              <div
                className="w-0.5 bg-white/35"
                style={{ height: "10px" }}
              />
              <div
                className="w-full max-w-[18px] border border-black/30 transition-all duration-300 group-hover:brightness-110"
                style={{ height: `${c.h}%`, backgroundColor: c.color }}
              />
              <div className="w-0.5 bg-white/35" style={{ height: "6px" }} />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between font-mono text-[10px] text-white/70">
          <span>OI SKEW + MOMENTUM</span>
          <span className="text-[#E98278]">SIGNAL SCORE: 0.81</span>
        </div>
      </div>
    );
  }

  if (variant === "adaptive-irt") {
    return (
      <div className="relative h-48 w-full bg-[#F8F5ED] bg-paper-grid-dense p-4 flex flex-col justify-between border-b-2 border-[#222222]">
        <div className="flex items-center justify-between font-mono text-[10px]">
          <span className="bg-[#5478E5] text-[#FFFDF7] px-2 py-0.5">FASTAPI + MONGO</span>
          <span className="text-[#222222] font-semibold">θ = +1.42</span>
        </div>

        <svg viewBox="0 0 220 76" className="w-full h-24 overflow-visible">
          <path
            d="M 8 64 C 55 62, 82 14, 130 16 C 170 18, 188 8, 212 8"
            fill="none"
            stroke="#222222"
            strokeWidth="2.5"
          />
          <rect x="26" y="54" width="10" height="10" fill="#E98278" stroke="#222222" strokeWidth="2" />
          <rect x="86" y="28" width="10" height="10" fill="#F4CB63" stroke="#222222" strokeWidth="2" />
          <rect x="148" y="11" width="10" height="10" fill="#5478E5" stroke="#222222" strokeWidth="2" />
        </svg>

        <div className="flex items-center justify-between font-mono text-[10px] text-[#57554F]">
          <span>ITEM RESPONSE THEORY</span>
          <span className="text-[#222222]">ADAPTIVE DIFFICULTY</span>
        </div>
      </div>
    );
  }

  // formula1
  return (
    <div className="relative h-48 w-full bg-[#EFEAE0] p-4 flex flex-col justify-between border-b-2 border-[#222222]">
      <div className="flex items-center justify-between font-mono text-[10px]">
        <span className="bg-[#222222] text-[#F4CB63] px-2 py-0.5">F1 PODIUM ML</span>
        <span className="text-[#222222]">TELEMETRY</span>
      </div>

      {/* Pixel Podium */}
      <div className="flex items-end justify-center gap-3 h-24 pt-2">
        <div className="w-16 h-14 bg-[#FFFDF7] border-2 border-[#222222] flex flex-col items-center justify-center shadow-[2px_2px_0px_#222222]">
          <span className="font-pixel text-sm font-bold text-[#5478E5]">P2</span>
          <span className="font-mono text-[9px] text-[#57554F]">0.74</span>
        </div>
        <div className="w-16 h-20 bg-[#F4CB63] border-2 border-[#222222] flex flex-col items-center justify-center shadow-[2px_2px_0px_#222222]">
          <span className="font-pixel text-base font-bold text-[#222222]">P1</span>
          <span className="font-mono text-[9px] text-[#222222]">0.89</span>
        </div>
        <div className="w-16 h-11 bg-[#E98278] border-2 border-[#222222] flex flex-col items-center justify-center shadow-[2px_2px_0px_#222222]">
          <span className="font-pixel text-sm font-bold text-[#FFFDF7]">P3</span>
          <span className="font-mono text-[9px] text-[#FFFDF7]">0.62</span>
        </div>
      </div>

      <div className="flex items-center justify-between font-mono text-[10px] text-[#57554F]">
        <span>QUALIFYING + TRACK HISTORY</span>
        <span className="text-[#222222]">SCIKIT-LEARN</span>
      </div>
    </div>
  );
}
