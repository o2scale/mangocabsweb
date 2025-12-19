"use client"

import * as React from "react"
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  format,
  isSameMonth,
  isSameDay
} from "date-fns"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover"
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select"
import { Clock } from "lucide-react"

interface MonthlyHeatmapCalendarProps {
  onDateTimeSelect?: (date: Date, time: string) => void;
}

export default function MonthlyHeatmapCalendar({ onDateTimeSelect }: MonthlyHeatmapCalendarProps) {
  const [currentMonth, setCurrentMonth] = React.useState(new Date())
  const [selectedDate, setSelectedDate] = React.useState<Date | undefined>()
  const [eventHour, setEventHour] = React.useState("12")
  const [eventMinute, setEventMinute] = React.useState("00")
  const [ampm, setAmpm] = React.useState("AM")
  const [openPopoverId, setOpenPopoverId] = React.useState<string | null>(null)

  // Build month grid
  const monthStart = startOfMonth(currentMonth)
  const monthEnd = endOfMonth(currentMonth)
  const startDate = startOfWeek(monthStart, { weekStartsOn: 1 })
  const endDate = endOfWeek(monthEnd, { weekStartsOn: 1 })

  const rows = []
  let days: React.ReactNode[] = []
  let day = startDate

  while (day <= endDate) {
    for (let i = 0; i < 7; i++) {
      const cloneDay = day
      const dayId = cloneDay.toString()

      days.push(
        <div
          key={dayId}
          className={`h-10 mb-2 flex items-start justify-center cursor-pointer relative rounded-md ${!isSameMonth(cloneDay, monthStart) ? "opacity-30" : ""
            }`}
        >
          <Popover open={openPopoverId === dayId} onOpenChange={(open) => {
            if (open) {
              setOpenPopoverId(dayId);
              setSelectedDate(cloneDay);
            } else {
              setOpenPopoverId(null);
            }
          }}>
            <PopoverTrigger asChild>
              <Button
                variant={isSameDay(cloneDay, selectedDate || new Date(0)) ? "default" : "ghost"}
                className={`w-full h-full p-0 font-normal ${isSameDay(cloneDay, selectedDate || new Date(0)) ? 'bg-orange-500 hover:bg-orange-600 text-white' : ''}`}
                onClick={() => {
                  setSelectedDate(cloneDay);
                  setOpenPopoverId(dayId);
                }}
              >
                {format(cloneDay, "d")}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-64 p-4 space-y-4 shadow-xl border-orange-100">
              <div className="space-y-1">
                <h4 className="font-semibold text-slate-900">{format(cloneDay, "PPP")}</h4>
                <p className="text-xs text-slate-500">Select pickup time</p>
              </div>

              <div className="flex gap-2 items-center">
                <Select value={eventHour} onValueChange={setEventHour}>
                  <SelectTrigger className="w-[70px] bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: 12 }, (_, i) => {
                      const h = (i + 1).toString().padStart(2, "0")
                      return (
                        <SelectItem key={h} value={h}>
                          {h}
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>

                <span className="text-slate-400">:</span>

                <Select value={eventMinute} onValueChange={setEventMinute}>
                  <SelectTrigger className="w-[70px] bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {["00", "15", "30", "45"].map((m) => (
                      <SelectItem key={m} value={m}>
                        {m}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={ampm} onValueChange={setAmpm}>
                  <SelectTrigger className="w-[70px] bg-slate-50 border-slate-200">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="AM">AM</SelectItem>
                    <SelectItem value="PM">PM</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Button
                className="w-full bg-orange-500 hover:bg-orange-600 text-white"
                onClick={() => {
                  const time = `${eventHour}:${eventMinute} ${ampm}`
                  if (onDateTimeSelect) {
                    onDateTimeSelect(cloneDay, time);
                  }
                  setOpenPopoverId(null);
                }}
              >
                Confirm Time
              </Button>
            </PopoverContent>
          </Popover>
        </div>
      )
      day = addDays(day, 1)
    }
    rows.push(
      <div className="grid grid-cols-7 gap-2" key={day.toString()}>
        {days}
      </div>
    )
    days = []
  }

  // Month and Year Selectors
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ]

  const years = Array.from({ length: 21 }, (_, i) => 2024 + i)

  return (
    <div className="p-2">
      <div className="flex justify-between items-center mb-4 px-1">
        {/* Month Selector */}
        <Select
          value={currentMonth.getMonth().toString()}
          onValueChange={(val) => {
            const newDate = new Date(currentMonth)
            newDate.setMonth(parseInt(val))
            setCurrentMonth(newDate)
          }}
        >
          <SelectTrigger className="w-[130px] h-8 border-none shadow-none font-semibold text-slate-800 bg-transparent hover:bg-slate-100 focus:ring-0">
            <SelectValue>{months[currentMonth.getMonth()]}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {months.map((m, i) => (
              <SelectItem key={m} value={i.toString()}>
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        {/* Year Selector */}
        <Select
          value={currentMonth.getFullYear().toString()}
          onValueChange={(val) => {
            const newDate = new Date(currentMonth)
            newDate.setFullYear(parseInt(val))
            setCurrentMonth(newDate)
          }}
        >
          <SelectTrigger className="w-[90px] h-8 border-none shadow-none font-normal text-slate-500 bg-transparent hover:bg-slate-100 focus:ring-0">
            <SelectValue>{currentMonth.getFullYear()}</SelectValue>
          </SelectTrigger>
          <SelectContent>
            {years.map((y) => (
              <SelectItem key={y} value={y.toString()}>
                {y}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Weekday Labels */}
      <div className="grid grid-cols-7 gap-2 text-center text-xs font-semibold text-slate-400 mb-2 uppercase tracking-wide">
        <div>Mon</div>
        <div>Tue</div>
        <div>Wed</div>
        <div>Thu</div>
        <div>Fri</div>
        <div>Sat</div>
        <div>Sun</div>
      </div>

      {rows}
    </div>
  )
}
