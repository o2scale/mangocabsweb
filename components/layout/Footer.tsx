"use client";

import Link from "next/link";
import { Facebook, Instagram, Twitter, Linkedin, Phone, Mail, MapPin } from "lucide-react";

export function Footer() {
    const locations = [
        { type: "Top Cities", cities: ["Trivandrum", "Kochi", "Kozhikode", "Thrissur", "Kollam", "Alappuzha"] },
        { type: "Outstation", cities: ["Munnar", "Varkala", "Kovalam", "Thekkady", "Wayanad", "Kanyakumari"] },
        { type: "Airports", cities: ["Trivandrum Intl", "Cochin Intl", "Calicut Intl", "Kannur Intl"] },
    ];

    return (
        <footer className="bg-slate-900 text-slate-300 pt-16 pb-32 md:pb-8">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand Col */}
                    <div className="space-y-6">
                        <h2 className="text-2xl font-bold text-white">Mango Cabs</h2>
                        <p className="text-sm leading-relaxed max-w-xs">
                            Premium taxi service in Kerala. Reliable, safe, and comfortable rides for local and outstation journeys.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="hover:text-orange-500 transition-colors"><Facebook className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Instagram className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Twitter className="h-5 w-5" /></a>
                            <a href="#" className="hover:text-orange-500 transition-colors"><Linkedin className="h-5 w-5" /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-3 text-sm">
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">About Us</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Our Fleet</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Corporate</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Become a Partner</Link></li>
                            <li><Link href="#" className="hover:text-orange-500 transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm">
                            <li className="flex items-start gap-3">
                                <MapPin className="h-5 w-5 text-orange-500 shrink-0" />
                                <span>Technopark Phase 1, Trivandrum, Kerala 695581</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone className="h-5 w-5 text-orange-500 shrink-0" />
                                <span>+91 999 888 7777</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail className="h-5 w-5 text-orange-500 shrink-0" />
                                <span>support@mangocabs.com</span>
                            </li>
                        </ul>
                    </div>

                    {/* Newsletter / Apps */}
                    <div>
                        <h3 className="text-white font-semibold mb-6">Mobile App</h3>
                        <p className="text-sm mb-6">Download our app for the best booking experience.</p>
                        <div className="space-y-3">
                            <button className="w-full bg-slate-800 hover:bg-slate-700 p-3 rounded-lg flex items-center gap-3 transition-colors border border-slate-700">
                                <div className="bg-white/10 p-2 rounded-full"><div className="h-4 w-4 bg-white" /></div> {/* Placeholder Icon */}
                                <div className="text-left">
                                    <div className="text-[10px] uppercase text-slate-400">Get it on</div>
                                    <div className="text-sm font-bold text-white">Google Play</div>
                                </div>
                            </button>
                            <button className="w-full bg-slate-800 hover:bg-slate-700 p-3 rounded-lg flex items-center gap-3 transition-colors border border-slate-700">
                                <div className="bg-white/10 p-2 rounded-full"><div className="h-4 w-4 bg-white" /></div> {/* Placeholder Icon */}
                                <div className="text-left">
                                    <div className="text-[10px] uppercase text-slate-400">Download on the</div>
                                    <div className="text-sm font-bold text-white">App Store</div>
                                </div>
                            </button>
                        </div>
                    </div>

                </div>

                {/* Directory Structure (SEO) */}
                <div className="border-t border-slate-800 pt-12 pb-8">
                    <h3 className="text-white font-semibold mb-8 text-center">Our Service Network</h3>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-xs">
                        {locations.map((group, idx) => (
                            <div key={idx}>
                                <h4 className="text-orange-500 font-bold mb-4 uppercase tracking-wider">{group.type}</h4>
                                <ul className="space-y-2">
                                    {group.cities.map((city, cIdx) => (
                                        <li key={cIdx}>
                                            <Link href="#" className="text-slate-400 hover:text-white transition-colors">Taxi in {city}</Link>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>&copy; 2025 Mango Cabs. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-white">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white">Terms of Service</Link>
                        <Link href="#" className="hover:text-white">Sitemap</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
