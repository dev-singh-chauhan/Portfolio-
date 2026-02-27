"use client";

import { motion } from "framer-motion";

export default function Achievements() {
    const achievements = [
        {
            title: "Rotractor of the Year",
            desc: "Awarded for being the most consistent participant throughout the year, demonstrating unwavering dedication.",
            icon: "01",
            accent: "bg-blue-500/10 text-blue-500"
        },
        {
            title: "Moment of Appreciation",
            desc: "Recognized for exceptional leadership and responsibility in managing large-scale events.",
            icon: "02",
            accent: "bg-purple-500/10 text-purple-500"
        }
    ];

    return (
        <section id="achievements" className="relative z-20 bg-[#0a0a0a] py-16 md:py-24 px-6 md:px-10">
            <div className="max-w-7xl mx-auto border-t border-white/5 pt-16 md:pt-24">
                <motion.h3
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="text-white/20 text-xs md:text-sm uppercase tracking-[0.5em] md:tracking-[1em] mb-12 md:mb-20 text-center font-bold"
                >
                    Recognition & Awards
                </motion.h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-20">
                    {achievements.map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.8, delay: i * 0.2 }}
                            className="group relative flex flex-col gap-6 md:gap-10"
                        >
                            <div className={`text-2xl md:text-3xl font-bold font-mono ${item.accent} w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center border border-white/5`}>
                                {item.icon}
                            </div>
                            <div className="max-w-md">
                                <h4 className="text-2xl md:text-3xl text-white font-bold mb-3 md:mb-4 tracking-tighter group-hover:text-blue-500 transition-colors duration-300">{item.title}</h4>
                                <p className="text-white/40 text-base md:text-lg leading-relaxed italic">
                                    "{item.desc}"
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
