import { Fragment, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useInView, useMotionTemplate, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Stop = { title: string; description?: string; detail?: string; imageSrc?: string; imageAlt?: string };

type ProcessRouteLineProps = {
  aside?: string;
  items?: Stop[];
  ariaLabel?: string;
  className?: string;
};

const EASE: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.75, 0, 0.25, 1];

const px = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=1600`;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

const WIPE_START = 0.9;
const WIPE_END = 0.1;

const Photo = ({ item }: { item: Stop }) => (
  <>
    {item.imageSrc && <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="absolute inset-0 size-full object-cover" />}
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/38 to-black/68" />
  </>
);

const useDrift = (progress: MotionValue<number>, index: number, count: number) => {
  const start = index === 0 ? 0 : index - WIPE_START;
  const end = index === count - 1 ? count : index + 1 - WIPE_END;
  const life = useTransform(progress, (v) => clamp01((v * count - start) / (end - start)));
  const y = useTransform(life, (t) => `${3 - 6 * t}%`);
  return { life, y };
};

const ArchLayer = ({ item, entry, progress, count, reduce }: { item: Stop; entry: MotionValue<number>; progress: MotionValue<number>; count: number; reduce: boolean }) => {
  const top = useTransform(entry, (v) => 38 - 83 * clamp01(v));
  const side = useTransform(entry, (v) => 24 - 69 * clamp01(v));
  const clipPath = useMotionTemplate`inset(${top}% ${side}% 0% ${side}% round 9999px 9999px 0px 0px)`;
  const { life, y } = useDrift(progress, 0, count);
  const scale = useTransform([entry, life], ([e, t]: number[]) => 1.32 - 0.14 * clamp01(e) - 0.1 * t);
  return (
    <motion.div style={reduce ? undefined : { clipPath }} className="absolute inset-0 overflow-hidden">
      <motion.div style={reduce ? undefined : { scale, y }} className="absolute inset-0">
        <Photo item={item} />
      </motion.div>
    </motion.div>
  );
};

const WipeLayer = ({ item, index, count, progress, reduce }: { item: Stop; index: number; count: number; progress: MotionValue<number>; reduce: boolean }) => {
  const wipe = useTransform(progress, (v) => clamp01((v * count - (index - WIPE_START)) / (WIPE_START - WIPE_END)));
  const outer = useTransform(wipe, (t) => `${100 - 100 * t}%`);
  const inner = useTransform(wipe, (t) => `${-100 + 100 * t}%`);
  const { life, y } = useDrift(progress, index, count);
  const scale = useTransform(life, (t) => 1.18 - 0.1 * t);
  if (reduce) return null;
  return (
    <motion.div style={{ y: outer }} className="absolute inset-0 overflow-hidden">
      <motion.div style={{ y: inner }} className="absolute inset-0">
        <motion.div style={{ scale, y }} className="absolute inset-0">
          <Photo item={item} />
        </motion.div>
      </motion.div>
    </motion.div>
  );
};

const Drift = ({ index, count, progress, reduce, children }: { index: number; count: number; progress: MotionValue<number>; reduce: boolean; children: ReactNode }) => {
  const y = useTransform(progress, (v) => `${(v * count - index) * -10}svh`);
  return (
    <motion.div style={reduce ? undefined : { y }} className="flex flex-col items-center">
      {children}
    </motion.div>
  );
};

const ProcessRouteLine = ({
  aside = "From Sitges",
  items = [
    { title: "The beach", description: "2 min", imageSrc: px(1032650), imageAlt: "The sun setting over a sandy beach" },
    { title: "The old town", description: "5 min", imageSrc: px(3445683), imageAlt: "White facade with blue wooden shutters" },
    { title: "The airport", description: "25 min", imageSrc: px(358319), imageAlt: "A plane coming in to land" },
    { title: "Barcelona", description: "35 min", imageSrc: px(1388030), imageAlt: "Barcelona rooftops at sunset" },
  ],
  ariaLabel,
  className,
}: ProcessRouteLineProps) => {
  const reduce = useReducedMotion() ?? false;
  const wrapRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const seen = useInView(stageRef, { once: true, amount: 0.5 });
  const count = Math.max(items.length, 1);
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: wrapRef, offset: ["start start", "end end"] });
  const { scrollYProgress: entry } = useScroll({ target: wrapRef, offset: ["start end", "start start"] });
  usePreloadImages(wrapRef, "200%");

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    const next = Math.min(count - 1, Math.max(0, Math.floor(v * count + 0.5)));
    setStep((prev) => (prev === next ? prev : next));
  });

  const item = items[Math.min(step, items.length - 1)];
  const words = (item?.title ?? "").split(" ");
  const scrollToStep = (targetIndex: number) => {
    const el = wrapRef.current;
    if (!el) return;
    const totalScroll = el.offsetHeight - window.innerHeight;
    if (totalScroll <= 0) return;
    const rectTop = el.getBoundingClientRect().top + window.scrollY;
    const fraction = count > 1 ? targetIndex / count + 0.04 : 0;
    window.scrollTo({
      top: rectTop + totalScroll * Math.min(0.95, Math.max(0, fraction)),
      behavior: reduce ? "auto" : "smooth",
    });
  };
  const rise = (delay: number) => ({
    enter: { y: "105%" },
    show: { y: "0%", transition: { duration: reduce ? 0 : 0.8, ease: EASE, delay: reduce ? 0 : delay } },
    leave: { y: "-105%", transition: { duration: reduce ? 0 : 0.4, ease: EASE_IN_OUT } },
  });

  return (
    <section aria-label={ariaLabel ?? aside ?? "Getting here"} className={cn("relative bg-background text-white", className)}>
      <div ref={wrapRef} style={{ height: `${100 + count * 65}svh` }} className="relative">
        <div ref={stageRef} className="sticky top-0 flex h-svh flex-col items-center justify-center overflow-hidden px-[var(--gutter)] text-center">
          {items[0] && <ArchLayer item={items[0]} entry={entry} progress={scrollYProgress} count={count} reduce={reduce} />}
          {items.slice(1).map((stop, i) => (
            <WipeLayer key={i} item={stop} index={i + 1} count={count} progress={scrollYProgress} reduce={reduce} />
          ))}
          {reduce && item && item !== items[0] && (
            <div className="absolute inset-0">
              <Photo item={item} />
            </div>
          )}

          {/* Subtle editorial inset hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-[clamp(0.9rem,2.2vw,1.85rem)] border border-white/15"
          >
            <span className="absolute -left-px -top-px h-4 w-4 border-l-2 border-t-2 border-[#e4d4ba]/65" />
            <span className="absolute -right-px -top-px h-4 w-4 border-r-2 border-t-2 border-[#e4d4ba]/65" />
            <span className="absolute -bottom-px -left-px h-4 w-4 border-b-2 border-l-2 border-[#e4d4ba]/65" />
            <span className="absolute -bottom-px -right-px h-4 w-4 border-b-2 border-r-2 border-[#e4d4ba]/65" />
          </div>

          {/* Framed top eyebrow bar */}
          <div className="pointer-events-none absolute inset-x-0 top-[clamp(4.25rem,11svh,7.5rem)] flex flex-col items-center gap-2.5 px-[var(--gutter)]">
            {aside && (
              <div className="flex items-center gap-4">
                <span aria-hidden="true" className="h-px w-8 bg-[#e4d4ba]/65 sm:w-12" />
                <p className="whitespace-nowrap font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-[0.45em] text-[#f0e5d2]">
                  {aside}
                </p>
                <span aria-hidden="true" className="h-px w-8 bg-[#e4d4ba]/65 sm:w-12" />
              </div>
            )}
            <p className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.26em] text-white/75 tabular-nums">
              {String(step + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
            </p>
          </div>

          {/* Main step centerpiece */}
          <div className="relative flex min-h-[1.2em] w-full max-w-[54rem] flex-col items-center text-[length:clamp(2.75rem,7.2vw,6.25rem)] leading-[var(--heading-leading)]">
            <AnimatePresence mode="wait" initial={false}>
              {seen && item && (
                <motion.div key={step} initial="enter" animate="show" exit="leave" className="flex flex-col items-center">
                  <Drift index={step} count={count} progress={scrollYProgress} reduce={reduce}>
                    {item.description && (
                      <div className="mb-3 overflow-hidden">
                        <motion.p
                          variants={rise(0.05)}
                          className="font-[family-name:var(--font-script)] text-[clamp(1.75rem,3.4vw,2.75rem)] leading-none text-[#e4d4ba] normal-case"
                        >
                          {item.description}
                        </motion.p>
                      </div>
                    )}
                    <h2 aria-label={item.title} className="text-balance uppercase [text-shadow:0_4px_28px_rgb(0_0_0/0.4)]">
                      {words.map((word, i) => (
                        <Fragment key={i}>
                          <div aria-hidden="true" className="inline-block overflow-hidden pb-[0.06em] align-top">
                            <motion.div variants={rise(i * 0.08)} className="inline-block">
                              {word}
                            </motion.div>
                          </div>
                          {i < words.length - 1 && " "}
                        </Fragment>
                      ))}
                    </h2>
                    <motion.div variants={rise(0.2)} aria-hidden="true" className="my-5 h-px w-14 bg-[#e4d4ba]/75" />
                    {item.detail && (
                      <div className="overflow-hidden">
                        <motion.p
                          variants={rise(0.24 + words.length * 0.05)}
                          className="max-w-[34rem] text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.6] text-white/90 [text-shadow:0_2px_16px_rgb(0_0_0/0.45)] sm:text-[length:var(--text-body-lg)]"
                        >
                          {item.detail}
                        </motion.p>
                      </div>
                    )}
                  </Drift>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Interactive 4-step horizontal timeline rail */}
          {count > 1 && (
            <div className="absolute inset-x-0 bottom-[clamp(2rem,5.5svh,3.75rem)] mx-auto w-[min(calc(100%-3rem),56rem)]">
              <div aria-hidden="true" className="relative mb-3 h-px w-full bg-white/25">
                <motion.div
                  style={{ scaleX: scrollYProgress }}
                  className="absolute inset-0 origin-left bg-[#e4d4ba]"
                />
              </div>
              <div className="grid grid-cols-2 gap-x-4 gap-y-2 sm:grid-cols-4">
                {items.map((stop, idx) => {
                  const isActive = idx === step;
                  return (
                    <button
                      key={`${stop.title}-${idx}`}
                      type="button"
                      onClick={() => scrollToStep(idx)}
                      aria-current={isActive ? "step" : undefined}
                      className={cn(
                        "group flex cursor-pointer items-center justify-center gap-2 bg-transparent py-1 text-center font-[family-name:var(--font-label)] text-[0.6875rem] uppercase tracking-[0.18em] transition-opacity duration-300",
                        isActive ? "font-semibold text-[#f3e7d2] opacity-100" : "text-white/75 opacity-60 hover:opacity-100",
                      )}
                    >
                      <span className="tabular-nums text-[#e4d4ba]">{String(idx + 1).padStart(2, "0")}</span>
                      <span className="truncate">{stop.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default ProcessRouteLine;
