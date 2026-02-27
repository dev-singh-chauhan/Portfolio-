"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState, useEffect } from "react";
import Image from "next/image";

export default function Projects() {
    const targetRef = useRef<HTMLDivElement>(null);
    const isInView = useInView(targetRef, { amount: 0.3 });
    const [activeIndex, setActiveIndex] = useState(0);

    const projects = [
        {
            id: 1,
            title: "Personal AI-agent",
            cat: "AI Automation",
            desc: "Intelligent virtual assistant for voice-controlled automation tasks.",
            link: "https://github.com/dev-singh-chauhan",
            img: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 2,
            title: "Credit Card Fraud Detection",
            cat: "Machine Learning",
            desc: "ML model to accurately detect fraudulent transactions using historical data.",
            link: "https://github.com/dev-singh-chauhan",
            img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 3,
            title: "Project-Samarth",
            cat: "AgriTech AI",
            desc: "AI for farming production analysis with voice assistance using Gemini API.",
            link: "https://github.com/dev-singh-chauhan",
            img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 4,
            title: "PharmaMAS",
            cat: "Multi-Agent Systems",
            desc: "CrewAI based pharmaceutical molecule research automation.",
            link: "https://github.com/dev-singh-chauhan",
            img: "https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800"
        },
    ];

    useEffect(() => {
        if (isInView) {
            const interval = setInterval(() => {
                setActiveIndex((prev) => (prev + 1) % (projects.length + 1));
            }, 1000);
            return () => clearInterval(interval);
        }
    }, [isInView, projects.length]);

    // Each step is roughly -410px to -500px depending on card width + gap
    // Using percentage for better responsiveness
    const xOffset = -activeIndex * 20; // 5 items total (Intro + 4 projects), 20% each

    return (
        <section ref={targetRef} className="relative h-[250vh] md:h-[300vh] bg-[#0a0a0a]">
            <div className="sticky top-0 flex h-screen items-center overflow-hidden">
                <motion.div
                    animate={{ x: `${xOffset}%` }}
                    transition={{ type: "spring", stiffness: 50, damping: 20 }}
                    className="flex gap-6 md:gap-12 px-6 md:px-20 lg:px-40"
                >
                    {/* Intro Card */}
                    <div className="flex flex-col justify-center min-w-[300px] md:min-w-[400px]">
                        <h3 className="text-style text-4xl md:text-5xl text-white font-bold tracking-tighter mb-4">Selected Work</h3>
                        <p className="text-white/40 text-base md:text-lg max-w-sm">
                            A selection of my most recent AI and Data Science projects.
                            <span className="block mt-4 text-[10px] md:text-xs uppercase tracking-widest text-blue-500 font-bold">Auto-rolling every second &rarr;</span>
                        </p>
                    </div>

                    {/* Project Cards */}
                    {projects.map((p) => (
                        <ProjectCard project={p} key={p.id} />
                    ))}
                </motion.div>
            </div>
        </section>
    );
}

function ProjectCard({ project }: { project: any }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            className="group relative h-[450px] md:h-[550px] w-[320px] md:w-[450px] flex-shrink-0 bg-white/5 border border-white/10 rounded-2xl md:rounded-3xl overflow-hidden backdrop-blur-md transition-all duration-500 hover:shadow-[0_0_40px_rgba(59,130,246,0.15)]"
        >
            <a href={project.link} target="_blank" rel="noopener noreferrer" className="block h-full">
                <div className="relative h-[60%] md:h-[65%] w-full overflow-hidden">
                    <Image
                        src={project.img}
                        alt={project.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[50%] group-hover:grayscale-0"
                        sizes="(max-width: 768px) 320px, 450px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0a] via-transparent to-transparent opacity-60" />
                </div>

                <div className="p-6 md:p-8 h-[40%] md:h-[35%] flex flex-col justify-between">
                    <div>
                        <p className="text-blue-400 text-[10px] md:text-xs uppercase tracking-[0.2em] mb-1 md:mb-2 font-bold">{project.cat}</p>
                        <h4 className="text-2xl md:text-3xl text-white font-bold leading-tight mb-2 md:mb-4">{project.title}</h4>
                    </div>
                    <p className="text-white/40 text-xs md:text-sm leading-relaxed line-clamp-2 italic">
                        "{project.desc}"
                    </p>
                </div>

                <div className="absolute top-4 right-4 md:top-6 md:right-6 h-10 w-10 md:h-12 md:w-12 rounded-full bg-white/10 border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white transform -rotate-45 text-lg">&rarr;</span>
                </div>
            </a>
        </motion.div>
    );
}
