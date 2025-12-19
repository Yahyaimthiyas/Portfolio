"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function TacticalCursor() {
    const [isHovering, setIsHovering] = useState(false);
    const [isMobile, setIsMobile] = useState(true);

    const cursorX = useMotionValue(-100);
    const cursorY = useMotionValue(-100);

    // Smoother, tighter spring for premium feel
    const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
    const springX = useSpring(cursorX, springConfig);
    const springY = useSpring(cursorY, springConfig);

    useEffect(() => {
        const checkDevice = () => {
            const hasMouse = window.matchMedia("(pointer: fine)").matches;
            setIsMobile(!hasMouse);
        };

        checkDevice();
        window.addEventListener("resize", checkDevice);

        const moveCursor = (e: MouseEvent) => {
            cursorX.set(e.clientX);
            cursorY.set(e.clientY);
        };

        const handleMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement;
            // Simplified detection
            if (target.closest("a") || target.closest("button") || target.closest(".cursor-pointer")) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener("mousemove", moveCursor);
        document.addEventListener("mouseover", handleMouseOver);

        return () => {
            window.removeEventListener("resize", checkDevice);
            window.removeEventListener("mousemove", moveCursor);
            document.removeEventListener("mouseover", handleMouseOver);
        };
    }, []);

    if (isMobile) return null;

    return (
        <motion.div
            className="pointer-events-none fixed inset-0 z-[999] overflow-hidden mix-blend-mode-difference"
            style={{ x: springX, y: springY, translateX: "-50%", translateY: "-50%" }}
        >
            {/* Main Dot - Always visible, small */}
            <motion.div
                className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            />

            {/* Outer Ring - Expands and blurs on hover */}
            <motion.div
                className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white"
                animate={{
                    scale: isHovering ? 1.5 : 1,
                    opacity: isHovering ? 0.5 : 0.3,
                    borderWidth: isHovering ? "2px" : "1px",
                }}
                transition={{ duration: 0.2 }}
            />
        </motion.div>
    );
}
