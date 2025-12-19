"use client";

import { cn } from "@/lib/utils";
import { Select, SelectContent, SelectItem, SelectTrigger } from "@/components/ui/select";
import { Calendar as CalendarIcon, Clock, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import * as React from "react";

interface DateTimeSplitInputProps {
    date: Date | undefined;
    time: string | undefined;
    onDateClick: () => void;
    onTimeChange: (time: string) => void;
    minDate?: Date;
    labelDate?: string;
    labelTime?: string;
    className?: string;
}

export function DateTimeSplitInput({
    date,
    time,
    onDateClick,
    onTimeChange,
    labelDate = "Select Date",
    labelTime = "Select time",
    className
}: DateTimeSplitInputProps) {
    return (
        <div className={cn("flex items-center bg-slate-100 rounded-lg p-1 gap-1", className)}>
            {/* Date Section */}
            <div
                className="flex-1 flex items-center justify-between px-3 py-2 bg-transparent hover:bg-white/50 rounded-md cursor-pointer transition-colors"
                onClick={onDateClick}
                role="button"
            >
                <div className="flex items-center gap-3">
                    <CalendarIcon className="h-5 w-5 text-slate-500" />
                    <div className="flex flex-col text-left">
                        {date ? (
                            <>
                                <span className="text-sm font-bold text-orange-500 leading-none">
                                    {format(date, "dd")}
                                </span>
                                <span className="text-xs font-medium text-slate-600 leading-none mt-0.5">
                                    {format(date, "MMMM yyyy")}
                                </span>
                            </>
                        ) : (
                            <span className="text-sm text-slate-500 font-medium">{labelDate}</span>
                        )}
                    </div>
                </div>
                <ChevronDown className="h-4 w-4 text-slate-400" />
            </div>

            {/* Divider */}
            <div className="w-px h-8 bg-slate-300 mx-1" />

            {/* Time Section */}
            <div className="flex-1">
                <Select value={time} onValueChange={onTimeChange}>
                    <SelectTrigger className="w-full border-none shadow-none bg-transparent hover:bg-white/50 h-full py-2 px-3 focus:ring-0">
                        <div className="flex items-center gap-3">
                            <Clock className="h-5 w-5 text-slate-500" />
                            <div className="flex flex-col text-left">
                                {time ? (
                                    <span className="text-sm font-bold text-slate-800 leading-none mt-1">
                                        {time}
                                    </span>
                                ) : (
                                    <span className="text-sm text-slate-500 font-medium">{labelTime}</span>
                                )}
                            </div>
                        </div>
                    </SelectTrigger>
                    <SelectContent>
                        {Array.from({ length: 48 }).map((_, i) => {
                            const hour = Math.floor(i / 2);
                            const minute = i % 2 === 0 ? "00" : "30";
                            const timeStr = `${hour.toString().padStart(2, '0')}:${minute}`;
                            return (
                                <SelectItem key={timeStr} value={timeStr}>
                                    {timeStr}
                                </SelectItem>
                            )
                        })}
                    </SelectContent>
                </Select>
            </div>
        </div>
    );
}
