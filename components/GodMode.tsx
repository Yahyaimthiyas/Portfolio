"use client";

import { useEffect, useState } from "react";
import useSciFiSound from "../hooks/useSciFiSound";

const KONAMI_CODE = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
];

export default function GodMode() {
    const [inputSequence, setInputSequence] = useState<string[]>([]);
    const [isGodMode, setIsGodMode] = useState(false);
    const { playClick } = useSciFiSound();

    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            const { key } = e;

            // Update sequence
            setInputSequence((prev) => {
                const newSeq = [...prev, key];
                if (newSeq.length > KONAMI_CODE.length) {
                    return newSeq.slice(1);
                }
                return newSeq;
            });
        };

        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        // Check match
        if (JSON.stringify(inputSequence) === JSON.stringify(KONAMI_CODE)) {
            const activateGodMode = () => {
                setIsGodMode((prev) => !prev); // Toggle
                playClick(); // Sound feedback

                // Dispatch event for other components to react (like GalaxyBackground)
                window.dispatchEvent(new CustomEvent("god-mode", { detail: !isGodMode }));

                if (!isGodMode) {
                    alert("GOD MODE ACTIVATED: UNLIMITED POWER");
                } else {
                    alert("God Mode Deactivated.");
                }
            };
            activateGodMode();
            // eslint-disable-next-line
            setInputSequence([]); // Reset
        }
    }, [inputSequence, isGodMode, playClick]);

    if (!isGodMode) return null;

    return (
        <div className="pointer-events-none fixed inset-0 z-[9999] mix-blend-overlay">
            {/* Rainbow Overlay */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-500/20 via-blue-500/20 to-green-500/20 animate-pulse" />

            {/* DEBUG INFO */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 rounded bg-red-600 px-4 py-1 text-xs font-bold text-white shadow shadow-red-500">
                GOD MODE ACTIVE
            </div>
        </div>
    );
}
