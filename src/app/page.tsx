import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Achievements from "@/components/Achievements";
import Contact from "@/components/Contact";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-between bg-[#121212]">
            <ScrollyCanvas />
            <Overlay />
            <Skills />
            <Projects />
            <Achievements />
            <Contact />
        </main>
    );
}
