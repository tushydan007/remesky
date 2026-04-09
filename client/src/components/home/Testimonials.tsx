import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { fadeInUp, staggerContainer } from "@/utils/animations";
import SectionHeading from "@/components/ui/SectionHeading";

const testimonials = [
  {
    name: "Amaka Johnson",
    role: "Bride",
    content:
      "DJ Remesky was incredible at our wedding! The energy was perfect, and he read the crowd beautifully. Everyone was on the dance floor all night.",
    rating: 5,
  },
  {
    name: "Chidi Okafor",
    role: "Corporate Event Planner",
    content:
      "We've hired Remesky for multiple corporate events, and he never disappoints. Professional, punctual, and always brings the right vibes.",
    rating: 5,
  },
  {
    name: "Funke Adeyemi",
    role: "Birthday Celebrant",
    content:
      "My 30th birthday was a night to remember! DJ Remesky curated the perfect playlist and kept everyone entertained throughout the event.",
    rating: 5,
  },
  {
    name: "Emeka Nwankwo",
    role: "Concert Organizer",
    content:
      "Remesky is a true professional. His mixing skills are top-notch and he knows how to build energy throughout a set. Highly recommended!",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary-600/10 rounded-full blur-[120px]" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeading
          badge="Testimonials"
          title="What Our Clients Say"
          subtitle="Don't take our word for it — hear from the amazing people we've had the pleasure of entertaining."
        />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6"
        >
          {testimonials.map((testimonial) => (
            <motion.div
              key={testimonial.name}
              variants={fadeInUp}
              className="relative bg-surface-900/50 backdrop-blur-sm border border-surface-800 rounded-2xl p-6 sm:p-8 hover:border-primary-700/30 transition-colors duration-300"
            >
              <Quote className="w-8 h-8 text-primary-500/30 mb-4" />
              <p className="text-surface-200 leading-relaxed mb-6">
                &ldquo;{testimonial.content}&rdquo;
              </p>
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold text-white">{testimonial.name}</p>
                  <p className="text-sm text-surface-300">{testimonial.role}</p>
                </div>
                <div className="flex gap-1">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-accent-400 text-accent-400"
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
