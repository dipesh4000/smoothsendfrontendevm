"use client";

import { motion, useMotionValue, useTransform, animate } from "framer-motion";
import { useEffect, useState } from "react";

export function Typewriter({ texts }: { texts: string[] }) {
  const [index, setIndex] = useState(0);
  const textIndex = useMotionValue(0);
  const baseText = useTransform(textIndex, (latest) => texts[index].slice(0, Math.round(latest)));
  const [cursorVisible, setCursorVisible] = useState(true);

  useEffect(() => {
    const controls = animate(textIndex, texts[index].length, {
      type: "tween",
      duration: 2,
      ease: "easeInOut",
      onComplete: () => {
        setTimeout(() => {
          animate(textIndex, 0, {
            type: "tween",
            duration: 1,
            ease: "easeInOut",
            onComplete: () => {
              setIndex((prev) => (prev + 1) % texts.length);
            },
          });
        }, 2000);
      },
    });
    return controls.stop;
  }, [index, texts, textIndex]);

  useEffect(() => {
    const interval = setInterval(() => setCursorVisible((v) => !v), 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <span className="inline-block min-w-[200px]">
      <motion.span>{baseText}</motion.span>
      <motion.span
        animate={{ opacity: cursorVisible ? 1 : 0 }}
        className="inline-block w-[2px] h-[1em] bg-primary ml-1 translate-y-[2px]"
      />
    </span>
  );
}
