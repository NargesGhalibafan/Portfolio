"use client";

import {motion, useTransform, type MotionValue} from "framer-motion";

type ScrollLetterStackProps = {
  letters: string[];
  side: "left" | "right";
  scrollProgress: MotionValue<number>;
};

export function ScrollLetterStack({letters, side, scrollProgress}: ScrollLetterStackProps) {
  const stepCount = letters.length + 1;
  const sideClass = side === "left" ? "left-2 items-start md:left-6 xl:left-10" : "right-2 items-end md:right-6 xl:right-10";

  return (
    <div aria-hidden className={`pointer-events-none fixed top-1/2 z-[1] hidden -translate-y-1/2 flex-col ${sideClass} md:flex`}>
      {letters.map((letter, index) => (
        <ScrollLetter key={`${side}-${letter}-${index}`} letter={letter} index={index} stepCount={stepCount} side={side} scrollProgress={scrollProgress} />
      ))}
    </div>
  );
}

function ScrollLetter({
  letter,
  index,
  stepCount,
  side,
  scrollProgress
}: {
  letter: string;
  index: number;
  stepCount: number;
  side: "left" | "right";
  scrollProgress: MotionValue<number>;
}) {
  const start = index / stepCount;
  const center = (index + 0.5) / stepCount;
  const end = (index + 1) / stepCount;
  const isFirst = index === 0;
  const opacity = useTransform(scrollProgress, [start, center, end], [isFirst ? 0.22 : 0, 0.22, 0]);
  const y = useTransform(scrollProgress, [start, center, end], [isFirst ? 0 : -80, 0, 120]);
  const rotate = useTransform(scrollProgress, [start, center, end], [isFirst ? 0 : side === "left" ? -8 : 8, 0, side === "left" ? 8 : -8]);
  const blurValue = useTransform(scrollProgress, [start, center, end], [isFirst ? 0 : 8, 0, 10]);
  const scale = useTransform(scrollProgress, [start, center, end], [isFirst ? 1 : 0.92, 1, 0.96]);
  const filter = useTransform(blurValue, (value) => `blur(${value}px)`);
  const originClass = side === "left" ? "origin-left" : "origin-right";

  return (
    <motion.span
      style={{opacity, y, rotate, scale, filter}}
      className={`absolute top-1/2 -translate-y-1/2 ${originClass} font-display text-[17vw] font-semibold leading-none text-text mix-blend-multiply dark:mix-blend-screen lg:text-[14vw]`}
    >
      {letter}
    </motion.span>
  );
}
