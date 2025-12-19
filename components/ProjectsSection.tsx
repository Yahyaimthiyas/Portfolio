"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import HolographicCard from "./HolographicCard";
import ScrollRevealText from "./ScrollRevealText";

const FILTERS = [
  { id: "all", label: "All Projects" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "react", label: "React/Next.js" },
  { id: "node", label: "Node.js" },
  { id: "mobile", label: "Mobile Apps" },
  { id: "uiux", label: "UI/UX" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

type Project = {
  title: string;
  description: string;
  categories: FilterId[];
  tags: string[];
};

const PROJECTS: Project[] = [
  {
    title: "Galaxy Portfolio",
    description:
      "My personal immersive portfolio website featuring smooth parallax, terminal interaction, and galaxy-inspired motion.",
    categories: ["all", "react", "uiux"],
    tags: ["Next.js", "Three.js", "Tailwind"],
  },
  {
    title: "RFID Hotel Access",
    description:
      "IoT-based room access system. Developed backend/IoT integration, secure REST APIs, and role-based access logic.",
    categories: ["all", "node"],
    tags: ["Node.js", "MongoDB", "ESP32", "IoT"],
  },
  {
    title: "Charity Donation",
    description:
      "Full-stack donation platform with multi-role authentication (Donor, Beneficiary, Admin) and real-time updates.",
    categories: ["all", "fullstack", "react", "node"],
    tags: ["React", "Express", "MongoDB", "Socket.io"],
  },
  {
    title: "Local Service Finder",
    description:
      "Platform to search and book local professionals. Features user authentication, professional listings, and booking management.",
    categories: ["all", "fullstack", "react", "node"],
    tags: ["React", "Node.js", "MongoDB"],
  },
];

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

export default function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((project) => project.categories.includes(activeFilter));
  }, [activeFilter]);

  return (
    <Section id="projects">
      <div className="flex flex-col gap-16">
        <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
              Portfolio
            </div>
            <h2 className="text-4xl font-bold text-white sm:text-5xl flex gap-3">
              <ScrollRevealText text="FEATURED" />
              <span className="text-[#4ade80]"><ScrollRevealText text="WORK" /></span>
            </h2>
            <p className="mt-6 text-lg leading-relaxed text-zinc-400">
              A collection of applications demonstrating full-stack expertise, focusing on
              performance, scalability, and modern UI/UX patterns.
            </p>
          </div>
          <motion.a
            href="https://github.com/Yahyaimthiyas"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-transform hover:scale-105"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          >
            <Github className="h-4 w-4" />
            View GitHub
          </motion.a>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full border px-6 py-2.5 text-sm font-bold transition-all duration-300 ${isActive
                  ? "border-[#4ade80] bg-[#4ade80] text-black"
                  : "border-white/5 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <motion.div
          layout
          className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <HolographicCard className="group h-full">
                  {/* Image Placeholder area */}
                  <div className="relative h-56 w-full overflow-hidden border-b border-white/5 bg-zinc-800">
                    <div className="absolute inset-0 bg-gradient-to-br from-[#4ade80]/5 via-purple-500/5 to-transparent opacity-50 transition-opacity group-hover:opacity-100" />

                    {/* Mock UI Elements */}
                    <div className="absolute left-6 top-6 right-6 bottom-0 rounded-t-xl bg-black/40 border border-white/10 backdrop-blur-sm p-4 transition-transform duration-500 group-hover:translate-y-[-10px] group-hover:scale-[1.02]">
                      <div className="flex gap-2 mb-4">
                        <div className="w-2 h-2 rounded-full bg-red-500/50" />
                        <div className="w-2 h-2 rounded-full bg-yellow-500/50" />
                        <div className="w-2 h-2 rounded-full bg-green-500/50" />
                      </div>
                      <div className="space-y-2">
                        <div className="h-2 w-3/4 rounded-full bg-white/10" />
                        <div className="h-2 w-1/2 rounded-full bg-white/10" />
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-8">
                    <div>
                      <div className="flex items-start justify-between">
                        <h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#4ade80]">
                          {project.title}
                        </h3>
                        <ArrowUpRight className="h-5 w-5 text-zinc-500 transition-colors group-hover:text-[#4ade80]" />
                      </div>

                      <p className="mt-4 text-sm leading-relaxed text-zinc-400 font-medium">
                        {project.description}
                      </p>
                    </div>
                    <div className="mt-8 flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] uppercase font-bold tracking-wider text-zinc-400 transition-colors group-hover:bg-[#4ade80]/10 group-hover:text-[#4ade80] group-hover:border-[#4ade80]/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </HolographicCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="flex justify-center">
          <button
            type="button"
            suppressHydrationWarning
            className="group flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-8 py-4 text-sm font-bold text-white backdrop-blur-sm transition-all hover:bg-white/10 hover:scale-105"
          >
            Load More Projects
            <ExternalLink className="h-4 w-4 text-zinc-500 transition-colors group-hover:text-white" />
          </button>
        </div>
      </div>
    </Section>
  );
}
