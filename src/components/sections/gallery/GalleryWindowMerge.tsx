import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useMotionTemplate, useReducedMotion, useScroll, useTransform, type MotionValue } from "motion/react";
import useEmblaCarousel from "embla-carousel-react";
import type { EmblaCarouselType } from "embla-carousel";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { scrollRange, useImageReady, usePreloadImages } from "@/components/kit/kitMotion";
import EraArchWindow from "@/components/kit/EraArchWindow";
import Media, { MotionMedia } from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type GalleryMedia = {
  src: string;
  kind: "image" | "video";
  alt?: string;
};

type GalleryItem = {
  id?: string;
  title: string;
  imageSrc: string;
  imageAlt?: string;
  category?: string;
  description?: string;
  media?: GalleryMedia[];
};

type GalleryWindowMergeProps = {
  word?: string;
  quote?: string;
  credit?: string;
  imageSrc?: string;
  imageAlt?: string;
  items?: GalleryItem[];
  ariaLabel?: string;
  className?: string;
};

const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&w=1200`;

const defaultItems: GalleryItem[] = [
  { title: "The lemon courtyard", imageSrc: pexels(13888606), imageAlt: "Courtyard with lemon trees" },
  { title: "The garden path", imageSrc: pexels(17086146), imageAlt: "Stone path under a pergola" },
  { title: "The shutters", imageSrc: pexels(3445683), imageAlt: "White facade with blue shutters" },
];

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const STOPS = [0, 0.55, 0.8];

const useInset = (progress: MotionValue<number>, top: number[], right: number[], bottom: number[], left: number[]) => {
  const t = useTransform(progress, STOPS, top);
  const r = useTransform(progress, STOPS, right);
  const b = useTransform(progress, STOPS, bottom);
  const l = useTransform(progress, STOPS, left);
  return useMotionTemplate`inset(${t}% ${r}% ${b}% ${l}%)`;
};

const GalleryWindowMerge = ({
  word = "Sitges",
  quote = "We kept the old garden walls and let the light do the rest.",
  credit = "Marta Roig, architect",
  imageSrc = pexels(36808514),
  imageAlt = "White house with terraces under a blue sky",
  items = defaultItems,
  ariaLabel,
  className,
}: GalleryWindowMergeProps) => {
  const trackRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  usePreloadImages(sectionRef, "200%");
  const reduce = useReducedMotion();
  const mobileRef = useRef<HTMLDivElement>(null);
  const mobileIn = useInView(mobileRef, { once: true, amount: 0.2 });
  const mobileReady = useImageReady(mobileRef, mobileIn);
  const { scrollYProgress } = useScroll({ target: trackRef, offset: ["start start", "end end"] });

  const leftClip = useInset(scrollYProgress, [10, 18.5, 0], [56, 50, 0], [45, 18.5, 0], [1, 1, 0]);
  const rightClip = useInset(scrollYProgress, [45, 18.5, 0], [1, 1, 0], [10, 18.5, 0], [56, 50, 0]);
  const seamOpacity = useTransform(scrollYProgress, [0.45, 0.55, 0.62], [0, 1, 0]);
  const imageScale = useTransform(scrollYProgress, scrollRange(0, 0.8), [1.12, 1]);
  const wordY = useTransform(scrollYProgress, scrollRange(0.58, 0.8), ["105%", "0%"], { ease: (v) => 1 - Math.pow(1 - v, 3) });
  const captionOpacity = useTransform(scrollYProgress, scrollRange(0.72, 0.86), [0, 1]);
  const captionY = useTransform(scrollYProgress, scrollRange(0.72, 0.86), [24, 0]);
  const shadeOpacity = useTransform(scrollYProgress, scrollRange(0.55, 0.8), [0, 1]);
  const fit = (180 / Math.max(word?.length ?? 0, 6)).toFixed(1);
  const count = items.length;
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: count > 1, align: "center", active: count > 1 });
  const [active, setActive] = useState(0);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [mediaIndex, setMediaIndex] = useState(0);
  const onSelect = useCallback((api: EmblaCarouselType) => setActive(api.selectedScrollSnap()), []);

  const selectedProject = selectedIndex !== null ? items[selectedIndex] ?? null : null;
  const projectMedia: GalleryMedia[] = selectedProject
    ? selectedProject.media && selectedProject.media.length > 0
      ? selectedProject.media
      : [{ src: selectedProject.imageSrc, kind: "image", alt: selectedProject.imageAlt ?? selectedProject.title }]
    : [];
  const activeMedia = projectMedia[mediaIndex] ?? projectMedia[0];

  const openProject = useCallback((index: number) => {
    setSelectedIndex(index);
    setMediaIndex(0);
  }, []);

  const closeProject = useCallback(() => {
    setSelectedIndex(null);
    setMediaIndex(0);
  }, []);

  const stepMedia = useCallback(
    (delta: number) => {
      if (projectMedia.length < 2) return;
      setMediaIndex((prev) => (prev + delta + projectMedia.length) % projectMedia.length);
    },
    [projectMedia.length],
  );

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeProject();
      else if (e.key === "ArrowRight") stepMedia(1);
      else if (e.key === "ArrowLeft") stepMedia(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [selectedIndex, closeProject, stepMedia]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect(emblaApi);
    emblaApi.on("select", onSelect).on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect).off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? word ?? "Gallery"}
      data-scene
      className={cn("relative bg-background py-[var(--section-space)] text-foreground", className)}
    >
      {!reduce && (
        <div ref={trackRef} className="relative hidden h-[300svh] lg:block">
          <div className="sticky top-0 h-svh w-full overflow-hidden">
            <motion.div style={{ clipPath: leftClip }} className="absolute inset-0">
              <MotionMedia src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" style={{ scale: imageScale }} className="h-full w-full object-cover" />
            </motion.div>
            <motion.div aria-hidden="true" style={{ clipPath: rightClip }} className="absolute inset-0">
              <MotionMedia src={imageSrc} alt="" loading="lazy" decoding="async" style={{ scale: imageScale }} className="h-full w-full object-cover" />
            </motion.div>
            <motion.div aria-hidden="true" style={{ opacity: seamOpacity }} className="absolute left-1/2 top-[18.5%] h-[63%] w-px -translate-x-1/2 bg-background" />
            <motion.div
              aria-hidden="true"
              style={{ opacity: shadeOpacity }}
              className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/65"
            />
            {/* Delicate editorial inset hairline frame */}
            <motion.div
              aria-hidden="true"
              style={{ opacity: captionOpacity }}
              className="pointer-events-none absolute inset-[clamp(1rem,2.4vw,2rem)] border border-white/25"
            >
              <span className="absolute -left-px -top-px h-5 w-5 border-l-2 border-t-2 border-[#e4d4ba]/75" />
              <span className="absolute -right-px -top-px h-5 w-5 border-r-2 border-t-2 border-[#e4d4ba]/75" />
              <span className="absolute -bottom-px -left-px h-5 w-5 border-b-2 border-l-2 border-[#e4d4ba]/75" />
              <span className="absolute -bottom-px -right-px h-5 w-5 border-b-2 border-r-2 border-[#e4d4ba]/75" />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start px-[var(--gutter)] pt-[clamp(3.25rem,6.5svh,5.5rem)] text-center text-white">
              <motion.div
                style={{ opacity: captionOpacity }}
                className="mb-3 flex items-center gap-4"
              >
                <span aria-hidden="true" className="h-px w-10 bg-[#e4d4ba]/70" />
                <p className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.34em] text-[#f0e5d2] [text-shadow:0_1px_12px_rgb(0_0_0/0.45)]">
                  Selected Portfolio · Est. 2021
                </p>
                <span aria-hidden="true" className="h-px w-10 bg-[#e4d4ba]/70" />
              </motion.div>
              <div className="[clip-path:inset(-0.3em_0_0)] pb-[0.06em]">
                <motion.h2
                  style={{ y: wordY, fontSize: `min(calc(var(--text-display) * 1.45), ${fit}vw)` }}
                  className="uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [text-shadow:0_4px_30px_rgb(0_0_0/0.35)] [overflow-wrap:anywhere]"
                >
                  {word}
                </motion.h2>
              </div>
              <motion.p
                style={{ opacity: captionOpacity }}
                className="-mt-[0.18em] -rotate-3 font-[family-name:var(--font-script)] text-[clamp(2rem,3.6vw,3.4rem)] leading-none text-[#e4d4ba] normal-case [text-shadow:0_2px_18px_rgb(0_0_0/0.45)]"
              >
                crafting calm
              </motion.p>
            </div>

            {(quote || credit) && (
              <motion.div
                style={{ opacity: captionOpacity, y: captionY }}
                className="pointer-events-none absolute inset-x-0 bottom-[clamp(2.5rem,7svh,4.75rem)] mx-auto flex w-[var(--container)] flex-col items-center text-center text-white"
              >
                <div className="flex max-w-[38rem] flex-col items-center border-y border-white/25 bg-black/25 px-6 py-4 backdrop-blur-[4px] sm:px-10 sm:py-5">
                  {quote && (
                    <p className="text-balance font-[family-name:var(--font-heading)] text-[clamp(1.35rem,2.1vw,1.85rem)] font-normal leading-[1.3] tracking-[-0.01em] text-white">
                      “{quote}”
                    </p>
                  )}
                  {credit && (
                    <div className="mt-3 flex items-center gap-3">
                      <span aria-hidden="true" className="h-px w-6 bg-[#e4d4ba]/75" />
                      <p className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.26em] text-[#e8dcc6]">
                        {credit}
                      </p>
                      <span aria-hidden="true" className="h-px w-6 bg-[#e4d4ba]/75" />
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      )}

      <div ref={mobileRef} className={cn("relative h-[85svh] min-h-[28rem] w-full overflow-hidden", !reduce && "lg:hidden")}>
        <MotionMedia
          src={imageSrc}
          alt={imageAlt}
          loading="lazy"
          decoding="async"
          initial={reduce ? false : { scale: 1.15 }}
          animate={mobileIn && mobileReady ? { scale: 1 } : undefined}
          transition={{ duration: 1.2, ease: EASE_OUT }}
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/10 to-black/65" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-4 border border-white/25" />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-start px-[var(--gutter)] pt-[8svh] text-center text-white">
          <p className="mb-2 font-[family-name:var(--font-label)] text-[0.625rem] font-semibold uppercase tracking-[0.3em] text-[#f0e5d2]">
            Selected Portfolio · Est. 2021
          </p>
          <motion.div initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.4 }} className="[clip-path:inset(-0.3em_0_0)] pb-[0.06em]">
            <motion.h2
              variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, ease: EASE_OUT } } }}
              style={{ fontSize: `min(calc(var(--text-display) * 1.15), 18vw, ${fit}vw)` }}
              className="uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [text-shadow:0_4px_24px_rgb(0_0_0/0.35)] [overflow-wrap:anywhere]"
            >
              {word}
            </motion.h2>
          </motion.div>
          <p className="-mt-[0.15em] -rotate-3 font-[family-name:var(--font-script)] text-[clamp(1.75rem,7vw,2.6rem)] leading-none text-[#e4d4ba] normal-case">
            crafting calm
          </p>
        </div>
        {(quote || credit) && (
          <div className="pointer-events-none absolute inset-x-0 bottom-8 mx-auto flex w-[calc(100%-3rem)] flex-col items-center border-y border-white/25 bg-black/30 px-4 py-3.5 text-center text-white backdrop-blur-[4px]">
            {quote && <p className="max-w-[30rem] text-balance font-[family-name:var(--font-heading)] text-[1.25rem] leading-[1.3]">“{quote}”</p>}
            {credit && <p className="mt-2 font-[family-name:var(--font-label)] text-[0.625rem] font-semibold uppercase tracking-[0.22em] text-[#e8dcc6]">{credit}</p>}
          </div>
        )}
      </div>

      {count > 0 && (
        <div className="mx-auto mt-[var(--section-space)] w-[var(--container)]">
          <div ref={emblaRef} className="overflow-hidden">
            <ul className="flex">
              {items.map((item, index) => (
                <li
                  key={index}
                  aria-roledescription="slide"
                  aria-label={`${index + 1} of ${count}`}
                  className="min-w-0 shrink-0 grow-0 basis-full px-[calc(var(--gap)/2)] lg:basis-[78%]"
                >
                  <button
                    type="button"
                    onClick={() => openProject(index)}
                    aria-label={`View ${item.title} project details and photos`}
                    className="group block w-full cursor-pointer border border-foreground/20 bg-transparent p-2 text-left transition-colors duration-[var(--dur-fast)] hover:border-foreground/50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <div className="relative">
                      <EraArchWindow className="aspect-[4/3] w-full rounded-[var(--radius-image)] lg:aspect-[16/9]">
                        <Media
                          src={item.imageSrc}
                          alt={item.imageAlt ?? item.title}
                          loading="lazy"
                          decoding="async"
                          draggable={false}
                          className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.25,1,0.5,1)] group-hover:scale-[1.03]"
                        />
                      </EraArchWindow>
                      <div
                        aria-hidden="true"
                        className={cn(
                          "pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-black/55 via-black/15 to-transparent p-4 transition-opacity duration-500 sm:p-6",
                          index === active ? "opacity-100" : "opacity-0",
                        )}
                      >
                        <span className="font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-white/90">
                          {item.category ?? "Project"}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full border border-white/50 bg-black/25 px-3.5 py-1.5 font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-white backdrop-blur-[4px] transition-colors duration-300 group-hover:bg-white group-hover:text-[#162a1f]">
                          View project
                          {item.media && item.media.length > 1 ? ` · ${item.media.length}` : ""}
                        </span>
                      </div>
                    </div>
                  </button>
                  <div
                    className={cn(
                      "mt-4 flex flex-col items-center gap-1 text-center transition-opacity duration-[var(--dur-base)]",
                      index === active ? "opacity-100" : "opacity-0",
                    )}
                  >
                    <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground [overflow-wrap:anywhere]">
                      {item.title}
                    </p>
                    <p className="text-[0.6875rem] uppercase tracking-[0.18em] text-muted-foreground">
                      Click to explore photos &amp; details
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          {count > 1 && (
            <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex items-center justify-center gap-6">
              <button
                type="button"
                aria-label="Previous photo"
                onClick={() => emblaApi?.scrollPrev()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M15 8H2M7 3 2 8l5 5" />
                </svg>
              </button>
              <div className="flex items-center gap-4 text-[length:var(--text-label)] font-semibold tabular-nums">
                <p aria-hidden="true">{active + 1}</p>
                <div aria-hidden="true" className="h-px w-16 bg-current" />
                <p aria-hidden="true">{count}</p>
              </div>
              <button
                type="button"
                aria-label="Next photo"
                onClick={() => emblaApi?.scrollNext()}
                className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-foreground/40 transition-colors duration-[var(--dur-fast)] hover:border-foreground"
              >
                <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1">
                  <path d="M1 8h13M9 3l5 5-5 5" />
                </svg>
              </button>
            </div>
          )}
        </div>
      )}

      <AnimatePresence>
        {selectedProject && activeMedia && (
          <motion.div
            key="project-modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedProject.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE_OUT }}
            onClick={closeProject}
            className="fixed inset-0 z-[90] flex items-center justify-center bg-[#0f1c15]/85 p-3 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              key={`project-modal-${selectedProject.id ?? selectedIndex}`}
              initial={reduce ? false : { opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE_OUT }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid max-h-[92svh] w-full max-w-[76rem] grid-cols-1 overflow-hidden border border-foreground/20 bg-background text-foreground shadow-2xl lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]"
            >
              <button
                type="button"
                onClick={closeProject}
                aria-label="Close project details"
                className="absolute right-3 top-3 z-20 flex size-10 cursor-pointer items-center justify-center rounded-full border border-foreground/25 bg-background/90 text-foreground backdrop-blur-sm transition-colors duration-200 hover:bg-foreground hover:text-background sm:right-4 sm:top-4"
              >
                <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 3l10 10M13 3L3 13" />
                </svg>
              </button>

              {/* Main media viewer */}
              <div className="relative flex min-h-[16rem] flex-col bg-[#162a1f] sm:min-h-[24rem] lg:min-h-[34rem]">
                <div className="relative flex flex-1 items-center justify-center overflow-hidden">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeMedia.src}
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex h-full max-h-[54svh] w-full items-center justify-center lg:max-h-[82svh]"
                    >
                      {activeMedia.kind === "video" ? (
                        <video
                          src={activeMedia.src}
                          controls
                          playsInline
                          preload="metadata"
                          className="max-h-[54svh] w-full object-contain lg:max-h-[82svh]"
                        />
                      ) : (
                        <img
                          src={activeMedia.src}
                          alt={activeMedia.alt ?? selectedProject.title}
                          className="max-h-[54svh] w-full object-contain lg:max-h-[82svh]"
                        />
                      )}
                    </motion.div>
                  </AnimatePresence>

                  {projectMedia.length > 1 && (
                    <>
                      <button
                        type="button"
                        aria-label="Previous project media"
                        onClick={() => stepMedia(-1)}
                        className="absolute left-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#162a1f]"
                      >
                        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                          <path d="M10 3 5 8l5 5" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label="Next project media"
                        onClick={() => stepMedia(1)}
                        className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/40 bg-black/35 text-white backdrop-blur-sm transition-colors duration-200 hover:bg-white hover:text-[#162a1f]"
                      >
                        <svg viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                          <path d="m6 3 5 5-5 5" />
                        </svg>
                      </button>
                    </>
                  )}
                </div>

                {projectMedia.length > 1 && (
                  <div className="flex items-center justify-between border-t border-white/15 px-4 py-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.2em] text-white/80 tabular-nums">
                    <span>{activeMedia.kind === "video" ? "Video" : "Photo"}</span>
                    <span>
                      {String(mediaIndex + 1).padStart(2, "0")} / {String(projectMedia.length).padStart(2, "0")}
                    </span>
                  </div>
                )}
              </div>

              {/* Project details & thumbnails */}
              <div className="flex max-h-[38svh] flex-col overflow-y-auto p-5 sm:p-8 lg:max-h-[92svh] lg:justify-between">
                <div>
                  {selectedProject.category && (
                    <p className="font-[family-name:var(--font-label)] text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                      {selectedProject.category}
                    </p>
                  )}
                  <h3 className="mt-2 pr-10 font-[family-name:var(--font-heading)] text-[length:clamp(2rem,3.6vw,3.25rem)] font-normal uppercase leading-[0.94] tracking-[-0.02em]">
                    {selectedProject.title}
                  </h3>
                  <div aria-hidden="true" className="my-5 h-px w-16 bg-foreground/25" />
                  {selectedProject.description && (
                    <p className="font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.65] text-foreground/80">
                      {selectedProject.description}
                    </p>
                  )}

                  {projectMedia.length > 1 && (
                    <div className="mt-6">
                      <p className="mb-3 font-[family-name:var(--font-label)] text-[0.6875rem] font-semibold uppercase tracking-[0.22em] text-muted-foreground">
                        Gallery ({projectMedia.length})
                      </p>
                      <div className="grid grid-cols-4 gap-2 sm:grid-cols-5 lg:grid-cols-4">
                        {projectMedia.map((m, idx) => {
                          const isCurrent = idx === mediaIndex;
                          return (
                            <button
                              key={m.src}
                              type="button"
                              onClick={() => setMediaIndex(idx)}
                              aria-label={`View ${m.kind} ${idx + 1} of ${selectedProject.title}`}
                              aria-pressed={isCurrent}
                              className={cn(
                                "relative aspect-square cursor-pointer overflow-hidden border transition-all duration-200",
                                isCurrent
                                  ? "border-foreground ring-1 ring-foreground"
                                  : "border-foreground/15 opacity-70 hover:opacity-100",
                              )}
                            >
                              {m.kind === "video" ? (
                                <div className="flex size-full items-center justify-center bg-[#162a1f] text-white">
                                  <svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden="true">
                                    <path d="M8 5v14l11-7z" />
                                  </svg>
                                </div>
                              ) : (
                                <img
                                  src={m.src}
                                  alt=""
                                  loading="lazy"
                                  className="size-full object-cover"
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-foreground/15 pt-5">
                  <a
                    href="#contact-visit-arch"
                    onClick={closeProject}
                    className="btn-primary w-full sm:w-auto"
                  >
                    <span className="btn-label">Enquire about a similar project</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GalleryWindowMerge;
