import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Music,
  Mail,
  Phone,
  MapPin,
  Instagram,
  Facebook,
  Twitter,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/utils/animations";

export default function Footer() {
  return (
    <footer className="bg-surface-950 border-t border-surface-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12"
        >
          {/* Brand */}
          <motion.div variants={fadeInUp}>
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-linear-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold font-heading text-white">
                Remesky
              </span>
            </Link>
            <p className="text-surface-300 text-sm leading-relaxed">
              Premium DJ services for weddings, parties, corporate events, and
              more. Making your events unforgettable with the perfect
              soundtrack.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3">
              {["Home", "About", "Book Now", "Gallery", "Contact"].map(
                (item) => (
                  <li key={item}>
                    <Link
                      to={
                        item === "Home"
                          ? "/"
                          : item === "Book Now"
                            ? "/booking"
                            : `/${item.toLowerCase()}`
                      }
                      className="text-surface-300 hover:text-primary-400 transition-colors text-sm"
                    >
                      {item}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </motion.div>

          {/* Services */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold mb-4">Services</h3>
            <ul className="space-y-3 text-sm text-surface-300">
              <li>Wedding Entertainment</li>
              <li>Birthday Parties</li>
              <li>Corporate Events</li>
              <li>Club Nights</li>
              <li>Festivals & Concerts</li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div variants={fadeInUp}>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3 text-surface-300 text-sm">
                <Mail className="w-4 h-4 text-primary-400 shrink-0" />
                <span>bookings@remesky.com</span>
              </li>
              <li className="flex items-center gap-3 text-surface-300 text-sm">
                <Phone className="w-4 h-4 text-primary-400 shrink-0" />
                <span>+234 803 749 2974</span>
              </li>
              <li className="flex items-center gap-3 text-surface-300 text-sm">
                <MapPin className="w-4 h-4 text-primary-400 shrink-0" />
                <span>FCT Abuja, Nigeria</span>
              </li>
            </ul>
            <div className="flex gap-3 mt-6">
              {[Instagram, Facebook, Twitter].map((Icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 bg-surface-800 hover:bg-primary-600 rounded-xl flex items-center justify-center transition-colors"
                >
                  <Icon className="w-4 h-4 text-white" />
                </motion.a>
              ))}
            </div>
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 pt-8 border-t border-surface-800 text-center"
        >
          <p className="text-sm text-surface-500">
            &copy; {new Date().getFullYear()} Remesky. All rights reserved.
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
