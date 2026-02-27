"use client";

import { useScroll, useMotionValueEvent } from "framer-motion";
import { useEffect, useRef, useState } from "react";

export default function ScrollyCanvas() {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"]
    });

    // Load images
    useEffect(() => {
        const loadedImages: HTMLImageElement[] = [];
        const frameCount = 120;
        let loadedCount = 0;

        for (let i = 0; i < frameCount; i++) {
            const indexStr = i.toString().padStart(3, "0");
            const img = new Image();

            // Set handlers BEFORE src to avoid race conditions
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setIsLoaded(true);
                }
            };
            img.onerror = () => {
                console.error(`Failed to load frame: ${indexStr}`);
                loadedCount++; // Increment anyway to allow progress if some frames missing
                if (loadedCount === frameCount) {
                    setIsLoaded(true);
                }
            };

            img.src = `/sequence/frame_${indexStr}.png`;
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
        <div ref={containerRef} className="h-[400vh] relative">
            <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
                <canvas ref={canvasRef} className="w-full h-full" />
            </div>
        </div>
    );
}
