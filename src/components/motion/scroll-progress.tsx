import type { FC, ReactNode } from "react";

import { motion, useSpring } from "motion/react";
import { usePageScroll } from "@/hooks/use-section-scroll";

export const ScrollProgress: FC = (): ReactNode => {
  const { scrollYProgress } = usePageScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed inset-x-0 top-0 z-80 h-0.5 origin-left bg-ignition will-change-transform"
      style={{ scaleX }}
    />
  );
};
