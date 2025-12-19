"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

const HERO_IMAGES = [
    {
        src: "/images/destinations/varkala.png", // Assuming these exist, will check list_dir output
        alt: "Varkala Cliff Beach"
    },
    {
        src: "/images/destinations/kovalam.png",
        alt: "Kovalam Lighthouse"
    },
    {
        src: "/images/destinations/munnar.png",
        alt: "Munnar Tea Gardens"
    }
];

export function HeroBackgroundSlider() {
    const [currentIndex, setCurrentIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentIndex((prev) => (prev + 1) % HERO_IMAGES.length);
        }, 5000); // 5 second rotation

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Overlay Gradient for readability */}
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-50/90 via-zinc-50/80 to-zinc-50/60 z-10" />

            {HERO_IMAGES.map((image, index) => (
                <div
                    key={image.src}
                    className={cn(
                        "absolute inset-0 transition-opacity duration-1000 ease-in-out",
                        index === currentIndex ? "opacity-100" : "opacity-0"
                    )}
                >
                    <Image
                        src={image.src}
                        alt={image.alt}
                        fill
                        className="object-cover object-center"
                        priority={index === 0}
                    />
                </div>
            ))}
        </div>
    );
}
