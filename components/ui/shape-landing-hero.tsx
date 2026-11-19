"use client";

import { LazyMotion, domAnimation, m, useReducedMotion, type Variants } from "framer-motion";
import { Circle } from "lucide-react";
import { cn } from "@/lib/utils";

type ShapeAnimation = {
  delay: number;
  rotate: number;
  y: number;
};

type ElegantShapeProps = ShapeAnimation & {
  className: string;
  gradient: string;
  width: number;
  height: number;
};

const shapeVariants: Variants = {
  hidden: ({ rotate }: ShapeAnimation) => ({ opacity: 0, y: -36, rotate: rotate - 9 }),
  visible: ({ delay, rotate, y }: ShapeAnimation) => ({
    opacity: 1,
    rotate,
    y: [-36, 0, 0, y, 0],
    transition: {
      opacity: { delay, duration: 0.7 },
      rotate: { delay, duration: 1.1, ease: [0.23, 0.86, 0.39, 0.96] },
      y: { delay, duration: 3.9, times: [0, 0.25, 0.4, 0.72, 1], ease: "easeInOut" },
    },
  }),
  still: ({ rotate }: ShapeAnimation) => ({ opacity: 1, y: 0, rotate, transition: { duration: 0 } }),
};

const copyVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.35 + index * 0.15, duration: 0.75, ease: [0.25, 0.4, 0.25, 1] },
  }),
  still: { opacity: 1, y: 0, transition: { duration: 0 } },
};

function ElegantShape({ className, delay, gradient, height, rotate, width, y }: ElegantShapeProps) {
  return (
    <m.div
      variants={shapeVariants}
      custom={{ delay, rotate, y }}
      style={{ width, aspectRatio: `${width} / ${height}` }}
      className={cn(
        "absolute max-w-[70vw] rounded-full border bg-linear-to-r to-transparent",
        "shadow-[0_8px_32px_rgba(255,168,50,0.08)]",
        gradient,
        className,
      )}
    />
  );
}

type HeroGeometricProps = {
  badge?: string;
  title1?: string;
  title2?: string;
  description?: string;
  rotate?: number;
  width?: number;
  height?: number;
  y?: number;
  decorative?: boolean;
};

export function HeroGeometric({
  badge = "Design Collective",
  title1 = "Elevate Your Digital Vision",
  title2 = "Crafting Exceptional Websites",
  description = "Crafting exceptional digital experiences through innovative design and cutting-edge technology.",
  rotate = 12,
  width = 600,
  height = 140,
  y = 15,
  decorative = false,
}: HeroGeometricProps) {
  const reduceMotion = useReducedMotion();

  return (
    <LazyMotion features={domAnimation}>
      <m.div
        className={cn(
          "relative isolate grid w-full place-items-center overflow-hidden",
          decorative ? "h-full" : "min-h-svh bg-[#301113] text-center text-white",
        )}
        initial={reduceMotion ? false : "hidden"}
        animate={reduceMotion ? "still" : undefined}
        whileInView={reduceMotion ? undefined : "visible"}
        viewport={{ once: true, amount: 0.15 }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <ElegantShape
            delay={0.2} width={width} height={height} rotate={rotate} y={y}
            gradient="border-amber-200/24 from-amber-300/16"
            className="top-[64%] left-[-28%] md:top-[62%] md:left-[-17%] xl:left-[-10%]"
          />
          <ElegantShape
            delay={0.4} width={460} height={106} rotate={-18} y={y}
            gradient="border-orange-100/22 from-orange-300/12"
            className="top-[10%] right-[-24%] md:top-[8%] md:right-[-13%]"
          />
          <ElegantShape
            delay={0.33} width={330} height={80} rotate={10} y={y}
            gradient="border-amber-200/20 from-amber-300/14"
            className="right-[-15%] bottom-[5%] md:right-[3%] md:bottom-[9%]"
          />
          <ElegantShape
            delay={0.53} width={205} height={54} rotate={18} y={y}
            gradient="border-orange-100/16 from-orange-100/10"
            className="top-[5%] left-[-11%] md:top-[9%] md:left-[6%]"
          />
          <ElegantShape
            delay={0.65} width={120} height={38} rotate={-25} y={y}
            gradient="border-amber-200/20 from-amber-300/18"
            className="top-[43%] right-[-5%] md:top-[11%] md:right-[40%]"
          />
        </div>

        {!decorative && (
          <div className="relative mx-auto max-w-4xl px-5 py-20">
            <m.div custom={0} variants={copyVariants} className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-3 py-1 text-sm">
              <Circle className="size-2 fill-amber-300 text-amber-300" aria-hidden="true" />
              {badge}
            </m.div>
            <m.h1 custom={1} variants={copyVariants} className="mb-6 text-4xl leading-tight font-bold tracking-tight sm:text-6xl md:text-7xl">
              {title1}<br />
              <span className="bg-linear-to-r from-amber-200 via-orange-100 to-orange-300 bg-clip-text text-transparent">{title2}</span>
            </m.h1>
            <m.p custom={2} variants={copyVariants} className="mx-auto max-w-xl text-base leading-relaxed text-white/75 md:text-lg">
              {description}
            </m.p>
          </div>
        )}
      </m.div>
    </LazyMotion>
  );
}

export default HeroGeometric;
