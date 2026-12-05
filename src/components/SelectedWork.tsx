"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles } from "lucide-react";
import {
  FEATURED_PROJECTS,
  FeaturedProject,
  ProjectCategory,
} from "@/data/portfolio";
import { ProjectArtwork } from "./ProjectArtwork";

interface SelectedWorkProps {
  onSelectProject: (project: FeaturedProject) => void;
}

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: "all", label: "All Work" },
  { id: "ai-agents", label: "AI & Agents" },
  { id: "ml-quant", label: "ML & Quant" },
  { id: "systems", label: "Systems" },
];

const TONE_MAP = {
  butter: "bg-[#F4CB63] text-[#222222]",
  cobalt: "bg-[#5478E5] text-[#FFFDF7]",
  coral: "bg-[#E98278] text-[#FFFDF7]",
};

const BAR_MAP = {
  butter: "bg-[#F4CB63]",
  cobalt: "bg-[#5478E5]",
  coral: "bg-[#E98278]",
};

export function SelectedWork({ onSelectProject }: SelectedWorkProps) {
  const [filter, setFilter] = useState<ProjectCategory>("all");

  const visibleProjects =
    filter === "all"
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.category === filter);

  return (
    <section
      id="work"
      className="border-b-2 border-[#222222] bg-[#EFEAE0] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 border border-[#222222] bg-[#5478E5] px-2.5 py-1 font-mono text-xs font-semibold text-[#FFFDF7] mb-3 shadow-[2px_2px_0px_#222222]">
              <span>01 / SELECTED WORK</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#222222]">
              Builds that ship &amp;{" "}
              <span className="inline-block bg-[#F4CB63] border-2 border-[#222222] px-2 py-0.5 font-pixel font-normal text-[#222222] shadow-[2px_2px_0px_#222222]">
                investigate.
              </span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
            {FILTERS.map((f) => {
              const active = filter === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.id)}
                  className={`border-2 border-[#222222] px-3.5 py-1.5 font-mono text-xs font-semibold transition cursor-pointer ${
                    active
                      ? "bg-[#222222] text-[#F4CB63] shadow-[3px_3px_0px_#5478E5]"
                      : "bg-[#FFFDF7] text-[#222222] hover:bg-[#F4CB63]"
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {visibleProjects.map((project) => {
            const isHeroFeature = project.highlight && filter === "all";

            return (
              <motion.article
                key={project.id}
                layout
                transition={{ duration: 0.22, ease: "easeOut" }}
                onClick={() => onSelectProject(project)}
                className={`group relative flex flex-col border-2 border-[#222222] bg-[#FFFDF7] transition-all duration-200 hover:-translate-y-1 hover:shadow-[7px_7px_0px_#222222] shadow-[4px_4px_0px_#222222] cursor-pointer ${
                  isHeroFeature ? "lg:col-span-2 lg:grid lg:grid-cols-12" : ""
                }`}
              >
                {/* Colored top stripe on standard cards */}
                {!isHeroFeature && (
                  <div
                    aria-hidden="true"
                    className={`h-2 w-full border-b-2 border-[#222222] ${
                      BAR_MAP[project.statusTone]
                    }`}
                  />
                )}

                {/* Custom Visual Artwork */}
                <div className={isHeroFeature ? "lg:col-span-6" : ""}>
                  <ProjectArtwork variant={project.artwork} />
                </div>

                {/* Card Body */}
                <div
                  className={`flex flex-1 flex-col justify-between p-5 sm:p-6 ${
                    isHeroFeature ? "lg:col-span-6 lg:p-8" : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="font-mono text-xs font-semibold text-[#57554F]">
                        [{project.index}] · {project.year}
                      </span>
                      <span
                        className={`border border-[#222222] px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider shadow-[2px_2px_0px_#222222] ${
                          TONE_MAP[project.statusTone]
                        }`}
                      >
                        {project.status}
                      </span>
                    </div>

                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-display text-2xl font-bold text-[#222222] group-hover:text-[#5478E5] transition-colors">
                          {project.title}
                        </h3>
                        <p className="font-mono text-xs text-[#5478E5] font-medium mt-0.5">
                          {project.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center border-2 border-[#222222] bg-[#F4CB63] transition group-hover:bg-[#5478E5] group-hover:text-[#FFFDF7]">
                        <ArrowUpRight className="h-4 w-4" />
                      </span>
                    </div>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#222222]/85">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#222222]/15">
                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="border border-[#222222] bg-[#F8F5ED] px-2 py-0.5 font-mono text-[11px] font-medium text-[#222222]"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-mono text-[#57554F]">
                      <span className="inline-flex items-center gap-1.5">
                        {project.highlight ? (
                          <Sparkles className="h-3.5 w-3.5 text-[#5478E5]" />
                        ) : (
                          <Layers className="h-3.5 w-3.5 text-[#E98278]" />
                        )}
                        <span>{project.liveNote ?? project.role}</span>
                      </span>
                      <span className="font-semibold text-[#222222] group-hover:text-[#5478E5]">
                        Inspect details →
                      </span>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
