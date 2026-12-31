import { useCallback, useEffect, useRef, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { motion, useInView, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Spec = { label: string; value: string };

type Plan = {
  name: string;
  price: string;
  period?: string;
  description?: string;
  specs?: Spec[];
  imageSrc?: string;
  imageAlt?: string;
  cta?: { text: string; href: string };
};

type PricingFramedSliderProps = {
  title?: string;
  script?: string;
  items?: Plan[];
  imageSrc?: string;
  imageAlt?: string;
  ariaLabel?: string;
  className?: string;
};

const PricingFramedSlider = ({
  title = "Rooms and suites",
  script = "stay",
  items = [
    { name: "Garden Room", price: "€240", period: "per night", description: "A quiet room that opens onto the lemon garden.", specs: [{ label: "Guests", value: "2" }], cta: { text: "Book", href: "#contact" } },
  ],
  imageSrc,
  imageAlt = "",
  ariaLabel,
  className,
}: PricingFramedSliderProps) => {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");
  const revealRef = useRef<HTMLDivElement>(null);
  const revealIn = useInView(revealRef, { once: true, margin: "0px 0px -10% 0px" });
  const revealReady = useImageReady(revealRef, revealIn);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const leadY = useTransform(scrollYProgress, [0, 1], ["0%", "-6%"]);
  const count = items.length;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: count > 1, align: "center" });
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  const onSelect = useCallback((api: EmblaCarouselType) => setActive(api.selectedScrollSnap()), []);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || paused || reduce || count < 2) return;
    const id = window.setInterval(() => emblaApi.scrollNext(), 6000);
    return () => window.clearInterval(id);
  }, [emblaApi, paused, reduce, count]);

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative z-10 text-secondary-foreground", !imageSrc && "-mt-16", className)}>
      {imageSrc && (
        <div className="sticky top-0 h-svh w-full overflow-hidden">
          <MotionMedia
            src={imageSrc}
            alt={imageAlt}
            loading="lazy"
            decoding="async"
            style={reduce ? undefined : { y: leadY }}
            className="absolute inset-x-0 top-0 h-[106%] w-full object-cover"
          />
        </div>
      )}
      <div className="relative z-10 bg-secondary py-[clamp(3.25rem,5.5vw,5rem)] [clip-path:polygon(3rem_0,calc(100%-3rem)_0,100%_3rem,100%_100%,0_100%,0_3rem)] lg:[clip-path:polygon(4rem_0,calc(100%-4rem)_0,100%_4rem,100%_100%,0_100%,0_4rem)]">
        <div className="mx-auto w-[var(--container)]">
          {/* Clean, compact header bar with direct plan tabs */}
          <div className="flex flex-col items-center gap-4 border-b border-current/20 pb-[clamp(1.25rem,2.4vw,1.75rem)] text-center lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:text-left">
            <div className="flex flex-col items-center gap-2 lg:items-start">
              <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] opacity-70">
                Maintenance &amp; Care
              </p>
              <div className="flex flex-wrap items-baseline justify-center gap-x-3.5 gap-y-1 lg:justify-start">
                <h2 className="text-[length:clamp(2.15rem,4.2vw,3.75rem)] uppercase leading-[0.92] tracking-[-0.02em]">
                  {title}
                </h2>
                {script && (
                  <span
                    aria-hidden="true"
                    className="inline-block -rotate-3 font-[family-name:var(--font-script)] text-[length:clamp(1.85rem,3.2vw,2.85rem)] leading-none opacity-80 normal-case"
                  >
                    {script}
                  </span>
                )}
              </div>
            </div>

            {count > 1 && (
              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-end">
                {items.map((plan, idx) => {
                  const isActive = idx === active;
                  return (
                    <button
                      key={`${plan.name}-${idx}`}
                      type="button"
                      onClick={() => emblaApi?.scrollTo(idx)}
                      aria-current={isActive ? "true" : undefined}
                      className={cn(
                        "cursor-pointer rounded-full border px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300",
                        isActive
                          ? "border-foreground bg-foreground text-background"
                          : "border-current/30 text-current/80 hover:border-current",
                      )}
                    >
                      <span className="mr-1.5 tabular-nums opacity-65">0{idx + 1}</span>
                      {plan.name}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <motion.div
            ref={revealRef}
            initial={reduce ? false : "hidden"}
            animate={reduce || (revealIn && revealReady) ? "show" : "hidden"}
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            className="mt-[clamp(2rem,3.5vw,3rem)]"
          >
            <motion.div variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.9, ease: [0.75, 0, 0.25, 1] } } }}>
            <div ref={emblaRef} className="overflow-hidden">
              <ul className="flex">
                {items.map((item, i) => (
                  <li key={`${i}-${item.name}`} aria-roledescription="slide" aria-label={`${i + 1} of ${count}`} className="min-w-0 shrink-0 grow-0 basis-full">
                    <div className="grid grid-cols-1 gap-[clamp(1.5rem,3vw,2.75rem)] lg:grid-cols-[1fr_minmax(0,20rem)_1fr] lg:items-center xl:grid-cols-[1fr_minmax(0,23rem)_1fr]">
                      {item.imageSrc && (
                        <div className="order-1 mx-auto w-full max-w-[21rem] border border-current/25 bg-background/20 p-2 lg:order-2 lg:max-w-[23rem]">
                          <div className="flex aspect-[4/4] w-full flex-col overflow-hidden rounded-[var(--radius-image)] lg:aspect-[4/5]">
                            <Media src={item.imageSrc} alt={item.imageAlt ?? ""} loading="lazy" decoding="async" className="min-h-0 w-full flex-1 object-cover" />
                          </div>
                        </div>
                      )}
                      {item.specs && item.specs.length > 0 && (
                        <dl className="order-3 grid grid-cols-3 gap-x-4 gap-y-5 border-t border-current/20 pt-5 lg:order-1 lg:grid-cols-1 lg:justify-items-end lg:border-t-0 lg:pt-0 lg:text-right">
                          {item.specs.map((spec, s) => (
                            <div key={s} className="flex flex-col gap-1 lg:border-b lg:border-current/15 lg:pb-4 lg:last:border-b-0 lg:last:pb-0">
                              <dt className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{spec.label}</dt>
                              <dd className="text-[length:clamp(1.25rem,1.9vw,1.75rem)] leading-tight [font-family:var(--font-heading)]">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                      <div className="order-2 flex flex-col items-center gap-3.5 text-center lg:order-3 lg:items-start lg:text-left">
                        <p className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                          0{i + 1} · {item.name}
                        </p>
                        <h3 className="text-[length:clamp(2rem,3.6vw,3.25rem)] leading-[0.95] [overflow-wrap:anywhere]">{item.name}</h3>
                        <div className="flex items-baseline gap-2.5">
                          <p className="text-[length:clamp(2rem,3.8vw,3.25rem)] leading-none [font-family:var(--font-heading)]">{item.price}</p>
                          {item.period && <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">{item.period}</p>}
                        </div>
                        {item.description && <p className="max-w-[24rem] text-[length:var(--text-body)] leading-[1.6] text-muted-foreground">{item.description}</p>}
                        {item.cta && (
                          <a href={item.cta.href} className="btn-secondary mt-1">
                            {item.cta.text}
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            </motion.div>

            {count > 1 && (
              <div className="mt-[clamp(1.75rem,3vw,2.5rem)] flex items-center justify-center gap-6">
                <button
                  type="button"
                  aria-label="Previous"
                  onClick={() => emblaApi?.scrollPrev()}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:bg-foreground hover:text-background"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="M10 3 5 8l5 5" stroke="currentColor" strokeWidth={1.2} />
                  </svg>
                </button>
                <div className="flex items-center gap-4">
                  <p aria-hidden="true" className="text-[length:var(--text-label)] font-semibold tabular-nums">{String(active + 1).padStart(2, "0")}</p>
                  <div aria-hidden="true" className="h-px w-16 bg-current/40" />
                  <p aria-hidden="true" className="text-[length:var(--text-label)] font-semibold tabular-nums opacity-65">{String(count).padStart(2, "0")}</p>
                </div>
                <button
                  type="button"
                  aria-label="Next"
                  onClick={() => emblaApi?.scrollNext()}
                  className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-current/40 transition-colors duration-300 hover:bg-foreground hover:text-background"
                >
                  <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
                    <path d="m6 3 5 5-5 5" stroke="currentColor" strokeWidth={1.2} />
                  </svg>
                </button>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default PricingFramedSlider;
