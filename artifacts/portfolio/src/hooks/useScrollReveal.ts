import { useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

export type ScrollRevealType = "fadeUp" | "fadeDown" | "fadeLeft" | "fadeRight" | "scale" | "rotate";

interface ScrollRevealOptions {
  threshold?: number;
  once?: boolean;
  amount?: "some" | "all" | number;
  delay?: number;
  type?: ScrollRevealType;
}

export function useScrollReveal(options: ScrollRevealOptions = {}) {
  const {
    threshold = 0.15,
    once = true,
    amount = "some",
    delay = 0,
    type = "fadeUp"
  } = options;

  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount });
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  // Get animation variants based on type
  const getAnimationVariants = () => {
    const defaultTransition = { 
      type: "spring", 
      stiffness: 260, 
      damping: 20, 
      mass: 0.5 
    };

    const variants: Record<ScrollRevealType, { initial: any; animate: any }> = {
      fadeUp: {
        initial: { opacity: 0, y: 30 },
        animate: { opacity: 1, y: 0, transition: defaultTransition }
      },
      fadeDown: {
        initial: { opacity: 0, y: -30 },
        animate: { opacity: 1, y: 0, transition: defaultTransition }
      },
      fadeLeft: {
        initial: { opacity: 0, x: -30 },
        animate: { opacity: 1, x: 0, transition: defaultTransition }
      },
      fadeRight: {
        initial: { opacity: 0, x: 30 },
        animate: { opacity: 1, x: 0, transition: defaultTransition }
      },
      scale: {
        initial: { opacity: 0, scale: 0.9 },
        animate: { opacity: 1, scale: 1, transition: defaultTransition }
      },
      rotate: {
        initial: { opacity: 0, scale: 0.9, rotate: -4 },
        animate: { opacity: 1, scale: 1, rotate: 0, transition: defaultTransition }
      }
    };
    return variants[type];
  };

  return {
    ref,
    isInView: hasAnimated || isInView,
    shouldAnimate: isInView,
    variants: getAnimationVariants(),
    delay
  };
}
