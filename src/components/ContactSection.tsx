"use client";

import React, { useState } from "react";
import { Check, Copy, Mail, Gamepad2 } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./Icons";
import { SITE_CONFIG } from "@/data/portfolio";
import { PixelMascot } from "./PixelMascot";

interface ContactSectionProps {
  onLaunchGame: () => void;
  onOpenPalette: () => void;
}

export function ContactSection({
  onLaunchGame,
  onOpenPalette,
}: ContactSectionProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      className="bg-[#EFEAE0] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="border-2 border-[#222222] bg-[#F4CB63] p-6 sm:p-10 lg:p-12 shadow-[6px_6px_0px_#222222]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="inline-flex items-center gap-2 border border-[#222222] bg-[#FFFDF7] px-2.5 py-1 font-mono text-xs font-semibold text-[#222222]">
                <span>04 / CONTACT</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#222222] leading-[1.06]">
                Let’s build something sharp —{" "}
                <span className="font-pixel font-normal text-[#5478E5]">
                  and a little playful.
                </span>
              </h2>

              <p className="max-w-xl text-base text-[#222222]/85 leading-relaxed">
                Open to AI engineering roles, applied ML collaborations, and
                interesting product builds. Say hello or drop a quick note.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#222222] px-5 py-3 text-sm font-semibold text-[#FFFDF7] shadow-[4px_4px_0px_#5478E5] transition hover:-translate-y-0.5 hover:bg-[#5478E5] hover:shadow-[4px_4px_0px_#222222]"
                >
                  <Mail className="h-4 w-4" />
                  <span>{SITE_CONFIG.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#FFFDF7] px-4 py-3 font-mono text-xs font-semibold text-[#222222] shadow-[4px_4px_0px_#222222] transition hover:bg-[#E98278] hover:text-[#FFFDF7] cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-[#5478E5]" />
                      <span>COPIED!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>COPY EMAIL</span>
                    </>
                  )}
                </button>
              </div>

              {/* Social Links */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={SITE_CONFIG.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#FFFDF7] px-3.5 py-2 font-mono text-xs font-semibold text-[#222222] transition hover:bg-[#5478E5] hover:text-[#FFFDF7]"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub (@{SITE_CONFIG.handle})</span>
                </a>

                <a
                  href={SITE_CONFIG.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#FFFDF7] px-3.5 py-2 font-mono text-xs font-semibold text-[#222222] transition hover:bg-[#5478E5] hover:text-[#FFFDF7]"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Right: Waving Mascot Card */}
            <div className="lg:col-span-4 flex flex-col items-center justify-center border-2 border-[#222222] bg-[#5478E5] p-6 text-center shadow-[4px_4px_0px_#222222]">
              <div className="mb-3 border-2 border-[#222222] bg-[#FFFDF7] px-3 py-1 font-pixel text-xs text-[#222222] shadow-[2px_2px_0px_#222222]">
                see you around! ✦
              </div>
              <PixelMascot mood="waving" size={96} showSparkles />
              <p className="mt-3 font-mono text-[11px] font-semibold text-[#FFFDF7]">
                PIP // SIGNING OFF
              </p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-10 flex flex-col sm:flex-row items-center justify-between gap-4 border-t-2 border-[#222222]/20 pt-6 pb-8 sm:pb-0 font-mono text-xs text-[#57554F]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} Nishka Mehta</span>
            <span>·</span>
            <span className="font-pixel text-sm text-[#222222]">
              Crafted in Next.js + Pixels
            </span>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onOpenPalette}
              className="hover:text-[#222222] underline underline-offset-4 cursor-pointer"
            >
              ⌘K Palette
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={onLaunchGame}
              className="inline-flex items-center gap-1 hover:text-[#5478E5] cursor-pointer"
              title="Play Easter Egg Mini-Game"
            >
              <Gamepad2 className="h-3.5 w-3.5 text-[#E98278]" />
              <span>[?] Token Arcade</span>
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
