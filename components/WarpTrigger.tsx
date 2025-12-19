"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

// We will use a global event or context in a real app, 
// but for simplicity, let's dispatch a custom event that GalaxyBackground listens to.

export default function WarpTrigger() {
    const [isActive, setIsActive] = useState(false);

    const handleMouseDown = () => {
        setIsActive(true);
        window.dispatchEvent(new CustomEvent("warp-engage"));
    };

    const handleMouseUp = () => {
        setIsActive(false);
        window.dispatchEvent(new CustomEvent("warp-disengage"));
    };

    return (
        <motion.button
            onMouseDown={handleMouseDown}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleMouseDown}
            onTouchEnd={handleMouseUp}
            whileTap={{ scale: 0.95 }}
            whileHover={{ scale: 1.05 }}
            className={`fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full border-2 transition-all duration-300 ${isActive
                    ? "bg-red-500 border-red-400 shadow-[0_0_50px_rgba(239,68,68,0.8)]"
                    : "bg-black/50 border-[#4ade80]/30 backdrop-blur-md shadow-[0_0_20px_rgba(74,222,128,0.2)]"
                }`}
        >
            <Zap
                className={`h-8 w-8 transition-colors ${isActive ? "text-white" : "text-[#4ade80]"}`}
                fill={isActive ? "currentColor" : "none"}
            />

            {/* Tooltip */}
            <span className="absolute -top-10 right-0 w-32 rounded bg-black/80 px-2 py-1 text-[10px] font-bold uppercase text-white backdrop-blur opacity-0 transition-opacity group-hover:opacity-100">
                Hold for Warp
            </span>
        </motion.button>
    );
}
