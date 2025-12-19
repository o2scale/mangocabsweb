"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Info, User, Music, Sparkles, Award } from "lucide-react";
import Image from "next/image";

interface VehicleProps {
    id: string;
    name: string;
    image: string;
    price: string;
    baseFareDisplay: string;
    specs: {
        seats: number;
        bags: number;
        ac: boolean;
    };
    recommended?: boolean;
}

export function VehicleResultCard({ vehicle, onBook }: { vehicle: VehicleProps; onBook: () => void }) {
    return (
        <Card className={`overflow-hidden border transition-all duration-200 hover:shadow-lg ${vehicle.recommended ? 'border-primary/50 shadow-md ring-1 ring-primary/20' : 'border-border'}`}>
            <CardContent className="p-0">
                <div className="grid grid-cols-1 md:grid-cols-[200px_1fr_200px] gap-4">

                    {/* Left: Image Section */}
                    <div className="bg-muted/10 p-4 flex items-center justify-center relative min-h-[160px] md:min-h-0">
                        {vehicle.recommended && (
                            <div className="absolute top-2 left-2 z-10">
                                <Badge className="bg-yellow-500 hover:bg-yellow-600 text-black border-0 font-bold text-[10px] flex items-center gap-1">
                                    <Award className="h-3 w-3" /> Top Rated
                                </Badge>
                            </div>
                        )}
                        <Badge className="absolute top-2 right-2 md:left-2 md:top-8 bg-green-600 hover:bg-green-700 text-white border-0 text-[10px] flex items-center gap-1">
                            <Sparkles className="h-3 w-3" /> Clean
                        </Badge>

                        <div className="relative w-full h-32 md:h-full max-h-[140px]">
                            <Image
                                src={vehicle.image}
                                alt={vehicle.name}
                                fill
                                className="object-contain hover:scale-110 transition-transform duration-500"
                            />
                        </div>
                    </div>

                    {/* Middle: Details Section */}
                    <div className="p-4 flex flex-col justify-center space-y-3">
                        <div>
                            <h3 className="text-xl font-bold text-foreground">{vehicle.name}</h3>
                            <p className="text-xs text-muted-foreground flex items-center gap-1">
                                <Info className="h-3 w-3" /> Includes 80km package
                            </p>
                        </div>

                        {/* Feature Grid */}
                        <div className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-zinc-600">
                            <div className="flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-700 p-1 rounded"><User className="h-3.5 w-3.5" /></span>
                                <span className="text-xs font-medium">{vehicle.specs.seats} Seats</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-700 p-1 rounded"><Music className="h-3.5 w-3.5" /></span>
                                <span className="text-xs font-medium">Music System</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-700 p-1 rounded"><span className="font-bold text-[10px]">AC</span></span>
                                <span className="text-xs font-medium">AC Available</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-700 p-1 rounded"><User className="h-3.5 w-3.5" /></span>
                                <span className="text-xs font-medium">English Driver</span>
                            </div>
                        </div>

                        <Accordion type="single" collapsible className="w-full">
                            <AccordionItem value="item-1" className="border-0">
                                <AccordionTrigger className="py-1 text-xs text-primary hover:no-underline font-medium">
                                    View Fare Breakup
                                </AccordionTrigger>
                                <AccordionContent>
                                    <div className="text-xs space-y-1 text-muted-foreground bg-muted/30 p-2 rounded">
                                        <div className="flex justify-between"><span>Base Fare (80km):</span> <span>{vehicle.baseFareDisplay}</span></div>
                                        <div className="flex justify-between"><span>Driver Bata:</span> <span>Included</span></div>
                                        <div className="flex justify-between"><span>Tolls & Parking:</span> <span>Excluded</span></div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>

                    {/* Right: Price & Action (Desktop) / Bottom (Mobile) */}
                    <div className="p-4 md:border-l flex flex-col md:justify-center md:items-end gap-1 bg-muted/5 md:bg-transparent">
                        <div className="flex flex-row md:flex-col justify-between items-center md:items-end w-full mb-2 md:mb-0">
                            <span className="text-muted-foreground text-xs md:hidden">Total Fare</span>
                            <div className="text-right">
                                <div className="text-2xl font-bold text-foreground">{vehicle.price}</div>
                                <div className="text-[10px] text-muted-foreground">inc. tolls & bata</div>
                            </div>
                        </div>

                        <div className="w-full md:w-auto mt-2 md:mt-4">
                            <Button size="lg" className="w-full md:w-32 bg-primary hover:bg-primary/90 text-black font-bold shadow-sm" onClick={onBook}>
                                Book Now
                            </Button>
                        </div>
                    </div>

                </div>
            </CardContent>
        </Card >
    );
}
