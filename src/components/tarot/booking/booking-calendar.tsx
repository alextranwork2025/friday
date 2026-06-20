"use client";

import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BookingCalendarProps {
  selectedDate: string | null; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
}

export function BookingCalendar({ selectedDate, onSelectDate }: BookingCalendarProps) {
  const [currentMonthDate, setCurrentMonthDate] = React.useState(new Date());

  const year = currentMonthDate.getFullYear();
  const month = currentMonthDate.getMonth(); // 0-indexed

  // Month names in Vietnamese
  const monthNames = [
    "Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6",
    "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"
  ];

  // Number of days in the month
  const getDaysInMonth = (y: number, m: number) => new Date(y, m + 1, 0).getDate();
  const daysInMonth = getDaysInMonth(year, month);

  // Day of the week of the 1st day of the month (0 = Sun, 1 = Mon, etc.)
  const firstDayIndex = new Date(year, month, 1).getDay();

  // Adjust so week starts on Monday: (0=Sun, 1=Mon...6=Sat) -> Mon=0, Tue=1...Sun=6
  const startOffset = firstDayIndex === 0 ? 6 : firstDayIndex - 1;

  const weekdays = ["T2", "T3", "T4", "T5", "T6", "T7", "CN"];

  const handlePrevMonth = () => {
    // Prevent navigating to past months
    const today = new Date();
    if (year > today.getFullYear() || (year === today.getFullYear() && month > today.getMonth())) {
      setCurrentMonthDate(new Date(year, month - 1, 1));
    }
  };

  const handleNextMonth = () => {
    setCurrentMonthDate(new Date(year, month + 1, 1));
  };

  // Check if date is in the past
  const isDateInPast = (dayNum: number) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const targetDate = new Date(year, month, dayNum);
    return targetDate.getTime() < today.getTime();
  };

  // Generate date grid cells
  const daysGrid = [];
  // Offset padding cells
  for (let i = 0; i < startOffset; i++) {
    daysGrid.push(<div key={`empty-${i}`} className="h-10 w-full" />);
  }

  // Day cells
  for (let d = 1; d <= daysInMonth; d++) {
    const formattedDate = `${year}-${String(month + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const isSelected = selectedDate === formattedDate;
    const isPast = isDateInPast(d);
    
    // Check if it's today
    const today = new Date();
    const isToday = today.getDate() === d && today.getMonth() === month && today.getFullYear() === year;

    daysGrid.push(
      <button
        key={`day-${d}`}
        type="button"
        disabled={isPast}
        onClick={() => onSelectDate(formattedDate)}
        className={cn(
          "h-10 w-full flex items-center justify-center text-xs font-semibold rounded-none border border-transparent font-sans transition-all relative focus:outline-none focus:border-tarot-primary/50",
          isPast
            ? "text-tarot-text-muted/30 cursor-not-allowed"
            : "text-tarot-text hover:bg-tarot-primary/10 hover:text-tarot-gold cursor-pointer",
          isToday && "text-tarot-gold font-bold underline decoration-tarot-gold underline-offset-4",
          isSelected && "bg-tarot-gold text-tarot-background font-bold hover:bg-tarot-gold hover:text-tarot-background"
        )}
      >
        {d}
      </button>
    );
  }

  // Prev month disable check
  const today = new Date();
  const isPrevDisabled = year === today.getFullYear() && month === today.getMonth();

  return (
    <div className="w-full bg-[#111018] border border-tarot-border p-5 rounded-none select-none max-w-sm mx-auto">
      {/* Calendar Header */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-xs sm:text-sm font-semibold tracking-wider text-tarot-text uppercase font-sans">
          {monthNames[month]} {year}
        </span>
        <div className="flex gap-1.5">
          <button
            type="button"
            disabled={isPrevDisabled}
            onClick={handlePrevMonth}
            className="p-1.5 border border-tarot-border hover:bg-tarot-surface disabled:opacity-30 disabled:hover:bg-transparent text-tarot-text hover:text-tarot-gold transition-colors focus:outline-none"
            aria-label="Tháng trước"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 border border-tarot-border hover:bg-tarot-surface text-tarot-text hover:text-tarot-gold transition-colors focus:outline-none"
            aria-label="Tháng sau"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Weekdays Label */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {weekdays.map((w, idx) => (
          <div key={idx} className="text-[10px] font-sans font-bold tracking-widest text-tarot-text-muted uppercase py-1">
            {w}
          </div>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {daysGrid}
      </div>
    </div>
  );
}
