"use client";

import {motion} from "framer-motion";
import type {ReactNode} from "react";

export function ImageReveal({children, className = ""}: {children: ReactNode; className?: string}) {
  return (
    <motion.div
      initial={{clipPath: "inset(14% 0 14% 0 round 28px)", opacity: 0, scale: 0.985}}
      whileInView={{clipPath: "inset(0% 0 0% 0 round 28px)", opacity: 1, scale: 1}}
      viewport={{once: false, margin: "-120px"}}
      transition={{duration: 0.95, ease: [0.16, 1, 0.3, 1]}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
