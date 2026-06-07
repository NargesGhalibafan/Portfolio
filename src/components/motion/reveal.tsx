"use client";

import {motion} from "framer-motion";
import type {ReactNode} from "react";

export function Reveal({children, className = "", delay = 0}: {children: ReactNode; className?: string; delay?: number}) {
  return (
    <motion.div
      initial={{opacity: 0, y: 28}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: false, margin: "-80px"}}
      transition={{duration: 0.75, ease: [0.16, 1, 0.3, 1], delay}}
      className={className}
    >
      {children}
    </motion.div>
  );
}
