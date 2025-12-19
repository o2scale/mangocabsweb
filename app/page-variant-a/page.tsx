
import { HeroBackgroundSlider } from "@/components/widgets/HeroBackgroundSlider";
import { SmartQuoteWidget } from "@/components/widgets/SmartQuoteWidget";
import { FleetShowcase } from "@/components/widgets/FleetShowcase";
import { Dock, DockIcon, DockItem, DockLabel } from "@/components/blocks/dock";
import { Home, Car, Map, User, MessageCircle, Plane, Briefcase, Calendar } from "lucide-react";

export default function PageVariantA() {
    return (
        <div className="flex flex-col min-h-screen bg-zinc-50 pb-32">
            {/* Full Height Hero */}
            <section className="relative w-full h-[100dvh] overflow-hidden flex items-center justify-center">
                <HeroBackgroundSlider />

                <div className="container mx-auto px-4 relative z-10 flex flex-col items-center justify-center h-full space-y-8">
                    <div className="text-center space-y-2 text-white drop-shadow-md">
                        <h1 className="text-4xl md:text-6xl font-display font-bold tracking-tight">
                            Mango Cabs OS
                        </h1>
                        <p className="text-lg md:text-xl font-medium opacity-90">
                            The smartest way to travel in Trivandrum.
                        </p>
                    </div>

                    <div className="w-full max-w-md bg-white/10 backdrop-blur-md p-2 rounded-[2rem] shadow-2xl border border-white/20">
                        <SmartQuoteWidget />
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-white/80 z-20">
                    <span className="text-sm font-medium">Scroll to explore</span>
                </div>
            </section>

            {/* Services Grid */}
            <section className="py-12 px-4 container mx-auto">
                <h2 className="text-2xl font-bold mb-6 text-slate-900">Our Services</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {[
                        { title: "Airport Pickup", icon: Plane, bg: "bg-blue-100", color: "text-blue-600" },
                        { title: "City Rides", icon: Car, bg: "bg-orange-100", color: "text-orange-600" },
                        { title: "Outstation", icon: Map, bg: "bg-green-100", color: "text-green-600" },
                        { title: "Rentals", icon: Calendar, bg: "bg-purple-100", color: "text-purple-600" },
                    ].map((service, idx) => (
                        <div key={idx} className="flex flex-col items-center justify-center p-6 bg-white rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow cursor-pointer group">
                            <div className={`p-4 rounded-full ${service.bg} mb-3 group-hover:scale-110 transition-transform`}>
                                <service.icon className={`w-6 h-6 ${service.color}`} />
                            </div>
                            <span className="font-semibold text-slate-700 text-sm">{service.title}</span>
                        </div>
                    ))}
                </div>
            </section>

            {/* Fleet Showcase */}
            <FleetShowcase />

            {/* Dock Navigation */}
            <div className="fixed bottom-4 left-0 right-0 z-50 flex justify-center pointer-events-none">
                <div className="pointer-events-auto">
                    <Dock className="bg-white/80 backdrop-blur-xl border border-white/20 shadow-2xl">
                        <DockItem>
                            <DockLabel>Home</DockLabel>
                            <DockIcon>
                                <Home className="h-6 w-6 text-neutral-600 dark:text-neutral-300" />
                            </DockIcon>
                        </DockItem>
                        <DockItem>
                            <DockLabel>Book</DockLabel>
                            <DockIcon>
                                <Car className="h-6 w-6 text-neutral-600 dark:text-neutral-300" />
                            </DockIcon>
                        </DockItem>
                        <DockItem>
                            <DockLabel>Trips</DockLabel>
                            <DockIcon>
                                <Map className="h-6 w-6 text-neutral-600 dark:text-neutral-300" />
                            </DockIcon>
                        </DockItem>
                        <DockItem>
                            <DockLabel>Profile</DockLabel>
                            <DockIcon>
                                <User className="h-6 w-6 text-neutral-600 dark:text-neutral-300" />
                            </DockIcon>
                        </DockItem>
                        <DockItem>
                            <DockLabel>Support</DockLabel>
                            <DockIcon>
                                <MessageCircle className="h-6 w-6 text-neutral-600 dark:text-neutral-300" />
                            </DockIcon>
                        </DockItem>
                    </Dock>
                </div>
            </div>
        </div>
    );
}
