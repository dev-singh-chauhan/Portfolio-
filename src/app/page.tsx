import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="min-h-screen bg-[#121212] overflow-x-hidden">
            <ScrollyCanvas />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
        </main>
    );
}
