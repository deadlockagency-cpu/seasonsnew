import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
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
      className={cn("relative z-10 overflow-hidden bg-background py-[clamp(3rem,5.5vw,4.75rem)] text-foreground", className)}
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
            className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[14.5em] text-[length:clamp(2.65rem,1.35rem+5.4vw,6.25rem)] uppercase leading-[0.9] tracking-[-0.02em] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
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
            className="mt-[clamp(1.5rem,2.6vw,2.25rem)] max-w-[36rem] text-balance text-[length:var(--text-body-lg)] leading-[1.5] text-muted-foreground"
          >
            {description}
          </motion.p>
        )}
      </div>
    </section>
  );
};

export default StatementPlusConcept;
