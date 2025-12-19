"use client";

import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Terminal as TerminalIcon } from "lucide-react";
import useSciFiSound from "../hooks/useSciFiSound";
import { useRouter } from "next/navigation";

interface Command {
    input: string;
    output: React.ReactNode;
}

const FILES: Record<string, string> = {
    "readme.md": "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\nY A H Y A   I M T H I Y A S   [ V 2 . 0 ]\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n> ROLE: Full Stack Developer & IoT Architect\n> MISSION: Building scalable digital ecosystems.\n> STATUS: Available for work.\n\nType 'about' for more info.",
    "skills.txt": ">> TECHNICAL ARSENAL <<\n\n[LANGUAGES] :: TypeScript, Python, C++, Java\n[FRONTEND]  :: React, Next.js, Tailwind, Three.js\n[BACKEND]   :: Node.js, Express, MongoDB, SQL\n[HARDWARE]  :: ESP32, Arduino, Raspberry Pi",
    "projects.json": "[\n  { \"id\": 001, \"name\": \"Galaxy Portfolio\", \"status\": \"DEPLOYED\" },\n  { \"id\": 002, \"name\": \"IoT Hotel Access\", \"status\": \"STABLE\" },\n  { \"id\": 003, \"name\": \"Charity Platform\", \"status\": \"LIVE\" }\n]",
    "contact.sh": "#!/bin/bash\n# AUTO-LAUNCHING MAIL CLIENT...\n#\n# Contact: yahyaimthiyas2005@gmail.com\n\n./launch_mailer --target=user",
    "secret.key": "ACCESS DENIED.\n\nEncryption Level: MILITARY-GRADE.\nHint: The code is up, up, down... you know the rest."
};

// Theme configurations
const THEMES: Record<string, string> = {
    green: "#4ade80",
    blue: "#60a5fa",
    red: "#f87171",
    gold: "#facc15",
    purple: "#c084fc",
};

export default function TerminalModal() {
    const router = useRouter();
    const [isOpen, setIsOpen] = useState(false);
    const [input, setInput] = useState("");
    const [history, setHistory] = useState<Command[]>([
        { input: "system_boot", output: "YahyaOS v2.0 Online. Type 'help' to start." }
    ]);
    const [themeColor, setThemeColor] = useState(THEMES.green);
    const [authToken, setAuthToken] = useState<string | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);
    const bottomRef = useRef<HTMLDivElement>(null);
    const { playClick } = useSciFiSound();

    // Toggle on Backtick
    useEffect(() => {
        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "`") {
                setIsOpen((prev) => !prev);
            }
            if (e.key === "Escape") {
                setIsOpen(false);
            }
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    useEffect(() => {
        bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [history, isOpen]);

    useEffect(() => {
        if (isOpen) {
            setTimeout(() => inputRef.current?.focus(), 100);
            playClick();
            setInput((prev) => prev.replace(/`/g, ""));
        }
    }, [isOpen]);

    const handleCommand = (rawCmd: string) => {
        const cmd = rawCmd.trim().toLowerCase().replace(/`/g, "");
        if (!cmd) return;

        let output: React.ReactNode = "";

        // Check if command is exactly a filename (First priority)
        const exactFile = Object.keys(FILES).find(f => f.toLowerCase() === cmd);

        if (exactFile) {
            output = <div className="whitespace-pre-wrap text-zinc-300 animate-in fade-in duration-300 border-l-2 border-zinc-700 pl-2">{FILES[exactFile]}</div>;
        }

        // 1. File System
        else if (cmd === "ls" || cmd === "ll" || cmd === "dir") {
            output = (
                <div className="grid grid-cols-2 gap-2" style={{ color: themeColor }}>
                    {Object.keys(FILES).map(f => (
                        <div key={f} className="flex justify-between hover:bg-white/10 px-2 rounded cursor-pointer group" onClick={() => handleCommand(f)}>
                            <span>{f}</span>
                            <span className="opacity-0 group-hover:opacity-50 text-[10px] self-center">OPEN</span>
                        </div>
                    ))}
                </div>
            );
        }
        else if (cmd.startsWith("cat ") || cmd.startsWith("less ") || cmd.startsWith("more ") || cmd.startsWith("open ")) {
            const filename = cmd.split(" ")[1];
            const lowerFilename = filename?.toLowerCase();
            const foundKey = Object.keys(FILES).find(k => k.toLowerCase() === lowerFilename);

            if (foundKey) {
                output = <div className="whitespace-pre-wrap text-zinc-300 animate-in fade-in duration-300">{FILES[foundKey]}</div>;
            } else {
                output = <span className="text-red-400">File not found: {filename}</span>;
            }
        }

        // 2. EXTREME / HOLLYWOOD COMMANDS

        // "Scan" - Biometric Scan
        else if (cmd === "scan" || cmd === "bio" || cmd === "biometric") {
            output = (
                <div className="space-y-2 opacity-80 font-mono text-xs">
                    <div className="text-blue-400">INITIATING RETINAL SCAN...</div>
                    <div className="w-full h-1 bg-gray-800 rounded overflow-hidden">
                        <div className="h-full bg-blue-500 animate-[width_2s_ease-out_forwards]" style={{ width: '100%' }}></div>
                    </div>
                    <div className="text-emerald-500">✔ IDENTITY CONFIRMED: VISITOR CLASS-A</div>
                    <div className="grid grid-cols-2 gap-4 mt-2 p-2 border border-white/10 rounded">
                        <div>HEART RATE: <span className="animate-pulse text-red-500">72 BPM</span></div>
                        <div>NEURAL LINK: <span className="text-green-500">CONNECTED</span></div>
                    </div>
                </div>
            );
        }

        // "Fetch" - Neofetch style system info
        else if (cmd === "fetch" || cmd === "neofetch" || cmd === "specs" || cmd === "info") {
            output = (
                <div className="flex gap-4 text-xs font-mono p-2 border border-white/5 rounded bg-white/5">
                    <div className="text-purple-500 font-black hidden sm:block select-none leading-tight">
                        {`
   /\\___/\\
  (  o o  )
  /   *   \\
  \\__\\_/__/ 
   YAHYA_OS
                         `}
                    </div>
                    <div className="space-y-1">
                        <div><span className="text-blue-400 font-bold">USER:</span> GUEST@UNIVERSE</div>
                        <div><span className="text-blue-400 font-bold">OS:</span> YAHYA_OS v2.0 (WebKernel)</div>
                        <div><span className="text-blue-400 font-bold">UPTIME:</span> 20 Years</div>
                        <div><span className="text-blue-400 font-bold">SHELL:</span> React Terminal</div>
                        <div><span className="text-blue-400 font-bold">CPU:</span> Neural Engine (Creative Type)</div>
                        <div><span className="text-blue-400 font-bold">MEMORY:</span> Infinite Learning Capacity</div>
                        <div className="flex gap-1 mt-2">
                            {Object.values(THEMES).map(c => (
                                <div key={c} className="w-3 h-3 rounded-full" style={{ backgroundColor: c }}></div>
                            ))}
                        </div>
                    </div>
                </div>
            );
        }

        // "Destruct" - Fake Self Destruct
        else if (cmd === "destruct" || cmd === "self destruct") {
            output = (
                <div className="p-4 border border-red-500/50 bg-red-950/20 rounded animate-pulse">
                    <div className="text-center font-bold text-red-500 text-lg">⚠ WARNING: SELF DESTRUCT SEQUENCE INITIATED ⚠</div>
                    <div className="text-center text-red-400 mt-2">CORE MELTDOWN IMMINENT IN 5... 4... 3...</div>
                    <div className="text-center text-xs text-red-300 mt-4 opacity-50">(Just kidding. Please don&apos;t close the tab.)</div>
                </div>
            );
        }

        // "Hack" - Visual Payload
        else if (cmd === "hack" || cmd === "hack ?" || cmd.startsWith("hack ")) {
            output = (
                <div className="space-y-1 font-mono text-xs">
                    <div className="text-emerald-500">➜ TARGET: MAINFRAME_ACCESS_PORT_8080</div>
                    <div className="text-emerald-500">➜ INJECTING PAYLOAD...</div>
                    <div className="animate-pulse text-yellow-500">⚠ FIREWALL DETECTED. BYPASSING...</div>
                    <div className="grid grid-cols-12 gap-1 text-[8px] opacity-70 my-2 font-mono">
                        {Array.from({ length: 48 }).map((_, i) => (
                            <span key={i} style={{ color: Math.random() > 0.5 ? themeColor : '#fff' }}>
                                {Math.random().toString(16).substr(2, 4).toUpperCase()}
                            </span>
                        ))}
                    </div>
                    <div className="text-emerald-400 font-bold animate-pulse">✔ ACCESS GRANTED. WELCOME, ADMIN.</div>
                </div>
            );
        }

        else if (cmd === "matrix") {
            output = (
                <div className="overflow-hidden h-24 relative select-none pointer-events-none">
                    <div className="absolute inset-0 flex flex-col gap-1 text-[10px] leading-none text-green-500 opacity-80 animate-pulse">
                        {Array.from({ length: 8 }).map((_, i) => (
                            <div key={i} className="flex justify-between">
                                {Array.from({ length: 40 }).map((_, j) => (
                                    <span key={j} style={{ opacity: Math.random() }}>{Math.random() > 0.5 ? '1' : '0'}</span>
                                ))}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        // 3. Natural Language AI Stub
        else if (cmd.includes("who is") || cmd.includes("who are you") || cmd.includes("about") || cmd === "whoami") {
            output = (
                <div className="border-l-2 pl-4 py-2 bg-white/5 rounded-r" style={{ borderColor: themeColor }}>
                    <div className="font-bold text-white text-lg">Yahya Imthiyas S</div>
                    <div className="text-sm text-zinc-400 mb-2">Full-Stack Developer | Backend & IoT Architect</div>
                    <div className="text-xs italic opacity-80">&quot;I build systems that bridge the digital and physical worlds.&quot;</div>
                </div>
            );
        }
        else if (cmd.includes("skills") || cmd.includes("stack") || cmd.includes("tech") || cmd.includes("what can you do")) {
            output = (
                <div className="space-y-2">
                    <div className="opacity-80">Accessing Technical Database...</div>
                    <div className="flex flex-wrap gap-2">
                        {["React", "Next.js", "Node.js", "TypeScript", "Python", "IoT", "Three.js", "C++"].map(tech => (
                            <span key={tech} className="px-2 py-1 bg-zinc-800 border border-white/10 rounded text-xs text-white hover:bg-white/10 transition-colors">{tech}</span>
                        ))}
                    </div>
                </div>
            );
        }
        else if (cmd.includes("contact") || cmd.includes("mail") || cmd.includes("hire") || cmd.includes("email")) {
            output = "Opening encrypted communication channel...";
            if (cmd.includes("contact") || cmd.includes("mail")) router.push("#contact");
        }
        else if (cmd.includes("hello") || cmd.includes("hi") || cmd.includes("hey")) {
            output = "Greetings, User. Systems nominal. How can I assist you today?";
        }

        // 4. Standard Commands
        else if (cmd.startsWith("theme")) {
            const colorArg = cmd.split(" ")[1];
            if (THEMES[colorArg]) {
                setThemeColor(THEMES[colorArg]);
                output = `Theme set to ${colorArg.toUpperCase()}.`;
            } else {
                output = `Available themes: ${Object.keys(THEMES).join(", ")}`;
            }
        }
        else if (cmd === "weather") {
            const conditions = [
                "Solar Wind: Moderate. Radiation: Nominal.",
                "Meteor Shower: Active in Sector 7.",
                "Visibility: Infinite. Starfield clear.",
                "Nebula Storm nearby. Caution advised.",
            ];
            // eslint-disable-next-line react-hooks/purity
            output = conditions[Math.floor(Math.random() * conditions.length)];
        }
        else if (cmd === "mid") {
            output = "Navigating to /about...";
            router.push("#about");
        }
        else if (cmd.includes("clear") || cmd.includes("cls")) {
            setHistory([]);
            return;
        } else if (cmd === "exit" || cmd === "quit") {
            setIsOpen(false);
            return;
        } else if (cmd.includes("help") || cmd === "?") {
            output = (
                <div className="space-y-1 text-zinc-400">
                    <div className="font-bold text-white mb-3 text-sm">&gt;&gt; AVAILABLE COMMANDS_</div>

                    <div className="mb-1 text-[10px] text-zinc-500 font-bold tracking-wider">FILE SYSTEM</div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-1 text-xs mb-3 pl-2 border-l border-white/10">
                        <span style={{ color: themeColor }}>ls, dir</span> <span>List current directory</span>
                        <span style={{ color: themeColor }}>cat, open [file]</span> <span>Read file content</span>
                        <span style={{ color: themeColor }}>clear, cls</span> <span>Clear output history</span>
                    </div>

                    <div className="mb-1 text-[10px] text-zinc-500 font-bold tracking-wider">IDENTITY</div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-1 text-xs mb-3 pl-2 border-l border-white/10">
                        <span style={{ color: themeColor }}>about, whoami</span> <span>Display profile</span>
                        <span style={{ color: themeColor }}>skills, stack</span> <span>Technical capabilities</span>
                        <span style={{ color: themeColor }}>projects</span> <span>View portfolio</span>
                        <span style={{ color: themeColor }}>contact</span> <span>Open channel</span>
                    </div>

                    <div className="mb-1 text-[10px] text-zinc-500 font-bold tracking-wider">UTILITIES & TOOLS</div>
                    <div className="grid grid-cols-[120px_1fr] gap-x-2 gap-y-1 text-xs pl-2 border-l border-white/10">
                        <span style={{ color: themeColor }}>fetch, specs</span> <span>System information</span>
                        <span style={{ color: themeColor }}>scan, bio</span> <span>Biometric security scan</span>
                        <span style={{ color: themeColor }}>weather</span> <span>Sector 7 forecast</span>
                        <span style={{ color: themeColor }}>hack</span> <span>Bypass mainframe</span>
                        <span style={{ color: themeColor }}>matrix</span> <span>Reality check</span>
                        <span style={{ color: themeColor }}>destruct</span> <span>Initiate self-destruct</span>
                        <span style={{ color: themeColor }}>theme [color]</span> <span>blue, green, red, gold...</span>
                    </div>
                </div>
            );
        } else if (cmd === "git status") {
            output = "On branch main. Working tree clean.";
        } else if (cmd.startsWith("sudo")) {
            // Secret Root Access
            if (cmd.includes("admin") || cmd.includes("root") || cmd.includes("god")) {
                output = <span className="text-yellow-500 font-bold animate-pulse">⚡ ROOT PRIVILEGES GRANTED. UNLIMITED POWER. ⚡</span>;
                setThemeColor("#ef4444"); // Set to Red/Danger
            } else {
                output = <span className="text-red-500 font-bold bg-red-950/30 p-1">⚠️ PERMISSION DENIED. THIS INCIDENT WILL BE REPORTED.</span>;
            }
        }

        // 5. SECURITY / ADMIN COMMANDS
        else if (cmd.startsWith("login")) {
            const password = cmd.split(" ")[1];
            if (!password) {
                output = "Usage: login [password]";
            } else {
                output = <span className="animate-pulse text-yellow-500">Authenticating...</span>;
                // Async operation requires handling differently in React state updates usually, 
                // but for this simple terminal, we'll cheat a bit by updating history asynchronously.
                fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username: 'admin', password })
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success) {
                            setAuthToken(data.token);
                            setHistory(prev => [...prev, {
                                input: "System Auth",
                                output: (
                                    <div className="space-y-2">
                                        <div className="text-emerald-500 font-bold">✔ ACCESS GRANTED. IDENTITY VERIFIED.</div>
                                        <div className="text-zinc-500 text-[10px] break-all border-l-2 border-emerald-500/30 pl-2">
                                            SECURE_TOKEN: {data.token}
                                        </div>
                                        <div className="text-blue-400 opacity-80">
                                            Type &apos;inbox&apos; to decrypt incoming transmissions.
                                        </div>
                                    </div>
                                )
                            }]);
                            setThemeColor("#facc15"); // Gold for Admin
                        } else {
                            setHistory(prev => [...prev, { input: "System Auth", output: <span className="text-red-500 font-bold">⚠ ACCESS DENIED. INVALID CREDENTIALS.</span> }]);
                        }
                    })
                    .catch(() => {
                        setHistory(prev => [...prev, { input: "System Auth", output: <span className="text-red-500">Connection Error.</span> }]);
                    });
            }
        }
        else if (cmd === "inbox" || cmd === "messages") {
            if (!authToken) {
                output = <span className="text-red-500">⚠ UNAUTHORIZED. Please &apos;login&apos; first.</span>;
            } else {
                output = <span className="animate-pulse text-blue-400">Fetching Secure Data...</span>;
                fetch('/api/contact', {
                    headers: { 'Authorization': `Bearer ${authToken}` }
                })
                    .then(res => res.json())
                    .then(data => {
                        if (data.success && Array.isArray(data.data)) {
                            const messages = data.data.length > 0 ? (
                                <div className="space-y-4 mt-2">
                                    <div className="text-xs text-zinc-500 border-b border-white/10 pb-1">
                                        <span className="inline-block w-24">DATE</span>
                                        <span className="inline-block w-32">FROM</span>
                                        <span className="inline-block w-32">SUBJECT</span>
                                    </div>
                                    {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                    {data.data.map((msg: any, i: number) => (
                                        <div key={i} className="text-xs p-2 hover:bg-white/5 rounded border border-transparent hover:border-white/10 transition-colors">
                                            <div className="flex text-emerald-400 mb-1">
                                                <span className="inline-block w-24 text-zinc-500">{new Date(msg.createdAt).toLocaleDateString()}</span>
                                                <span className="inline-block w-32 truncate font-bold">{msg.name}</span>
                                                <span className="inline-block flex-1 italic text-white">{msg.subject}</span>
                                            </div>
                                            <div className="pl-24 text-zinc-400 border-l border-white/10 ml-2">
                                                {msg.message}
                                            </div>
                                            <div className="pl-24 mt-1 text-[10px] text-zinc-600">
                                                {msg.email}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : <div className="text-zinc-500 italic">No messages found.</div>;

                            setHistory(prev => [...prev, { input: "Secure Inbox", output: messages }]);
                        } else {
                            setHistory(prev => [...prev, { input: "Secure Inbox", output: <span className="text-red-500">Failed to retrieve messages.</span> }]);
                        }
                    });
            }
        }
        else {
            output = <span className="text-zinc-500">Command not found: {cmd}. Try &apos;help&apos;.</span>;
        }

        setHistory((prev) => [...prev, { input: rawCmd, output }]);
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!input) return;
        handleCommand(input);
        setInput("");
        playClick();
    };

    return (
        <>
            <motion.button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-black/80 border backdrop-blur-md shadow-[0_0_20px_rgba(0,0,0,0.5)] hover:text-black transition-all hover:scale-110 active:scale-95"
                style={{
                    borderColor: `${themeColor}30`,
                    color: themeColor,
                    boxShadow: `0 0 20px ${themeColor}40`
                }}
                whileHover={{ rotate: 15, backgroundColor: themeColor }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 2 }}
            >
                <TerminalIcon size={24} />
                <span
                    className="absolute -top-10 right-0 w-max rounded bg-black/90 px-3 py-1 text-[10px] font-bold uppercase backdrop-blur opacity-0 transition-opacity group-hover:opacity-100 pointer-events-none border"
                    style={{ color: themeColor, borderColor: `${themeColor}20` }}
                >
                    System Terminal
                </span>
            </motion.button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.95 }}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setIsOpen(false)}
                    >
                        <div
                            className="w-full max-w-2xl overflow-hidden rounded-xl border bg-[#0c0c0c] shadow-2xl font-mono relative"
                            style={{ borderColor: `${themeColor}20` }}
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="flex items-center justify-between border-b bg-white/5 px-4 py-2" style={{ borderColor: `${themeColor}10` }}>
                                <div className="flex items-center gap-2 text-xs text-zinc-400">
                                    <TerminalIcon className="h-4 w-4" />
                                    <span>root@yahya-portfolio:~</span>
                                </div>
                                <button onClick={() => setIsOpen(false)} className="text-zinc-500 hover:text-white">
                                    <X className="h-4 w-4" />
                                </button>
                            </div>

                            <div
                                className="h-[400px] overflow-y-auto p-4 text-sm scrollbar-thin scrollbar-track-transparent scrollbar-thumb-white/10"
                                onClick={() => inputRef.current?.focus()}
                            >
                                {history.map((entry, i) => (
                                    <div key={i} className="mb-2">
                                        <div className="flex gap-2">
                                            <span style={{ color: themeColor }}>➜</span>
                                            <span className="text-blue-400" style={{ color: themeColor === THEMES.blue ? '#fff' : undefined }}>~</span>
                                            <span className="text-white">{entry.input}</span>
                                        </div>
                                        {entry.output && (
                                            <div className="ml-5 mt-1 text-zinc-400">{entry.output}</div>
                                        )}
                                    </div>
                                ))}

                                <form onSubmit={handleSubmit} className="flex gap-2">
                                    <span style={{ color: themeColor }}>➜</span>
                                    <span className="text-blue-400" style={{ color: themeColor === THEMES.blue ? '#fff' : undefined }}>~</span>
                                    <input
                                        ref={inputRef}
                                        type="text"
                                        value={input}
                                        onChange={(e) => setInput(e.target.value)}
                                        className="flex-1 bg-transparent text-white outline-none placeholder-zinc-700"
                                        autoFocus
                                        spellCheck={false}
                                        autoComplete="off"
                                    />
                                </form>
                                <div ref={bottomRef} />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
