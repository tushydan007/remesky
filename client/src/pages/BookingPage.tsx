import { useState } from "react";
import { motion } from "framer-motion";
import { pageTransition } from "@/utils/animations";
import BookingCalendar from "@/components/booking/BookingCalendar";
import BookingForm from "@/components/booking/BookingForm";
import SectionHeading from "@/components/ui/SectionHeading";

export default function BookingPage() {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/40 to-surface-950" />
        <motion.div
          animate={{ scale: [1, 1.15, 1], opacity: [0.08, 0.15, 0.08] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 left-1/3 w-80 h-80 bg-primary-600 rounded-full blur-[120px]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Book Now"
            title="Reserve Your Date"
            subtitle="Check DJ Remesky's availability on the calendar and submit your booking. No account required — just fill in your details."
          />
        </div>
      </section>

      {/* Booking Section */}
      <section className="pb-24 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-10">
            {/* Calendar */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="lg:col-span-2"
            >
              <h3 className="text-lg font-semibold text-white mb-4">
                Select a Date
              </h3>
              <BookingCalendar
                selectedDate={selectedDate}
                onDateSelect={setSelectedDate}
              />
              <p className="text-xs text-surface-400 mt-3">
                Red dates are already booked. Click an available date to select
                it.
              </p>
            </motion.div>

            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="lg:col-span-3"
            >
              <BookingForm selectedDate={selectedDate} />
            </motion.div>
          </div>
        </div>
      </section>
    </motion.div>
  );
}
