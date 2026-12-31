import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { mailHref, telHref } from "@/components/kit/contactHref";
import WindGrassBackground from "@/components/showcase/WindGrassBackground";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type FooterLink = { text: string; href: string };
type FooterColumn = { title: string; links: FooterLink[] };

type FooterPlumPhoneProps = {
  phone?: string;
  email?: string;
  address?: string[];
  columns?: FooterColumn[];
  legal?: string;
  brand?: string;
  logoSrc?: string;
  toTopText?: string;
  ariaLabel?: string;
  className?: string;
};

const defaultColumns: FooterColumn[] = [
  { title: "Stay", links: [{ text: "Rooms", href: "#rooms" }, { text: "Spa", href: "#spa" }, { text: "Restaurant", href: "#restaurant" }] },
  { title: "Visit", links: [{ text: "Getting here", href: "#contact" }, { text: "Gift cards", href: "#contact" }] },
  { title: "Follow", links: [{ text: "Instagram", href: "#" }, { text: "Newsletter", href: "#" }] },
];

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

const FooterPlumPhone = ({
  phone = "+91 9900053707",
  email = "seasonslandscapersinfo@gmail.com",
  address = ["Passeig de la Ribera 42", "08870 Sitges, Spain"],
  columns = defaultColumns,
  legal = "Villa Solenne. All rights reserved.",
  brand = "Villa Solenne",
  logoSrc,
  toTopText = "To top",
  ariaLabel,
  className,
}: FooterPlumPhoneProps) => {
  const reduce = useReducedMotion();
  const toTop = () => window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });

  return (
    <footer
      aria-label={ariaLabel ?? `${brand} contact`}
      className={cn(
        "relative isolate flex flex-col justify-between overflow-hidden bg-background pt-[clamp(2.25rem,4.5svh,3.5rem)] pb-[clamp(1.25rem,2.5svh,2rem)] text-foreground lg:min-h-[min(100svh,48rem)]",
        className,
      )}
    >
      {/* Interactive 3D wind-blowing grassy background */}
      <WindGrassBackground
        decorative
        tone="light"
        colors={["#2d7a31", "#5eb847", "#b8e986"]}
        haze="#f6f4ef"
        className="pointer-events-none absolute inset-0 h-full w-full bg-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,color-mix(in_srgb,var(--background)_78%,transparent)_0%,color-mix(in_srgb,var(--background)_52%,transparent)_42%,color-mix(in_srgb,var(--background)_20%,transparent)_75%,color-mix(in_srgb,var(--background)_35%,transparent)_100%)]"
      />

      <div className="relative z-10 mx-auto flex w-[var(--container)] flex-col items-center text-center">
        {logoSrc ? (
          <img src={logoSrc} alt={brand} loading="lazy" decoding="async" className="h-[clamp(3.25rem,5.5svh,4.25rem)] w-auto max-w-[14rem] object-contain" />
        ) : (
          <>
            <svg aria-hidden="true" viewBox="0 0 40 40" className="h-9 w-9 text-current">
              <path d="M20 4 V36 M4 20 H36 M8.7 8.7 L31.3 31.3 M31.3 8.7 L8.7 31.3" stroke="currentColor" strokeWidth={1} strokeLinecap="round" fill="none" />
              <circle cx="20" cy="20" r="3" stroke="currentColor" strokeWidth={1} fill="none" />
            </svg>
            <p className="mt-4 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] opacity-70">{brand}</p>
          </>
        )}
        <motion.div initial={reduce ? false : "hidden"} whileInView="show" viewport={{ once: true, amount: 0.3 }} className="mt-[clamp(1rem,2.4svh,1.75rem)] overflow-hidden pb-[0.06em]">
          <motion.a
            href={telHref(phone)}
            variants={{ hidden: { y: "105%" }, show: { y: "0%", transition: { duration: 1.2, ease: EASE_OUT } } }}
            className="block text-balance text-[length:min(clamp(2.75rem,6.6vw,6.75rem),10.5vw)] uppercase leading-[var(--heading-leading)] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]"
          >
            {phone}
          </motion.a>
        </motion.div>
        {email && (
          <a href={mailHref(email)} className="btn-link mt-[clamp(0.75rem,1.8svh,1.25rem)] [overflow-wrap:anywhere]">
            {email}
          </a>
        )}
        {address.length > 0 && (
          <p className="mt-3 max-w-[34rem] text-balance text-[length:var(--text-small)] font-medium leading-[1.55] text-foreground/85">
            {address.join(", ")}
          </p>
        )}
      </div>

      <div className="relative z-10 mx-auto mt-[clamp(2.5rem,7svh,5rem)] w-[var(--container)] pt-2">
        <div className="flex flex-col gap-6 rounded-sm border border-foreground/15 bg-background/65 px-5 py-4 backdrop-blur-sm sm:px-6 sm:py-5 lg:flex-row lg:items-start lg:justify-between">
          {columns.length > 0 && (
            <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-5 sm:grid-cols-3 lg:flex lg:gap-[clamp(2rem,4.5vw,4.5rem)]">
              {columns.map((column, index) => (
                <nav key={index} aria-label={column.title} className="flex min-w-0 flex-col gap-2">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-foreground/65">{column.title}</p>
                  {column.links.map((link, linkIndex) => (
                    <a key={linkIndex} href={link.href} className="text-[length:var(--text-label)] font-medium uppercase tracking-[var(--label-tracking)] transition-opacity duration-200 hover:opacity-65 [overflow-wrap:anywhere]">
                      {link.text}
                    </a>
                  ))}
                </nav>
              ))}
            </div>
          )}
          <div className="flex flex-col items-start gap-3 lg:items-end">
            <button type="button" onClick={toTop} className="btn-link cursor-pointer">
              {toTopText}
            </button>
            {legal && <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-foreground/70">{legal}</p>}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default FooterPlumPhone;
