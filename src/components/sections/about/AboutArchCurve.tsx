import { useEffect, useId, useRef, useState } from "react";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Slide = { imageSrc: string; imageAlt?: string };

type AboutArchCurveProps = {
  title?: string;
  label?: string;
  placeTitle?: string;
  description?: string;
  note?: string;
  items?: Slide[];
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1200`;

const AboutArchCurve = ({
  title = "Three reasons to stay",
  label = "A place to return to, year after year",
  placeTitle = "By the sea",
  description = "A small house on the Ribera, two minutes from the beach and the lanes of old Sitges, with Barcelona forty minutes up the coast.",
  note = "A house, not a hotel",
  items = [
    { imageSrc: px(9500327), imageAlt: "Bay with white houses and boats" },
    { imageSrc: px(31711941), imageAlt: "White terraces above the sea" },
  ],
  className,
}: AboutArchCurveProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");
  const photoRef = useRef<HTMLDivElement>(null);
  const photoInView = useInView(photoRef, { once: true, amount: 0.3 });
  const photoReady = useImageReady(photoRef, photoInView);
  const pathId = useId().replace(/:/g, "");
  const gradId = useId().replace(/:/g, "");
  const count = items.length;
  const [active, setActive] = useState(0);
  const current = count ? active % count : 0;
  const go = (step: number) => setActive((i) => (i + step + count) % count);

  useEffect(() => {
    if (reduce || count < 2) return;
    const id = window.setInterval(() => setActive((i) => (i + 1) % count), 5000);
    return () => window.clearInterval(id);
  }, [reduce, count]);

  return (
    <section
      ref={sectionRef}
      aria-label={title || "About"}
      className={cn("relative z-10 bg-secondary pb-[var(--section-space)] text-secondary-foreground", className)}
    >
      <div className="relative mx-auto w-full max-w-[82rem] overflow-hidden px-[clamp(0.5rem,2vw,2rem)] pt-[clamp(2rem,4vw,3.5rem)]">
        <div className="relative mx-auto aspect-[2/1] w-full">
          {/* Subtle architectural arch layers, soft dome wash, and compass accents */}
          <svg viewBox="0 0 1000 500" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible">
            <defs>
              <path id={pathId} d="M 110 500 A 390 390 0 0 1 890 500" fill="none" />
              <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#f6f4ef" stopOpacity="0.42" />
                <stop offset="65%" stopColor="#f6f4ef" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#f6f4ef" stopOpacity="0" />
              </linearGradient>
            </defs>

            {/* Soft cream-tinted arched dome niche for depth */}
            <motion.path
              d="M 168 500 A 332 332 0 0 1 832 500 Z"
              fill={`url(#${gradId})`}
              initial={reduce ? false : { opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.4, ease: EASE }}
              style={{ transformOrigin: "500px 500px" }}
            />

            {/* Outer whisper hairline arch */}
            <motion.path
              d="M 58 500 A 442 442 0 0 1 942 500"
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              strokeOpacity={0.14}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.8, ease: EASE }}
            />

            {/* Inner primary arch hairline */}
            <motion.path
              d="M 168 500 A 332 332 0 0 1 832 500"
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              strokeOpacity={0.28}
              initial={reduce ? false : { pathLength: 0 }}
              whileInView={{ pathLength: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.6, ease: EASE, delay: 0.1 }}
            />

            {/* Inset dotted botanical ring */}
            <motion.path
              d="M 190 500 A 310 310 0 0 1 810 500"
              fill="none"
              stroke="currentColor"
              strokeWidth={1}
              strokeOpacity={0.2}
              strokeDasharray="2 7"
              initial={reduce ? false : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.35 }}
            />

            {/* Subtle grounded horizon baseline */}
            <line x1="58" y1="499.5" x2="942" y2="499.5" stroke="currentColor" strokeWidth={1} strokeOpacity={0.18} />
            <circle cx="58" cy="499.5" r="2.2" fill="currentColor" fillOpacity={0.28} />
            <circle cx="942" cy="499.5" r="2.2" fill="currentColor" fillOpacity={0.28} />
            <circle cx="168" cy="499.5" r="2.8" fill="currentColor" fillOpacity={0.35} />
            <circle cx="832" cy="499.5" r="2.8" fill="currentColor" fillOpacity={0.35} />

            {/* Keystone diamond at apex */}
            <motion.g
              initial={reduce ? false : { opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.8, ease: EASE, delay: 0.4 }}
              style={{ transformOrigin: "500px 58px" }}
            >
              <rect x="496" y="54" width="8" height="8" transform="rotate(45 500 58)" fill="currentColor" fillOpacity={0.4} />
              <line x1="500" y1="40" x2="500" y2="49" stroke="currentColor" strokeWidth={1} strokeOpacity={0.25} />
              <line x1="500" y1="156" x2="500" y2="178" stroke="currentColor" strokeWidth={1} strokeOpacity={0.22} />
            </motion.g>

            {/* Curved arch title */}
            {title && (
              <motion.text
                fill="currentColor"
                fontSize={54}
                textAnchor="middle"
                className="uppercase [font-family:var(--font-heading)]"
                initial={reduce ? false : { letterSpacing: "0em" }}
                whileInView={{ letterSpacing: "0.35em" }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 2.2, ease: EASE }}
              >
                <textPath href={`#${pathId}`} startOffset="50%">
                  {title}
                </textPath>
              </motion.text>
            )}
          </svg>

          {title && <h2 className="sr-only">{title}</h2>}

          {/* Refined central medallion & narrative anchor inside the dome */}
          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center pb-[clamp(0.5rem,3vw,3rem)]">
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 0.65, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.9, ease: EASE, delay: 0.25 }}
              className="mb-[clamp(0.5rem,1.6vw,1.25rem)] hidden text-[0.625rem] font-semibold uppercase tracking-[0.38em] sm:block"
            >
              Est. 2021 · Our Story
            </motion.p>

            {/* Double-ring botanical sunburst medallion */}
            <motion.div
              initial={reduce ? false : { opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.1, ease: EASE, delay: 0.15 }}
              className="relative flex size-[clamp(2.75rem,7.5vw,6.25rem)] items-center justify-center rounded-full border border-current/30 bg-background/25 backdrop-blur-[2px]"
            >
              <div aria-hidden="true" className="absolute inset-[0.25rem] rounded-full border border-dashed border-current/25 sm:inset-[0.35rem]" />
              <svg viewBox="0 0 40 40" aria-hidden="true" className="size-[55%] text-current/85">
                {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
                  <line key={deg} x1="20" y1="3" x2="20" y2="37" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
                ))}
                <circle cx="20" cy="20" r="3" fill="var(--secondary)" stroke="currentColor" strokeWidth="1" />
              </svg>
            </motion.div>

            <div className="mt-[clamp(0.4rem,1.5vw,1.1rem)] h-[clamp(1rem,4.2vw,3.5rem)] w-px">
              <DrawOnScroll d="M0.5 0 V60" viewBox="0 0 1 60" strokeWidth={1} className="h-full text-current opacity-50" />
            </div>

            {label && (
              <motion.div
                initial={reduce ? false : { opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
                className="mt-2 hidden items-center gap-3 sm:mt-3 sm:flex sm:gap-5"
              >
                <span aria-hidden="true" className="hidden h-px w-8 bg-current/30 sm:block lg:w-12" />
                <p className="max-w-[18rem] text-balance text-center text-[length:var(--text-label)] font-medium uppercase leading-[1.6] tracking-[var(--label-tracking)]">
                  {label}
                </p>
                <span aria-hidden="true" className="hidden h-px w-8 bg-current/30 sm:block lg:w-12" />
              </motion.div>
            )}
          </div>
        </div>
        {label && (
          <p className="mx-auto mt-5 max-w-[18rem] text-balance text-center text-[length:var(--text-label)] font-medium uppercase leading-[1.6] tracking-[var(--label-tracking)] sm:hidden">
            {label}
          </p>
        )}
      </div>

      <div className="mx-auto flex w-[var(--container)] flex-col items-center pt-[clamp(3.5rem,7vw,6.5rem)]">
        {placeTitle && (
          <div className="flex w-full flex-col items-center">
            <EraTitle text={placeTitle} className="uppercase" />
            <div aria-hidden="true" className="mt-6 h-px w-full max-w-[10rem] bg-current/25" />
          </div>
        )}

        <div
          className={cn(
            "mt-[clamp(2.5rem,5vw,4.5rem)] grid w-full max-w-[74rem] grid-cols-1 gap-[clamp(2rem,4vw,4rem)]",
            count > 0 && (description || note)
              ? "lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)] lg:items-center"
              : "max-w-[56rem]",
          )}
        >
          {count > 0 && (
            <motion.div
              ref={photoRef}
              initial={reduce ? false : "hidden"}
              animate={reduce || (photoInView && photoReady) ? "show" : "hidden"}
              className="w-full"
            >
              {/* Double-hairline gallery frame for commanding presence */}
              <div className="border border-current/25 bg-background/20 p-[clamp(0.5rem,1.2vw,0.9rem)] backdrop-blur-[1px]">
                <motion.div
                  variants={{
                    hidden: { clipPath: "inset(100% 0% 0% 0%)" },
                    show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 1.2, ease: [0.75, 0, 0.25, 1] } },
                  }}
                  className="relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10]"
                >
                  <AnimatePresence initial={false}>
                    <MotionMedia
                      key={current}
                      src={items[current].imageSrc}
                      alt={items[current].imageAlt ?? ""}
                      loading="lazy"
                      decoding="async"
                      initial={reduce ? false : { opacity: 0, scale: 1.07 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 1.2, ease: EASE }}
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  </AnimatePresence>
                </motion.div>
              </div>
            </motion.div>
          )}

          {(description || note || count > 1) && (
            <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
              {note && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.8, ease: EASE }}
                  className="flex items-center gap-3"
                >
                  <span aria-hidden="true" className="hidden h-px w-8 bg-current/45 lg:block" />
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] opacity-75">
                    {note}
                  </p>
                </motion.div>
              )}

              {description && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.8, ease: EASE, delay: 0.1 }}
                  className={cn(
                    "max-w-[30rem] text-balance text-[length:var(--text-body-lg)] leading-[1.65]",
                    note && "mt-[clamp(1.25rem,2.4vw,2rem)]",
                  )}
                >
                  {description}
                </motion.p>
              )}

              {count > 1 && (
                <div className="mt-[clamp(1.75rem,3vw,2.75rem)] flex w-full max-w-[20rem] items-center justify-between gap-4 border-t border-current/20 pt-5 lg:max-w-[24rem]">
                  <div className="flex items-center gap-3.5">
                    <p className="text-[length:var(--text-label)] font-semibold tabular-nums">
                      {String(current + 1).padStart(2, "0")}
                    </p>
                    <div aria-hidden="true" className="h-px w-16 bg-current/30 sm:w-20">
                      <motion.div
                        key={current}
                        initial={reduce ? false : { scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: reduce ? 0 : 5, ease: "linear" }}
                        className="h-px w-full origin-left bg-current"
                      />
                    </div>
                    <p aria-hidden="true" className="text-[length:var(--text-label)] font-semibold tabular-nums opacity-65">
                      {String(count).padStart(2, "0")}
                    </p>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Previous photo"
                      onClick={() => go(-1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:bg-foreground hover:text-background"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth={1.2} />
                      </svg>
                    </button>
                    <button
                      type="button"
                      aria-label="Next photo"
                      onClick={() => go(1)}
                      className="flex h-10 w-10 items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:bg-foreground hover:text-background"
                    >
                      <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                        <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth={1.2} />
                      </svg>
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default AboutArchCurve;
