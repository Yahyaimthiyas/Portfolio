"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars, Cloud, Float, Sparkles } from "@react-three/drei";
import { useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";
import { useRef, useMemo, useEffect, useState } from "react";
import * as THREE from "three";

// --- HOOK FOR SCROLL VELOCITY ---
function useScrollVelocity() {
    const [velocity, setVelocity] = useState(0);
    const lastScrollY = useRef(0);
    const lastTime = useRef(0);

    useEffect(() => {
        const updateVelocity = () => {
            const now = performance.now();
            const scrollY = typeof window !== 'undefined' ? window.scrollY : 0;
            const deltaT = now - lastTime.current;

            if (deltaT > 0) {
                // Pixels per millisecond
                const v = Math.abs(scrollY - lastScrollY.current) / deltaT;
                // Soften the value (lerp)
                setVelocity(prev => prev * 0.9 + v * 0.1);
            }

            lastScrollY.current = scrollY;
            lastTime.current = now;
            requestAnimationFrame(updateVelocity);
        };
        updateVelocity();
    }, []);

    return velocity;
}

function NebulaSystem({ isWarping, scrollVel }: { isWarping: boolean, scrollVel: number }) {
    const ref = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (ref.current) {
            // Rotate faster when warping OR scrolling fast
            const startSpeed = 0.02;
            const warpBoost = isWarping ? 0.2 : 0;
            const scrollBoost = Math.min(scrollVel * 0.05, 0.1); // Cap scroll influence

            ref.current.rotation.z += delta * (startSpeed + warpBoost + scrollBoost);
        }
    });

    return (
        <group ref={ref}>
            <Float speed={isWarping ? 5 : 1} rotationIntensity={0.2} floatIntensity={0.2}>
                <Cloud opacity={0.1} speed={0.2} bounds={[20, 10, 5]} segments={20} position={[0, 0, -12]} color="#3d1414" />
                <Cloud opacity={0.05} speed={0.2} bounds={[15, 5, 5]} segments={20} position={[-8, 2, -10]} color="#5e2a2a" />
            </Float>
        </group>
    );
}

function StarField({ isWarping, scrollVel }: { isWarping: boolean, scrollVel: number }) {
    const ref = useRef<THREE.Group>(null);

    useFrame((state, delta) => {
        if (ref.current) {
            // Speed increases with scroll
            const baseSpeed = 0.05;
            const warpSpeed = isWarping ? 2.0 : 0;
            const scrollSpeed = Math.min(scrollVel * 0.5, 1.0);

            ref.current.rotation.z -= delta * (baseSpeed + warpSpeed + scrollSpeed);

            // Pull back effect (FOV change simulation)
            const targetZ = isWarping || scrollVel > 2 ? 20 : 0;
            ref.current.position.z = THREE.MathUtils.lerp(ref.current.position.z, targetZ, 0.1);
        }
    });

    return (
        <group ref={ref}>
            <Stars radius={120} depth={50} count={5000} factor={4} saturation={1} fade speed={isWarping ? 20 : 2} />
            <Sparkles count={300} scale={30} size={3} speed={isWarping ? 5 : 0.4 + (scrollVel * 0.2)} opacity={0.6} color="#4ade80" />
            <Sparkles count={200} scale={25} size={2} speed={isWarping ? 4 : 0.3 + (scrollVel * 0.2)} opacity={0.4} color="#ffffff" />
        </group>
    )
}

function WarpTunnel() {
    const starsRef = useRef<THREE.Points>(null);
    const [positions, setPositions] = useState<Float32Array | null>(null);

    useEffect(() => {
        const p = new Float32Array(2000 * 3);
        const count = 2000;
        for (let i = 0; i < count; i++) {
            p[i * 3] = (Math.random() - 0.5) * 50;
            p[i * 3 + 1] = (Math.random() - 0.5) * 50;
            p[i * 3 + 2] = (Math.random() - 0.5) * 100;
        }
        // eslint-disable-next-line
        setPositions(p);
    }, []);

    useFrame((state, delta) => {
        if (starsRef.current && positions) {
            const currentPositions = starsRef.current.geometry.attributes.position.array as Float32Array;
            const speed = 80;
            for (let i = 0; i < 2000; i++) {
                currentPositions[i * 3 + 2] += delta * speed;
                if (currentPositions[i * 3 + 2] > 20) {
                    currentPositions[i * 3 + 2] = -80;
                }
            }
            starsRef.current.geometry.attributes.position.needsUpdate = true;
        }
    });

    if (!positions) return null;

    return (
        <points ref={starsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" args={[positions, 3]} />
            </bufferGeometry>
            <pointsMaterial size={0.2} color="#60A5FA" transparent opacity={0.8} sizeAttenuation={true} />
        </points>
    );
}

export default function GalaxyBackground() {
    const shouldReduceMotion = useReducedMotion();
    const [isWarping, setIsWarping] = useState(false);
    const scrollVel = useScrollVelocity(); // Custom hook

    useEffect(() => {
        const handleEngage = () => setIsWarping(true);
        const handleDisengage = () => setIsWarping(false);
        window.addEventListener("warp-engage", handleEngage);
        window.addEventListener("warp-disengage", handleDisengage);
        return () => {
            window.removeEventListener("warp-engage", handleEngage);
            window.removeEventListener("warp-disengage", handleDisengage);
        };
    }, []);

    return (
        <div className="fixed inset-0 -z-50 bg-[#030014] transition-colors duration-1000" style={{ backgroundColor: isWarping ? '#000000' : '#030014' }}>
            <Canvas
                camera={{ position: [0, 0, 1], fov: 45 }}
                gl={{ antialias: false, alpha: false }}
                dpr={[1, 1.5]}
            >
                <ScrollCameraRig isWarping={isWarping} scrollVel={scrollVel} />
                <color attach="background" args={[isWarping ? '#000000' : '#030014']} />

                {!shouldReduceMotion && (
                    <>
                        <NebulaSystem isWarping={isWarping} scrollVel={scrollVel} />
                        <StarField isWarping={isWarping} scrollVel={scrollVel} />
                        {(isWarping || scrollVel > 5) && <WarpTunnel />}
                    </>
                )}
            </Canvas>
            <div className={`absolute inset-0 bg-gradient-to-t from-[#030014] via-transparent to-transparent transition-opacity duration-300 ${isWarping ? 'opacity-40' : 'opacity-80'}`} />
            <div className={`absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#030014_100%)] transition-opacity duration-300 ${isWarping ? 'opacity-20' : 'opacity-60'}`} />
        </div>
    );
}

// Helper to manipulate camera based on scroll
function ScrollCameraRig({ isWarping, scrollVel }: { isWarping: boolean, scrollVel: number }) {
    useFrame((state) => {
        // Base FOV is 45. Add scroll velocity. Max out at 90 (Hyper speed effect).
        // Base FOV is 45. Add scroll velocity. Max out at 90 (Hyper speed effect).
        const camera = state.camera as THREE.PerspectiveCamera;
        const targetFov = isWarping ? 90 : 45 + Math.min(scrollVel * 5, 30);
        camera.fov = THREE.MathUtils.lerp(camera.fov, targetFov, 0.1);
        camera.updateProjectionMatrix();
    });
    return null;
}
