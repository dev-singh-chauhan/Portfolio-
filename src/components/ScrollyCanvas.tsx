"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollyCanvas() {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll();

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        const frameCount = 120; // Based on file count in public/sequence
        let loadedCount = 0;

        for (let i = 0; i < frameCount; i++) {
            // Filename format: frame_000_delay-0.067s.png
            // We need to match the exact filenames from the directory listing
            // Note: The file list showed frame_000, frame_001, etc.
            // I will assume a consistent naming convention or use a more robust way if needed.
            // For now, I'll construct the name.
            const indexStr = i.toString().padStart(3, "0");
            // The delay part seems consistent in the logs, but it changes slightly (0.066s vs 0.067s).
            // To be safe, I should probably stick to a simpler naming if possible, but I can't rename easily without checking.
            // Actually, looking at the logs: 
            // frame_000_delay-0.067s.png
            // frame_001_delay-0.066s.png
            // It alternates. This is annoying for programmatic loading.
            // STRATEGY: I will rename the files to a simpler sequence in a separate step or just use a wildcard match if I could, but in browser I can't.
            // ALTERNATIVE: I will rename the files in the public directory to frame_000.png, frame_001.png etc using a script *first*.
            // BUT, I am writing this code now. I will assume I will rename them.

            // Wait, I can't rename them inside this file write. 
            // I will write the component assuming they are renamed to `frame_000.png`. 
            // AND I will run a script to rename them immediately after this.

            const img = new Image();
            img.src = `/sequence/frame_${indexStr}.png`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, []);

    // Render loop
    const render = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images[index]) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const img = images[index];

        // Object-fit: cover logic
        const parent = canvas.parentElement;
        if (parent) {
            canvas.width = parent.clientWidth;
            canvas.height = parent.clientHeight;
        }

        const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
        const x = (canvas.width / 2) - (img.width / 2) * scale;
        const y = (canvas.height / 2) - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useMotionValueEvent(scrollYProgress, "change", (latest) => {
        if (!isLoaded || images.length === 0) return;
        // Map 0-1 to 0-(totalFrames-1)
        const frameIndex = Math.min(
            Math.floor(latest * (images.length - 1)),
            images.length - 1
        );
        requestAnimationFrame(() => render(frameIndex));
    });

    // Initial render when loaded
    useEffect(() => {
        if (isLoaded) render(0);
    }, [isLoaded]);

    return (
        <div className="h-[500vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
                <canvas ref={canvasRef} className="w-full h-full" />
                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center text-white/20">
                        Loading Sequence...
                    </div>
                )}
            </div>
        </div>
    );
}
