"use client";

import {motion, useMotionValue, useSpring, useTransform, type MotionValue} from "framer-motion";
import {useEffect} from "react";

export function HeroBackgroundElements({scrollProgress}: {scrollProgress: MotionValue<number>}) {
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, {stiffness: 60, damping: 24, mass: 0.6});
  const springY = useSpring(pointerY, {stiffness: 60, damping: 24, mass: 0.6});
  const gridY = useTransform(scrollProgress, [0, 1], [0, 80]);
  const frameRotate = useTransform(scrollProgress, [0, 1], [-2, 5]);
  const curvePath = useTransform(scrollProgress, [0, 1], [0.18, 0.72]);
  const reverseX = useTransform(springX, (value) => value * -0.7);
  const softY = useTransform(springY, (value) => value * 0.5);

  useEffect(() => {
    const onPointerMove = (event: PointerEvent) => {
      pointerX.set((event.clientX / window.innerWidth - 0.5) * 26);
      pointerY.set((event.clientY / window.innerHeight - 0.5) * 26);
    };

    window.addEventListener("pointermove", onPointerMove);
    return () => window.removeEventListener("pointermove", onPointerMove);
  }, [pointerX, pointerY]);

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
      <motion.div style={{y: gridY}} className="editorial-grid absolute inset-0 opacity-70" />
      <div className="noise absolute inset-0 opacity-[var(--grain-opacity)]" />

      <motion.div
        style={{x: springX, y: springY, rotate: frameRotate}}
        className="absolute left-[12%] top-[18%] h-32 w-48 rounded-[26px] border border-line/70 bg-surface/18 backdrop-blur-[2px]"
      >
        <span className="absolute -left-2 -top-2 h-3 w-3 rounded-full border border-accent bg-bg" />
        <span className="absolute -right-2 -top-2 h-3 w-3 rounded-full border border-accent bg-bg" />
        <span className="absolute -bottom-2 -left-2 h-3 w-3 rounded-full border border-accent bg-bg" />
        <span className="absolute -bottom-2 -right-2 h-3 w-3 rounded-full border border-accent bg-bg" />
      </motion.div>

      <motion.div style={{x: reverseX, y: softY}} className="absolute right-[16%] top-[20%] hidden h-40 w-56 rounded-[2rem] border border-line/60 bg-surface/10 blur-[0.2px] lg:block">
        <div className="absolute inset-x-6 top-8 h-px bg-line" />
        <div className="absolute left-6 top-14 h-8 w-28 rounded-full border border-line" />
        <div className="absolute bottom-7 right-7 h-14 w-24 rounded-2xl border border-accent/45" />
      </motion.div>

      <motion.svg className="absolute left-[18%] top-[55%] h-56 w-[42rem] opacity-50" viewBox="0 0 680 220" fill="none">
        <motion.path
          d="M8 174C92 30 178 28 266 112C357 199 430 201 504 92C555 17 613 20 672 72"
          stroke="rgb(var(--color-accent) / 0.42)"
          strokeWidth="1.4"
          strokeDasharray="7 12"
          style={{pathLength: curvePath}}
        />
      </motion.svg>

      <div className="absolute bottom-[18%] left-[9%] hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-muted md:flex">
        <span className="h-px w-16 bg-line" />
        UX FLOW
      </div>
      <div className="absolute right-[9%] top-[58%] hidden items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-muted md:flex">
        WIREFRAME
        <span className="h-px w-16 bg-line" />
      </div>
      <div className="absolute bottom-[12%] right-[20%] rounded-full border border-line px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-muted">
        SYSTEM
      </div>
      <div className="absolute left-[44%] top-[14%] hidden rounded-full border border-line px-4 py-2 text-[10px] font-bold uppercase tracking-[0.3em] text-muted lg:block">
        INTERACTION
      </div>

      <div className="absolute left-1/2 top-[12%] h-2 w-2 rounded-full bg-accent/50" />
      <div className="absolute bottom-[26%] right-[32%] h-1.5 w-1.5 rounded-full bg-sage/60" />
      <div className="absolute bottom-[35%] left-[32%] h-px w-32 rotate-45 bg-line" />
      <div className="absolute right-[28%] top-[34%] h-24 w-px bg-line" />
    </div>
  );
}
