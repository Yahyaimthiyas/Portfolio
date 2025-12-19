"use client";

import { useLayoutEffect, useRef } from "react";
import { Section } from "./Section";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const EXPERIENCES = [
  {
    title: "Freelance Backend & IoT Developer",
    subtitle: "Self-Employed • Remote",
    period: "Sep 2025 - Oct 2025",
    description:
      "Architected backend solutions and integrated IoT devices (ESP32) for a hotel access system. Developed secure REST APIs and role-based access logic using Node.js and MongoDB.",
    tags: ["Node.js", "MongoDB", "IoT", "ESP32"],
  },
  {
    title: "MongoDB Associate Developer",
    subtitle: "Certification • MongoDB, Inc.",
    period: "Issued 2023",
    description:
      "Verified expertise in MongoDB aggregation framework, indexing strategies, and data modeling for modern Java applications. Built complex aggregation pipelines for analytics.",
    tags: ["MongoDB", "Java"],
  },
];

export default function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement | null>(null);

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-exp-item]");

      gsap.set(items, { opacity: 0, y: 40 });
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: timelineRef.current,
          start: "top 80%",
        },
      });
    }, timelineRef);

    return () => ctx.revert();
  }, []);

  return (
    <Section id="experience">
      <div className="flex flex-col items-center text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#4ade80]/20 bg-[#4ade80]/5 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-[#4ade80]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#4ade80]" />
          Career Path
        </div>
        <h2 className="text-4xl font-bold text-white sm:text-5xl">Professional Journey</h2>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-400">
          Explore my timeline of technical achievements, freelance projects, and certified backend
          expertise.
        </p>
      </div>

      <div
        ref={timelineRef}
        className="mt-16 space-y-12 border-l-2 border-white/5 pl-8 md:pl-12"
      >
        {EXPERIENCES.map((exp, index) => (
          <div
            key={exp.title}
            data-exp-item
            className="group relative rounded-[2rem] border border-white/5 bg-zinc-900/50 p-8 backdrop-blur-xl transition-colors hover:border-[#4ade80]/30 hover:bg-zinc-900/80"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[41px] md:-left-[57px] top-10 flex h-6 w-6 items-center justify-center rounded-full bg-black border-4 border-[#4ade80] shadow-[0_0_20px_rgba(74,222,128,0.5)] transition-transform group-hover:scale-125">
            </div>

            <div className="flex flex-col gap-4 text-left md:flex-row md:items-start md:justify-between">
              <div>
                <div className="inline-block rounded-lg bg-white/5 px-3 py-1 text-xs font-bold uppercase tracking-widest text-[#4ade80] mb-3">
                  {exp.period}
                </div>
                <h3 className="text-xl font-bold text-white group-hover:text-[#4ade80] transition-colors">{exp.title}</h3>
                <p className="mt-1 text-sm font-medium text-zinc-400">{exp.subtitle}</p>
                <p className="mt-4 text-base leading-relaxed text-zinc-400 max-w-2xl">{exp.description}</p>
              </div>
              <div className="mt-4 flex flex-wrap gap-2 md:mt-0 md:justify-end md:max-w-xs">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs font-medium text-white transition-colors group-hover:border-[#4ade80]/20 group-hover:bg-[#4ade80]/5"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Glow Effect */}
            <div className="absolute -inset-2 -z-10 rounded-[2.5rem] bg-gradient-to-r from-[#4ade80]/0 via-[#4ade80]/5 to-[#4ade80]/0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
          </div>
        ))}
      </div>
    </Section>
  );
}
