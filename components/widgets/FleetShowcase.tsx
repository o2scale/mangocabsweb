import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Snowflake } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from "@/components/ui/carousel";

export function FleetShowcase() {
    const fleet = [
        {
            name: "City Hatchback",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
            price: "₹14",
            category: "Hatchback",
            passengers: 4,
            ac: true,
            features: { seats: 4, bags: 1, ac: true },
        },
        {
            name: "Comfort Sedan",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
            price: "₹16",
            category: "Sedan",
            passengers: 4,
            ac: true,
            features: { seats: 4, bags: 2, ac: true },
        },
        {
            name: "Premium SUV",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
            price: "₹20",
            category: "SUV",
            passengers: 6,
            ac: true,
            features: { seats: 6, bags: 4, ac: true },
        },
        {
            name: "Tempo Traveller",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?q=80&w=2070&auto=format&fit=crop",
            price: "₹24",
            category: "Minivan",
            passengers: 12,
            ac: true,
            features: { seats: 12, bags: 8, ac: true },
        },
    ];

    return (
        <section className="py-24 bg-zinc-50 relative overflow-hidden">
            <div className="absolute inset-0 bg-orange-50/50 skew-y-3 transform origin-top-left -z-10" />
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-display font-bold text-slate-900 mb-4">
                        Cab Types for <span className="text-orange-500">Every Traveler</span>
                    </h2>
                    <p className="text-lg text-slate-600">
                        Whether you need a classic taxi, a spacious rental, or a stylish sedan, we have you covered.
                    </p>
                </div>

                <Carousel className="w-full max-w-[1400px] mx-auto md:px-8">
                    <CarouselContent className="-ml-4 md:-ml-6 py-12">
                        {fleet.map((car, index) => (
                            <CarouselItem key={index} className="pl-4 md:pl-6 md:basis-1/2 lg:basis-1/4 xl:basis-1/4">
                                <Card className="h-full border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all duration-500 ease-out rounded-[2rem] overflow-visible group bg-white flex flex-col hover:-translate-y-1">
                                    <CardContent className="p-6 flex-1 flex flex-col items-center">
                                        <div className="text-center w-full mb-4">
                                            <h3 className="text-xl font-bold text-slate-900 group-hover:text-orange-600 transition-colors duration-300">{car.name}</h3>
                                            <p className="text-sm text-slate-500 font-medium">{car.category}</p>
                                        </div>

                                        <div className="relative w-full aspect-[4/3] mb-6 transform group-hover:scale-105 transition-transform duration-500">
                                            <Image
                                                src={car.image}
                                                alt={car.name}
                                                fill
                                                className="object-contain drop-shadow-lg"
                                            />
                                        </div>

                                        <div className="flex items-center gap-3 mb-6 w-full justify-center">
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-xs font-medium text-slate-600">
                                                <Users className="w-3.5 h-3.5 text-orange-500" />
                                                {car.passengers}
                                            </div>
                                            <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-full text-xs font-medium text-slate-600">
                                                <Snowflake className="w-3.5 h-3.5 text-blue-500" />
                                                {car.ac ? 'AC' : 'Non-AC'}
                                            </div>
                                        </div>

                                        <div className="mt-auto w-full pt-4 border-t border-slate-100 flex items-center justify-between">
                                            <div className="text-left">
                                                <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider">Starting at</p>
                                                <p className="text-lg font-bold text-slate-900">
                                                    {car.price}<span className="text-sm text-slate-500 font-normal">/km</span>
                                                </p>
                                            </div>
                                            <Button size="icon" className="rounded-full h-10 w-10 bg-orange-500 hover:bg-orange-600 shadow-md group-hover:shadow-orange-200 transition-all">
                                                <ArrowRight className="h-5 w-5" />
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </CarouselItem>
                        ))}
                    </CarouselContent>
                    <div className="flex justify-center gap-4 mt-12">
                        <CarouselPrevious className="static translate-y-0 h-12 w-12 border-2 border-slate-200 hover:border-orange-500 hover:text-orange-500 bg-transparent" />
                        <CarouselNext className="static translate-y-0 h-12 w-12 border-2 border-slate-200 hover:border-orange-500 hover:text-orange-500 bg-transparent" />
                    </div>
                </Carousel>
            </div>
        </section>
    );
}
