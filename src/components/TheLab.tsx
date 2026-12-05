"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, FlaskConical, Terminal } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { LAB_PROJECTS, LabProject, SITE_CONFIG } from "@/data/portfolio";

interface TheLabProps {
  onLaunchGame: () => void;
  onOpenPatchwork: () => void;
}

type LabFilter = "all" | LabProject["category"];

const LAB_FILTERS: { id: LabFilter; label: string }[] = [
  { id: "all", label: "All Experiments" },
  { id: "ml-data", label: "ML & Data" },
  { id: "creative", label: "Creative & Fun" },
  { id: "systems", label: "Systems" },
];

const ACCENT_TOP = {
  butter: "bg-[#F4CB63]",
  cobalt: "bg-[#5478E5]",
  coral: "bg-[#E98278]",
};

const ACCENT_SHADOW = {
  butter: "hover:shadow-[5px_5px_0px_#F4CB63]",
  cobalt: "hover:shadow-[5px_5px_0px_#5478E5]",
  coral: "hover:shadow-[5px_5px_0px_#E98278]",
};

export function TheLab({ onLaunchGame, onOpenPatchwork }: TheLabProps) {
  const [filter, setFilter] = useState<LabFilter>("all");
  const [showShell, setShowShell] = useState(false);
  const [command, setCommand] = useState("");
  const [history, setHistory] = useState<string[]>([
    "nishka@lab:~$ help",
    "Commands: whoami | repos | open patchwork | ping pip | play | clear",
  ]);

  const items =
    filter === "all"
      ? LAB_PROJECTS
      : LAB_PROJECTS.filter((item) => item.category === filter);

  const runCommand = (e: React.FormEvent) => {
    e.preventDefault();
    const raw = command.trim();
    if (!raw) return;
    const cmd = raw.toLowerCase();
    const next = [...history, `nishka@lab:~$ ${raw}`];

    if (cmd === "clear") {
      setHistory([]);
      setCommand("");
      return;
    } else if (cmd === "help") {
      next.push("Commands: whoami | repos | open patchwork | ping pip | play | clear");
    } else if (cmd === "whoami") {
      next.push(
        "Nishka Mehta — AI & Software Engineer building RAG agents, ML models & playful web tools."
      );
    } else if (cmd === "repos") {
      next.push(
        "Pinned: Concrete-strength-prediction, formula1-race-prediction-ml, Team-Task-Management-API, adaptive-diagnostic-engine (+13 more)"
      );
    } else if (cmd === "ping pip") {
      next.push("PONG! Pip is roaming the bottom edge and guarding line citations.");
    } else if (cmd === "open patchwork") {
      next.push("Opening Patchwork case study...");
      onOpenPatchwork();
    } else if (cmd === "play") {
      next.push("Launching Token Catcher pixel arcade...");
      onLaunchGame();
    } else {
      next.push(`Unknown command "${raw}". Try "help".`);
    }

    setHistory(next.slice(-8));
    setCommand("");
  };

  return (
    <section
      id="lab"
      className="border-b-2 border-[#222222] bg-[#222222] text-[#F8F5ED] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#F4CB63] bg-[#E98278] px-2.5 py-1 font-mono text-xs font-semibold text-[#222222] mb-3">
              <FlaskConical className="h-3.5 w-3.5" />
              <span>02 / THE LAB</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#FFFDF7]">
              Experiments, notebooks &amp;{" "}
              <span className="font-pixel font-normal text-[#F4CB63]">
                side quests.
              </span>
            </h2>
            <p className="mt-2 max-w-xl text-sm sm:text-base text-[#F8F5ED]/75">
              Smaller tools, PyTorch prototypes, NLP baselines, and weekend builds
              pulled straight from{" "}
              <a
                href={SITE_CONFIG.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F4CB63] underline decoration-[#F4CB63]/50 underline-offset-4 hover:text-[#FFFDF7]"
              >
                github.com/Nishka2111
              </a>
              .
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowShell((s) => !s)}
              className={`inline-flex items-center gap-1.5 border-2 border-[#FFFDF7] px-3.5 py-2 font-mono text-xs font-semibold transition cursor-pointer ${
                showShell
                  ? "bg-[#F4CB63] text-[#222222] border-[#F4CB63]"
                  : "bg-[#2C2D33] text-[#FFFDF7] hover:bg-[#5478E5]"
              }`}
            >
              <Terminal className="h-3.5 w-3.5" />
              <span>{showShell ? "Hide Mini-Shell" : "Open Lab Shell"}</span>
            </button>
          </div>
        </div>

        {/* Optional Interactive Mini-Terminal */}
        <AnimatePresence>
          {showShell && (
            <motion.div
              initial={{ opacity: 0, height: 0, marginBottom: 0 }}
              animate={{ opacity: 1, height: "auto", marginBottom: 28 }}
              exit={{ opacity: 0, height: 0, marginBottom: 0 }}
              className="overflow-hidden"
            >
              <div className="border-2 border-[#F4CB63] bg-[#16171B] text-[#F8F5ED] p-4 shadow-[4px_4px_0px_#5478E5] font-mono text-xs">
                <div className="flex items-center justify-between border-b border-white/15 pb-2 mb-3 text-[11px] text-[#F4CB63]">
                  <span>LAB://INTERACTIVE_SHELL</span>
                  <span className="text-white/55">type &quot;help&quot; or &quot;play&quot;</span>
                </div>
                <div className="space-y-1 mb-3 max-h-36 overflow-y-auto">
                  {history.map((line, i) => (
                    <div
                      key={i}
                      className={
                        line.startsWith("nishka@lab")
                          ? "text-[#F4CB63]"
                          : "text-[#F8F5ED]/85"
                      }
                    >
                      {line}
                    </div>
                  ))}
                </div>
                <form onSubmit={runCommand} className="flex items-center gap-2">
                  <span className="text-[#5478E5] font-semibold">$</span>
                  <input
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    placeholder="whoami, repos, open patchwork, play..."
                    className="w-full bg-transparent text-[#FFFDF7] placeholder:text-white/35 focus:outline-none"
                  />
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-6">
          {LAB_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`border px-3 py-1.5 font-mono text-[11px] font-semibold transition cursor-pointer ${
                  active
                    ? "border-[#F4CB63] bg-[#F4CB63] text-[#222222]"
                    : "border-white/25 bg-[#2C2D33] text-[#F8F5ED]/80 hover:border-[#FFFDF7] hover:text-[#FFFDF7]"
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Lab Specimen Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {items.map((item) => (
            <motion.a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              layout
              transition={{ duration: 0.2, ease: "easeOut" }}
              className={`group flex flex-col justify-between border-2 border-[#222222] bg-[#FFFDF7] text-[#222222] overflow-hidden transition hover:-translate-y-1 ${ACCENT_SHADOW[item.accent]}`}
            >
              {/* Crisp top color band */}
              <div className={`h-1.5 w-full border-b border-[#222222] ${ACCENT_TOP[item.accent]}`} />

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-semibold tracking-wider text-[#222222] border border-[#222222] bg-[#EFEAE0] px-2 py-0.5">
                      <span
                        className={`h-2 w-2 border border-[#222222] ${
                          ACCENT_TOP[item.accent]
                        }`}
                      />
                      {item.badge}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#57554F] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#5478E5]" />
                  </div>

                  <h3 className="font-display text-lg font-bold text-[#222222] group-hover:text-[#5478E5] transition-colors">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#57554F]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 pt-3 border-t border-[#222222]/15 flex items-center justify-between font-mono text-[11px] text-[#57554F]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-[#222222]">
                    <GitHubIcon className="h-3 w-3" />
                    <span>{item.language}</span>
                  </span>
                  <span className="truncate max-w-[140px] text-[#57554F]">
                    /{item.repoName}
                  </span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
