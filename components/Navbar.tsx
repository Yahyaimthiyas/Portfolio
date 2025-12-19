"use client";

import { motion } from "framer-motion";
import useSciFiSound from "../hooks/useSciFiSound";

const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Projects", href: "#projects" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
];

export default function Navbar() {
  const { playHover, playClick } = useSciFiSound();

  return (
    <motion.header
      className="fixed inset-x-0 top-6 z-50 flex justify-center px-4"
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
    >
      <nav className="flex items-center gap-8 rounded-full border border-white/5 bg-black/90 px-2 py-2 pl-6 shadow-2xl backdrop-blur-md">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#4ade80] text-xs font-bold text-black">
            YI
          </div>
          <span className="text-sm font-bold tracking-tight text-white">Yahya Imthiyas S</span>
        </div>

        {/* Spacer */}
        <div className="hidden sm:block" />

        <ul className="hidden md:flex items-center gap-8 text-xs font-medium text-zinc-400">
          {NAV_LINKS.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                className="transition hover:text-white"
                onMouseEnter={() => playHover()}
                onClick={() => playClick()}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="ml-2 rounded-full bg-[#4ade80] px-6 py-2 text-xs font-bold text-black shadow-[0_0_20px_rgba(74,222,128,0.4)] transition hover:bg-[#22c55e] hover:shadow-[0_0_30px_rgba(74,222,128,0.6)]"
        >
          Contact
        </a>
      </nav>
    </motion.header>
  );
}
