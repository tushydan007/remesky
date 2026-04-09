import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  CalendarDays,
  LogOut,
  Music,
  ExternalLink,
} from "lucide-react";
import { useAuth } from "@/hooks/useAuth";
import { useLogoutMutation } from "@/store/api/authApi";
import clsx from "clsx";

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
];

interface SidebarProps {
  onClose: () => void;
}

export default function AdminSidebar({ onClose }: SidebarProps) {
  const location = useLocation();
  const { logout: clearAuth, user } = useAuth();
  const [logoutApi] = useLogoutMutation();

  const handleLogout = async () => {
    try {
      await logoutApi().unwrap();
    } catch {
      // Proceed with logout even if API fails
    }
    clearAuth();
  };

  return (
    <div className="h-screen bg-surface-900 border-r border-surface-800 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-surface-800">
        <Link to="/admin" className="flex items-center gap-2" onClick={onClose}>
          <div className="w-9 h-9 bg-linear-to-br from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
            <Music className="w-4 h-4 text-white" />
          </div>
          <div>
            <span className="text-lg font-bold font-heading text-white block leading-tight">
              Remesky
            </span>
            <span className="text-xs text-surface-700">Admin Panel</span>
          </div>
        </Link>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-1">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link key={item.href} to={item.href} onClick={onClose}>
              <motion.div
                whileHover={{ x: 2 }}
                className={clsx(
                  "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors",
                  isActive
                    ? "bg-primary-600/20 text-primary-400 border border-primary-600/20"
                    : "text-surface-300 hover:text-white hover:bg-surface-800",
                )}
              >
                <item.icon className="w-5 h-5" />
                {item.label}
              </motion.div>
            </Link>
          );
        })}

        <Link to="/" onClick={onClose}>
          <motion.div
            whileHover={{ x: 2 }}
            className="flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-surface-300 hover:text-white hover:bg-surface-800 transition-colors"
          >
            <ExternalLink className="w-5 h-5" />
            View Site
          </motion.div>
        </Link>
      </nav>

      {/* User & Logout */}
      <div className="p-4 border-t border-surface-800">
        {user && (
          <div className="mb-3 px-4">
            <p className="text-sm font-medium text-white">{user.username}</p>
            <p className="text-xs text-surface-700">{user.email}</p>
          </div>
        )}
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
        >
          <LogOut className="w-5 h-5" />
          Logout
        </button>
      </div>
    </div>
  );
}
