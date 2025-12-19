"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { motion, useAnimationFrame, useMotionValue, useTransform, useSpring, PanInfo } from "framer-motion";
import { Dialog, DialogContent, DialogTrigger, DialogTitle, DialogDescription, DialogClose } from "@/components/ui/dialog";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, type CarouselApi } from "@/components/ui/carousel";
import { cn } from "@/lib/utils";
import { X } from "lucide-react";

export interface Testimonial {
    text: string;
    image: string;
    name: string;
    role: string;
}

const TestimonialCard = ({
    data,
    onClick,
    className
}: {
    data: Testimonial;
    onClick: () => void;
    className?: string;
}) => (
    <div
        onClick={onClick}
        className={cn(
            "p-6 rounded-3xl bg-white/60 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-md hover:bg-white/80 transition-all cursor-pointer group select-none relative",
            className
        )}
    >
        <div className="absolute bottom-4 right-4 p-1.5 bg-white rounded-full shadow-sm opacity-80 group-hover:opacity-100 transition-opacity">
            <img
                src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                alt="Google"
                className="w-4 h-4"
            />
        </div>
        <p className="text-slate-700 leading-relaxed mb-6 group-hover:text-slate-900 transition-colors">
            &quot;{data.text}&quot;
        </p>
        <div className="flex items-center gap-3">
            <img
                src={data.image}
                alt={data.name}
                className="h-10 w-10 rounded-full object-cover border border-white/50"
            />
            <div>
                <div className="font-semibold text-slate-900 text-sm">{data.name}</div>
                <div className="text-slate-500 text-xs">{data.role}</div>
            </div>
        </div>
    </div>
);

export const TestimonialsColumn = ({
    testimonials,
    speed = 40, // pixels per second (approx)
    className,
    onCardClick,
    paused = false
}: {
    testimonials: Testimonial[];
    speed?: number;
    className?: string;
    onCardClick: (index: number) => void;
    paused?: boolean;
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const contentRef = useRef<HTMLDivElement>(null);

    const [contentHeight, setContentHeight] = useState(0);

    // Create duplicate items for seamless loop
    // We need enough duplicates to fill the screen + buffer
    // For simplicity, we'll confirm we have 3 sets of items
    const items = [...testimonials, ...testimonials, ...testimonials];

    // Motion Value for Y position
    const y = useMotionValue(0);

    const [isHovered, setIsHovered] = useState(false);
    const touchStart = useRef<number>(0);

    useEffect(() => {
        if (contentRef.current) {
            // The content height is 1/3 of the total rendered height (since we tripled it)
            // Actually, for seamless looping of ONE set, we need to know the height of ONE set.
            // But layout measurement can be tricky.
            // Easier strategy: Measure total height of rendered items, and loop when we hit 1/3.
            setContentHeight(contentRef.current.offsetHeight / 3);
        }
    }, [items]);

    useAnimationFrame((t, delta) => {
        if (isHovered || paused) return;

        // Calculate move distance based on time delta (ms)
        // speed is px/second. delta is ms.
        const moveBy = (speed * delta) / 1000;

        // Move up (negative Y)
        let newY = y.get() - moveBy;

        // wrap logic
        // If we've scrolled past the first set (negative value < -contentHeight)
        // reset to 0 (effectively jumping back to start of 2nd set which is identical to 1st)
        // Wait, if we render Set1, Set2, Set3.
        // Start at 0.
        // Scroll up to -H. Visual is at Set2.
        // Jump to 0 (Set1). Visual is identical.
        if (contentHeight > 0 && newY <= -contentHeight) {
            newY += contentHeight;
        }
        // If we scroll down past 0 (positive value)
        // jump to -H (end of Set1, start of Set2)
        else if (contentHeight > 0 && newY > 0) {
            newY -= contentHeight;
        }

        y.set(newY);
    });

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const updateY = (deltaY: number) => {
            let newY = y.get() - deltaY;
            if (contentHeight > 0) {
                if (newY <= -contentHeight) newY += contentHeight;
                if (newY > 0) newY -= contentHeight;
            }
            y.set(newY);
        };

        const onWheel = (e: WheelEvent) => {
            if (paused) return;
            e.preventDefault(); // Stop page scroll
            updateY(e.deltaY);
        };

        const onTouchStart = (e: TouchEvent) => {
            if (paused) return;
            touchStart.current = e.touches[0].clientY;
        };

        const onTouchMove = (e: TouchEvent) => {
            if (paused) return;
            if (e.cancelable) e.preventDefault(); // Stop page scroll
            const deltaY = touchStart.current - e.touches[0].clientY;
            touchStart.current = e.touches[0].clientY; // Update touchStart for next move
            updateY(deltaY);
        };

        container.addEventListener("wheel", onWheel, { passive: false });
        container.addEventListener("touchstart", onTouchStart, { passive: true });
        container.addEventListener("touchmove", onTouchMove, { passive: false });

        return () => {
            container.removeEventListener("wheel", onWheel);
            container.removeEventListener("touchstart", onTouchStart);
            container.removeEventListener("touchmove", onTouchMove);
        };
    }, [contentHeight, paused, y]);

    return (
        <div
            ref={containerRef}
            className={cn("h-full overflow-hidden relative touch-none", className)}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <motion.div
                ref={contentRef}
                style={{ y }}
                className="flex flex-col gap-6"
            >
                {items.map((t, i) => (
                    <TestimonialCard
                        key={`${i}-${t.name}`}
                        data={t}
                        onClick={() => onCardClick(i % testimonials.length)} // pass original index
                    />
                ))}
            </motion.div>
        </div>
    );
};


export const Testimonials = () => {
    const testimonials = [
        {
            text: "The service was impeccable. Driver arrived 10 minutes early and the car was spotless. Highly recommended for airport transfers.",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=faces",
            name: "Sarah Jenkins",
            role: "Business Traveler",
        },
        {
            text: "Booked a round trip to Varkala. The pricing was transparent and the driver was very knowledgeable about the local routes.",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=faces",
            name: "David Chen",
            role: "Tourist",
        },
        {
            text: "Best taxi service in Trivandrum. I use them for my daily commute to Technopark. Reliable and safe.",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=faces",
            name: "Anita Nair",
            role: "IT Professional",
        },
        {
            text: "Excellent wedding car service. The vintage car was in pristine condition and added a special touch to our big day.",
            image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=faces",
            name: "Rahul & Priya",
            role: "Newlyweds",
        },
        {
            text: "User-friendly website and quick booking process. Received the driver details via SMS instantly.",
            image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=faces",
            name: "Emily Wilson",
            role: "Digital Nomad",
        },
        {
            text: "Very professional drivers. I felt safe traveling alone at night. The GPS tracking feature is a great plus.",
            image: "https://images.unsplash.com/photo-1554151228-14d9def659ca?w=150&h=150&fit=crop&crop=faces",
            name: "Lakshmi Menon",
            role: "Doctor",
        },
        {
            text: "Affordable rates compared to other apps. No surge pricing madness during peak hours.",
            image: "https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?w=150&h=150&fit=crop&crop=faces",
            name: "Arjun Pillai",
            role: "Student",
        },
        {
            text: "The monthly rental package is a lifesaver for my family visits. Flexible and cost-effective.",
            image: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=150&h=150&fit=crop&crop=faces",
            name: "Thomas George",
            role: "Retired Officer",
        },
        {
            text: "Prompt support team. Had a minor issue with a billing discrepancy and they resolved it within minutes.",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=faces",
            name: "Sofia Rodriguez",
            role: "Expat",
        },
    ];

    const col1 = testimonials.slice(0, 3);
    const col2 = testimonials.slice(3, 6);
    const col3 = testimonials.slice(6, 9);

    // Popup Viewer State
    const [selectedInx, setSelectedInx] = useState<number | null>(null);
    const [api, setApi] = useState<CarouselApi>();

    // Sync Carousel with Selection
    useEffect(() => {
        if (!api) return;
        if (selectedInx !== null) {
            api.scrollTo(selectedInx);
        }
    }, [selectedInx, api]);

    return (
        <section className="py-20 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">What our Users Say</h2>
                    <p className="text-slate-600">Join thousands of satisfied travelers who trust Mango Cabs for their journey.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[600px] overflow-hidden masked-fade">
                    <TestimonialsColumn
                        testimonials={col1}
                        speed={30}
                        onCardClick={(i) => setSelectedInx(i)}
                        paused={selectedInx !== null}
                    />
                    <TestimonialsColumn
                        testimonials={col2}
                        speed={45}
                        className="hidden md:block"
                        onCardClick={(i) => setSelectedInx(i + 3)} // Offset index
                        paused={selectedInx !== null}
                    />
                    <TestimonialsColumn
                        testimonials={col3}
                        speed={35}
                        className="hidden lg:block"
                        onCardClick={(i) => setSelectedInx(i + 6)} // Offset index
                        paused={selectedInx !== null}
                    />
                </div>

                {/* Popup Viewer */}
                <Dialog open={selectedInx !== null} onOpenChange={(open) => !open && setSelectedInx(null)}>
                    <DialogContent className="max-w-4xl w-full bg-transparent border-none shadow-none text-white p-0 sm:rounded-none flex items-center justify-center pointer-events-none [&>button]:hidden">
                        <DialogTitle className="sr-only">Testimonials View</DialogTitle>
                        <div className="relative w-full max-w-2xl mx-auto pointer-events-auto px-4 md:px-0">
                            <Carousel setApi={setApi} className="w-full">
                                <CarouselContent className="-ml-0">
                                    {testimonials.map((t, index) => (
                                        <CarouselItem key={index} className="pl-0 basis-full">
                                            <div className="bg-white rounded-3xl p-8 md:p-14 text-center mx-auto shadow-2xl relative overflow-hidden select-none">
                                                {/* Google Icon Badge */}
                                                <div className="absolute bottom-6 right-6 p-2 bg-white rounded-full shadow-md z-10">
                                                    <img
                                                        src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg"
                                                        alt="Google Review"
                                                        className="w-5 h-5"
                                                    />
                                                </div>

                                                {/* Close Button Inside Card */}
                                                <button
                                                    onClick={() => setSelectedInx(null)}
                                                    className="absolute top-4 right-4 p-2 bg-slate-100 hover:bg-slate-200 rounded-full transition-colors z-50 text-slate-500 hover:text-slate-900"
                                                    aria-label="Close"
                                                >
                                                    <X className="h-5 w-5" />
                                                </button>

                                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-amber-500" />
                                                <div className="mb-6">
                                                    <img
                                                        src={t.image}
                                                        alt={t.name}
                                                        className="w-20 h-20 md:w-24 md:h-24 rounded-full mx-auto object-cover border-4 border-orange-100 shadow-xl"
                                                    />
                                                </div>
                                                <blockquote className="text-lg md:text-xl font-medium text-slate-800 leading-relaxed italic mb-6">
                                                    &quot;{t.text}&quot;
                                                </blockquote>
                                                <div>
                                                    <cite className="not-italic font-bold text-slate-900 text-lg block">{t.name}</cite>
                                                    <span className="text-orange-500 font-medium text-sm">{t.role}</span>
                                                </div>
                                            </div>
                                        </CarouselItem>
                                    ))}
                                </CarouselContent>
                                {/* Arrows outside the card, centered vertically */}
                                <CarouselPrevious className="flex -left-4 md:-left-16 bg-white/10 hover:bg-white/20 border-transparent text-white hover:text-white hover:border-white/50 h-12 w-12" />
                                <CarouselNext className="flex -right-4 md:-right-16 bg-white/10 hover:bg-white/20 border-transparent text-white hover:text-white hover:border-white/50 h-12 w-12" />
                            </Carousel>
                        </div>
                    </DialogContent>
                </Dialog>
            </div>

            <style jsx global>{`
        .masked-fade {
            mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent);
        }
      `}</style>
        </section>
    );
};
