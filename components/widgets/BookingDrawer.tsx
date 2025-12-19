"use client";

import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { MessageCircle, MapPin, Calendar, CheckCircle2 } from "lucide-react";
import Image from "next/image";

interface BookingDrawerProps {
    open: boolean;
    onOpenChange: (open: boolean) => void;
    vehicle: { name: string; price: string; image: string } | null;
    route: { from: string; to: string };
}

export function BookingDrawer({ open, onOpenChange, vehicle, route }: BookingDrawerProps) {
    if (!vehicle) return null;

    const whatsappMessage = `Hi Mango Cabs, I want to book a *${vehicle.name}* from *${route.from}* to *${route.to}*. Price shown: ${vehicle.price}. Is it available?`;
    const whatsappLink = `https://wa.me/919999999999?text=${encodeURIComponent(whatsappMessage)}`;

    return (
        <Sheet open={open} onOpenChange={onOpenChange}>
            <SheetContent side="bottom" className="rounded-t-[20px] max-h-[85vh] overflow-y-auto">
                <SheetHeader className="text-left mb-6">
                    <SheetTitle className="text-2xl font-display">Confirm Booking</SheetTitle>
                    <SheetDescription>Review your trip details before finalizing.</SheetDescription>
                </SheetHeader>

                <div className="bg-muted/10 border-2 border-dashed border-muted rounded-xl p-6 relative">
                    {/* decorative cutout circles */}
                    <div className="absolute -left-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-r-2 border-dashed border-muted" />
                    <div className="absolute -right-3 top-1/2 -translate-y-1/2 w-6 h-6 bg-white rounded-full border-l-2 border-dashed border-muted" />

                    <div className="flex items-center gap-4 mb-6 border-b border-dashed border-muted pb-6">
                        <div className="bg-zinc-100 p-2 rounded-lg h-16 w-16 flex items-center justify-center shrink-0">
                            <div className="relative h-12 w-12">
                                <Image src={vehicle.image} alt={vehicle.name} fill className="object-contain" />
                            </div>
                        </div>
                        <div>
                            <h3 className="font-bold text-lg">{vehicle.name}</h3>
                            <div className="flex items-center gap-1 text-xs text-green-600 font-medium bg-green-50 px-2 py-0.5 rounded-full w-fit">
                                <CheckCircle2 className="h-3 w-3" /> Best Price Applied
                            </div>
                        </div>
                    </div>

                    <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground uppercase font-semibold">Route</p>
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <MapPin className="h-4 w-4 text-primary" />
                                    {route.from} <span className="text-muted-foreground">-&gt;</span> {route.to}
                                </div>
                            </div>
                        </div>
                        <div className="flex justify-between items-start">
                            <div className="space-y-1">
                                <p className="text-xs text-muted-foreground uppercase font-semibold">Date</p>
                                <div className="flex items-center gap-2 text-sm font-medium">
                                    <Calendar className="h-4 w-4 text-primary" /> Today/Tommorow
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-dashed border-muted flex justify-between items-end">
                        <span className="font-medium text-muted-foreground">Total Estimated Fare</span>
                        <span className="text-3xl font-bold text-primary">{vehicle.price}</span>
                    </div>
                </div>

                <div className="mt-8 space-y-3">
                    <Button className="w-full bg-[#25D366] hover:bg-[#128C7E] text-white font-bold h-14 text-lg shadow-lg flex items-center justify-center gap-2" asChild>
                        <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                            <MessageCircle className="h-6 w-6" />
                            Send to WhatsApp
                        </a>
                    </Button>
                    <p className="text-xs text-center text-muted-foreground px-4">
                        Clicking this will open WhatsApp with your booking details pre-filled. No payment required now.
                    </p>
                </div>
            </SheetContent>
        </Sheet>
    );
}
