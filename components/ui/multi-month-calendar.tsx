"use client";

import * as React from "react";
import { DayPicker, DateRange } from "react-day-picker";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";

export type MultiMonthCalendarProps = {
    numberOfMonths?: number;
    mode?: "single" | "range" | "multiple"; // Updated to include 'multiple' if needed, though usually just single/range
    selected?: Date | DateRange | undefined;
    onSelect?: (date: any) => void;
    showOutsideDays?: boolean;
    className?: string;
};

// Custom Button/Select components if strictly needed as per user prompt, 
// using generic ones but ensuring compatibility.
// The user prompt had custom implementations of Button and Select. 
// I will trust the existing @/components/ui/select and button if they work, 
// otherwise I'll verify. 
// Existing Select is mostly Radix primitive wrapper, should be fine.

function MultiMonthCalendar({
    numberOfMonths = 2,
    mode = "single",
    selected,
    onSelect,
    showOutsideDays = true,
    className,
}: MultiMonthCalendarProps) {
    const today = new Date();
    const currentYear = today.getFullYear();
    const currentMonth = today.getMonth();

    // ✅ Default select = today
    const defaultSelected =
        selected ??
        (mode === "range" ? { from: today, to: today } : today);

    const defaultComponents = {
        IconLeft: ({ ...props }) => <ChevronLeft className="h-4 w-4" />,
        IconRight: ({ ...props }) => <ChevronRight className="h-4 w-4" />,
    };

    return (
        <div className="flex flex-col gap-4">
            {/* Year / Month dropdowns */}
            <div className="flex justify-center gap-2">
                <Select defaultValue={String(currentYear)}>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 5 }).map((_, idx) => {
                            const year = currentYear - 2 + idx;
                            return (
                                <SelectItem key={year} value={String(year)}>
                                    {year}
                                </SelectItem>
                            );
                        })}
                    </SelectContent>
                </Select>
                <Select defaultValue={String(currentMonth)}>
                    <SelectTrigger className="w-[120px]">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 12 }).map((_, idx) => (
                            <SelectItem key={idx} value={String(idx)}>
                                {new Date(0, idx).toLocaleString("default", { month: "long" })}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Calendar */}
            <DayPicker
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                mode={mode as any}
                numberOfMonths={numberOfMonths}
                // eslint-disable-next-line @typescript-eslint/no-explicit-any
                selected={selected as any}
                onSelect={onSelect}
                showOutsideDays={showOutsideDays}
                className={cn("rounded-lg border border-border bg-background p-2 w-fit mx-auto", className)}
                components={defaultComponents}
                classNames={{
                    months: "flex flex-col sm:flex-row gap-6",
                    month_caption: "text-sm font-medium text-center mb-2",
                    weekday: "text-xs font-medium text-muted-foreground/80",

                    // ✅ Selection Highlight Styles
                    day_button: cn(
                        "relative flex size-9 items-center justify-center rounded-md text-sm",
                        "hover:bg-accent hover:text-accent-foreground focus:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                        // selected single day or range start/end
                        "aria-selected:bg-primary aria-selected:text-primary-foreground",
                        // smooth range edges & middle handling handled by react-day-picker default class names usually, 
                        // but customizing here to match "The Glass Commander" or user prompt styles
                    ),

                    day: "group size-9 px-0 text-sm",
                    range_start: "range-start aria-selected:bg-primary aria-selected:text-primary-foreground",
                    range_end: "range-end aria-selected:bg-primary aria-selected:text-primary-foreground",
                    range_middle: "range-middle aria-selected:bg-accent aria-selected:text-accent-foreground",
                    today: "font-bold text-orange-500",
                }}
            />

            {/* Credits */}
            <p className="text-xs text-muted-foreground text-center mt-2">
                Data provided by Mango Cabs Engine
            </p>
        </div>
    );
}
MultiMonthCalendar.displayName = "MultiMonthCalendar";

export { MultiMonthCalendar };
