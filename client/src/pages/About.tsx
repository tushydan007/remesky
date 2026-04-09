import { motion } from "framer-motion";
import { Music, Award, Heart, Clock, Users, Zap } from "lucide-react";
import {
  pageTransition,
  fadeInUp,
  fadeInLeft,
  fadeInRight,
  staggerContainer,
} from "@/utils/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import Card from "@/components/ui/Card";
import CTA from "@/components/home/CTA";

const milestones = [
  {
    year: "2018",
    title: "The Beginning",
    description:
      "Started DJing at local events and small house parties in Lagos.",
  },
  {
    year: "2019",
    title: "First Major Gig",
    description:
      "Performed at a 500-person corporate event, marking a career milestone.",
  },
  {
    year: "2020",
    title: "Going Digital",
    description:
      "Pivoted to virtual events during the pandemic, reaching a global audience.",
  },
  {
    year: "2021",
    title: "Brand Growth",
    description:
      "Became one of the most sought-after DJs for weddings across Nigeria.",
  },
  {
    year: "2023",
    title: "Remesky.com Launch",
    description:
      "Launched the online booking platform for seamless event booking.",
  },
  {
    year: "2024",
    title: "500+ Events",
    description:
      "Celebrated over 500 successful events with clients across the country.",
  },
];

const values = [
  {
    icon: Music,
    title: "Passion for Music",
    description:
      "Every set is crafted with love, energy, and an acute understanding of what makes people move.",
  },
  {
    icon: Award,
    title: "Professionalism",
    description:
      "Punctual, well-prepared, and always exceeding expectations at every event.",
  },
  {
    icon: Heart,
    title: "Client-Centered",
    description:
      "Your vision is our priority. We work closely with you to deliver exactly what you want.",
  },
  {
    icon: Clock,
    title: "Reliability",
    description:
      "Rain or shine, we show up ready to deliver an unforgettable experience.",
  },
  {
    icon: Users,
    title: "Crowd Connection",
    description:
      "Reading the room is an art — we master it to keep every guest engaged.",
  },
  {
    icon: Zap,
    title: "High Energy",
    description:
      "From the first beat to the last, we bring electrifying energy that never fades.",
  },
];

export default function About() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero Section */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/40 to-surface-950" />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-20 right-1/4 w-72 h-72 bg-primary-600 rounded-full blur-[100px]"
        />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block mb-4 px-4 py-1.5 text-sm font-semibold text-primary-400 bg-primary-500/10 border border-primary-500/20 rounded-full"
            >
              About Us
            </motion.span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              The Story Behind{" "}
              <span className="bg-linear-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
                DJ Remesky
              </span>
            </h1>
            <p className="text-lg text-surface-300 leading-relaxed">
              More than just a DJ — Remesky is an experience. With years of
              expertise in reading crowds, curating unforgettable playlists, and
              delivering high-energy performances, every event becomes a story
              worth telling.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Values"
            title="What Sets Us Apart"
            subtitle="The principles that guide every performance and interaction."
          />
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {values.map((value) => (
              <motion.div key={value.title} variants={fadeInUp}>
                <Card variant="glass" className="h-full">
                  <value.icon className="w-10 h-10 text-primary-400 mb-4" />
                  <h3 className="text-lg font-semibold text-white mb-2">
                    {value.title}
                  </h3>
                  <p className="text-sm text-surface-300 leading-relaxed">
                    {value.description}
                  </p>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 relative overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-surface-950 via-primary-950/10 to-surface-950" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Our Journey"
            title="The Timeline"
            subtitle="From humble beginnings to becoming one of the most booked DJs."
          />

          <div className="mt-16 relative">
            {/* Vertical line */}
            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-linear-to-b from-primary-500 via-primary-700 to-transparent" />

            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                variants={index % 2 === 0 ? fadeInLeft : fadeInRight}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                className={`relative flex items-center mb-14 last:mb-0 ${
                  index % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                }`}
              >
                {/* Dot */}
                <div className="absolute left-4 md:left-1/2 w-3 h-3 bg-primary-500 rounded-full -translate-x-1/2 z-10 shadow-lg shadow-primary-500/30" />

                {/* Content */}
                <div
                  className={`ml-12 md:ml-0 md:w-1/2 ${index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"}`}
                >
                  <span className="text-sm font-bold text-primary-400">
                    {milestone.year}
                  </span>
                  <h3 className="text-lg font-semibold text-white mt-1">
                    {milestone.title}
                  </h3>
                  <p className="text-sm text-surface-300 mt-1">
                    {milestone.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CTA />
    </motion.div>
  );
}
