"use client";

import React, { useCallback, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWork } from "@/components/SelectedWork";
import { TheLab } from "@/components/TheLab";
import { AboutSection } from "@/components/AboutSection";
import { ContactSection } from "@/components/ContactSection";
import { ProjectModal } from "@/components/ProjectModal";
import { CommandPalette } from "@/components/CommandPalette";
import { FloatingCompanion } from "@/components/FloatingCompanion";
import { PixelGameModal } from "@/components/PixelGameModal";
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  SITE_CONFIG,
} from "@/data/portfolio";

export default function HomePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [selectedProject, setSelectedProject] =
    useState<FeaturedProject | null>(null);
  const [gameOpen, setGameOpen] = useState(false);
  const [boopCount, setBoopCount] = useState(0);
  const [blueprintMode, setBlueprintMode] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2400);
  }, []);

  // Global Cmd/Ctrl + K shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleMascotBoop = useCallback(() => {
    setBoopCount((prev) => {
      const next = prev + 1;
      if (next >= 5) {
        setGameOpen(true);
        showToast("Secret unlocked: Token Catcher Arcade!");
        return 0;
      }
      if (next === 4) {
        showToast("Pip is charging up... 1 more poke!");
      }
      return next;
    });
  }, [showToast]);

  const handleCopyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      showToast(`Copied ${SITE_CONFIG.email}`);
    } catch {
      showToast(`Email: ${SITE_CONFIG.email}`);
    }
  }, [showToast]);

  const handleOpenPatchwork = useCallback(() => {
    const patchwork = FEATURED_PROJECTS.find((p) => p.id === "patchwork");
    if (patchwork) setSelectedProject(patchwork);
  }, []);

  return (
    <div className={`min-h-screen relative ${blueprintMode ? "bg-paper-grid-dense" : ""}`}>
      {/* Optional Blueprint Measurement Overlay */}
      {blueprintMode && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 border-x-4 border-[#5478E5]/25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(84,120,229,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(84,120,229,0.08) 1px, transparent 1px)",
            backgroundSize: "24px 24px",
          }}
        />
      )}

      <Navbar onOpenPalette={() => setPaletteOpen(true)} />

      <main>
        <Hero
          onMascotBoop={handleMascotBoop}
          onLaunchGame={() => setGameOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
          boopCount={boopCount}
        />

        <SelectedWork onSelectProject={(proj) => setSelectedProject(proj)} />

        <TheLab
          onLaunchGame={() => setGameOpen(true)}
          onOpenPatchwork={handleOpenPatchwork}
        />

        <AboutSection />

        <ContactSection
          onLaunchGame={() => setGameOpen(true)}
          onOpenPalette={() => setPaletteOpen(true)}
        />
      </main>

      <FloatingCompanion
        onMascotBoop={handleMascotBoop}
        boopCount={boopCount}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onCopyEmail={handleCopyEmail}
        onLaunchGame={() => setGameOpen(true)}
        onToggleBlueprint={() => {
          setBlueprintMode((b) => {
            showToast(!b ? "Blueprint grid enabled" : "Blueprint grid disabled");
            return !b;
          });
        }}
        blueprintMode={blueprintMode}
      />

      <PixelGameModal open={gameOpen} onClose={() => setGameOpen(false)} />

      {/* Crisp Toast Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-5 left-1/2 -translate-x-1/2 z-50 border-2 border-[#222222] bg-[#222222] px-4 py-2 font-mono text-xs text-[#F4CB63] shadow-[4px_4px_0px_#5478E5]"
          >
            {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
