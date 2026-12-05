"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  CornerDownLeft,
  ArrowUpRight,
  Copy,
  Gamepad2,
  Grid,
  Compass,
  FolderGit2,
  X,
} from "lucide-react";
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  LAB_PROJECTS,
  SITE_CONFIG,
} from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onSelectProject: (project: FeaturedProject) => void;
  onCopyEmail: () => void;
  onLaunchGame: () => void;
  onToggleBlueprint: () => void;
  blueprintMode: boolean;
}

interface PaletteEntry {
  id: string;
  group: "Navigate" | "Featured Work" | "Actions" | "The Lab";
  title: string;
  subtitle: string;
  action: () => void;
  icon: React.ReactNode;
}

export function CommandPalette({
  open,
  onClose,
  onSelectProject,
  onCopyEmail,
  onLaunchGame,
  onToggleBlueprint,
  blueprintMode,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIdx, setSelectedIdx] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const entries: PaletteEntry[] = useMemo(() => {
    const jumpTo = (selector: string) => {
      onClose();
      const el = document.querySelector(selector);
      el?.scrollIntoView({ behavior: "smooth" });
    };

    const navItems: PaletteEntry[] = [
      {
        id: "nav-work",
        group: "Navigate",
        title: "01 / Selected Work",
        subtitle: "Patchwork, Mint, Bank Nifty ML & more",
        action: () => jumpTo("#work"),
        icon: <Compass className="h-4 w-4 text-[#5478E5]" />,
      },
      {
        id: "nav-lab",
        group: "Navigate",
        title: "02 / The Lab",
        subtitle: "Experimental GitHub archive & mini-shell",
        action: () => jumpTo("#lab"),
        icon: <Compass className="h-4 w-4 text-[#E98278]" />,
      },
      {
        id: "nav-about",
        group: "Navigate",
        title: "03 / About & Currently Building",
        subtitle: "Bio, stack & live engineering tracks",
        action: () => jumpTo("#about"),
        icon: <Compass className="h-4 w-4 text-[#F4CB63]" />,
      },
      {
        id: "nav-contact",
        group: "Navigate",
        title: "04 / Contact",
        subtitle: "Email, GitHub & LinkedIn",
        action: () => jumpTo("#contact"),
        icon: <Compass className="h-4 w-4 text-[#222222]" />,
      },
    ];

    const projectItems: PaletteEntry[] = FEATURED_PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: "Featured Work",
      title: proj.title,
      subtitle: proj.subtitle,
      action: () => {
        onClose();
        onSelectProject(proj);
      },
      icon: <FolderGit2 className="h-4 w-4 text-[#5478E5]" />,
    }));

    const actionItems: PaletteEntry[] = [
      {
        id: "act-email",
        group: "Actions",
        title: "Copy Email Address",
        subtitle: SITE_CONFIG.email,
        action: () => {
          onCopyEmail();
          onClose();
        },
        icon: <Copy className="h-4 w-4 text-[#5478E5]" />,
      },
      {
        id: "act-game",
        group: "Actions",
        title: "Play Token Catcher (Easter Egg)",
        subtitle: "Catch embeddings with Pip in a 20s mini-game",
        action: () => {
          onClose();
          onLaunchGame();
        },
        icon: <Gamepad2 className="h-4 w-4 text-[#E98278]" />,
      },
      {
        id: "act-grid",
        group: "Actions",
        title: blueprintMode
          ? "Disable Blueprint Grid Overlay"
          : "Enable Blueprint Grid Overlay",
        subtitle: "Toggle subtle pixel measurement guides",
        action: () => {
          onToggleBlueprint();
          onClose();
        },
        icon: <Grid className="h-4 w-4 text-[#F4CB63]" />,
      },
      {
        id: "act-github",
        group: "Actions",
        title: "Open GitHub (@Nishka2111)",
        subtitle: "View all 17 public repositories",
        action: () => {
          window.open(SITE_CONFIG.github, "_blank", "noopener,noreferrer");
          onClose();
        },
        icon: <ArrowUpRight className="h-4 w-4 text-[#222222]" />,
      },
    ];

    const labItems: PaletteEntry[] = LAB_PROJECTS.map((lab) => ({
      id: `lab-${lab.id}`,
      group: "The Lab",
      title: lab.title,
      subtitle: `${lab.language} · ${lab.repoName}`,
      action: () => {
        window.open(lab.url, "_blank", "noopener,noreferrer");
        onClose();
      },
      icon: <ArrowUpRight className="h-4 w-4 text-[#57554F]" />,
    }));

    return [...navItems, ...projectItems, ...actionItems, ...labItems];
  }, [blueprintMode, onClose, onCopyEmail, onLaunchGame, onSelectProject, onToggleBlueprint]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries;
    return entries.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q)
    );
  }, [entries, query]);

  const handleClose = () => {
    setQuery("");
    setSelectedIdx(0);
    onClose();
  };

  useEffect(() => {
    if (open) {
      const t = setTimeout(() => inputRef.current?.focus(), 30);
      return () => clearTimeout(t);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setQuery("");
        setSelectedIdx(0);
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setSelectedIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setSelectedIdx((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === "Enter" && filtered[selectedIdx]) {
        e.preventDefault();
        filtered[selectedIdx].action();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, filtered, selectedIdx, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleClose}
          className="fixed inset-0 z-50 flex items-start justify-center bg-[#222222]/55 backdrop-blur-xs px-4 pt-16 sm:pt-24"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
        >
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl border-2 border-[#222222] bg-[#FFFDF7] shadow-[8px_8px_0px_#222222] overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 border-b-2 border-[#222222] bg-[#F8F5ED] px-4 py-3">
              <Search className="h-4 w-4 text-[#5478E5] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIdx(0);
                }}
                placeholder="Jump to project, lab repo, or action..."
                className="w-full bg-transparent text-sm text-[#222222] placeholder:text-[#57554F] focus:outline-none"
              />
              <button
                type="button"
                onClick={handleClose}
                className="inline-flex h-6 w-6 items-center justify-center border border-[#222222] bg-[#FFFDF7] text-[#222222] hover:bg-[#EFEAE0] cursor-pointer"
                aria-label="Close command palette"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[360px] overflow-y-auto p-2">
              {filtered.length === 0 ? (
                <div className="py-10 text-center font-mono text-xs text-[#57554F]">
                  No matching commands for &quot;{query}&quot;
                </div>
              ) : (
                filtered.map((entry, idx) => {
                  const active = idx === selectedIdx;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onMouseEnter={() => setSelectedIdx(idx)}
                      onClick={entry.action}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 text-left transition cursor-pointer ${
                        active
                          ? "bg-[#5478E5] text-[#FFFDF7]"
                          : "text-[#222222] hover:bg-[#EFEAE0]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#222222] ${
                            active ? "bg-[#FFFDF7]" : "bg-[#F8F5ED]"
                          }`}
                        >
                          {entry.icon}
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-medium truncate">
                            {entry.title}
                          </div>
                          <div
                            className={`font-mono text-[11px] truncate ${
                              active ? "text-[#FFFDF7]/85" : "text-[#57554F]"
                            }`}
                          >
                            {entry.subtitle}
                          </div>
                        </div>
                      </div>
                      <span
                        className={`shrink-0 font-mono text-[10px] px-1.5 py-0.5 border ${
                          active
                            ? "border-[#FFFDF7]/40 bg-[#222222]/20 text-[#FFFDF7]"
                            : "border-[#222222]/20 bg-[#EFEAE0] text-[#57554F]"
                        }`}
                      >
                        {entry.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer hints */}
            <div className="flex items-center justify-between border-t-2 border-[#222222] bg-[#EFEAE0] px-4 py-2 font-mono text-[10px] text-[#57554F]">
              <div className="flex items-center gap-3">
                <span>↑↓ navigate</span>
                <span className="inline-flex items-center gap-1">
                  <CornerDownLeft className="h-3 w-3" /> select
                </span>
              </div>
              <span>ESC to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
