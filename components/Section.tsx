"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const EASE_OUT = [0.22, 0.61, 0.36, 1] as const;

type SectionProps = {
  id?: string;
  className?: string;
  children: React.ReactNode;
};

export function Section({ id, className, children }: SectionProps) {
  const ref = useRef<HTMLElement | null>(null);
  const isInView = useInView(ref, {
    once: true,
    margin: "-20% 0px",
  });
  const shouldReduceMotion = useReducedMotion();

  const base =
    "relative py-24 sm:py-28 lg:py-32 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.35)_0,_transparent_55%),radial-gradient(circle_at_bottom,_rgba(0,0,0,0.9)_0,_transparent_72%)]";
  const classes = [base, className].filter(Boolean).join(" ");

  return (
    <motion.section
      id={id}
      ref={ref}
      className={classes}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 40 }}
      animate={
        shouldReduceMotion
          ? { opacity: 1, y: 0 }
          : isInView
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: 40 }
      }
      transition={{ duration: 0.9, ease: EASE_OUT }}
    >
      {children}
    </motion.section>
  );
}
