import { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isToday,
  isBefore,
  startOfDay,
  eachDayOfInterval,
  parseISO,
} from "date-fns";
import { useGetCalendarQuery } from "@/store/api/bookingApi";
import type { BookedDate } from "@/types";
import clsx from "clsx";
import LoadingSpinner from "@/components/ui/LoadingSpinner";

interface BookingCalendarProps {
  selectedDate: string;
  onDateSelect: (date: string) => void;
}

function getBookedDays(bookedDates: BookedDate[]): Set<string> {
  const days = new Set<string>();
  for (const booking of bookedDates) {
    const start = parseISO(booking.event_date);
    const end = booking.event_end_date
      ? parseISO(booking.event_end_date)
      : start;
    const interval = eachDayOfInterval({ start, end });
    for (const day of interval) {
      days.add(format(day, "yyyy-MM-dd"));
    }
  }
  return days;
}

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function BookingCalendar({
  selectedDate,
  onDateSelect,
}: BookingCalendarProps) {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [direction, setDirection] = useState(0);
  const { data: bookedDates = [], isLoading } = useGetCalendarQuery();

  const bookedDaysSet = useMemo(
    () => getBookedDays(bookedDates),
    [bookedDates],
  );

  const calendarDays = useMemo(() => {
    const monthStart = startOfMonth(currentMonth);
    const monthEnd = endOfMonth(currentMonth);
    const calStart = startOfWeek(monthStart);
    const calEnd = endOfWeek(monthEnd);

    const days: Date[] = [];
    let day = calStart;
    while (day <= calEnd) {
      days.push(day);
      day = addDays(day, 1);
    }
    return days;
  }, [currentMonth]);

  const goToPrev = () => {
    setDirection(-1);
    setCurrentMonth(subMonths(currentMonth, 1));
  };
  const goToNext = () => {
    setDirection(1);
    setCurrentMonth(addMonths(currentMonth, 1));
  };

  const handleDateClick = (day: Date) => {
    const formatted = format(day, "yyyy-MM-dd");
    if (bookedDaysSet.has(formatted)) return;
    if (isBefore(day, startOfDay(new Date()))) return;
    onDateSelect(formatted);
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-16">
        <LoadingSpinner />
      </div>
    );
  }

  return (
    <div className="bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-5 sm:p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToPrev}
          className="p-2 rounded-lg hover:bg-surface-800 transition-colors"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5 text-surface-300" />
        </motion.button>
        <AnimatePresence mode="wait">
          <motion.h3
            key={format(currentMonth, "yyyy-MM")}
            initial={{ opacity: 0, y: direction > 0 ? 10 : -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction > 0 ? -10 : 10 }}
            transition={{ duration: 0.2 }}
            className="text-lg font-semibold text-white"
          >
            {format(currentMonth, "MMMM yyyy")}
          </motion.h3>
        </AnimatePresence>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={goToNext}
          className="p-2 rounded-lg hover:bg-surface-800 transition-colors"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5 text-surface-300" />
        </motion.button>
      </div>

      {/* Weekdays */}
      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((day) => (
          <div
            key={day}
            className="text-center text-xs font-medium text-surface-700 py-2"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Days */}
      <AnimatePresence mode="wait">
        <motion.div
          key={format(currentMonth, "yyyy-MM")}
          initial={{ opacity: 0, x: direction > 0 ? 40 : -40 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: direction > 0 ? -40 : 40 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-7 gap-1"
        >
          {calendarDays.map((day, idx) => {
            const formatted = format(day, "yyyy-MM-dd");
            const isCurrentMonth = isSameMonth(day, currentMonth);
            const isBooked = bookedDaysSet.has(formatted);
            const isPast = isBefore(day, startOfDay(new Date()));
            const isSelected = selectedDate === formatted;
            const isDisabled = isBooked || isPast || !isCurrentMonth;

            return (
              <motion.button
                key={idx}
                onClick={() => !isDisabled && handleDateClick(day)}
                disabled={isDisabled}
                whileHover={!isDisabled ? { scale: 1.1 } : undefined}
                whileTap={!isDisabled ? { scale: 0.95 } : undefined}
                className={clsx(
                  "relative aspect-square flex items-center justify-center rounded-lg text-sm font-medium transition-colors",
                  !isCurrentMonth && "text-surface-800",
                  isCurrentMonth &&
                    !isBooked &&
                    !isPast &&
                    "text-surface-200 hover:bg-primary-600/20 cursor-pointer",
                  isBooked &&
                    isCurrentMonth &&
                    "bg-red-900/30 text-red-400/60 cursor-not-allowed line-through",
                  isPast &&
                    isCurrentMonth &&
                    !isBooked &&
                    "text-surface-700 cursor-not-allowed",
                  isSelected &&
                    "bg-primary-600 text-white hover:bg-primary-600 shadow-lg shadow-primary-600/30",
                  isToday(day) &&
                    !isSelected &&
                    isCurrentMonth &&
                    "ring-1 ring-primary-500",
                )}
              >
                {format(day, "d")}
                {isBooked && isCurrentMonth && (
                  <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-red-500 rounded-full" />
                )}
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-6 pt-4 border-t border-surface-800">
        <div className="flex items-center gap-2 text-xs text-surface-300">
          <span className="w-3 h-3 bg-primary-600 rounded" />
          Selected
        </div>
        <div className="flex items-center gap-2 text-xs text-surface-300">
          <span className="w-3 h-3 bg-red-900/50 rounded border border-red-500/30" />
          Booked
        </div>
        <div className="flex items-center gap-2 text-xs text-surface-300">
          <span className="w-3 h-3 bg-surface-800 rounded" />
          Unavailable
        </div>
      </div>
    </div>
  );
}
