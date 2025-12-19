"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { CalendarIcon, MapPin, Navigation } from "lucide-react";
import { format } from "date-fns";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useRouter } from "next/navigation";

export function SmartQuoteWidget() {
    const [pickupDate, setPickupDate] = useState<Date>();
    const [dropDate, setDropDate] = useState<Date>();
    const [pickupLocation, setPickupLocation] = useState("");
    const [dropLocation, setDropLocation] = useState("");
    const [tripType, setTripType] = useState("oneway");
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSearch = () => {
        setLoading(true);

        // Construct query params
        const params = new URLSearchParams();
        if (pickupLocation) params.set("from", pickupLocation);
        if (dropLocation) params.set("to", dropLocation);
        if (pickupDate) params.set("date", format(pickupDate, "PPP"));

        setTimeout(() => {
            setLoading(false);
            router.push(`/search-results?${params.toString()}`);
        }, 1000);
    };

    return (
        <Card className="w-full max-w-lg shadow-xl border-t-4 border-orange-500 bg-white ring-0">
            <CardContent className="p-6">
                <Tabs defaultValue="oneway" className="w-full" onValueChange={setTripType}>
                    <TabsList className="grid w-full grid-cols-3 mb-6 bg-zinc-100 p-1 h-auto rounded-lg">
                        <TabsTrigger
                            value="oneway"
                            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-orange-500 py-2 font-medium text-slate-500"
                        >
                            One Way
                        </TabsTrigger>
                        <TabsTrigger
                            value="roundtrip"
                            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-orange-500 py-2 font-medium text-slate-500"
                        >
                            Round Trip
                        </TabsTrigger>
                        <TabsTrigger
                            value="airport"
                            className="rounded-md data-[state=active]:bg-white data-[state=active]:shadow-sm data-[state=active]:text-orange-500 py-2 font-medium text-slate-500"
                        >
                            Airport
                        </TabsTrigger>
                    </TabsList>

                    <div className="space-y-4">
                        <div className="space-y-2">
                            <div className="relative group">
                                <MapPin className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <Input
                                    id="pickup"
                                    placeholder="Enter pickup location"
                                    className="pl-10 h-12 bg-white border-zinc-200 focus-visible:ring-orange-500 font-normal"
                                    value={pickupLocation}
                                    onChange={(e) => setPickupLocation(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <div className="relative group">
                                <Navigation className="absolute left-3 top-3.5 h-5 w-5 text-slate-400" />
                                <Input
                                    id="drop"
                                    placeholder="Enter drop location"
                                    className="pl-10 h-12 bg-white border-zinc-200 focus-visible:ring-orange-500 font-normal"
                                    value={dropLocation}
                                    onChange={(e) => setDropLocation(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <Popover>
                                    <PopoverTrigger asChild>
                                        <Button
                                            variant={"outline"}
                                            className={cn(
                                                "w-full justify-start text-left font-normal h-12 border-zinc-200",
                                                !pickupDate && "text-slate-500"
                                            )}
                                        >
                                            <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
                                            {pickupDate ? format(pickupDate, "PPP") : <span>Pickup Date</span>}
                                        </Button>
                                    </PopoverTrigger>
                                    <PopoverContent className="w-auto p-0">
                                        <Calendar
                                            mode="single"
                                            selected={pickupDate}
                                            onSelect={setPickupDate}
                                            initialFocus
                                        />
                                    </PopoverContent>
                                </Popover>
                            </div>

                            {tripType === "roundtrip" && (
                                <div className="space-y-2 animate-in slide-in-from-top-2 fade-in duration-300">
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-full justify-start text-left font-normal h-12 border-zinc-200",
                                                    !dropDate && "text-slate-500"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4 text-slate-400" />
                                                {dropDate ? format(dropDate, "PPP") : <span>Return Date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0">
                                            <Calendar
                                                mode="single"
                                                selected={dropDate}
                                                onSelect={setDropDate}
                                                initialFocus
                                                disabled={(date) => date < (pickupDate || new Date())}
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                            )}
                        </div>

                        <Button
                            className="w-full mt-4 bg-orange-500 hover:bg-orange-600 text-white font-semibold h-12 text-lg shadow-none rounded-md"
                            onClick={handleSearch}
                            disabled={loading}
                        >
                            {loading ? "Checking..." : "Check Prices"}
                        </Button>
                    </div>
                </Tabs>
            </CardContent>
        </Card>
    );
}
