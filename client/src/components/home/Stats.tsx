import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface CounterProps {
  target: number;
  suffix?: string;
  isInView: boolean;
}

function AnimatedCounter({ target, suffix = "", isInView }: CounterProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(
    count,
    (latest) => `${Math.round(latest)}${suffix}`,
  );

  useEffect(() => {
    if (isInView) {
      const controls = animate(count, target, {
        duration: 2,
        ease: "easeOut",
      });
      return () => controls.stop();
    }
  }, [isInView, count, target]);

  return (
    <motion.span className="text-4xl md:text-5xl font-bold bg-linear-to-r from-primary-400 to-accent-400 bg-clip-text text-transparent">
      {rounded}
    </motion.span>
  );
}

const stats = [
  { value: 500, suffix: "+", label: "Events Completed" },
  { value: 8, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Corporate Clients" },
  { value: 100, suffix: "%", label: "Client Satisfaction" },
];

export default function Stats() {
  const { ref, isInView } = useScrollAnimation();

  return (
    <section className="py-16 md:py-24 relative">
      <div className="absolute inset-0 bg-linear-to-b from-primary-950/20 via-surface-950 to-surface-950" />
      <div
        ref={ref}
        className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.15 },
            },
          }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={{
                hidden: { opacity: 0, y: 30 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="text-center py-6 md:py-8"
            >
              <AnimatedCounter
                target={stat.value}
                suffix={stat.suffix}
                isInView={isInView}
              />
              <p className="mt-2 text-sm md:text-base text-surface-300">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
