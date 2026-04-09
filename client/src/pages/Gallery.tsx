import { motion } from "framer-motion";
import { Camera, Play } from "lucide-react";
import {
  pageTransition,
  fadeInUp,
  staggerContainer,
  scaleIn,
} from "@/utils/animations";
import SectionHeading from "@/components/ui/SectionHeading";
import CTA from "@/components/home/CTA";

const galleryItems = [
  {
    type: "image",
    title: "Wedding Reception",
    category: "Wedding",
    gradient: "from-pink-600/40 to-rose-900/40",
  },
  {
    type: "video",
    title: "Corporate Gala Night",
    category: "Corporate",
    gradient: "from-blue-600/40 to-cyan-900/40",
  },
  {
    type: "image",
    title: "Birthday Bash",
    category: "Birthday",
    gradient: "from-amber-600/40 to-orange-900/40",
  },
  {
    type: "image",
    title: "Festival Set",
    category: "Festival",
    gradient: "from-primary-600/40 to-purple-900/40",
  },
  {
    type: "video",
    title: "Club Night",
    category: "Club",
    gradient: "from-violet-600/40 to-indigo-900/40",
  },
  {
    type: "image",
    title: "Graduation Party",
    category: "Graduation",
    gradient: "from-green-600/40 to-emerald-900/40",
  },
  {
    type: "image",
    title: "Outdoor Concert",
    category: "Concert",
    gradient: "from-red-600/40 to-rose-900/40",
  },
  {
    type: "video",
    title: "House Party Mix",
    category: "Party",
    gradient: "from-teal-600/40 to-cyan-900/40",
  },
  {
    type: "image",
    title: "Beach Party",
    category: "Party",
    gradient: "from-sky-600/40 to-blue-900/40",
  },
];

export default function Gallery() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      {/* Hero */}
      <section className="relative pt-36 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-linear-to-b from-primary-950/40 to-surface-950" />
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute bottom-0 right-1/4 w-80 h-80 bg-accent-500 rounded-full blur-[120px]"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Gallery"
            title="Event Highlights"
            subtitle="A glimpse into the unforgettable moments at events powered by DJ Remesky."
          />
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-24 pt-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6"
          >
            {galleryItems.map((item, index) => (
              <motion.div
                key={index}
                variants={index % 2 === 0 ? fadeInUp : scaleIn}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="group relative aspect-4/3 rounded-2xl overflow-hidden cursor-pointer"
              >
                {/* Gradient placeholder for images/videos */}
                <div
                  className={`absolute inset-0 bg-linear-to-br ${item.gradient}`}
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-transparent to-transparent" />

                {/* Decorative music elements */}
                <motion.div
                  className="absolute inset-0 flex items-center justify-center"
                  initial={{ opacity: 0.3 }}
                  whileHover={{ opacity: 0.15 }}
                >
                  <div className="text-6xl opacity-20 select-none">
                    {item.type === "video" ? "🎬" : "🎵"}
                  </div>
                </motion.div>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-primary-600/0 group-hover:bg-primary-600/20 transition-colors duration-300 flex items-center justify-center">
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    whileHover={{ scale: 1, opacity: 1 }}
                    className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center"
                  >
                    {item.type === "video" ? (
                      <Play className="w-6 h-6 text-white fill-white" />
                    ) : (
                      <Camera className="w-6 h-6 text-white" />
                    )}
                  </motion.div>
                </div>

                {/* Info */}
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <span className="text-xs font-medium text-primary-300 bg-primary-500/20 px-2 py-0.5 rounded-full">
                    {item.category}
                  </span>
                  <h3 className="text-white font-semibold mt-2">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-surface-700 mt-8 text-sm"
          >
            Replace these placeholders with actual event photos and videos for
            the full experience.
          </motion.p>
        </div>
      </section>

      <CTA />
    </motion.div>
  );
}
