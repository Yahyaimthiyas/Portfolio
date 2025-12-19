"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function BootSequence({ onComplete }: { onComplete: () => void }) {
    const [text, setText] = useState<string[]>([]);
    const [isExiting, setIsExiting] = useState(false);

    useEffect(() => {
        const sequence = [
            { text: "> INITIALIZING SYSTEM...", delay: 500 },
            { text: "> BYPASSING FIREWALLS...", delay: 1200 },
            { text: "> CONNECTING TO MAINFRAME...", delay: 2000 },
            { text: "> ESTABLISHING SECURE CONNECTION...", delay: 2800 },
            { text: "> ACCESS GRANTED.", delay: 3800, color: "#4ade80" },
        ];

        const timeouts: NodeJS.Timeout[] = [];

        // Play Text Sequence
        sequence.forEach(({ text: line, delay, color }, index) => {
            const timeout = setTimeout(() => {
                setText((prev) => [...prev, line]);
                // Scroll to bottom logic if needed, but simple list is fine
            }, delay);
            timeouts.push(timeout);
        });

        // Trigger Warp
        const warpTimeout = setTimeout(() => {
            window.dispatchEvent(new Event("warp-engage"));
            setIsExiting(true);
        }, 4500);
        timeouts.push(warpTimeout);

        // End Sequence
        const completeTimeout = setTimeout(() => {
            window.dispatchEvent(new Event("warp-disengage"));
            onComplete();
        }, 6500); // 2 seconds of warping
        timeouts.push(completeTimeout);

        return () => {
            timeouts.forEach(clearTimeout);
            window.dispatchEvent(new Event("warp-disengage"));
        };
    }, [onComplete]);

    return (
        <AnimatePresence>
            {!isExiting && (
                <motion.div
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-black font-mono text-sm md:text-base"
                    initial={{ opacity: 1 }}
                    exit={{ opacity: 0, scale: 1.5, filter: "blur(10px)" }}
                    transition={{ duration: 1.5, ease: "easeInOut" }}
                >
                    <div className="w-full max-w-lg p-8">
                        <div className="flex flex-col gap-2">
                            {text.map((line, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`${line.includes("ACCESS") ? "text-[#4ade80] font-bold text-xl mt-4" : "text-zinc-500"}`}
                                >
                                    {line}
                                </motion.div>
                            ))}
                            <motion.div
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ duration: 0.5, repeat: Infinity }}
                                className="h-4 w-2 bg-[#4ade80]"
                            />
                        </div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
