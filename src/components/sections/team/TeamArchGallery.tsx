import { useCallback, useEffect, useId, useRef, useState, type KeyboardEvent as ReactKeyboardEvent, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  imageSrc: string;
  imageAlt: string;
};

type TeamArchGalleryProps = {
  label?: string;
  title?: string;
  script?: string;
  description?: string;
  members?: TeamMember[];
  cta?: { text: string; href: string };
  ariaLabel?: string;
  className?: string;
};

const RAYS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];
const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];
const EASE_IN_OUT: [number, number, number, number] = [0.75, 0, 0.25, 1];
const formatIndex = (index: number) => String(index + 1).padStart(2, "0");

const wrapOffset = (index: number, active: number, count: number, drag: number) => {
  if (count <= 1) return 0;
  let diff = (((index - active) % count) + count) % count;
  if (diff > count / 2) diff -= count;
  if (count === 2) {
    diff = index === active ? 0 : 1;
  }
  return diff + drag;
};

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const TeamArchGallery = ({
  label = "The studio",
  title = "Team",
  script = "people",
  description,
  members = [],
  cta,
  ariaLabel,
  className,
}: TeamArchGalleryProps) => {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ id: -1, x: 0, y: 0, t: 0, w: 1, active: false, moved: false });
  const uid = useId();
  const reduce = useReducedMotion() ?? false;
  const [active, setActive] = useState(0);
  const [drag, setDrag] = useState<number | null>(null);
  const [spread, setSpread] = useState(56);
  const count = members.length;

  usePreloadImages(sectionRef, "180%");

  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const smoothRotateX = useSpring(tiltY, { stiffness: 180, damping: 24 });
  const smoothRotateY = useSpring(tiltX, { stiffness: 180, damping: 24 });
  const imgShiftX = useTransform(smoothRotateY, [-6, 6], [8, -8]);
  const imgShiftY = useTransform(smoothRotateX, [-6, 6], [-8, 8]);

  useEffect(() => {
    const updateSpread = () => {
      if (window.innerWidth < 520) setSpread(38);
      else if (window.innerWidth < 880) setSpread(44);
      else setSpread(46);
    };
    updateSpread();
    window.addEventListener("resize", updateSpread);
    return () => window.removeEventListener("resize", updateSpread);
  }, []);

  const go = useCallback(
    (nextIndex: number) => {
      if (count < 1) return;
      setActive(((nextIndex % count) + count) % count);
    },
    [count],
  );

  const step = useCallback((delta: number) => go(active + delta), [active, go]);

  const onPointerDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 || count < 2) return;
    const d = dragRef.current;
    d.id = e.pointerId;
    d.x = e.clientX;
    d.y = e.clientY;
    d.t = performance.now();
    d.w = stageRef.current?.clientWidth || 360;
    d.active = false;
    d.moved = false;
  };

  const onPointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (e.pointerId === d.id) {
      const dx = e.clientX - d.x;
      const dy = e.clientY - d.y;
      if (!d.active) {
        if (Math.abs(dx) < 6 || Math.abs(dx) < Math.abs(dy)) {
          if (Math.abs(dy) > 12) d.id = -1;
          return;
        }
        d.active = true;
        d.moved = true;
        stageRef.current?.setPointerCapture(e.pointerId);
      }
      setDrag(clamp(dx / d.w, -0.85, 0.85));
      return;
    }

    if (reduce || e.pointerType !== "mouse" || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const nx = clamp((e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2 || 1), -1, 1);
    const ny = clamp((e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2 || 1), -1, 1);
    tiltX.set(nx * 5);
    tiltY.set(-ny * 4);
  };

  const onPointerUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = dragRef.current;
    if (e.pointerId !== d.id) return;
    d.id = -1;
    if (!d.active) return;
    d.active = false;
    const dx = e.clientX - d.x;
    const quick = performance.now() - d.t < 280 && Math.abs(dx) > 18;
    if (Math.abs(dx) > d.w * 0.16 || quick) {
      step(dx < 0 ? 1 : -1);
    }
    setDrag(null);
  };

  const onPointerLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  const onCardClick = (e: ReactMouseEvent<HTMLButtonElement>, index: number) => {
    if (dragRef.current.moved) {
      dragRef.current.moved = false;
      e.preventDefault();
      return;
    }
    if (index !== active) go(index);
  };

  const onKeyDown = (e: ReactKeyboardEvent<HTMLElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  if (count === 0) return null;

  const current = members[active] ?? members[0];
  const progress = count > 1 ? ((active + 1) / count) * 100 : 100;

  return (
    <section
      ref={sectionRef}
      aria-label={ariaLabel ?? title}
      aria-roledescription={count > 1 ? "carousel" : undefined}
      onKeyDown={onKeyDown}
      className={cn(
        "relative z-10 overflow-hidden bg-primary py-[clamp(3.25rem,5.5vw,5rem)] text-primary-foreground",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[clamp(2rem,5vw,4rem)] mx-auto h-[calc(100%-clamp(2rem,5vw,4rem))] w-[min(92vw,78rem)] rounded-t-[9999px] border-x border-t border-primary-foreground/[0.07]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-[52%] h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/[0.08] blur-[100px] lg:left-[30%]"
      />
      {script && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[6%] -translate-x-1/2 -rotate-6 select-none whitespace-nowrap font-[family-name:var(--font-script)] text-[clamp(7rem,18vw,15rem)] leading-none text-primary-foreground/[0.03]"
        >
          {script}
        </p>
      )}

      <div className="relative mx-auto w-[var(--container)]">
        <div className="flex flex-col items-center gap-4 border-b border-primary-foreground/15 pb-[clamp(1.25rem,2.5vw,2rem)] text-center lg:flex-row lg:items-end lg:justify-between lg:gap-8 lg:text-left">
          <div className="flex flex-col items-center gap-2.5 lg:items-start">
            <div className="flex items-center gap-2.5">
              <svg viewBox="0 0 40 40" aria-hidden="true" className="size-5 text-accent lg:size-6">
                {RAYS.map((deg) => (
                  <line
                    key={deg}
                    x1="20"
                    y1="4"
                    x2="20"
                    y2="36"
                    stroke="currentColor"
                    strokeWidth="1"
                    transform={`rotate(${deg} 20 20)`}
                  />
                ))}
              </svg>
              {label && (
                <motion.p
                  initial={reduce ? false : { opacity: 0, y: 8 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.7, ease: EASE_OUT }}
                  className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary"
                >
                  {label}
                </motion.p>
              )}
            </div>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.8, ease: EASE_OUT }}
              className="flex flex-wrap items-baseline justify-center gap-x-4 gap-y-1 lg:justify-start"
            >
              <h2 className="text-[length:clamp(2.75rem,4.8vw,4.5rem)] uppercase leading-[0.9] tracking-[-0.02em]">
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
          </div>

          {description && (
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.6 }}
              transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
              className="max-w-[27rem] text-balance text-[length:var(--text-body)] leading-[1.55] text-primary-foreground/75 lg:pb-1"
            >
              {description}
            </motion.p>
          )}
        </div>

        <div className="mt-[clamp(2rem,3.5vw,3.25rem)] grid grid-cols-1 items-center gap-[clamp(2.25rem,4vw,3.5rem)] lg:grid-cols-[minmax(0,1.22fr)_minmax(0,0.78fr)] lg:gap-[clamp(2.5rem,4.5vw,4.75rem)]">
          <div className="relative flex flex-col items-center">
            <div
              ref={stageRef}
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={onPointerUp}
              onPointerCancel={onPointerUp}
              onPointerLeave={onPointerLeave}
              className={cn(
                "relative flex w-full touch-pan-y select-none items-center justify-center py-2 [perspective:1400px]",
                count > 1 && "cursor-grab active:cursor-grabbing",
              )}
            >
              <div className="relative aspect-[3/4] w-[74%] max-w-[21rem] sm:w-[58%] sm:max-w-[23.5rem] lg:w-[64%] lg:max-w-[25.5rem] [transform-style:preserve-3d]">
                {members.map((member, index) => {
                  const offset = wrapOffset(index, active, count, drag ?? 0);
                  const distance = Math.abs(offset);
                  const isActive = index === active;
                  const isBack = distance > 1.45;
                  const side = Math.sign(offset);
                  const tx = isBack ? 0 : clamp(offset, -1.25, 1.25) * spread;
                  const ty = isBack ? 4 : Math.min(distance, 1.2) * 4.5;
                  const tz = isBack ? -220 : -Math.min(distance, 1.2) * 130;
                  const ry = isBack ? 0 : -clamp(offset, -1.2, 1.2) * 18;
                  const scale = isBack ? 0.68 : 1 - Math.min(distance, 1.2) * 0.17;
                  const opacity = isBack ? 0 : isActive && drag === null ? 1 : clamp(1.08 - distance * 0.56, 0, 1);
                  const zIndex = isBack ? 10 : Math.round(30 - distance * 10);

                  return (
                    <motion.button
                      key={`${member.name}-${index}`}
                      type="button"
                      aria-label={isActive ? `${member.name}, ${member.role}` : `Show ${member.name}, ${member.role}`}
                      aria-pressed={isActive}
                      onClick={(e) => onCardClick(e, index)}
                      initial={false}
                      animate={{
                        x: `${tx}%`,
                        y: `${ty}%`,
                        z: tz,
                        rotateY: ry,
                        scale,
                        opacity,
                      }}
                      transition={
                        reduce || drag !== null
                          ? { duration: 0 }
                          : { duration: 0.85, ease: EASE_OUT }
                      }
                      style={{ zIndex }}
                      className={cn(
                        "group absolute inset-0 block size-full cursor-pointer border-0 bg-transparent p-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent",
                        isBack && "pointer-events-none",
                      )}
                    >
                      <motion.div
                        style={
                          isActive && !reduce
                            ? { rotateX: smoothRotateX, rotateY: smoothRotateY }
                            : undefined
                        }
                        className={cn(
                          "relative size-full rounded-t-[9999px] border p-2 transition-colors duration-[var(--dur-base)] ease-[var(--ease-out)] sm:p-2.5",
                          isActive
                            ? "border-accent/65 bg-primary/40"
                            : "border-primary-foreground/20 bg-primary/20 hover:border-accent/45",
                        )}
                      >
                        <div className="relative size-full overflow-hidden rounded-t-[9999px] bg-primary-foreground/5">
                          <motion.div
                            style={
                              isActive && !reduce
                                ? { x: imgShiftX, y: imgShiftY, scale: 1.06 }
                                : undefined
                            }
                            className="size-full"
                          >
                            <Media
                              src={member.imageSrc}
                              alt={member.imageAlt}
                              loading={index === 0 ? "eager" : "lazy"}
                              decoding="async"
                              draggable={false}
                              className={cn(
                                "pointer-events-none size-full object-cover object-[50%_18%] transition-transform duration-[var(--dur-slow)] ease-[var(--ease-out)]",
                                !isActive && "brightness-[0.72] saturate-[0.82] group-hover:brightness-90 group-hover:saturate-100",
                              )}
                            />
                          </motion.div>
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-black/50 via-black/15 to-transparent"
                          />
                          <div
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 pb-3.5 transition-opacity duration-[var(--dur-base)] sm:px-5 sm:pb-4",
                              isActive ? "opacity-100" : "opacity-0",
                            )}
                          >
                            <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-primary-foreground/95 tabular-nums">
                              {formatIndex(index)}
                            </span>
                            <span className="h-px w-8 bg-accent/85" />
                          </div>
                        </div>

                        {!isActive && !isBack && (
                          <span
                            aria-hidden="true"
                            className={cn(
                              "pointer-events-none absolute bottom-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-primary-foreground/70 tabular-nums transition-opacity duration-[var(--dur-fast)] group-hover:text-accent",
                              side > 0 ? "right-4" : "left-4",
                            )}
                          >
                            {formatIndex(index)}
                          </span>
                        )}
                      </motion.div>
                    </motion.button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col">
            <div className="flex min-h-[11.5rem] flex-col justify-center sm:min-h-[12.5rem] lg:min-h-[14.5rem]">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`${current.name}-${active}`}
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0, transition: { duration: reduce ? 0 : 0.2, ease: EASE_IN_OUT } }}
                  transition={{ duration: reduce ? 0 : 0.35, ease: EASE_OUT }}
                  className="flex flex-col items-start gap-4"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-accent tabular-nums">
                      {formatIndex(active)}
                    </span>
                    <span aria-hidden="true" className="h-px w-8 bg-accent/65" />
                    <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary">
                      {current.role}
                    </p>
                  </div>

                  <div className="[clip-path:inset(-0.25em_0_0)] pb-[0.06em]">
                    <motion.h3
                      initial={reduce ? false : { y: "105%" }}
                      animate={{ y: "0%" }}
                      exit={reduce ? undefined : { y: "-105%", transition: { duration: 0.28, ease: EASE_IN_OUT } }}
                      transition={{ duration: 0.65, ease: EASE_OUT }}
                      className="text-[length:clamp(2.5rem,4.4vw,4.5rem)] leading-[0.94] tracking-[-0.02em] text-primary-foreground [overflow-wrap:anywhere]"
                    >
                      {current.name}
                    </motion.h3>
                  </div>

                  {current.bio && (
                    <motion.p
                      initial={reduce ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={reduce ? undefined : { opacity: 0, y: -8, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.55, ease: EASE_OUT, delay: 0.08 }}
                      className="max-w-[36ch] text-pretty text-[length:var(--text-body-lg)] leading-[1.6] text-primary-foreground/80"
                    >
                      {current.bio}
                    </motion.p>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            {count > 1 && (
              <ul className="mt-8 border-t border-primary-foreground/15 lg:mt-10" role="tablist" aria-label="Team members">
                {members.map((member, index) => {
                  const isActive = index === active;
                  return (
                    <li key={`${member.name}-row-${index}`} className="relative border-b border-primary-foreground/15">
                      <button
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => go(index)}
                        className="group flex w-full cursor-pointer items-baseline justify-between gap-4 py-3.5 text-left transition-colors duration-[var(--dur-fast)] ease-[var(--ease-out)] focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-accent sm:py-4"
                      >
                        <div className="flex min-w-0 items-baseline gap-4">
                          <span
                            className={cn(
                              "shrink-0 text-[length:var(--text-label)] font-semibold tabular-nums tracking-[var(--label-tracking)] transition-colors duration-[var(--dur-fast)]",
                              isActive ? "text-accent" : "text-primary-foreground/55 group-hover:text-accent/85",
                            )}
                          >
                            {formatIndex(index)}
                          </span>
                          <span
                            className={cn(
                              "truncate font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-none tracking-[-0.01em] transition-colors duration-[var(--dur-fast)]",
                              isActive ? "text-primary-foreground" : "text-primary-foreground/60 group-hover:text-primary-foreground/90",
                            )}
                          >
                            {member.name}
                          </span>
                        </div>
                        <span
                          className={cn(
                            "hidden shrink-0 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] transition-colors duration-[var(--dur-fast)] sm:inline",
                            isActive ? "text-secondary" : "text-primary-foreground/50 group-hover:text-secondary/85",
                          )}
                        >
                          {member.role}
                        </span>
                      </button>
                      {isActive && (
                        <motion.span
                          layoutId={`team-roster-underline-${uid}`}
                          aria-hidden="true"
                          transition={{ duration: reduce ? 0 : 0.45, ease: EASE_OUT }}
                          className="pointer-events-none absolute inset-x-0 -bottom-px h-px bg-accent"
                        />
                      )}
                    </li>
                  );
                })}
              </ul>
            )}

            <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
              {count > 1 && (
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    aria-label="Previous team member"
                    onClick={() => step(-1)}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors duration-[var(--dur-fast)] hover:border-accent hover:text-accent"
                  >
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.1">
                      <path d="M15 8H2M7 3 2 8l5 5" />
                    </svg>
                  </button>
                  <div className="flex items-center gap-3.5 text-[length:var(--text-label)] font-semibold tabular-nums">
                    <span aria-hidden="true">{active + 1}</span>
                    <div aria-hidden="true" className="relative h-px w-14 overflow-hidden bg-primary-foreground/25">
                      <motion.span
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: reduce ? 0 : 0.5, ease: EASE_OUT }}
                        className="absolute inset-y-0 left-0 bg-accent"
                      />
                    </div>
                    <span aria-hidden="true" className="text-primary-foreground/55">
                      {count}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label="Next team member"
                    onClick={() => step(1)}
                    className="flex size-11 cursor-pointer items-center justify-center rounded-full border border-primary-foreground/35 text-primary-foreground transition-colors duration-[var(--dur-fast)] hover:border-accent hover:text-accent"
                  >
                    <svg aria-hidden="true" viewBox="0 0 16 16" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.1">
                      <path d="M1 8h13M9 3l5 5-5 5" />
                    </svg>
                  </button>
                </div>
              )}

              {cta && (
                <a href={cta.href} className="btn-link text-primary-foreground">
                  {cta.text}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        {`${active + 1} of ${count}: ${current.name}, ${current.role}`}
      </p>
    </section>
  );
};

export default TeamArchGallery;
