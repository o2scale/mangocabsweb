"use client";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { VehicleResultCard } from "@/components/widgets/VehicleResultCard";
import { BookingDrawer } from "@/components/widgets/BookingDrawer";
import { Edit2, Map, Clock } from "lucide-react";
import Link from "next/link";
import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";

// Mock Data
const VEHICLES = [
    {
        id: "hatchback",
        name: "City Hatchback",
        image: "/images/cars/hatchback.png",
        price: "₹1,450",
        baseFareDisplay: "₹1,450",
        specs: { seats: 4, bags: 1, ac: true },
        recommended: false,
    },
    {
        id: "sedan",
        name: "Comfort Sedan",
        image: "/images/cars/sedan.png",
        price: "₹1,800",
        baseFareDisplay: "₹1,800",
        specs: { seats: 4, bags: 2, ac: true },
        recommended: true,
    },
    {
        id: "innova",
        name: "Premium SUV",
        image: "/images/cars/innova.png",
        price: "₹2,500",
        baseFareDisplay: "₹2,500",
        specs: { seats: 6, bags: 4, ac: true },
        recommended: false,
    },
];

const SEO_LINKS = [
    "Taxi TVM to Varkala", "Taxi TVM to Kovalam", "Taxi TVM to Kanyakumari",
    "Trivandrum Airport Taxi", "Technopark Cab Service", "Railway Station Taxi",
    "Outstation Taxi Kerala", "Sabarimala Taxi Service", "Alleppey Houseboat Taxi"
];

function SearchResultsContent() {
    const [selectedCar, setSelectedCar] = useState<typeof VEHICLES[0] | null>(null);
    const searchParams = useSearchParams();

    // Get data from URL or fallback to defaults
    const route = {
        from: searchParams.get("from") || "Trivandrum",
        to: searchParams.get("to") || "Varkala",
        distance: "45 km",
        time: "1 Hr 30 Mins",
        date: searchParams.get("date") || "Today"
    };

    return (
        <div className="flex flex-col min-h-screen bg-muted/10 pb-20">
            {/* Trip Summary Bar - Sticky (V3: White) */}
            <div className="sticky top-0 z-40 bg-white border-b border-zinc-200">
                <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex flex-col md:flex-row md:items-center md:gap-6">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-lg max-w-[200px] md:max-w-none truncate text-slate-900">
                                {route.from} <span className="text-slate-400 mx-1">&rarr;</span> {route.to}
                            </span>
                        </div>

                        <Button variant="ghost" size="sm" className="h-8 text-orange-600 hover:text-orange-700 hover:bg-orange-50 font-medium" asChild>
                            <Link href="/">
                                Edit Search
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>

            {/* Vehicle List */}
            <main className="container mx-auto px-4 py-6 space-y-4 flex-1">
                {VEHICLES.map((vehicle) => (
                    <VehicleResultCard
                        key={vehicle.id}
                        vehicle={vehicle}
                        onBook={() => setSelectedCar(vehicle)}
                    />
                ))}
            </main>

            {/* SEO Footer Matrix */}
            <section className="mt-8 py-8 border-t bg-muted/30">
                <div className="container px-4">
                    <h3 className="text-sm font-semibold mb-4 text-muted-foreground">Popular Routes</h3>
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        {SEO_LINKS.map((link, idx) => (
                            <Link key={idx} href="#" className="text-xs text-primary hover:underline">
                                {link}
                            </Link>
                        ))}
                    </div>
                </div>
            </section>

            <BookingDrawer
                open={!!selectedCar}
                onOpenChange={(open) => !open && setSelectedCar(null)}
                vehicle={selectedCar}
                route={{ from: route.from, to: route.to }}
            />
        </div >
    );
}

export default function SearchResultsPage() {
    return (
        <Suspense fallback={<div className="p-10 text-center">Loading search results...</div>}>
            <SearchResultsContent />
        </Suspense>
    );
}
