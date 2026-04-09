import { motion } from "framer-motion";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import type { MonthlyDataPoint, EventTypeDataPoint } from "@/types";
import { fadeInUp } from "@/utils/animations";

const COLORS = [
  "#7c3aed",
  "#ec4899",
  "#f59e0b",
  "#10b981",
  "#3b82f6",
  "#8b5cf6",
  "#ef4444",
  "#06b6d4",
  "#f97316",
  "#84cc16",
  "#a855f7",
  "#14b8a6",
];

interface BookingChartProps {
  monthlyData: MonthlyDataPoint[];
  eventTypeData: EventTypeDataPoint[];
}

interface CustomTooltipProps {
  active?: boolean;
  payload?: Array<{
    value: number;
    payload: MonthlyDataPoint | EventTypeDataPoint;
  }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: CustomTooltipProps) {
  if (!active || !payload?.length) return null;
  const entry = payload[0];
  if (!entry) return null;
  return (
    <div className="bg-surface-800 border border-surface-700 rounded-lg px-3 py-2 text-sm">
      <p className="text-white font-medium">{label}</p>
      <p className="text-primary-400">{entry.value} bookings</p>
    </div>
  );
}

export default function BookingCharts({
  monthlyData,
  eventTypeData,
}: BookingChartProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Monthly Bar Chart */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        className="bg-surface-900 border border-surface-800 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">
          Monthly Bookings
        </h3>
        {monthlyData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyData}>
              <XAxis
                dataKey="month"
                stroke="#3f3f46"
                tick={{ fill: "#a1a1aa", fontSize: 12 }}
              />
              <YAxis
                stroke="#3f3f46"
                tick={{ fill: "#a1a1aa", fontSize: 12 }}
                allowDecimals={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="count"
                fill="#7c3aed"
                radius={[6, 6, 0, 0]}
                maxBarSize={50}
              />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-64 text-surface-700">
            No booking data yet
          </div>
        )}
      </motion.div>

      {/* Event Type Pie Chart */}
      <motion.div
        variants={fadeInUp}
        initial="hidden"
        animate="visible"
        transition={{ delay: 0.1 }}
        className="bg-surface-900 border border-surface-800 rounded-2xl p-6"
      >
        <h3 className="text-lg font-semibold text-white mb-6">Event Types</h3>
        {eventTypeData.length > 0 ? (
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={eventTypeData}
                dataKey="count"
                nameKey="type"
                cx="50%"
                cy="50%"
                outerRadius={100}
                strokeWidth={2}
                stroke="#18181b"
              >
                {eventTypeData.map((_, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={COLORS[index % COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
              <Legend
                formatter={(value: string) => (
                  <span className="text-sm text-surface-300">{value}</span>
                )}
              />
            </PieChart>
          </ResponsiveContainer>
        ) : (
          <div className="flex items-center justify-center h-64 text-surface-700">
            No event data yet
          </div>
        )}
      </motion.div>
    </div>
  );
}
