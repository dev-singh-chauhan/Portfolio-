export default function Contact() {
    return (
        <section id="contact" className="relative z-20 bg-[#0a0a0a] py-20 md:py-32 px-6 md:px-10 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 md:gap-20">
                <div className="max-w-2xl">
                    <h3 className="text-[clamp(2.5rem,8vw,6rem)] md:text-8xl text-white font-bold tracking-tighter mb-6 md:mb-8 leading-none uppercase">
                        Get in<br /><span className="text-blue-500 text-[clamp(3.5rem,12vw,9rem)] md:text-[9.5rem]">Touch.</span>
                    </h3>
                    <p className="text-white/40 text-base md:text-xl leading-relaxed font-light">
                        Open to collaborations in AI research, data science projects, and software engineering opportunities.
                    </p>
                </div>

                <div className="flex flex-col gap-8 md:gap-12 mt-6 md:mt-20">
                    <div>
                        <p className="text-white/40 uppercase tracking-[0.3em] text-[10px] md:text-xs mb-4 md:mb-6 font-bold">Contact Details</p>
                        <a href="mailto:devc51290@gmail.com" className="text-2xl md:text-5xl text-white hover:text-blue-500 transition-all duration-300 block mb-3 md:mb-4 font-bold tracking-tighter underline md:no-underline">
                            devc51290@gmail.com
                        </a>
                        <p className="text-xl md:text-2xl text-white/60 font-mono tracking-widest">+91 8700454514</p>
                    </div>

                    <div className="flex gap-8 md:gap-10">
                        <a
                            href="https://github.com/dev-singh-chauhan"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative text-white/60 hover:text-white transition-colors text-xl md:text-2xl font-bold tracking-tighter"
                        >
                            GitHub
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                        </a>
                        <a
                            href="https://www.linkedin.com/in/dev-singh-chauhan-983712272/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group relative text-white/60 hover:text-white transition-colors text-xl md:text-2xl font-bold tracking-tighter"
                        >
                            LinkedIn
                            <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full" />
                        </a>
                    </div>
                </div>
            </div>

            <footer className="max-w-7xl mx-auto mt-32 md:mt-60 pt-10 border-t border-white/5 text-center flex flex-col md:flex-row justify-between text-white/20 text-[10px] md:text-sm uppercase tracking-widest font-bold pb-10 md:pb-20 gap-4">
                <p>&copy; 2026 Dev Singh Chauhan</p>
                <p>Built with AI & Passion</p>
            </footer>
        </section>
    );
}
