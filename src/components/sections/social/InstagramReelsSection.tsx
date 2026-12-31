import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { ArrowUpRight, Instagram } from "lucide-react";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

export type InstagramReel = {
  id: string;
  url: string;
  label?: string;
};

type InstagramReelsSectionProps = {
  handle?: string;
  profileUrl?: string;
  title?: string;
  script?: string;
  subtitle?: string;
  reels: InstagramReel[];
  ariaLabel?: string;
  className?: string;
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const InstagramReelsSection = ({
  handle = "@seasonslandscapers",
  profileUrl = "https://www.instagram.com/seasonslandscapers/",
  title = "From the studio",
  script = "reels",
  subtitle = "Recent garden builds, living walls, and calm outdoor corners in motion.",
  reels,
  ariaLabel = "Studio reels",
  className,
}: InstagramReelsSectionProps) => {
  const reduce = useReducedMotion();
  if (reels.length === 0) return null;

  // Duplicate reels so translateX(-50%) -> translateX(0) loops seamlessly left-to-right.
  const loopReels = [...reels, ...reels];

  return (
    <section
      aria-label={ariaLabel}
      className={cn(
        "relative z-10 overflow-hidden bg-background py-[clamp(3.75rem,6.5vw,5.75rem)] text-foreground",
        className,
      )}
    >
      {/* Subtle architectural guide lines & soft ambient sage halo */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-1/2 w-[var(--container)] -translate-x-1/2 border-x border-foreground/[0.06]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[10%] h-[22rem] w-[22rem] rounded-full bg-secondary/25 blur-[110px]"
      />

      <div className="relative mx-auto w-[var(--container)]">
        {/* Clean editorial header */}
        <div className="flex flex-col items-center gap-4 border-b border-foreground/15 pb-[clamp(1.25rem,2.4vw,2rem)] text-center lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:text-left">
          <div className="flex flex-col items-center gap-2 lg:items-start">
            <div className="flex items-center gap-2.5 text-muted-foreground">
              <Instagram className="size-4 text-accent" strokeWidth={1.6} aria-hidden="true" />
              <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-[0.26em]">
                {handle}
              </p>
            </div>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="flex flex-wrap items-baseline justify-center gap-x-3.5 gap-y-1 lg:justify-start"
            >
              <h2 className="text-[length:clamp(2.35rem,4.6vw,4.1rem)] uppercase leading-[0.92] tracking-[-0.02em]">
                {title}
              </h2>
              {script && (
                <span
                  aria-hidden="true"
                  className="inline-block -rotate-3 font-[family-name:var(--font-script)] text-[length:clamp(2rem,3.4vw,3.1rem)] leading-none text-accent normal-case"
                >
                  {script}
                </span>
              )}
            </motion.div>
            {subtitle && (
              <p className="max-w-[30rem] text-balance font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.55] text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>

          <a
            href={profileUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary inline-flex shrink-0 items-center gap-2"
          >
            <Instagram className="size-3.5" strokeWidth={1.75} aria-hidden="true" />
            <span className="btn-label">Follow on Instagram</span>
          </a>
        </div>
      </div>

      {/* Slow-motion seamless left -> right video card marquee */}
      <div className="relative mt-[clamp(2.25rem,4vw,3.25rem)] w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_5%,black_95%,transparent)]">
        <ul
          className={cn(
            "flex w-max items-stretch py-2 will-change-transform",
            !reduce &&
              "animate-[marquee-horizontal-reverse_75s_linear_infinite] hover:[animation-play-state:paused]",
          )}
        >
          {loopReels.map((reel, idx) => {
            const displayIndex = (idx % reels.length) + 1;
            const isClone = idx >= reels.length;
            return (
              <li
                key={`${reel.id}-${idx}`}
                aria-hidden={isClone ? true : undefined}
                className="shrink-0 pr-[clamp(1rem,1.8vw,1.5rem)]"
              >
                <article className="group relative flex w-[18.25rem] flex-col overflow-hidden rounded-[0.35rem] border border-foreground/20 bg-[#162a1f] p-1.5 shadow-[0_14px_34px_-18px_rgba(22,42,31,0.45)] transition-transform duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-1.5 sm:w-[19rem]">
                  {/* Tightly cropped video viewport — strips Instagram header, scrollbar, and footer chrome */}
                  <div className="relative h-[22.5rem] w-full overflow-hidden rounded-[0.2rem] bg-[#162a1f]">
                    <iframe
                      src={`https://www.instagram.com/reel/${reel.id}/embed/`}
                      title={isClone ? undefined : `Seasons Landscapers reel ${displayIndex}`}
                      loading="lazy"
                      scrolling="no"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                      allowFullScreen
                      tabIndex={isClone ? -1 : undefined}
                      className="pointer-events-auto absolute left-1/2 top-[-60px] h-[620px] w-[346px] max-w-none -translate-x-1/2 border-0"
                    />
                  </div>

                  {/* Minimal dark editorial footer bar matching site palette */}
                  <div className="flex items-center justify-between px-2 pb-1 pt-2 text-[#f6f4ef]/80">
                    <span className="font-[family-name:var(--font-label)] text-[0.625rem] font-semibold uppercase tracking-[0.24em] tabular-nums text-[#e4d4ba]">
                      {String(displayIndex).padStart(2, "0")}
                    </span>
                    <a
                      href={reel.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={isClone ? -1 : undefined}
                      aria-label={`Watch reel ${displayIndex} on Instagram`}
                      className="inline-flex items-center gap-1 font-[family-name:var(--font-label)] text-[0.625rem] font-semibold uppercase tracking-[0.2em] text-[#f6f4ef]/80 transition-colors duration-200 hover:text-white"
                    >
                      Watch
                      <ArrowUpRight className="size-3" strokeWidth={1.75} aria-hidden="true" />
                    </a>
                  </div>
                </article>
              </li>
            );
          })}
        </ul>
      </div>

      <p className="mt-4 text-center font-[family-name:var(--font-label)] text-[0.625rem] font-semibold uppercase tracking-[0.26em] text-muted-foreground">
        Hover any card to pause &amp; play
      </p>
    </section>
  );
};

export default InstagramReelsSection;
