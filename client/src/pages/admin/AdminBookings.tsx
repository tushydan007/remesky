import { useState } from "react";
import { motion } from "framer-motion";
import { Search } from "lucide-react";
import { toast } from "sonner";
import {
  useGetBookingsQuery,
  useDeleteBookingMutation,
} from "@/store/api/bookingApi";
import { pageTransition } from "@/utils/animations";
import BookingTable from "@/components/admin/BookingTable";
import BookingModal from "@/components/admin/BookingModal";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import type { Booking } from "@/types";

const statusFilters: { value: string; label: string }[] = [
  { value: "", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "confirmed", label: "Confirmed" },
  { value: "completed", label: "Completed" },
  { value: "cancelled", label: "Cancelled" },
];

export default function AdminBookings() {
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const { data, isLoading } = useGetBookingsQuery({
    page,
    status: statusFilter || undefined,
    search: searchQuery || undefined,
  });

  const [deleteBooking] = useDeleteBookingMutation();

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this booking?")) return;
    try {
      await deleteBooking(id).unwrap();
      toast.success("Booking deleted");
    } catch {
      toast.error("Failed to delete booking");
    }
  };

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-6"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white font-heading">
          Bookings
        </h1>
        <p className="text-surface-300 mt-1">Manage all your bookings</p>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        {/* Search */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-surface-700" />
          <input
            type="text"
            placeholder="Search by name, email, or location..."
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-4 py-2.5 bg-surface-900 border border-surface-800 rounded-xl text-sm text-white placeholder-surface-700 outline-none focus:border-primary-500"
          />
        </div>

        {/* Status Filter */}
        <div className="flex gap-1 flex-wrap">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => {
                setStatusFilter(filter.value);
                setPage(1);
              }}
              className={`px-3 py-2 text-xs font-medium rounded-lg transition-colors ${
                statusFilter === filter.value
                  ? "bg-primary-600 text-white"
                  : "bg-surface-800 text-surface-300 hover:bg-surface-700"
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      {isLoading ? (
        <div className="flex items-center justify-center h-64">
          <LoadingSpinner size={40} />
        </div>
      ) : (
        <>
          <BookingTable
            bookings={data?.results ?? []}
            onView={setSelectedBooking}
            onDelete={handleDelete}
          />

          {/* Pagination */}
          {data && (data.next || data.previous) && (
            <div className="flex items-center justify-between">
              <p className="text-sm text-surface-700">
                Showing page {page} &middot; {data.count} total bookings
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => setPage((p) => Math.max(1, p - 1))}
                  disabled={!data.previous}
                  className="px-4 py-2 text-sm bg-surface-800 text-surface-300 rounded-lg disabled:opacity-50 hover:bg-surface-700 transition-colors"
                >
                  Previous
                </button>
                <button
                  onClick={() => setPage((p) => p + 1)}
                  disabled={!data.next}
                  className="px-4 py-2 text-sm bg-surface-800 text-surface-300 rounded-lg disabled:opacity-50 hover:bg-surface-700 transition-colors"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </>
      )}

      {/* Booking Detail Modal */}
      {selectedBooking && (
        <BookingModal
          booking={selectedBooking}
          onClose={() => setSelectedBooking(null)}
        />
      )}
    </motion.div>
  );
}
