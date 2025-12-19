"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// Placeholder logos - in a real app these would be actual client logos
const BRANDS = [
    { name: "TechCorp", logo: "https://via.placeholder.com/150x50?text=TechCorp" },
    { name: "Innovate", logo: "https://via.placeholder.com/150x50?text=Innovate" },
    { name: "GlobalSol", logo: "https://via.placeholder.com/150x50?text=GlobalSol" },
    { name: "Alpha", logo: "https://via.placeholder.com/150x50?text=Alpha" },
    { name: "BetaInc", logo: "https://via.placeholder.com/150x50?text=BetaInc" },
    { name: "GammaLtd", logo: "https://via.placeholder.com/150x50?text=GammaLtd" },
];

// Duplicate for seamless loop
const MARQUEE_ITEMS = [...BRANDS, ...BRANDS, ...BRANDS, ...BRANDS];

export function BrandMarquee() {
    return (
        <section className="py-16 bg-white border-y border-slate-100 overflow-hidden">
            <div className="container mx-auto px-4 mb-10 text-center">
                <h3 className="text-lg font-semibold text-slate-500 uppercase tracking-widest">Trusted By Leading Companies</h3>
            </div>

            <div className="relative w-full flex overflow-hidden mask-gradient-x">
                <div className="absolute top-0 left-0 w-32 h-full bg-gradient-to-r from-white to-transparent z-10" />
                <div className="absolute top-0 right-0 w-32 h-full bg-gradient-to-l from-white to-transparent z-10" />

                <motion.div
                    className="flex items-center gap-16 pr-16"
                    animate={{ x: [0, -1000] }} // Adjust value based on width
                    transition={{
                        repeat: Infinity,
                        ease: "linear",
                        duration: 20
                    }}
                >
                    {MARQUEE_ITEMS.map((brand, idx) => (
                        <div key={idx} className="relative w-32 h-12 grayscale hover:grayscale-0 transition-all opacity-50 hover:opacity-100 shrink-0 cursor-pointer">
                            {/* Replace with actual logos */}
                            <div className="w-full h-full flex items-center justify-center font-bold text-xl text-slate-400 border-2 border-dashed border-slate-200 rounded-lg">
                                {brand.name}
                            </div>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
