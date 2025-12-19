"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import Image from "next/image";

const TRIP_TYPES = [
    {
        title: "Oneway Trip",
        description: "Travel comfortably in the city with Mango Cabs' sedans and mini vehicles, starting at just ₹14/km. Book anytime, even during rush hours and festivals, with no extra charges.",
        image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop", // Placeholder
        cta: "Book Now",
    },
    {
        title: "Outstation",
        description: "Mango Cabs offers a wide range of cab models, including 4-seater, 7-seater, 14-seater, and 16-seater vehicles. Pick the perfect ride based on your travel needs and convenience.",
        image: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop", // Placeholder
        cta: "Book Now",
    },
    {
        title: "Hourly Rental",
        description: "With Mango Cabs' hourly rentals, you can make multiple stops and wait as needed without any difficulties. You can book rental durations ranging from 1 hour to 12 hours.",
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop", // Placeholder
        cta: "Book Now",
    },
];

export function TripTypes() {
    return (
        <section className="pt-12 pb-24 bg-white">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-16 text-center">Trip Types</h2>

                <Carousel className="w-full max-w-6xl mx-auto">
                    <CarouselContent className="-ml-4 md:-ml-8">
                        {TRIP_TYPES.map((trip, idx) => (
                            <CarouselItem key={idx} className="pl-4 md:pl-8 md:basis-1/2 lg:basis-1/3">
                                <Card className="border-none shadow-none bg-transparent group h-full">
                                    <CardContent className="p-0 flex flex-col h-full">
                                        <div className="relative aspect-[16/9] mb-8 rounded-3xl overflow-hidden shadow-lg">
                                            <Image
                                                src={trip.image}
                                                alt={trip.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                                            />
                                            <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
                                        </div>

                                        <h3 className="text-2xl font-bold text-slate-900 mb-4">{trip.title}</h3>
                                        <p className="text-slate-600 leading-relaxed mb-6 flex-grow">
                                            {trip.description}
                                        </p>

                                        <Button className="w-full md:w-auto bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-full px-8 h-12 text-lg font-semibold shadow-lg shadow-orange-200 transition-all hover:scale-105">
                                            {trip.cta}
                                        </Button>
                                    </CardContent>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="hidden md:block">
                        <CarouselPrevious className="-left-12" />
                        <CarouselNext className="-right-12" />
                    </div>
                </Carousel>
            </div>
        </section>
    );
}
