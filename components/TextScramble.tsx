"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

const BINARY_CHARS = "01";
const SCRAMBLE_CHARS = "!@#$%^&*()_+-=[]{}|;:,.<>?";

interface TextScrambleProps {
    children: string;
    className?: string;
    duration?: number;
    delay?: number;
}

export default function TextScramble({
    children,
    className = "",
    duration = 2.5,
    delay = 0,
}: TextScrambleProps) {
    const [displayText, setDisplayText] = useState(children);
    const [isAnimating, setIsAnimating] = useState(false);
    const [colorIndices, setColorIndices] = useState<number[]>([]); // Track which chars are resolved (for color)

    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView && !isAnimating) {
            const startScramble = async () => {
                setIsAnimating(true);

                if (delay > 0) {
                    await new Promise((r) => setTimeout(r, delay * 1000));
                }

                const length = children.length;

                // Phase 1: Binary Rain (Total chaos)
                // We run 30% of the duration as pure binary noise
                const startTime = Date.now();

                const interval = setInterval(() => {
                    const now = Date.now();
                    const progress = (now - startTime) / (duration * 1000);

                    if (progress >= 1) {
                        clearInterval(interval);
                        setDisplayText(children);
                        setColorIndices(new Array(length).fill(1)); // All resolved
                        setIsAnimating(false);
                        return;
                    }

                    // Determine how many characters should be resolved based on progress (Linear lock)
                    // We start locking after the binary phase
                    const lockProgress = Math.max(0, (progress - 0.3) / 0.7);
                    const charsToLock = Math.floor(lockProgress * length);

                    const newText = children
                        .split("")
                        .map((letter, index) => {
                            if (index < charsToLock) {
                                return children[index];
                            }
                            if (letter === " ") return " ";

                            // If in binary phase
                            if (progress < 0.3) {
                                return BINARY_CHARS[Math.floor(Math.random() * BINARY_CHARS.length)];
                            }

                            // If in scramble phase
                            return SCRAMBLE_CHARS[Math.floor(Math.random() * SCRAMBLE_CHARS.length)];
                        })
                        .join("");

                    setDisplayText(newText);

                    // Update resolved status for coloring
                    // 1 = Resolved/White, 0 = Scrambling/Green
                    const newIndices = new Array(length).fill(0);
                    for (let i = 0; i < charsToLock; i++) newIndices[i] = 1;
                    setColorIndices(newIndices);

                }, 50);
            };

            startScramble();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [isInView, children, delay, duration]);

    return (
        <span ref={ref} className={className}>
            {displayText.split("").map((char, i) => (
                <span
                    key={i}
                    className={(colorIndices[i] || char === ' ') ? "text-white transition-colors duration-300" : "text-[#4ade80]"}
                >
                    {char}
                </span>
            ))}
        </span>
    );
}
