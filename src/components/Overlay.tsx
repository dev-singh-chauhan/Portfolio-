"use client";

import { motion, useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import { useEffect, useState } from "react";

export default function Overlay() {
    const { scrollY, scrollYProgress } = useScroll();
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);

    // section 1: Name and Title (Absolute pixel-based fade for guaranteed exit)
    const opacity1 = useTransform(scrollY, [0, 400], [1, 0]);
    const y1 = useTransform(scrollY, [0, 400], [0, -60]);

    // section 2: "I build digital experiences" (Cycles fast)
    const opacity2 = useTransform(scrollYProgress, [0.08, 0.20, 0.40], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.08, 0.20, 0.40], [30, 0, -30]);

    // section 3: "Bridging design & engineering" (Snappier, triggers just after projects)
    const opacity3 = useTransform(scrollYProgress, [0.65, 0.72, 0.82], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.65, 0.72, 0.82], [30, 0, -30]);

    if (!isMounted) return null;

    return (
        <div className="fixed inset-0 pointer-events-none z-[1000000] flex flex-col items-center text-white select-none">
            {/* Split Layout Container */}
            <div className="relative w-full h-full">

                {/* Left Side: Name and Title */}
                <motion.div
                    style={{ opacity: opacity1, y: y1 }}
                    className="absolute left-0 top-[15%] md:top-[18%] px-8 md:px-24 text-left"
                >
                    <div className="max-w-xl">
                        <h1 className="text-[clamp(1.5rem,5vw,4rem)] font-bold tracking-tighter leading-none mb-4 uppercase whitespace-nowrap">
                            Dev Singh Chauhan
                        </h1>
                        <p className="text-xs md:text-xl font-light tracking-[0.4em] uppercase text-blue-500/80">
                            AI & Data Science Specialist
                        </p>
                    </div>
                </motion.div>

                {/* Right Side: Hero Phrases (Experiences) */}
                <motion.div
                    style={{ opacity: opacity2, y: y2 }}
                    className="absolute right-0 top-[15%] md:top-[18%] px-8 md:px-24 text-right"
                >
                    <div className="max-w-4xl ml-auto">
                        <h2 className="text-[clamp(2rem,8vw,6.5rem)] font-bold leading-tight tracking-tighter">
                            I build digital <br />
                            <span className="text-white/30 font-light italic">experiences.</span>
                        </h2>
                    </div>
                </motion.div>

                {/* Right Side: Hero Phrases (Engineering) */}
                <motion.div
                    style={{ opacity: opacity3, y: y3 }}
                    className="absolute right-0 top-[15%] md:top-[18%] px-8 md:px-24 text-right"
                >
                    <div className="max-w-4xl ml-auto">
                        <h2 className="text-[clamp(2rem,8vw,6.5rem)] font-bold leading-tight tracking-tighter">
                            Bridging design <br />
                            <span className="text-white/30 font-light italic">& engineering.</span>
                        </h2>
                    </div>
                </motion.div>

            </div>
        </div>
    );
}
