"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Car, UserPlus } from "lucide-react";

export function JoinPartner() {
    return (
        <section className="py-24 bg-white">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900">Partner with Mango Cabs</h2>
                    <p className="text-slate-600 mt-4 text-lg">Earn more with flexibility and reliability.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
                    {/* Driver Card */}
                    <div className="group relative bg-orange-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow border border-orange-100">
                        <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 transform group-hover:rotate-12 transition-transform">
                            <Car className="h-48 w-48 text-orange-600" />
                        </div>
                        <div className="p-10 relative z-10">
                            <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-orange-600">
                                <Car className="h-7 w-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Attach Your Taxi</h3>
                            <p className="text-slate-700 mb-8 leading-relaxed">
                                Own a car? Attach it with Mango Cabs and start earning. Flexible timings, daily payments, and 24/7 support for our driver partners.
                            </p>
                            <Button className="bg-slate-900 text-white rounded-full px-8 hover:bg-slate-800">
                                Become a Partner
                            </Button>
                        </div>
                    </div>

                    {/* Franchise Card */}
                    <div className="group relative bg-blue-50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow border border-blue-100">
                        <div className="absolute top-0 right-0 p-8 opacity-10 scale-150 transform group-hover:-rotate-12 transition-transform">
                            <UserPlus className="h-48 w-48 text-blue-600" />
                        </div>
                        <div className="p-10 relative z-10">
                            <div className="bg-white w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm mb-6 text-blue-600">
                                <UserPlus className="h-7 w-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-4">Corporate Tie-up</h3>
                            <p className="text-slate-700 mb-8 leading-relaxed">
                                Looking for reliable transportation for your business? Partner with us for exclusive corporate rates and priority booking services.
                            </p>
                            <Button className="bg-primary hover:bg-primary/90 text-white rounded-full px-8">
                                Contact Corporate
                            </Button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
