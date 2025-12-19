"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Building2, ArrowRight } from "lucide-react";

export function CorporateBanner() {
    return (
        <section className="py-24 bg-white overflow-hidden relative">
            <div className="container mx-auto px-4">
                <div className="bg-slate-900 rounded-3xl p-8 md:p-16 relative overflow-hidden text-white flex flex-col md:flex-row items-center gap-12">

                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10 pointer-events-none">
                        <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                            <path d="M0 0 L100 100 L100 0 Z" fill="white" />
                        </svg>
                    </div>

                    <div className="relative z-10 flex-1 space-y-6">
                        <div className="inline-flex items-center gap-2 bg-orange-500/20 text-orange-400 px-4 py-1.5 rounded-full text-sm font-semibold uppercase tracking-wider">
                            <Building2 className="h-4 w-4" />
                            For Business
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold font-display leading-tight">
                            Corporate Cab Services <br className="hidden md:block" /> for <span className="text-orange-500">Smooth Business Travel</span>.
                        </h2>
                        <p className="text-slate-300 text-lg max-w-xl leading-relaxed">
                            Streamline your company's transportation with our reliable, safe, and efficient corporate taxi solutions. Monthly billing, priority booking, and premium fleet.
                        </p>
                        <Button className="bg-white text-slate-900 hover:bg-slate-200 rounded-full px-8 h-12 text-base font-semibold transition-transform hover:scale-105">
                            Connect with Us <ArrowRight className="ml-2 h-5 w-5" />
                        </Button>
                    </div>

                    <div className="relative z-10 flex-1 w-full max-w-md md:max-w-xl aspect-[4/3] md:aspect-auto md:h-[400px]">
                        <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border-4 border-slate-800 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                            <Image
                                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?q=80&w=2000&auto=format&fit=crop"
                                alt="Corporate Meeting"
                                fill
                                className="object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                            <div className="absolute bottom-6 left-6 right-6">
                                <div className="flex items-center gap-4">
                                    <div className="text-center">
                                        <span className="block text-2xl font-bold text-white">50+</span>
                                        <span className="text-xs text-slate-300 uppercase">Clients</span>
                                    </div>
                                    <div className="h-8 w-px bg-white/20" />
                                    <div className="text-center">
                                        <span className="block text-2xl font-bold text-white">100%</span>
                                        <span className="text-xs text-slate-300 uppercase">Reliable</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
