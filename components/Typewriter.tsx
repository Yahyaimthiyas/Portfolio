"use client";

import { useEffect, useState } from "react";
import { useInView } from "framer-motion";
import { useRef } from "react";

interface TypewriterProps {
    text: string;
    speed?: number;
    delay?: number;
    className?: string;
    cursor?: boolean;
}

export default function Typewriter({
    text,
    speed = 50,
    delay = 0,
    className = "",
    cursor = true,
}: TypewriterProps) {
    const [displayedText, setDisplayedText] = useState("");
    const [isStarted, setIsStarted] = useState(false);
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });

    useEffect(() => {
        if (isInView && !isStarted) {
            const startTyping = async () => {
                if (delay > 0) {
                    await new Promise(r => setTimeout(r, delay * 1000));
                }
                setIsStarted(true);
            };
            startTyping();
        }
    }, [isInView, delay]);

    useEffect(() => {
        if (!isStarted) return;

        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex < text.length) {
                setDisplayedText((prev) => text.slice(0, currentIndex + 1));
                currentIndex++;
            } else {
                clearInterval(interval);
            }
        }, speed);

        return () => clearInterval(interval);
    }, [isStarted, text, speed]);

    return (
        <span ref={ref} className={`${className} inline-flex items-center`}>
            {displayedText}
            {cursor && (
                <span className="ml-1 inline-block h-[1em] w-2 animate-pulse bg-[#4ade80]" />
            )}
        </span>
    );
}
