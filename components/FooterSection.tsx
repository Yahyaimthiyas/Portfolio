"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, Twitter, ArrowUp, Rocket } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function FooterSection() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative border-t border-white/10 bg-black pt-20 pb-10">
      <div className="container mx-auto px-4">
        {/* CTA Section */}
        <div className="mb-24 flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="mb-8"
          >
            <Rocket className="h-16 w-16 text-[#4ade80]" />
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-8 text-5xl font-bold tracking-tight text-white md:text-6xl lg:text-7xl"
          >
            Ready to build <br />
            something <span className="text-zinc-500">amazing?</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="mb-12 max-w-xl text-lg text-zinc-400"
          >
            Let&apos;s create a digital experience that stands out. Whether you have a project in mind or just want to say hi.
          </motion.p>

          <MagneticButton>
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="group inline-flex items-center gap-2 rounded-full bg-[#4ade80] px-8 py-4 text-sm font-bold text-black transition-transform hover:bg-[#22c55e]"
            >
              Let&apos;s Connect
              <svg className="h-4 w-4 transition-transform group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
          </MagneticButton>
        </div>

        <div className="border-t border-white/5 pt-10">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            {/* Brand */}
            <div className="flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4ade80]/10 text-[#4ade80] font-bold">
                Y
              </div>
              <div>
                <div className="font-bold text-white">Yahya.</div>
                <div className="text-[10px] uppercase font-bold text-zinc-500 tracking-widest">Portfolio</div>
              </div>
            </div>

            {/* Navigation */}
            <nav className="flex items-center gap-8 text-xs font-bold uppercase tracking-widest text-zinc-500">
              {['Home', 'About', 'Projects', 'Contact'].map((item) => (
                <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-white transition-colors">
                  {item}
                </a>
              ))}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-4">
              <div className="flex gap-2">
                <a href="https://github.com/Yahyaimthiyas" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white">
                  <Github size={16} />
                </a>
                <a href="https://www.linkedin.com/in/yahyaimthiyas-s" target="_blank" rel="noopener noreferrer" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white">
                  <Linkedin size={16} />
                </a>
                <a href="mailto:yahyaimthiyas2005@gmail.com" className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-400 transition-colors hover:bg-white/10 hover:text-white">
                  <Mail size={16} />
                </a>
              </div>

              <button
                suppressHydrationWarning
                onClick={scrollToTop}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-[#4ade80] text-black transition-transform hover:scale-110"
              >
                <ArrowUp size={18} />
              </button>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 text-xs text-zinc-600 sm:flex-row">
            <p>&copy; 2024 Yahya Imthiyas S. All Rights Reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-zinc-400">Privacy</a>
              <a href="#" className="hover:text-zinc-400">Terms</a>
            </div>
          </div>
        </div>
      </div>
    </footer >
  );
}
