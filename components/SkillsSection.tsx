"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { Cpu } from "lucide-react";

const FILTERS = [
  { id: "all", label: "All Skills" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "databases", label: "Databases" },
  { id: "tools", label: "DevOps & Tools" },
] as const;

type FilterId = (typeof FILTERS)[number]["id"];

type Skill = {
  name: string;
  label: string;
  category: FilterId;
};

const SKILLS: Skill[] = [
  { name: "React", label: "Frontend", category: "frontend" },
  { name: "Node.js", label: "Backend", category: "backend" },
  { name: "Express", label: "Backend", category: "backend" },
  { name: "MongoDB", label: "Database", category: "databases" },
  { name: "Tailwind", label: "Styling", category: "frontend" },
  { name: "Java", label: "Language", category: "backend" },
  { name: "Python", label: "Language", category: "backend" },
  { name: "JavaScript", label: "Language", category: "frontend" },
  { name: "HTML5", label: "Frontend", category: "frontend" },
  { name: "CSS3", label: "Frontend", category: "frontend" },
  { name: "MySQL", label: "Database", category: "databases" },
  { name: "Git", label: "Version Control", category: "tools" },
  { name: "GitHub", label: "Collaboration", category: "tools" },
  { name: "Figma", label: "Design", category: "tools" },
];

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");
  const shouldReduceMotion = useReducedMotion();

  const filteredSkills = useMemo(() => {
    if (activeFilter === "all") return SKILLS;
    return SKILLS.filter((skill) => skill.category === activeFilter);
  }, [activeFilter]);

  return (
    <Section id="skills">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]">
          <Cpu className="h-3 w-3" />
          My Toolkit
        </div>
        <h2 className="text-4xl font-bold text-white sm:text-5xl">Technical Expertise</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          A comprehensive toolkit for building scalable, high-performance web applications. I
          specialize in the modern MERN stack with a focus on polished UI/UX.
        </p>

        {/* Filter Tabs */}
        <div className="mt-12 flex flex-wrap justify-center gap-2">
          {FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                suppressHydrationWarning
                onClick={() => setActiveFilter(filter.id)}
                className={`rounded-full px-6 py-2.5 text-xs font-bold transition-all duration-300 ${isActive
                  ? "bg-[#4ade80] text-black shadow-[0_0_20px_rgba(74,222,128,0.4)]"
                  : "border border-white/5 bg-white/5 text-zinc-400 hover:bg-white/10 hover:text-white"
                  }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="mt-16 grid w-full grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                      y: -5,
                      boxShadow: "0 10px 30px -10px rgba(74,222,128,0.1)",
                      borderColor: "rgba(74,222,128,0.2)",
                    }
                }
                transition={{ duration: 0.2, ease: EASE_OUT }}
                className="group flex flex-col items-center justify-center gap-4 rounded-[1.5rem] border border-white/5 bg-zinc-900/50 p-6 backdrop-blur-sm transition-colors hover:bg-zinc-800/80"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#4ade80]/10 text-lg font-bold text-[#4ade80] transition-transform group-hover:scale-110 group-hover:bg-[#4ade80] group-hover:text-black">
                  {skill.name[0]}
                </div>
                <div>
                  <div className="font-bold text-white">{skill.name}</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                    {skill.label}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        <motion.a
          href="#projects"
          className="mt-16 inline-flex items-center justify-center rounded-full bg-white px-8 py-4 text-xs font-bold text-black transition-transform hover:scale-105"
          whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
          whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
        >
          See these skills in action
          <span className="ml-2 text-base">→</span>
        </motion.a>
      </div>
    </Section>
  );
}
