"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import React, { useRef } from "react";
import useSciFiSound from "../hooks/useSciFiSound";

interface HolographicCardProps {
    children: React.ReactNode;
    className?: string;
}

export default function HolographicCard({ children, className = "" }: HolographicCardProps) {
    const ref = useRef<HTMLDivElement>(null);
    const { playHover } = useSciFiSound();

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x);
    const mouseY = useSpring(y);

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

    const sheenGradient = useTransform(
        [mouseX, mouseY],
        ([newMouseX, newMouseY]) => {
            // Safe check for numbers
            const mx = typeof newMouseX === 'number' ? newMouseX : 0;
            const my = typeof newMouseY === 'number' ? newMouseY : 0;
            return `radial-gradient(
        circle at ${50 + mx * 100}% ${50 + my * 100}%,
        rgba(255, 255, 255, 0.1) 0%,
        transparent 50%
      )`;
        }
    );

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = ref.current?.getBoundingClientRect();
        if (!rect) return;

        const width = rect.width;
        const height = rect.height;

        const mouseXPos = e.clientX - rect.left;
        const mouseYPos = e.clientY - rect.top;

        const xPct = mouseXPos / width - 0.5;
        const yPct = mouseYPos / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseEnter = () => {
        playHover();
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            className={`relative transition-all duration-200 ease-out ${className}`}
        >
            <div
                style={{
                    transform: "translateZ(75px)",
                    transformStyle: "preserve-3d",
                }}
                className="absolute inset-4 rounded-[1.8rem] border border-white/10 bg-black/80 blur-xl transition-all group-hover:bg-[#4ade80]/10"
            />
            <div className="relative h-full w-full overflow-hidden rounded-[2rem] bg-zinc-900/40 backdrop-blur-md border border-white/10">

                {/* Holographic Sheen */}
                <motion.div
                    style={{ background: sheenGradient }}
                    className="pointer-events-none absolute inset-0 z-50 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />

                {children}
            </div>
        </motion.div>
    );
}
