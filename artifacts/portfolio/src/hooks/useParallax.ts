import { useViewportScroll, useTransform, MotionValue } from "framer-motion";
import { useRef } from "react";

interface UseParallaxOptions {
  offset?: number;
  speed?: number;
}

export function useParallax(options: UseParallaxOptions = {}) {
  const { offset = 50, speed = 0.5 } = options;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollY } = useViewportScroll();

  // Create a transform that follows scroll position
  const y = useTransform(scrollY, (latest) => latest * speed - offset);

  return { ref, y };
}

export function useScrollVelocity() {
  const { scrollY } = useViewportScroll();
  const ref = useRef<HTMLDivElement>(null);

  return { ref, scrollY };
}
