import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import { MotionMedia } from "@/components/kit/Media";
import { useWordLines } from "@/components/kit/useWordLines";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type StatementPlusConceptProps = {
  label?: string;
  title?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const StatementPlusConcept = ({
  label = "The house",
  title = "Twenty rooms by the sea built around one garden and a long slow lunch",
  description = "An old summer house on the Ribera, restored room by room, with the pool, the spa and the kitchen a few steps apart.",
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: StatementPlusConceptProps) => {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const cutoutY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const wordsRef = useRef<HTMLDivElement>(null);
  const words = title.split(/\s+/).filter(Boolean);
  const lineOf = useWordLines(wordsRef, title);

  return (
    <section
      ref={ref}
      aria-label={ariaLabel ?? label ?? "Statement"}
      className={cn("relative z-10 overflow-hidden bg-background py-[clamp(4rem,7vw,6.5rem)] text-foreground", className)}
    >
      {/* Subtle architectural vertical guides & soft sage halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[var(--container)] -translate-x-1/2 border-x border-foreground/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[32rem] w-[48rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-secondary/25 blur-[120px]"
      />

      {imageSrc && (
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          aria-hidden={imageAlt === "" ? true : undefined}
          loading="lazy"
          decoding="async"
          style={reduce ? undefined : { y: cutoutY }}
          className="pointer-events-none absolute -left-[4vw] -top-[6%] w-[42vw] max-w-[34rem] object-contain lg:w-[28vw]"
        />
      )}

      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {label && (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex items-center gap-4"
          >
            <span aria-hidden="true" className="h-px w-10 bg-foreground/30 sm:w-14" />
            <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-[0.32em] text-muted-foreground">
              {label}
            </p>
            <span aria-hidden="true" className="h-px w-10 bg-foreground/30 sm:w-14" />
          </motion.div>
        )}

        {words.length > 0 && (
          <h2
            aria-label={title}
            className="mt-[clamp(1.75rem,3.2vw,2.75rem)] max-w-[16.5em] text-[length:clamp(2.35rem,1.25rem+4.6vw,5.4rem)] uppercase leading-[0.94] tracking-[-0.02em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            <motion.div ref={wordsRef} aria-hidden="true" initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.35 }}>
              {words.flatMap((word, i) => {
                const line = lineOf[i] ?? 0;
                const variants = { hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.1, ease: EASE, delay: line * 0.08 } } };
                const end = i === words.length - 1 || (lineOf[i + 1] ?? 0) !== line;
                return [
                  <div key={i} data-word className="relative inline-block align-top">
                    <div className="block [clip-path:inset(-0.3em_0_0)] pb-[0.06em]">
                      <motion.div variants={variants} className="block">
                        {word}
                      </motion.div>
                    </div>
                    {end && (
                      <div className="absolute left-full top-0 overflow-hidden pb-[0.06em] pl-[0.14em]">
                        <motion.div variants={variants} className="block">
                          <sup className="align-[0.85em] text-[0.28em] leading-none text-accent">+</sup>
                        </motion.div>
                      </div>
                    )}
                  </div>,
                  i < words.length - 1 ? " " : null,
                ];
              })}
            </motion.div>
          </h2>
        )}

        {description && (
          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
            className="mt-[clamp(1.75rem,3.2vw,2.75rem)] max-w-[38rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}

        {/* Three-pillar editorial summary strip grounded in the practice */}
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.25 }}
          className="mt-[clamp(2.25rem,4vw,3.5rem)] grid w-full max-w-[54rem] grid-cols-1 divide-y divide-foreground/15 border-y border-foreground/15 sm:grid-cols-3 sm:divide-x sm:divide-y-0"
        >
          {[
            { num: "01", title: "Sun & Drainage", sub: "Site study first" },
            { num: "02", title: "Native Planting", sub: "Hardy local foliage" },
            { num: "03", title: "Discreet Watering", sub: "Smart irrigation" },
          ].map((pillar) => (
            <div key={pillar.num} className="flex flex-col items-center gap-1 px-5 py-4 sm:py-5">
              <span className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold tracking-[0.24em] text-accent tabular-nums">
                {pillar.num}
              </span>
              <p className="font-[family-name:var(--font-heading)] text-[clamp(1.25rem,1.8vw,1.6rem)] uppercase leading-tight tracking-[-0.01em]">
                {pillar.title}
              </p>
              <p className="font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                {pillar.sub}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="mt-8 h-10 w-px">
          <DrawOnScroll d="M0.5 0 V40" viewBox="0 0 1 40" strokeWidth={1} className="h-10 text-current opacity-45" />
        </div>
      </div>
    </section>
  );
};

export default StatementPlusConcept;
