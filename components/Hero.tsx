"use client";

import { motion, useReducedMotion } from "framer-motion";
import TextScramble from "./TextScramble";
import MagneticButton from "./MagneticButton";
import Typewriter from "./Typewriter";
import { useState, useEffect } from "react";
import { Terminal } from "lucide-react";

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();
  const [coordinates, setCoordinates] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const interval = setInterval(() => {
      setCoordinates({
        x: Math.floor(Math.random() * 1000),
        y: Math.floor(Math.random() * 1000),
      });
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.section
      id="home"
      className="relative flex min-h-screen flex-col items-center justify-center px-4 pt-20 text-center"
      initial={shouldReduceMotion ? false : { opacity: 0 }}
      animate={shouldReduceMotion ? false : { opacity: 1 }}
      transition={{ duration: 1, ease: EASE_OUT }}
    >
      {/* HUD: Top Left Coordinates */}
      <div className="absolute top-20 left-4 hidden font-mono text-[10px] text-[#4ade80]/40 md:block">
        <div>SYS.LAT: {coordinates.x}.452</div>
        <div>SYS.LNG: {coordinates.y}.891</div>
        <div className="mt-2 h-1 w-20 bg-white/5">
          <motion.div
            className="h-full bg-[#4ade80]/50"
            animate={{ width: ["0%", "100%", "0%"] }}
            transition={{ duration: 4, repeat: Infinity }}
          />
        </div>
      </div>

      {/* HUD: Top Right Status */}
      <div className="absolute top-20 right-4 hidden font-mono text-[10px] text-zinc-700 md:block text-right">
        <div>STATUS: ONLINE</div>
        <div>SECURE: TRUE</div>
      </div>

      {/* Open to Work Badge */}
      <motion.div
        className="mb-8 inline-flex items-center rounded-full border border-white/5 bg-black/60 px-4 py-1.5 backdrop-blur-md"
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1, duration: 0.6 }}
      >
        <span className="relative flex h-2 w-2">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-500 opacity-75"></span>
          <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500"></span>
        </span>
        <span className="ml-3 text-[10px] font-bold uppercase tracking-[0.2em] text-green-500">
          Likely Coding Right Now
        </span>
      </motion.div>

      {/* Main Name Heading */}
      <motion.h1
        className="relative z-10 text-4xl font-bold tracking-tighter text-white sm:text-6xl md:text-7xl lg:text-8xl"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, ease: EASE_OUT }}
      >
        <TextScramble delay={0.5} duration={3}>Yahya Imthiyas S</TextScramble>
      </motion.h1>

      {/* HUD: Loading Bar under name */}
      <motion.div
        className="mt-4 h-[1px] w-0 bg-gradient-to-r from-transparent via-[#4ade80] to-transparent opacity-50"
        animate={{ width: ["0%", "60%", "0%"] }}
        transition={{ duration: 3, delay: 1, repeat: Infinity, repeatDelay: 2 }}
      />

      {/* Role / Subtitle */}
      <motion.div
        className="mt-6 flex flex-wrap items-center justify-center gap-2 font-mono text-xs uppercase tracking-widest text-[#4ade80] sm:text-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>&gt;</span>
        <Typewriter text="Full-Stack Developer | Backend & IoT Architect_" speed={40} delay={2} />
      </motion.div>

      {/* Description */}
      <motion.p
        className="mt-6 max-w-xl text-balance text-center text-sm leading-relaxed text-zinc-400 sm:text-base"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.5, duration: 0.6 }}
      >
        Building scalable digital ecosystems and connecting the physical world to the web.
        Focused on creating premium, high-performance applications.
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="mt-10 flex flex-col items-center gap-4 sm:flex-row"
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 3.8, duration: 0.6 }}
      >
        <MagneticButton>
          <a
            href="#projects"
            className="group inline-flex items-center justify-center rounded-full bg-[#4ade80] px-8 py-3 text-sm font-bold text-black shadow-[0_0_30px_rgba(74,222,128,0.3)] transition-colors hover:bg-[#22c55e]"
          >
            View Projects
            <svg
              className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </MagneticButton>

        <MagneticButton strength={0.3}>
          <a
            href="#contact"
            className="group inline-flex items-center justify-center rounded-full border border-white/10 bg-white/5 px-8 py-3 text-sm font-bold text-white backdrop-blur-sm transition-colors hover:bg-white/10 hover:border-white/20"
          >
            Contact Me
            <svg className="ml-2 h-4 w-4 text-zinc-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </a>
        </MagneticButton>
      </motion.div>

      {/* Tech Tags */}
      <motion.div
        className="mt-20 flex gap-3 opacity-50 mix-blend-screen grayscale transition-all hover:grayscale-0 hover:opacity-100"
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        transition={{ delay: 4.5, duration: 1 }}
      >
        {["React", "Node.js", "IoT", "Next.js"].map((tech) => (
          <span key={tech} className="rounded border border-white/10 bg-black/40 px-3 py-1.5 font-mono text-[10px] text-zinc-500 uppercase tracking-widest hover:border-[#4ade80]/50 hover:text-[#4ade80] transition-colors cursor-default">
            {tech}
          </span>
        ))}
      </motion.div>

      {/* Enhanced Hint for Terminal (Visible now) */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5.0 }}
        className="absolute bottom-10 left-10 flex items-center gap-2 text-[10px] text-[#4ade80] font-mono md:flex bg-black/20 backdrop-blur px-3 py-1 rounded-full border border-[#4ade80]/20"
      >
        <Terminal size={12} />
        <span className="tracking-widest">PRESS ` FOR TERMINAL</span>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-10 right-10 hidden md:flex flex-col items-center gap-2 text-[10px] font-mono text-zinc-500"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 5, duration: 2, repeat: Infinity }}
      >
        <span className="vertical-rl tracking-widest uppercase">Scroll</span>
        <div className="h-10 w-[1px] bg-gradient-to-b from-transparent via-[#4ade80] to-transparent" />
      </motion.div>
    </motion.section>
  );
}
