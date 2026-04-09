import { motion } from "framer-motion";
import {
  CalendarDays,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  AlertCircle,
} from "lucide-react";
import {
  useGetDashboardStatsQuery,
  useGetBookingsQuery,
} from "@/store/api/bookingApi";
import { pageTransition, fadeInUp } from "@/utils/animations";
import StatsCards from "@/components/admin/StatsCards";
import BookingCharts from "@/components/admin/BookingCharts";
import LoadingSpinner from "@/components/ui/LoadingSpinner";
import { format, parseISO } from "date-fns";
import type { BookingStatus } from "@/types";
import clsx from "clsx";

const statusColors: Record<BookingStatus, string> = {
  pending: "text-amber-400",
  confirmed: "text-green-400",
  completed: "text-blue-400",
  cancelled: "text-red-400",
};

export default function Dashboard() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStatsQuery();
  const { data: bookingsData, isLoading: bookingsLoading } =
    useGetBookingsQuery({ page: 1 });

  if (statsLoading || bookingsLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <LoadingSpinner size={48} />
      </div>
    );
  }

  const statCards = stats
    ? [
        {
          label: "Total Bookings",
          value: stats.total_bookings,
          icon: CalendarDays,
          color: "text-primary-400",
          bgColor: "bg-primary-500/10",
        },
        {
          label: "Pending",
          value: stats.pending_bookings,
          icon: Clock,
          color: "text-amber-400",
          bgColor: "bg-amber-500/10",
        },
        {
          label: "Confirmed",
          value: stats.confirmed_bookings,
          icon: CheckCircle,
          color: "text-green-400",
          bgColor: "bg-green-500/10",
        },
        {
          label: "Completed",
          value: stats.completed_bookings,
          icon: TrendingUp,
          color: "text-blue-400",
          bgColor: "bg-blue-500/10",
        },
        {
          label: "Cancelled",
          value: stats.cancelled_bookings,
          icon: XCircle,
          color: "text-red-400",
          bgColor: "bg-red-500/10",
        },
        {
          label: "This Month",
          value: stats.this_month_bookings,
          icon: AlertCircle,
          color: "text-cyan-400",
          bgColor: "bg-cyan-500/10",
        },
      ]
    : [];

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-8"
    >
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white font-heading">
          Dashboard
        </h1>
        <p className="text-surface-300 mt-1">Welcome back, DJ Remesky</p>
      </div>

      {/* Stats */}
      <StatsCards stats={statCards} />

      {/* Charts */}
      {stats && (
        <BookingCharts
          monthlyData={stats.monthly_data}
          eventTypeData={stats.event_type_data}
        />
      )}

      {/* Recent Bookings */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-surface-900 border border-surface-800 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">
          Recent Bookings
        </h3>
        {bookingsData && bookingsData.results.length > 0 ? (
          <div className="space-y-3">
            {bookingsData.results.slice(0, 5).map((booking) => (
              <div
                key={booking.id}
                className="flex items-center justify-between p-3 bg-surface-800/30 rounded-xl"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 bg-primary-500/10 rounded-lg flex items-center justify-center shrink-0">
                    <CalendarDays className="w-5 h-5 text-primary-400" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">
                      {booking.client_name}
                    </p>
                    <p className="text-xs text-surface-700">
                      {booking.event_type_display} &middot;{" "}
                      {format(parseISO(booking.event_date), "MMM dd, yyyy")}
                    </p>
                  </div>
                </div>
                <span
                  className={clsx(
                    "text-xs font-medium capitalize",
                    statusColors[booking.status],
                  )}
                >
                  {booking.status}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-surface-700 py-8">No bookings yet</p>
        )}
      </motion.div>
    </motion.div>
  );
}
