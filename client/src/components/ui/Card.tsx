import { type ReactNode } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import clsx from "clsx";

interface CardProps extends HTMLMotionProps<"div"> {
  children: ReactNode;
  variant?: "default" | "glass" | "gradient";
  hover?: boolean;
}

export default function Card({
  children,
  variant = "default",
  hover = true,
  className,
  ...props
}: CardProps) {
  const variantClasses = {
    default: "bg-surface-900 border border-surface-800",
    glass: "bg-white/5 backdrop-blur-xl border border-white/10",
    gradient:
      "bg-gradient-to-br from-primary-900/40 to-surface-900 border border-primary-800/30",
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, transition: { duration: 0.2 } } : undefined}
      className={clsx(
        "rounded-2xl p-6",
        variantClasses[variant],
        hover &&
          "transition-shadow duration-300 hover:shadow-xl hover:shadow-primary-900/20",
        className,
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
