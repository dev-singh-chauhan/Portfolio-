import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import Overlay from '@/components/Overlay';

const outfit = Outfit({ subsets: ["latin"] });

export const metadata: Metadata = {
    title: "Dev Singh Chauhan | Portfolio",
    description: "AI & Data Science Specialist",
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="en">
            <body className={`${outfit.className} bg-black text-white`}>
                <Overlay />
                {children}
            </body>
        </html>
    );
}
