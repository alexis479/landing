"use client";

import { LazyMotion, domAnimation, m, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const light = "var(--lamp-color, #22d3ee)";
const lit = { opacity: 1, scaleX: 1 };

type LampContainerProps = {
  children?: ReactNode;
  className?: string;
};

export function LampContainer({ children, className }: LampContainerProps) {
  const reduceMotion = useReducedMotion();

  return (
    <div className={cn("relative isolate grid min-h-[34rem] w-full place-items-center overflow-hidden rounded-md bg-slate-950 text-white", className)}>
      <LazyMotion features={domAnimation}>
        <m.div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-[min(44rem,100%)] -translate-x-1/2"
          style={{ left: "var(--lamp-x, 50%)", top: "var(--lamp-y, 20%)" }}
          initial={reduceMotion ? false : { opacity: 0.45, scaleX: 0.5 }}
          animate={reduceMotion ? lit : undefined}
          whileInView={lit}
          viewport={{ once: true, amount: "some" }}
          transition={reduceMotion ? { duration: 0 } : { delay: 0.15, duration: 0.8, ease: "easeInOut" }}
        >
          <div className="absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,black,transparent)]">
            <div
              className="absolute inset-y-0 left-0 w-1/2"
              style={{ backgroundImage: `conic-gradient(from 180deg at right top, ${light}, transparent 68deg)` }}
            />
            <div
              className="absolute inset-y-0 right-0 w-1/2"
              style={{ backgroundImage: `conic-gradient(from 112deg at left top, transparent, ${light} 68deg, transparent 68deg)` }}
            />
          </div>
          <div className="absolute inset-x-[16%] -top-1 h-8 rounded-full opacity-40 blur-2xl" style={{ backgroundColor: light }} />
          <div className="absolute inset-x-[10%] top-0 h-0.5 opacity-90" style={{ backgroundImage: `linear-gradient(90deg, transparent, ${light}, transparent)` }} />
        </m.div>
      </LazyMotion>
      {children != null && <div className="relative z-10 px-5 text-center">{children}</div>}
    </div>
  );
}
