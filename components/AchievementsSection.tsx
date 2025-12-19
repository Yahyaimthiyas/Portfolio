"use client";

import { motion } from "framer-motion";
import { Trophy, Code, PenTool, ExternalLink } from "lucide-react";

export default function AchievementsSection() {
  return (
    <section id="achievements" className="relative py-24 sm:py-32">
      {/* Background Decor */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[20%] left-[10%] h-96 w-96 bg-[#4ade80]/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-[20%] right-[10%] h-96 w-96 bg-purple-500/5 rounded-full blur-[100px]" />
      </div>

      <div className="container relative mx-auto px-4">
        {/* Section Header */}
        <div className="mb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]"
          >
            <Trophy className="h-3 w-3" />
            Key Achievement
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight text-white md:text-5xl lg:text-6xl"
          >
            Hackathon <span className="text-zinc-500">Excellence</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-zinc-400"
          >
            Spotlighting the breakthrough moment at Hacknovate&apos;25 where innovation met execution.
          </motion.p>
        </div>

        {/* Main Achievement Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-[2rem] border border-white/5 bg-zinc-900/50 backdrop-blur-xl"
        >
          {/* Glow Effects */}
          <div className="absolute -left-20 -top-20 h-64 w-64 bg-[#4ade80]/10 blur-[80px] transition-all duration-700 group-hover:bg-[#4ade80]/20" />
          <div className="absolute -bottom-20 -right-20 h-64 w-64 bg-[#4ade80]/10 blur-[80px] transition-all duration-700 group-hover:bg-[#4ade80]/20" />

          <div className="grid gap-8 p-6 lg:grid-cols-2 lg:p-12">
            {/* Visual Side */}
            <div className="relative flex items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-800 to-black p-8">
              {/* Mockup Representation */}
              <div className="relative aspect-video w-full max-w-md overflow-hidden rounded-lg border border-white/10 shadow-2xl bg-zinc-900">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="text-3xl font-bold text-white mb-2">KEC<br />STUDENT</div>
                    <div className="text-xs text-zinc-400 uppercase tracking-widest">Portal Preview</div>
                  </div>
                </div>
              </div>

              <div className="absolute bottom-6 right-6 flex items-center gap-3 rounded-xl border border-white/10 bg-black/60 px-4 py-3 backdrop-blur-md">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4ade80]/20 text-[#4ade80]">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <div className="text-[10px] font-bold uppercase tracking-wider text-zinc-500">Rank Secured</div>
                  <div className="text-lg font-bold text-white">2nd Place</div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="flex flex-col justify-center">
              <div className="mb-2 text-sm font-bold uppercase tracking-widest text-[#4ade80]">
                &lt; Hacknovate&apos;25 /&gt;
              </div>
              <h3 className="mb-2 text-4xl font-bold text-white">Runner-Up</h3>
              <p className="mb-6 text-xl text-zinc-400">KEC Student Portal - Next Gen UX</p>

              <p className="mb-8 text-zinc-400 leading-relaxed">
                Secured 2nd place among 50+ teams by re-engineering the campus portal experience.
                The solution focused on intuitive navigation, accessibility for all students, and a
                modernized dark-mode interface that reduced eye strain during late-night study sessions.
              </p>

              {/* Stats */}
              <div className="mb-8 grid grid-cols-2 gap-4">
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div className="mb-1 text-xs font-bold uppercase text-zinc-500">Teams</div>
                  <div className="text-2xl font-bold text-white">50+</div>
                </div>
                <div className="rounded-2xl border border-white/5 bg-white/5 p-4 transition-colors hover:bg-white/10">
                  <div className="mb-1 text-xs font-bold uppercase text-zinc-500">Time Limit</div>
                  <div className="text-2xl font-bold text-white">24 Hours</div>
                </div>
              </div>

              {/* Tech Stack */}
              <div className="mb-8">
                <div className="mb-3 text-xs font-bold uppercase text-zinc-500">Tech Stack</div>
                <div className="flex flex-wrap gap-2">
                  {['React', 'Tailwind', 'Figma'].map((tech) => (
                    <div key={tech} className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white">
                      {tech === 'React' && <Code className="h-4 w-4 text-blue-400" />}
                      {tech === 'Tailwind' && <div className="h-4 w-4 rounded-full bg-cyan-400" />}
                      {tech === 'Figma' && <PenTool className="h-4 w-4 text-pink-400" />}
                      {tech}
                    </div>
                  ))}
                </div>
              </div>

              <a href="#projects" className="group inline-flex items-center justify-center rounded-full border border-[#4ade80] py-3.5 px-6 text-sm font-bold text-[#4ade80] transition-colors hover:bg-[#4ade80] hover:text-black">
                VIEW PROJECT CASE STUDY
                <ExternalLink className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
