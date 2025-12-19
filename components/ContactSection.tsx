"use client";

import { motion } from "framer-motion";
import { Mail, MapPin, Github, Linkedin, ArrowRight, CornerRightDown, Phone, Loader2, CheckCircle2 } from "lucide-react";
import MagneticButton from "./MagneticButton";
import { useState } from "react";

function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: JSON.stringify(data),
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch (err) {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  }

  if (status === "success") {
    return (
      <div className="h-[400px] flex flex-col items-center justify-center text-center space-y-4 animate-in fade-in zoom-in duration-500">
        <div className="h-20 w-20 rounded-full bg-[#4ade80]/20 flex items-center justify-center">
          <CheckCircle2 className="h-10 w-10 text-[#4ade80]" />
        </div>
        <h3 className="text-2xl font-bold text-white">Message Transmitted!</h3>
        <p className="text-zinc-400">I&apos;ll get back to you faster than light.</p>
        <button onClick={() => setStatus("idle")} className="text-xs text-[#4ade80] underline hover:text-white mt-4">Send another</button>
      </div>
    );
  }

  return (
    <form className="space-y-6" onSubmit={handleSubmit}>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-zinc-500">Name</label>
          <div className="relative">
            <input
              name="name"
              required
              type="text"
              placeholder="John Doe"
              disabled={status === "loading"}
              className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3.5 text-white placeholder-zinc-600 outline-none focus:border-[#4ade80]/50 focus:bg-white/10 transition-all disabled:opacity-50"
            />
          </div>
        </div>
        <div className="space-y-2">
          <label className="text-xs font-bold uppercase text-zinc-500">Email</label>
          <div className="relative">
            <input
              name="email"
              required
              type="email"
              placeholder="john@example.com"
              disabled={status === "loading"}
              className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3.5 text-white placeholder-zinc-600 outline-none focus:border-[#4ade80]/50 focus:bg-white/10 transition-all disabled:opacity-50"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase text-zinc-500">Subject</label>
        <div className="relative">
          <input
            name="subject"
            required
            type="text"
            placeholder="Project Inquiry"
            disabled={status === "loading"}
            className="w-full rounded-xl border border-white/5 bg-white/5 px-4 py-3.5 text-white placeholder-zinc-600 outline-none focus:border-[#4ade80]/50 focus:bg-white/10 transition-all disabled:opacity-50"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-xs font-bold uppercase text-zinc-500">Message</label>
        <div className="relative">
          <textarea
            name="message"
            required
            rows={4}
            placeholder="Tell me about your project..."
            disabled={status === "loading"}
            className="w-full resize-none rounded-xl border border-white/5 bg-white/5 px-4 py-3.5 text-white placeholder-zinc-600 outline-none focus:border-[#4ade80]/50 focus:bg-white/10 transition-all disabled:opacity-50"
          />
        </div>
      </div>

      <MagneticButton className="w-full">
        <button
          type="submit"
          disabled={status === "loading"}
          className="group mt-4 flex w-full items-center justify-center gap-2 rounded-full bg-[#4ade80] py-4 text-sm font-bold text-black transition-transform hover:bg-[#22c55e] disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === "loading" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Transmitting...
            </>
          ) : (
            <>
              Send Message
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </>
          )}
        </button>
      </MagneticButton>

      {status === "error" && (
        <p className="text-red-500 text-xs text-center">Transmission Failed. Please check your connection (or the database).</p>
      )}
    </form>
  );
}

export default function ContactSection() {
  return (
    <section id="contact" className="relative py-24 sm:py-32">
      <div className="container mx-auto px-4">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left Column - Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-col justify-between"
          >
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]"
              >
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ade80] opacity-75"></span>
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#4ade80]"></span>
                </span>
                Open to Work
              </motion.div>

              <h2 className="mb-6 text-5xl font-bold leading-tight text-white md:text-6xl lg:text-7xl">
                Let&apos;s build <br />
                something <br />
                <span className="text-[#4ade80]">extraordinary.</span>
              </h2>

              <p className="mb-12 max-w-lg text-lg text-zinc-400 leading-relaxed">
                I&apos;m currently open to new opportunities. Whether you have a question about my stack,
                a project proposal, or just want to say hi, I&apos;ll try my best to get back to you!
              </p>

              <div className="space-y-6">
                {/* Email Card */}
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => {
                    navigator.clipboard.writeText("yahyaimthiyas2005@gmail.com");
                    alert("Email copied to clipboard!");
                  }}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/50 p-4 text-left transition-all hover:bg-zinc-900 hover:border-white/10 active:scale-[0.98]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white group-hover:bg-[#4ade80] group-hover:text-black transition-colors">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-zinc-500">Email</div>
                    <div className="text-white font-medium">yahyaimthiyas2005@gmail.com</div>
                  </div>
                </button>

                {/* Phone Card */}
                <button
                  type="button"
                  suppressHydrationWarning
                  onClick={() => {
                    navigator.clipboard.writeText("+918637617441");
                    alert("Phone number copied to clipboard!");
                  }}
                  className="group flex w-full items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/50 p-4 text-left transition-all hover:bg-zinc-900 hover:border-white/10 active:scale-[0.98]"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white group-hover:bg-[#4ade80] group-hover:text-black transition-colors">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-zinc-500">Phone</div>
                    <div className="text-white font-medium">+91 86376 17441</div>
                  </div>
                </button>

                {/* Location Card */}
                <div className="group flex items-center gap-4 rounded-2xl border border-white/5 bg-zinc-900/50 p-4 transition-all hover:bg-zinc-900 hover:border-white/10">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white/5 text-white group-hover:bg-[#4ade80] group-hover:text-black transition-colors">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold uppercase text-zinc-500">Location</div>
                    <div className="text-white font-medium">Remote / Available Worldwide</div>
                  </div>
                </div>
              </div>

              {/* Socials */}
              <div className="mt-12 flex items-center gap-4">
                <a href="https://github.com/Yahyaimthiyas" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 hover:border-white/20">
                  <Github className="h-4 w-4" />
                  GitHub
                </a>
                <a href="https://www.linkedin.com/in/yahyaimthiyas-s" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-white/10 hover:border-white/20">
                  <Linkedin className="h-4 w-4" />
                  LinkedIn
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column - Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            {/* Form Glow */}
            <div className="absolute -inset-1 rounded-[2rem] bg-gradient-to-br from-[#4ade80]/20 to-transparent blur-2xl opacity-50" />

            <div className="relative rounded-[2rem] border border-white/10 bg-black/60 p-8 backdrop-blur-xl md:p-10">
              <div className="mb-8 flex items-center justify-between">
                <h3 className="text-2xl font-bold text-white">Send a Message</h3>
                <CornerRightDown className="h-6 w-6 text-[#4ade80]" />
              </div>

              <ContactForm />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
