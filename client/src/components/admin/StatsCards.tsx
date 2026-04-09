import { motion } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/utils/animations";

interface StatCard {
  label: string;
  value: number;
  icon: LucideIcon;
  color: string;
  bgColor: string;
}

interface StatsCardsProps {
  stats: StatCard[];
}

export default function StatsCards({ stats }: StatsCardsProps) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          variants={fadeInUp}
          whileHover={{ y: -2 }}
          className="bg-surface-900 border border-surface-800 rounded-2xl p-6"
        >
          <div className="flex items-center justify-between mb-4">
            <div
              className={`w-10 h-10 ${stat.bgColor} rounded-xl flex items-center justify-center`}
            >
              <stat.icon className={`w-5 h-5 ${stat.color}`} />
            </div>
          </div>
          <p className="text-2xl font-bold text-white">{stat.value}</p>
          <p className="text-sm text-surface-300 mt-1">{stat.label}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
