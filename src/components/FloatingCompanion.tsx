"use client";

import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { PixelMascot, MascotMood } from "./PixelMascot";

interface FloatingCompanionProps {
  onMascotBoop: () => void;
  boopCount: number;
}

const SECTION_META: Record<string, { mood: MascotMood; line: string }> = {
  top: { mood: "idle", line: "patrolling the desk!" },
  work: { mood: "coding", line: "checking Patchwork citations!" },
  lab: { mood: "curious", line: "exploring the Lab!" },
  about: { mood: "idle", line: "live builds looking good!" },
  contact: { mood: "waving", line: "say hi to Nishka!" },
};

/**
 * Roaming pixel companion that walks freely along the bottom edge of the viewport,
 * pauses to inspect sections with a crisp speech bubble, and hides cleanly near the footer.
 */
export function FloatingCompanion({
  onMascotBoop,
  boopCount,
}: FloatingCompanionProps) {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [sectionKey, setSectionKey] = useState("top");

  // Roaming state: xPercent between 6 and 88
  const [xPercent, setXPercent] = useState(82);
  const [facing, setFacing] = useState<"left" | "right">("left");
  const [isWalking, setIsWalking] = useState(false);
  const [walkFrame, setWalkFrame] = useState<0 | 1>(0);
  const [showBubble, setShowBubble] = useState(false);

  // Track scroll visibility & active section
  useEffect(() => {
    const handleScroll = () => {
      const contactEl = document.getElementById("contact");
      const nearContact = contactEl
        ? contactEl.getBoundingClientRect().top < window.innerHeight * 0.78
        : false;

      setVisible(window.scrollY > 320 && !nearContact);

      const ids = ["contact", "about", "lab", "work", "top"];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.45) {
          setSectionKey(id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Autonomous roaming loop
  useEffect(() => {
    if (!visible || dismissed) return;

    const strollInterval = setInterval(() => {
      setXPercent((prev) => {
        const step = (Math.random() * 18 + 10) * (Math.random() > 0.5 ? 1 : -1);
        let next = prev + step;
        if (next < 8) next = prev + Math.abs(step);
        if (next > 88) next = prev - Math.abs(step);
        next = Math.max(8, Math.min(88, next));

        setFacing(next >= prev ? "right" : "left");
        setIsWalking(true);
        setShowBubble(false);

        setTimeout(() => {
          setIsWalking(false);
          setShowBubble(true);
          setTimeout(() => setShowBubble(false), 2600);
        }, 1600);

        return next;
      });
    }, 5200);

    return () => clearInterval(strollInterval);
  }, [visible, dismissed]);

  // 2-frame pixel walk cycle while moving
  useEffect(() => {
    if (!isWalking) return;
    const frameTimer = setInterval(() => {
      setWalkFrame((f) => (f === 0 ? 1 : 0));
    }, 150);
    return () => clearInterval(frameTimer);
  }, [isWalking]);

  const meta = SECTION_META[sectionKey] ?? SECTION_META.top;

  if (dismissed) {
    return (
      <AnimatePresence>
        {visible && (
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            type="button"
            onClick={() => setDismissed(false)}
            className="fixed bottom-4 right-4 z-30 border-2 border-[#222222] bg-[#F4CB63] px-3 py-1.5 font-pixel text-xs font-semibold text-[#222222] shadow-[3px_3px_0px_#222222] hover:bg-[#5478E5] hover:text-[#FFFDF7] cursor-pointer"
          >
            + SUMMON PIP
          </motion.button>
        )}
      </AnimatePresence>
    );
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{
            opacity: 1,
            y: 0,
            left: `${xPercent}%`,
          }}
          exit={{ opacity: 0, y: 24 }}
          transition={{
            opacity: { duration: 0.25 },
            y: { duration: 0.25 },
            left: { duration: 1.6, ease: "easeInOut" },
          }}
          style={{ transform: "translateX(-50%)" }}
          className="fixed bottom-2 z-30 flex flex-col items-center pointer-events-none"
        >
          {/* Floating Speech Bubble */}
          <AnimatePresence>
            {(showBubble || boopCount > 0) && (
              <motion.div
                initial={{ opacity: 0, y: 6, scale: 0.92 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 4, scale: 0.95 }}
                className="mb-1.5 whitespace-nowrap border-2 border-[#222222] bg-[#F4CB63] px-2.5 py-1 font-pixel text-xs font-medium text-[#222222] shadow-[2px_2px_0px_#222222]"
              >
                {boopCount > 0 ? `${meta.line} (${boopCount}/5)` : meta.line}
              </motion.div>
            )}
          </AnimatePresence>

          {/* Roaming Pip */}
          <div className="group relative pointer-events-auto">
            <PixelMascot
              mood={isWalking ? "walking" : meta.mood}
              facing={facing}
              walkFrame={walkFrame}
              size={58}
              onClick={() => {
                setShowBubble(true);
                onMascotBoop();
              }}
            />
            <button
              type="button"
              onClick={() => setDismissed(true)}
              title="Rest Pip"
              aria-label="Rest Pip"
              className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-2 -right-2 h-5 w-5 border border-[#222222] bg-[#FFFDF7] font-mono text-[10px] leading-none text-[#222222] hover:bg-[#E98278] hover:text-[#FFFDF7] cursor-pointer"
            >
              ×
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
