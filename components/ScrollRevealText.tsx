"use client";

import { useRef } from "react";
import { useInView } from "framer-motion";
import TextScramble from "./TextScramble";

interface ScrollRevealTextProps {
    text: string;
    className?: string;
}

export default function ScrollRevealText({ text, className = "" }: ScrollRevealTextProps) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <div ref={ref} className={className}>
            {isInView ? <TextScramble>{text}</TextScramble> : <span className="opacity-0">{text}</span>}
        </div>
    );
}
