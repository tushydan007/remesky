import { motion } from "framer-motion";
import { format, parseISO } from "date-fns";
import { Eye, Trash2 } from "lucide-react";
import type { Booking, BookingStatus } from "@/types";
import clsx from "clsx";
import { staggerContainerFast, fadeInUp } from "@/utils/animations";

interface BookingTableProps {
  bookings: Booking[];
  onView: (booking: Booking) => void;
  onDelete: (id: string) => void;
}

function statusBadge(status: BookingStatus) {
  const styles: Record<BookingStatus, string> = {
    pending: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    confirmed: "bg-green-500/10 text-green-400 border-green-500/20",
    completed: "bg-blue-500/10 text-blue-400 border-blue-500/20",
    cancelled: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span
      className={clsx(
        "inline-flex px-2.5 py-0.5 text-xs font-medium rounded-full border capitalize",
        styles[status],
      )}
    >
      {status}
    </span>
  );
}

export default function BookingTable({
  bookings,
  onView,
  onDelete,
}: BookingTableProps) {
  if (bookings.length === 0) {
    return (
      <div className="bg-surface-900 border border-surface-800 rounded-2xl p-12 text-center">
        <p className="text-surface-700 text-lg">No bookings found</p>
      </div>
    );
  }

  return (
    <div className="bg-surface-900 border border-surface-800 rounded-2xl overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-surface-800">
              <th className="text-left text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Client
              </th>
              <th className="text-left text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Event
              </th>
              <th className="text-left text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Date
              </th>
              <th className="text-left text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Location
              </th>
              <th className="text-left text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Status
              </th>
              <th className="text-right text-xs font-medium text-surface-700 uppercase tracking-wider px-6 py-4">
                Actions
              </th>
            </tr>
          </thead>
          <motion.tbody
            variants={staggerContainerFast}
            initial="hidden"
            animate="visible"
          >
            {bookings.map((booking) => (
              <motion.tr
                key={booking.id}
                variants={fadeInUp}
                className="border-b border-surface-800/50 hover:bg-surface-800/30 transition-colors"
              >
                <td className="px-6 py-4">
                  <p className="text-sm font-medium text-white">
                    {booking.client_name}
                  </p>
                  <p className="text-xs text-surface-700">
                    {booking.client_phone}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-surface-200">
                    {booking.event_type_display}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-surface-200">
                    {format(parseISO(booking.event_date), "MMM dd, yyyy")}
                  </p>
                </td>
                <td className="px-6 py-4">
                  <p className="text-sm text-surface-200 truncate max-w-50">
                    {booking.event_location}
                  </p>
                </td>
                <td className="px-6 py-4">{statusBadge(booking.status)}</td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-end gap-2">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onView(booking)}
                      className="p-2 text-surface-300 hover:text-primary-400 hover:bg-primary-500/10 rounded-lg transition-colors"
                      aria-label="View booking"
                    >
                      <Eye className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onDelete(booking.id)}
                      className="p-2 text-surface-300 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      aria-label="Delete booking"
                    >
                      <Trash2 className="w-4 h-4" />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </motion.tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <motion.div
        variants={staggerContainerFast}
        initial="hidden"
        animate="visible"
        className="md:hidden divide-y divide-surface-800"
      >
        {bookings.map((booking) => (
          <motion.div
            key={booking.id}
            variants={fadeInUp}
            className="p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-white">{booking.client_name}</p>
                <p className="text-xs text-surface-700">
                  {booking.client_phone}
                </p>
              </div>
              {statusBadge(booking.status)}
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-surface-300">
                {booking.event_type_display}
              </span>
              <span className="text-surface-300">
                {format(parseISO(booking.event_date), "MMM dd, yyyy")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onView(booking)}
                className="flex-1 py-2 text-sm text-center text-primary-400 bg-primary-500/10 rounded-lg"
              >
                View Details
              </button>
              <button
                onClick={() => onDelete(booking.id)}
                className="py-2 px-3 text-sm text-red-400 bg-red-500/10 rounded-lg"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
