"use client";

import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001
    });

    return (
        <motion.div
            className="fixed top-0 left-0 right-0 h-1 bg-[#4ade80] origin-left z-[100]"
            style={{ scaleX }}
        >
            {/* Glow effect */}
            <div className="absolute top-0 right-0 h-1 w-20 bg-white blur-[2px]" />
            <div className="absolute top-0 right-0 h-4 w-4 -translate-y-1.5 translate-x-1.5 rounded-full bg-[#4ade80] blur-md" />
        </motion.div>
    );
}
