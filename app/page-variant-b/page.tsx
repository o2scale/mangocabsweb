"use client"

import MonthlyHeatmapCalendar from "@/components/ui/monthly-heatmap-calendar";
import { MultiMonthCalendar } from "@/components/ui/multi-month-calendar";
import { DateTimeSplitInput } from "@/components/widgets/DateTimeSplitInput";
import { Testimonials } from "@/components/ui/testimonials-columns";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MapPin, Navigation } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { DateRange } from "react-day-picker";

// New Red Taxi Inspiration Components
import { HeroSlider } from "@/components/widgets/HeroSlider";
import { CorporateBanner } from "@/components/widgets/CorporateBanner";
import { BrandMarquee } from "@/components/widgets/BrandMarquee";
import { FleetShowcase } from "@/components/widgets/FleetShowcase";
import { KeralaMapWidget } from "@/components/widgets/KeralaMapWidget";
import { JoinPartner } from "@/components/widgets/JoinPartner";
import { KeralaSkyline } from "@/components/widgets/KeralaSkyline";
import { Footer } from "@/components/layout/Footer";
import { TripTypes } from "@/components/widgets/TripTypes";
import { TopDockNavigation } from "@/components/widgets/TopDockNavigation";

export default function PageVariantB() {
    const [tripType, setTripType] = useState("oneway");

    // Pickup State
    const [pickupDate, setPickupDate] = useState<Date | undefined>();
    const [pickupTime, setPickupTime] = useState<string | undefined>();

    // Return State
    const [returnDate, setReturnDate] = useState<Date | undefined>();
    const [returnTime, setReturnTime] = useState<string | undefined>();

    // Calendar State
    const [isPickupCalendarOpen, setIsPickupCalendarOpen] = useState(false);
    const [isReturnCalendarOpen, setIsReturnCalendarOpen] = useState(false);

    // Range State (for MultiMonthCalendar)
    const [range, setRange] = useState<DateRange | undefined>();

    const handleRangeSelect = (range: DateRange | undefined) => {
        setRange(range);
        if (range?.from) setPickupDate(range.from);
        if (range?.to) setReturnDate(range.to);
    };

    return (
        <div className="min-h-screen bg-white font-sans text-slate-800 relative selection:bg-orange-200 flex flex-col">

            {/* 1. HEADER: The Glass Commander */}
            {/* 1. HEADER: The Dock Commander */}
            <TopDockNavigation />

            {/* 2. HERO SECTION + BOOKING WIDGET */}
            <section className="relative min-h-screen mb-0">
                <HeroSlider />

                {/* Overlapping Booking Widget - Aligned Right */}
                <div className="absolute top-[20%] right-0 left-0 z-30 px-4 md:px-12 pointer-events-none">
                    <div className="container mx-auto flex justify-end">
                        <div className="w-full max-w-[450px] lg:max-w-[600px] pointer-events-auto">
                            <div className="bg-white/80 backdrop-blur-xl border border-white/50 shadow-2xl rounded-3xl p-6 transition-all duration-300">
                                <Tabs defaultValue="oneway" className="w-full" onValueChange={setTripType}>
                                    <TabsList className="grid w-full grid-cols-3 mb-6 bg-slate-100/50 p-1 h-auto rounded-xl">
                                        <TabsTrigger value="oneway" className="rounded-lg py-2.5 font-medium text-slate-600 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm">One Way</TabsTrigger>
                                        <TabsTrigger value="roundtrip" className="rounded-lg py-2.5 font-medium text-slate-600 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm">Round Trip</TabsTrigger>
                                        <TabsTrigger value="airport" className="rounded-lg py-2.5 font-medium text-slate-600 data-[state=active]:bg-white data-[state=active]:text-orange-600 data-[state=active]:shadow-sm">Airport</TabsTrigger>
                                    </TabsList>

                                    <div className="space-y-6">
                                        {/* Inputs */}
                                        <div className="space-y-4">
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Pickup</label>
                                                <div className="relative">
                                                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-orange-500" />
                                                    <Input placeholder="Enter pickup location" className="pl-10 h-12 bg-white border-slate-200 focus:border-orange-500 focus:ring-orange-100 font-medium" />
                                                </div>
                                            </div>
                                            <div className="space-y-2">
                                                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Drop</label>
                                                <div className="relative">
                                                    <Navigation className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-blue-500" />
                                                    <Input placeholder="Enter destination" className="pl-10 h-12 bg-white border-slate-200 focus:border-orange-500 focus:ring-orange-100 font-medium" />
                                                </div>
                                            </div>

                                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                                <div className={`space-y-2 ${tripType === 'roundtrip' ? '' : 'md:col-span-2'}`}>
                                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Date & Time</label>
                                                    <Popover open={isPickupCalendarOpen} onOpenChange={setIsPickupCalendarOpen}>
                                                        <PopoverTrigger asChild>
                                                            <div>
                                                                <DateTimeSplitInput
                                                                    date={pickupDate}
                                                                    time={pickupTime}
                                                                    onDateClick={() => setIsPickupCalendarOpen(true)}
                                                                    onTimeChange={setPickupTime}
                                                                    labelDate="Select Date"
                                                                    labelTime="Time"
                                                                />
                                                            </div>
                                                        </PopoverTrigger>
                                                        <PopoverContent className="w-auto p-4" align="start">
                                                            {tripType === 'roundtrip' ? (
                                                                <MultiMonthCalendar
                                                                    mode="range"
                                                                    selected={range}
                                                                    onSelect={handleRangeSelect}
                                                                    numberOfMonths={2}
                                                                />
                                                            ) : (
                                                                <MonthlyHeatmapCalendar onDateTimeSelect={(d, t) => {
                                                                    setPickupDate(d);
                                                                    setPickupTime(t);
                                                                    setIsPickupCalendarOpen(false);
                                                                }} />
                                                            )}
                                                        </PopoverContent>
                                                    </Popover>
                                                </div>

                                                {tripType === 'roundtrip' && (
                                                    <div className="space-y-2 animate-in fade-in slide-in-from-left-4 duration-300">
                                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Return</label>
                                                        <Popover open={isReturnCalendarOpen} onOpenChange={setIsReturnCalendarOpen}>
                                                            <PopoverTrigger asChild>
                                                                <div>
                                                                    <DateTimeSplitInput
                                                                        date={returnDate}
                                                                        time={returnTime}
                                                                        onDateClick={() => setIsReturnCalendarOpen(true)}
                                                                        onTimeChange={setReturnTime}
                                                                        labelDate="Return Date"
                                                                        labelTime="Time"
                                                                    />
                                                                </div>
                                                            </PopoverTrigger>
                                                            <PopoverContent className="w-auto p-4" align="end">
                                                                <MultiMonthCalendar
                                                                    mode="range"
                                                                    selected={range}
                                                                    onSelect={handleRangeSelect}
                                                                    numberOfMonths={2}
                                                                />
                                                            </PopoverContent>
                                                        </Popover>
                                                    </div>
                                                )}
                                            </div>
                                        </div>

                                        {/* CTA */}
                                        <Button className="w-full h-14 bg-slate-900 hover:bg-slate-800 text-white font-bold text-lg rounded-xl shadow-xl transition-all hover:scale-[1.02] flex items-center justify-center gap-2">
                                            Check Price & Book <span className="text-xl">🚀</span>
                                        </Button>
                                    </div>
                                </Tabs>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* 3. TRIP TYPES */}
            <TripTypes />

            {/* 4. CORPORATE BANNER */}
            <CorporateBanner />

            {/* 4. BRAND PARTNERS */}
            <BrandMarquee />

            {/* 5. FLEET SHOWCASE */}
            <FleetShowcase />

            {/* 6. SERVICEABLE LOCATIONS */}
            <KeralaMapWidget />

            {/* 7. TESTIMONIALS */}
            <Testimonials />

            {/* 8. JOIN PARTNER */}
            <JoinPartner />

            {/* 9. KERALA SKYLINE + FOOTER */}
            <div className="relative">
                <KeralaSkyline />
                <Footer />
            </div>

        </div>
    );
}
