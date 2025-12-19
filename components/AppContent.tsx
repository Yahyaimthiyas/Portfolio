"use client";

import Navbar from "./Navbar";
import Hero from "./Hero";
import AboutSection from "./AboutSection";
import SkillsSection from "./SkillsSection";
import ProjectsSection from "./ProjectsSection";
import ExperienceSection from "./ExperienceSection";
import AchievementsSection from "./AchievementsSection";
import ContactSection from "./ContactSection";
import FooterSection from "./FooterSection";
import GalaxyBackground from "./GalaxyBackground";
import { LenisProvider } from "./LenisProvider";
import TacticalCursor from "./TacticalCursor";
import TerminalModal from "./TerminalModal";
import GodMode from "./GodMode";
import ScrollProgress from "./ScrollProgress";

import BootSequence from "./BootSequence";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function AppContent() {
    const [isBooting, setIsBooting] = useState(true);

    return (
        <LenisProvider>
            <div className="relative min-h-screen overflow-hidden bg-black text-foreground selection:bg-[#4ade80] selection:text-black">
                <ScrollProgress />
                <GodMode />
                <TacticalCursor />
                <TerminalModal />
                <GalaxyBackground />

                <AnimatePresence mode="wait">
                    {isBooting ? (
                        <BootSequence key="boot" onComplete={() => setIsBooting(false)} />
                    ) : (
                        <motion.div
                            key="content"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 1 }}
                        >
                            <Navbar />
                            <main className="relative mx-auto flex max-w-6xl flex-col px-4 pb-24 pt-10 sm:px-6 lg:px-8">
                                <Hero />
                                <AboutSection />
                                <SkillsSection />
                                <ProjectsSection />
                                <ExperienceSection />
                                <AchievementsSection />
                                <ContactSection />
                            </main>
                            <FooterSection />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </LenisProvider>
    );
}
