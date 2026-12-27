"use client";

import type { ReactNode } from "react";
import { MotionConfig } from "motion/react";

export default function PageTransition({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="animate-page-fade-in">{children}</div>
    </MotionConfig>
  );
}
