"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, MessageCircle, Search } from "lucide-react";

const SLIDES = [
    {
        id: 1,
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
        title: "Safe & Reliable Rides",
        subtitle: "Experience the comfort of Mango Cabs",
    },
    {
        id: 2,
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
        title: "Outstation Specialists",
        subtitle: "Explore Kerala with our expert drivers",
    },
    {
        id: 3,
        image: "https://images.unsplash.com/photo-1503376763036-066120622c74?q=80&w=2070&auto=format&fit=crop",
        title: "Luxury Fleet",
        subtitle: "Premium cars for your special occasions",
    },
    {
        id: 4,
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=2070&auto=format&fit=crop",
        title: "Airport Transfers",
        subtitle: "On-time pickups, every time",
    },
    {
        id: 5,
        image: "https://images.unsplash.com/photo-1511527661048-7fe73d85e9a4?q=80&w=2000&auto=format&fit=crop",
        title: "Wedding Packages",
        subtitle: "Make your big day memorable",
    },
];

export const HeroSlider = () => {
    const [current, setCurrent] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrent((prev) => (prev + 1) % SLIDES.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative h-[85vh] w-full overflow-hidden bg-slate-900">
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={current}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="absolute inset-0"
                >
                    {/* Gradient Overlay */}
                    <div className="absolute inset-0 bg-black/40 z-10" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20 z-10" />

                    <img
                        src={SLIDES[current].image}
                        alt={SLIDES[current].title}
                        className="h-full w-full object-cover object-center"
                    />

                </motion.div>
            </AnimatePresence>

            <div className="absolute inset-0 z-20 flex flex-col items-start justify-center text-left px-8 md:px-16 pt-20">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={current}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }} // Changed exit to y: -30 for consistency
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="max-w-2xl lg:max-w-[50%]"
                    >
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 drop-shadow-lg tracking-tight leading-tight">
                            {SLIDES[current].title}
                        </h1>
                        <p className="text-lg md:text-2xl text-slate-100 mb-10 max-w-xl drop-shadow-md font-light leading-relaxed">
                            {SLIDES[current].subtitle}
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mt-8">
                            <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white rounded-full px-8 h-12 text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                                <Phone className="mr-2 h-5 w-5" /> Call Now
                            </Button>
                            <Button size="lg" className="bg-[#25D366] hover:bg-[#128C7E] text-white rounded-full px-8 h-12 text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105">
                                <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
                            </Button>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Indicators */}
            <div className="absolute bottom-32 left-0 right-0 z-30 flex justify-center gap-3">
                {SLIDES.map((_, idx) => (
                    <button
                        key={idx}
                        onClick={() => setCurrent(idx)}
                        className={`transition-all duration-300 rounded-full ${current === idx
                            ? "w-10 h-2 bg-orange-500"
                            : "w-2 h-2 bg-white/50 hover:bg-white"
                            }`}
                        aria-label={`Go to slide ${idx + 1}`}
                    />
                ))}
            </div>
        </div>
    );
};
