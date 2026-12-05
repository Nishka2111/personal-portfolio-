"use client";

import React, { useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Cpu, CheckCircle2 } from "lucide-react";
import { GitHubIcon } from "./Icons";
import { FeaturedProject } from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface ProjectModalProps {
  project: FeaturedProject | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#222222]/60 backdrop-blur-xs p-4 sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto border-2 border-[#222222] bg-[#FFFDF7] shadow-[8px_8px_0px_#222222]"
          >
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b-2 border-[#222222] bg-[#EFEAE0] px-5 py-3">
              <div className="flex items-center gap-2 font-mono text-xs text-[#222222]">
                <span className="bg-[#F4CB63] border border-[#222222] px-1.5 py-0.5 font-semibold">
                  [{project.index}]
                </span>
                <span>{project.year}</span>
                <span>·</span>
                <span>{project.role}</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-8 w-8 items-center justify-center border border-[#222222] bg-[#FFFDF7] text-[#222222] hover:bg-[#E98278] hover:text-[#FFFDF7] transition cursor-pointer"
                aria-label="Close project details"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Artwork */}
            <div className="border-b-2 border-[#222222]">
              <ProjectArtwork variant={project.artwork} />
            </div>

            {/* Content */}
            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <h3
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold text-[#222222]"
                >
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-[#5478E5] mt-1">
                  {project.subtitle}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-[#222222]/90">
                {project.summary}
              </p>

              {/* Architecture flow */}
              <div className="border-2 border-[#222222] bg-[#F8F5ED] p-3.5">
                <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#57554F] mb-1.5">
                  <Cpu className="h-3.5 w-3.5 text-[#5478E5]" />
                  <span>SYSTEM ARCHITECTURE</span>
                </div>
                <p className="font-mono text-xs leading-relaxed text-[#222222]">
                  {project.architecture}
                </p>
              </div>

              {/* Engineering Highlights */}
              <div>
                <h4 className="font-mono text-xs font-semibold tracking-wider text-[#57554F] mb-2.5">
                  KEY HIGHLIGHTS
                </h4>
                <ul className="space-y-2">
                  {project.details.map((item, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#222222]/85"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-[#5478E5] mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tags + Actions */}
              <div className="pt-4 border-t border-[#222222]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="border border-[#222222] bg-[#EFEAE0] px-2.5 py-0.5 font-mono text-[11px] text-[#222222]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border-2 border-[#222222] bg-[#222222] px-4 py-2 font-mono text-xs font-medium text-[#FFFDF7] shadow-[3px_3px_0px_#F4CB63] hover:bg-[#5478E5] transition"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>View Repository</span>
                  </a>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
