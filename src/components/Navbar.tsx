"use client";

import React, { useState } from "react";
import { motion, useScroll, useSpring, AnimatePresence } from "framer-motion";
import { Command, Menu, X } from "lucide-react";

interface NavbarProps {
  onOpenPalette: () => void;
}

const NAV_ITEMS = [
  { href: "#work", num: "01", label: "Work" },
  { href: "#lab", num: "02", label: "Lab" },
  { href: "#about", num: "03", label: "About" },
  { href: "#contact", num: "04", label: "Contact" },
];

export function Navbar({ onOpenPalette }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <header className="sticky top-0 z-40 border-b-2 border-[#222222] bg-[#F8F5ED]/92 backdrop-blur-md">
      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX }}
        className="h-[3px] origin-left bg-[#5478E5]"
      />

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8 h-16">
        {/* Wordmark */}
        <a
          href="#"
          className="group inline-flex items-center gap-2.5 focus:outline-none"
        >
          <span className="inline-flex h-7 w-7 items-center justify-center border-2 border-[#222222] bg-[#F4CB63] shadow-[2px_2px_0px_#222222] transition-transform group-hover:-translate-y-0.5">
            <svg width="14" height="14" viewBox="0 0 7 7" shapeRendering="crispEdges">
              <rect x="3" y="0" width="1" height="7" fill="#222222" />
              <rect x="0" y="3" width="7" height="1" fill="#222222" />
              <rect x="2" y="2" width="3" height="3" fill="#5478E5" />
              <rect x="3" y="3" width="1" height="1" fill="#FFFDF7" />
            </svg>
          </span>
          <span className="font-display text-lg font-bold tracking-tight text-[#222222]">
            NISHKA
            <span className="font-pixel text-[#5478E5] ml-0.5">.px</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="group inline-flex items-baseline gap-1.5 text-sm font-medium text-[#222222] transition-colors hover:text-[#5478E5]"
            >
              <span className="font-mono text-[11px] text-[#57554F] group-hover:text-[#5478E5]">
                {item.num}/
              </span>
              <span>{item.label}</span>
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenPalette}
            className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#FFFDF7] px-3 py-1.5 font-mono text-xs font-medium text-[#222222] shadow-[2px_2px_0px_#222222] transition hover:bg-[#F4CB63] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
            aria-label="Open command palette"
          >
            <Command className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Menu</span>
            <kbd className="border border-[#222222]/30 bg-[#EFEAE0] px-1 py-0.2 text-[10px]">
              ⌘K
            </kbd>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            className="md:hidden inline-flex h-9 w-9 items-center justify-center border-2 border-[#222222] bg-[#FFFDF7] text-[#222222] shadow-[2px_2px_0px_#222222] cursor-pointer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden overflow-hidden border-t-2 border-[#222222] bg-[#FFFDF7]"
          >
            <nav className="flex flex-col p-4 gap-2" aria-label="Mobile Navigation">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border border-[#222222]/15 bg-[#F8F5ED] px-4 py-3 text-base font-medium text-[#222222] active:bg-[#F4CB63]"
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#5478E5]">
                    {item.num} ↗
                  </span>
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
