"use client";

import { MapPin } from "lucide-react";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

const LOCATIONS = [
    { name: "Trivandrum", top: "85%", left: "45%", type: "Hub" },
    { name: "Kovalam", top: "90%", left: "48%", type: "Tour" },
    { name: "Varkala", top: "75%", left: "40%", type: "Tour" },
    { name: "Kollam", top: "68%", left: "38%", type: "City" },
    { name: "Alleppey", top: "55%", left: "35%", type: "Tour" },
    { name: "Kochi", top: "45%", left: "32%", type: "Hub" },
    { name: "Munnar", top: "35%", left: "55%", type: "Tour" },
];

export function KeralaMapWidget() {
    return (
        <section className="py-24 bg-zinc-50 overflow-hidden">
            <div className="container mx-auto px-4 flex flex-col lg:flex-row items-center gap-16">

                {/* Text Content */}
                <div className="flex-1 space-y-8 text-center lg:text-left">
                    <h2 className="text-4xl md:text-5xl font-display font-bold text-slate-900 leading-tight">
                        Our Serviceable <span className="text-orange-500">Locations</span> <br /> in Kerala.
                    </h2>
                    <p className="text-lg text-slate-600 max-w-lg mx-auto lg:mx-0">
                        From the capital city of Trivandrum to the misty hills of Munnar, Mango Cabs connects you to every corner of God's Own Country.
                    </p>

                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto lg:mx-0">
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-orange-500" />
                            <span className="font-semibold text-slate-800">Trivandrum</span>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-orange-500" />
                            <span className="font-semibold text-slate-800">Cochin</span>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-orange-500" />
                            <span className="font-semibold text-slate-800">Munnar</span>
                        </div>
                        <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 flex items-center gap-3">
                            <div className="h-2 w-2 rounded-full bg-orange-500" />
                            <span className="font-semibold text-slate-800">Alleppey</span>
                        </div>
                    </div>
                </div>

                {/* Map Visualization */}
                <div className="flex-1 w-full relative h-[500px] bg-white rounded-[3rem] shadow-2xl p-8 border-4 border-white">
                    <div className="absolute inset-0 bg-blue-50/50 rounded-[3rem]" />

                    {/* Abstract Map Shape (Placeholder for actual SVG) */}
                    <div className="relative w-full h-full opacity-20">
                        <svg viewBox="0 0 200 400" className="w-full h-full drop-shadow-xl" preserveAspectRatio="xMidYMid meet">
                            <path d="M80,20 Q120,50 140,100 T100,200 T60,300 T80,380" fill="none" stroke="#fbbf24" strokeWidth="150" strokeLinecap="round" />
                        </svg>
                    </div>

                    {/* Interactive Pins */}
                    <TooltipProvider>
                        {LOCATIONS.map((loc, idx) => (
                            <div
                                key={idx}
                                className="absolute cursor-pointer group"
                                style={{ top: loc.top, left: loc.left }}
                            >
                                <Tooltip>
                                    <TooltipTrigger asChild>
                                        <div className="relative">
                                            <div className="absolute -inset-4 bg-orange-500/20 rounded-full animate-ping opacity-0 group-hover:opacity-100 transition-opacity" />
                                            <div className="bg-white p-2 rounded-full shadow-lg border-2 border-orange-500 transform transition-transform group-hover:scale-110 relative z-10">
                                                <MapPin className="h-5 w-5 text-orange-600 fill-orange-600" />
                                            </div>
                                        </div>
                                    </TooltipTrigger>
                                    <TooltipContent side="top">
                                        <p className="font-bold">{loc.name}</p>
                                        <p className="text-xs text-slate-500">{loc.type}</p>
                                    </TooltipContent>
                                </Tooltip>
                            </div>
                        ))}
                    </TooltipProvider>

                </div>
            </div>
        </section>
    );
}
