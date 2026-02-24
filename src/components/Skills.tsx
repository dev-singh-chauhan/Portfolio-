"use client";

import { motion } from "framer-motion";

export default function Skills() {
    const skillGroups = [
        {
            title: "Programming & Data",
            skills: ["Python (NumPy, Pandas, Matplotlib, Scikit-learn)", "SQL (MySQL)", "Git & GitHub"]
        },
        {
            title: "AI & Machine Learning",
            skills: ["Machine Learning", "Deep Learning", "Data Science"]
        },
        {
            title: "Advanced AI (In Progress)",
            skills: ["Gen-AI", "LLM", "RAG", "NLP"]
        }
    ];

    return (
        <section id="skills" className="relative z-20 bg-[#0a0a0a] py-20 md:py-32 px-6 md:px-10 overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-16 gap-6 md:gap-10"
                >
                    <h3 className="text-4xl md:text-6xl text-white font-bold tracking-tighter leading-none">
                        Technical<br /><span className="text-white/20">Competency</span>
                    </h3>
                    <p className="text-white/40 text-base md:text-lg max-w-sm text-left md:text-right leading-relaxed">
                        Synthesizing complex data into actionable artificial intelligence solutions.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-16 border-t border-white/5 pt-12 md:pt-16">
                    {skillGroups.map((group, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: i * 0.2 }}
                            className="flex flex-col gap-6 md:gap-10"
                        >
                            <div className="flex items-center gap-3 md:gap-4">
                                <span className="h-1.5 w-1.5 md:h-2 md:w-2 rounded-full bg-blue-500" />
                                <h4 className="text-blue-500 text-xs md:text-sm font-bold uppercase tracking-[0.3em]">{group.title}</h4>
                            </div>
                            <ul className="flex flex-col gap-4 md:gap-6">
                                {group.skills.map((skill, j) => (
                                    <li key={j} className="text-white text-xl md:text-3xl font-light tracking-tight group">
                                        <span className="opacity-40 group-hover:opacity-100 transition-opacity duration-300 mr-2 md:mr-4">/</span>
                                        {skill}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
