"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

interface PopInWhenVisibleProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function PopInWhenVisible({
  children,
  className,
  delay = 0,
}: PopInWhenVisibleProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.15 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, scale: 0.88, y: 20 }}
      animate={inView ? { opacity: 1, scale: 1, y: 0 } : {}}
      transition={{
        type: "spring",
        stiffness: 320,
        damping: 22,
        delay,
      }}
    >
      {children}
    </motion.div>
  );
}
