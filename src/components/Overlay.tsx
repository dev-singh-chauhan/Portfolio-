"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export default function Overlay() {
    const { scrollYProgress } = useScroll();

    const opacity1 = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);

    const opacity2 = useTransform(scrollYProgress, [0.2, 0.4, 0.6], [0, 1, 0]);
    const y2 = useTransform(scrollYProgress, [0.2, 0.5], [50, -50]);

    const opacity3 = useTransform(scrollYProgress, [0.6, 0.8, 0.9], [0, 1, 0]);
    const y3 = useTransform(scrollYProgress, [0.6, 0.9], [50, -50]);

    return (
        <div className="fixed inset-0 pointer-events-none z-10 flex flex-col justify-center items-center mix-blend-difference text-white">
            <motion.div style={{ opacity: opacity1, y: y1 }} className="absolute text-center w-full px-10">
                <h1 className="text-[clamp(1.5rem,4vw,3rem)] font-bold tracking-tighter leading-none mb-4 uppercase whitespace-nowrap">
                    Dev Singh Chauhan
                </h1>
                <p className="text-xs md:text-lg mt-2 font-light tracking-[0.4em] uppercase text-blue-500/80">
                    AI & Data Science Specialist
                </p>
            </motion.div>

            {/* Section 2 */}
            <motion.div
                style={{ opacity: opacity2, y: y2 }}
                className="absolute w-full px-6 md:px-20 text-center md:text-left"
            >
                <h2 className="text-[clamp(2rem,6vw,5.5rem)] font-bold leading-tight max-w-4xl mx-auto md:mx-0 tracking-tight">
                    I build digital <br />
                    <span className="text-white/30 font-light">experiences.</span>
                </h2>
            </motion.div>

            {/* Section 3 */}
            <motion.div
                style={{ opacity: opacity3, y: y3 }}
                className="absolute w-full px-6 md:px-20 text-center md:text-right flex flex-col items-center md:items-end font-medium"
            >
                <h2 className="text-[clamp(2rem,6vw,5.5rem)] font-bold leading-tight max-w-4xl text-center md:text-right tracking-tight">
                    Bridging design <br />
                    <span className="text-white/30 font-light">& engineering.</span>
                </h2>
            </motion.div>
        </div>
    );
}
