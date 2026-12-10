"use client";

import { useRef } from "react";
import { motion, useInView } from "motion/react";

interface CountUpProps {
  target: string;
  className?: string;
}

export default function CountUp({ target, className = "" }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0.6, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0.6, y: 8 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {target}
    </motion.span>
  );
}
