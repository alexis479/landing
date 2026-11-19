"use client";

import { motion, useReducedMotion } from "framer-motion";
import { LampContainer } from "@/components/ui/lamp";

export function LampDemo() {
  const reduceMotion = useReducedMotion();

  return (
    <LampContainer>
      <motion.h1
        initial={reduceMotion ? false : { opacity: 0.5, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={reduceMotion ? { duration: 0 } : { delay: 0.3, duration: 0.8, ease: "easeInOut" }}
        className="bg-linear-to-br from-slate-300 to-slate-500 bg-clip-text py-4 text-4xl font-medium tracking-tight text-transparent md:text-7xl"
      >
        Build lamps <br /> the right way
      </motion.h1>
    </LampContainer>
  );
}
