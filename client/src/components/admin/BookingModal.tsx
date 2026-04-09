import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Phone,
  Mail,
  MapPin,
  Calendar,
  Clock,
  Users,
  DollarSign,
} from "lucide-react";
import { format, parseISO } from "date-fns";
import type { Booking, BookingStatus } from "@/types";
import { useUpdateBookingMutation } from "@/store/api/bookingApi";
import { toast } from "sonner";
import Button from "@/components/ui/Button";

interface BookingModalProps {
  booking: Booking | null;
  onClose: () => void;
}

const statusOptions: { value: BookingStatus; label: string; color: string }[] =
  [
    { value: "pending", label: "Pending", color: "bg-amber-500" },
    { value: "confirmed", label: "Confirmed", color: "bg-green-500" },
    { value: "completed", label: "Completed", color: "bg-blue-500" },
    { value: "cancelled", label: "Cancelled", color: "bg-red-500" },
  ];

export default function BookingModal({ booking, onClose }: BookingModalProps) {
  const [updateBooking, { isLoading }] = useUpdateBookingMutation();

  if (!booking) return null;

  const handleStatusChange = async (newStatus: BookingStatus) => {
    try {
      await updateBooking({
        id: booking.id,
        data: { status: newStatus },
      }).unwrap();
      toast.success(`Booking status updated to ${newStatus}`);
    } catch {
      toast.error("Failed to update status");
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="bg-surface-900 border border-surface-800 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-surface-800">
            <h3 className="text-lg font-bold text-white">Booking Details</h3>
            <button
              onClick={onClose}
              className="p-2 text-surface-300 hover:text-white hover:bg-surface-800 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Client Info */}
            <div>
              <h4 className="text-sm font-medium text-surface-700 uppercase tracking-wider mb-3">
                Client Info
              </h4>
              <p className="text-lg font-semibold text-white">
                {booking.client_name}
              </p>
              <div className="mt-2 space-y-1.5">
                <p className="flex items-center gap-2 text-sm text-surface-300">
                  <Phone className="w-4 h-4 text-primary-400" />
                  {booking.client_phone}
                </p>
                <p className="flex items-center gap-2 text-sm text-surface-300">
                  <Mail className="w-4 h-4 text-primary-400" />
                  {booking.client_email}
                </p>
              </div>
            </div>

            {/* Event Info */}
            <div>
              <h4 className="text-sm font-medium text-surface-700 uppercase tracking-wider mb-3">
                Event Details
              </h4>
              <div className="space-y-2">
                <p className="flex items-center gap-2 text-sm text-surface-300">
                  <Calendar className="w-4 h-4 text-primary-400" />
                  {format(parseISO(booking.event_date), "MMMM dd, yyyy")}
                  {booking.event_end_date &&
                    ` - ${format(parseISO(booking.event_end_date), "MMMM dd, yyyy")}`}
                </p>
                {booking.event_time && (
                  <p className="flex items-center gap-2 text-sm text-surface-300">
                    <Clock className="w-4 h-4 text-primary-400" />
                    {booking.event_time}
                  </p>
                )}
                <p className="flex items-center gap-2 text-sm text-surface-300">
                  <MapPin className="w-4 h-4 text-primary-400" />
                  {booking.event_location}
                </p>
                {booking.expected_guests && (
                  <p className="flex items-center gap-2 text-sm text-surface-300">
                    <Users className="w-4 h-4 text-primary-400" />
                    {booking.expected_guests} expected guests
                  </p>
                )}
                {booking.budget && (
                  <p className="flex items-center gap-2 text-sm text-surface-300">
                    <DollarSign className="w-4 h-4 text-primary-400" />
                    {booking.budget}
                  </p>
                )}
              </div>
              {booking.event_description && (
                <p className="mt-3 text-sm text-surface-200 bg-surface-800/50 rounded-lg p-3">
                  {booking.event_description}
                </p>
              )}
            </div>

            {/* Event Type */}
            <div className="inline-flex px-3 py-1 bg-primary-500/10 text-primary-400 text-sm font-medium rounded-full border border-primary-500/20">
              {booking.event_type_display}
            </div>

            {/* Status Update */}
            <div>
              <h4 className="text-sm font-medium text-surface-700 uppercase tracking-wider mb-3">
                Update Status
              </h4>
              <div className="grid grid-cols-2 gap-2">
                {statusOptions.map((option) => (
                  <Button
                    key={option.value}
                    variant={
                      booking.status === option.value ? "primary" : "ghost"
                    }
                    size="sm"
                    onClick={() => handleStatusChange(option.value)}
                    isLoading={isLoading}
                    className="text-sm"
                  >
                    <span className={`w-2 h-2 rounded-full ${option.color}`} />
                    {option.label}
                  </Button>
                ))}
              </div>
            </div>

            {/* Meta */}
            <div className="text-xs text-surface-700 pt-4 border-t border-surface-800">
              <p>
                Created:{" "}
                {format(parseISO(booking.created_at), "MMM dd, yyyy hh:mm a")}
              </p>
              <p>
                Updated:{" "}
                {format(parseISO(booking.updated_at), "MMM dd, yyyy hh:mm a")}
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
