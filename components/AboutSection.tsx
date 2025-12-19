"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Section } from "./Section";
import { User, Download, GraduationCap, Zap, Code } from "lucide-react";

const CORE_TECHS = ["React", "Node.js", "TypeScript", "Tailwind CSS", "PostgreSQL"];

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

export default function AboutSection() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section id="about">
      <div className="grid gap-16 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
        {/* Left: Profile / Career Objective */}
        <motion.div
          className="space-y-12"
          initial={shouldReduceMotion ? false : { opacity: 0, x: -30 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE_OUT }}
        >
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]">
              <User className="h-3 w-3" />
              Profile
            </div>
            <h2 className="text-5xl font-bold text-white leading-tight">About <br /> <span className="text-zinc-500">Yahya Imthiyas</span></h2>
          </div>

          <div className="group relative overflow-hidden rounded-[2.5rem] border border-white/5 bg-zinc-900/50 p-10 backdrop-blur-xl transition-all hover:bg-zinc-900/80 hover:shadow-2xl hover:shadow-[#4ade80]/5">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-[#4ade80]/5 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

            <div className="mb-8 flex items-start justify-between">
              <span className="text-6xl font-serif text-[#4ade80] opacity-50">“</span>
              <div className="h-24 w-24 overflow-hidden rounded-full border-2 border-[#4ade80]/20 bg-zinc-800 shadow-lg shadow-[#4ade80]/10">
                <img
                  src="/Yahya%20s.jpg"
                  alt="Yahya Imthiyas"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-4">Career Objective</h3>
            <p className="text-lg leading-relaxed text-zinc-400">
              Aspiring <span className="font-bold text-white">Full-Stack Developer</span> with a
              passion for building scalable web applications. Dedicated to writing clean code and
              solving complex problems with modern technologies. I aim to bridge the gap between
              elegant design and robust engineering.
            </p>
          </div>

          <div>
            <div className="mb-6 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-zinc-500">
              <Code className="h-4 w-4" />
              Core Technologies
            </div>
            <div className="flex flex-wrap gap-3">
              {["React", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "Java", "Python"].map((tech) => (
                <motion.div
                  key={tech}
                  whileHover={shouldReduceMotion ? undefined : { y: -3, scale: 1.05 }}
                  className="rounded-full border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-medium text-zinc-300 backdrop-blur-sm transition-all hover:border-[#4ade80]/50 hover:bg-[#4ade80]/10 hover:text-white hover:shadow-[0_0_15px_rgba(74,222,128,0.3)]"
                >
                  {tech}
                </motion.div>
              ))}
            </div>
          </div>

          <motion.a
            href="/Resume.pdf"
            download="Yahya_Imthiyas_Resume.pdf"
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold text-black transition-transform hover:scale-105"
            whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
          >
            Download Resume
            <Download className="h-4 w-4 transition-transform group-hover:translate-y-1" />
          </motion.a>
        </motion.div>

        {/* Right: Education timeline */}
        <motion.div
          className="relative space-y-8"
          initial={shouldReduceMotion ? false : { opacity: 0, x: 30 }}
          whileInView={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
        >
          <div className="relative rounded-[2.5rem] border border-white/10 bg-black/40 p-10 backdrop-blur-xl">
            <div className="mb-10 flex items-center gap-3 text-2xl font-bold text-white">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4ade80]/20 text-[#4ade80]">
                <GraduationCap className="h-5 w-5" />
              </div>
              <span>Education</span>
            </div>

            <ol className="relative ml-4 space-y-10 border-l-2 border-white/10">
              <li className="relative ml-8">
                <div className="absolute -left-[39px] grid h-5 w-5 place-items-center rounded-full bg-[#4ade80] shadow-[0_0_12px_rgba(74,222,128,0.6)]">
                  <div className="h-2 w-2 rounded-full bg-black" />
                </div>
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-[#4ade80]">
                  2023 - 2027
                </div>
                <h3 className="text-lg font-bold text-white">
                  Kongu Engineering College
                </h3>
                <p className="text-sm text-zinc-500 font-medium">Bachelor of Engineering in CSE</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  CGPA: 8.29. Specialized in Software Engineering and AI.
                </p>
              </li>

              <li className="relative ml-8">
                <div className="absolute -left-[39px] h-5 w-5 rounded-full border-2 border-zinc-700 bg-zinc-900" />
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  2022 - 2023
                </div>
                <h3 className="text-lg font-bold text-white">New Sri Jagadeeswara Hr Sec School</h3>
                <p className="text-sm text-zinc-500 font-medium">HSC</p>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Secured 86% in Higher Secondary Education.
                </p>
              </li>

              <li className="relative ml-8">
                <div className="absolute -left-[39px] h-5 w-5 rounded-full border-2 border-zinc-700 bg-zinc-900" />
                <div className="mb-2 text-xs font-bold uppercase tracking-wider text-zinc-500">
                  Achievements
                </div>
                <h3 className="text-lg font-bold text-white">Hacknovate&apos;25 Runner-up</h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                  Secured 2nd place in a 24-hour hackathon by developing a KEC Student Portal (UI/UX).
                </p>
              </li>
            </ol>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-[#4ade80]/20 bg-gradient-to-r from-[#4ade80]/10 to-transparent p-8 text-base font-bold text-[#4ade80] backdrop-blur-md">
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#4ade80]/20 blur-3xl" />
            <div className="flex items-center gap-3">
              <Zap className="h-6 w-6" />
              Constantly coding, learning, and evolving.
            </div>
          </div>
        </motion.div>
      </div>
    </Section>
  );
}
