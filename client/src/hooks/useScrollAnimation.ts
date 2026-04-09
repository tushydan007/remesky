import { useInView } from "framer-motion";
import { useRef } from "react";
import type { RefObject } from "react";

interface ScrollAnimationOptions {
  once?: boolean;
  margin?: string;
  amount?: "some" | "all" | number;
}

export function useScrollAnimation(options: ScrollAnimationOptions = {}) {
  const ref = useRef<HTMLDivElement>(null);
  const margin = (options.margin ??
    "-100px") as `${number}px ${number}px ${number}px ${number}px`;
  const isInView = useInView(ref as RefObject<Element>, {
    once: options.once ?? true,
    margin,
    amount: options.amount ?? "some",
  });

  return { ref, isInView };
}
