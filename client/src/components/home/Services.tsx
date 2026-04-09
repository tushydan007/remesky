import { motion } from "framer-motion";
import {
  Heart,
  PartyPopper,
  Building2,
  Mic2,
  GraduationCap,
  Music,
  Users,
  Sparkles,
} from "lucide-react";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";

const services = [
  {
    icon: Heart,
    title: "Wedding Ceremonies",
    description:
      "Create magical moments with the perfect soundtrack for your special day.",
    color: "from-pink-500 to-rose-600",
  },
  {
    icon: PartyPopper,
    title: "Birthday Parties",
    description:
      "Turn your birthday into an unforgettable celebration with epic beats.",
    color: "from-amber-500 to-orange-600",
  },
  {
    icon: Building2,
    title: "Corporate Events",
    description:
      "Professional entertainment that elevates your brand experience.",
    color: "from-blue-500 to-cyan-600",
  },
  {
    icon: Mic2,
    title: "Concerts & Festivals",
    description:
      "High-energy performances that keep the crowd moving all night.",
    color: "from-primary-500 to-primary-700",
  },
  {
    icon: GraduationCap,
    title: "Graduation Parties",
    description:
      "Celebrate achievements with music that matches the excitement.",
    color: "from-green-500 to-emerald-600",
  },
  {
    icon: Music,
    title: "Club Events",
    description: "Bring the club atmosphere alive with electrifying DJ sets.",
    color: "from-violet-500 to-purple-700",
  },
  {
    icon: Users,
    title: "Social Gatherings",
    description:
      "From house parties to rallies, the perfect vibe for every gathering.",
    color: "from-red-500 to-rose-700",
  },
  {
    icon: Sparkles,
    title: "Custom Events",
    description:
      "Got something unique? We tailor the experience to your exact needs.",
    color: "from-teal-500 to-cyan-700",
  },
];

export default function Services() {
  return (
    <section className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          badge="Our Services"
          title="Events We Bring To Life"
          subtitle="No matter the occasion, DJ Remesky brings the perfect energy and soundtrack to make your event legendary."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6"
        >
          {services.map((service) => (
            <motion.div key={service.title} variants={fadeInUp}>
              <Card
                variant="glass"
                className="h-full group cursor-default p-5 sm:p-6"
              >
                <div
                  className={`w-12 h-12 rounded-xl bg-linear-to-br ${service.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <service.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-surface-300 leading-relaxed">
                  {service.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
