import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Link = { text: string; href: string };
type Column = { title: string; items: Link[] };

type FooterScriptWordmarkProps = {
  brand?: string;
  logoSrc?: string;
  ghost?: string;
  script?: string;
  description?: string;
  emailPlaceholder?: string;
  buttonText?: string;
  successText?: string;
  sendingText?: string;
  errorText?: string;
  columns?: Column[];
  legalLinks?: Link[];
  copyright?: string;
  ariaLabel?: string;
  className?: string;
};

const FooterScriptWordmark = ({
  brand = "Maison Arden",
  logoSrc,
  ghost = "with love",
  script = "letters from the atelier",
  description = "New pieces, private viewings and stories from the bench, once a season.",
  emailPlaceholder = "Your email",
  buttonText = "Subscribe",
  successText = "Subscribed, thank you",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  columns = [
    { title: "Collections", items: [{ text: "Engagement", href: "#gallery" }, { text: "Wedding bands", href: "#gallery" }, { text: "High jewellery", href: "#gallery" }] },
    { title: "Maison", items: [{ text: "Atelier", href: "#about" }, { text: "Bespoke", href: "#product" }, { text: "Journal", href: "#blog" }] },
    { title: "Visit", items: [{ text: "Book a visit", href: "#contact" }, { text: "Rue Saint-Honoré, Paris", href: "#contact" }, { text: "Instagram", href: "#" }] },
  ],
  legalLinks = [{ text: "Privacy", href: "#" }, { text: "Terms", href: "#" }, { text: "Care guide", href: "#" }],
  copyright = "© 2026 Maison Arden",
  ariaLabel = "Footer",
  className,
}: FooterScriptWordmarkProps) => {
  const form = useSiteForm();
  const reduce = useReducedMotion();
  const { ease } = useKitMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end end"] });
  const drift = useTransform(scrollYProgress, [0, 1], ["8vw", "-8vw"]);
  const words = brand.split(/\s+/).filter(Boolean);
  const fit = Math.max(brand.length, 5) * 0.66;

  return (
    <section ref={ref} aria-label={ariaLabel} className={cn("relative overflow-x-clip pb-[clamp(1.25rem,2vw,2rem)] pt-[var(--section-space)] text-foreground", className)}>
      <div className="mx-auto w-[var(--container)]">
        <div className="grid grid-cols-1 gap-[clamp(2.5rem,5vw,4rem)] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div className="flex flex-col">
            <p className="font-script text-[length:var(--text-script)] leading-[0.9] text-accent">{script}</p>
            {description && <p className="mt-[0.75rem] max-w-[24rem] text-balance text-[length:var(--text-body)] font-light leading-[1.6] text-foreground/70">{description}</p>}
            <form onSubmit={form.onSubmit} className="mt-[1.5rem] flex max-w-[26rem] items-center gap-[1rem] border-b border-foreground/30 pb-[0.5rem]">
              {form.honeypot}
              <input
                type="email"
                name="email"
                required
                aria-label={emailPlaceholder}
                placeholder={emailPlaceholder}
                className="min-w-0 flex-1 bg-transparent py-[0.5rem] text-[length:var(--text-body)] font-light text-foreground placeholder:text-foreground/50 focus:outline-none"
              />
              <button type="submit" disabled={form.sent || form.sending} aria-live="polite" className="btn-link shrink-0 whitespace-nowrap text-foreground">
                <p className="btn-label">{form.sent ? successText : form.sending ? sendingText : form.failed ? errorText : buttonText}</p>
              </button>
            </form>
          </div>

          <div className="grid grid-cols-2 gap-x-[var(--gap)] gap-y-[2rem] sm:grid-cols-3">
            {columns.map((column, i) => (
              <div key={`${i}-${column.title}`} className="flex min-w-0 flex-col gap-[0.75rem]">
                <p className="kit-label text-foreground/50">{column.title}</p>
                <ul className="flex flex-col gap-[0.5rem]">
                  {column.items.map((item, j) => (
                    <li key={`${j}-${item.text}`}>
                      <a href={item.href} className="text-[length:var(--text-body)] font-light leading-[1.4] text-foreground transition-opacity duration-500 [overflow-wrap:anywhere] hover:opacity-60">
                        {item.text}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          aria-hidden="true"
          initial={reduce ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, ease }}
          className="mt-[clamp(3rem,6vw,5rem)] h-px w-full origin-center bg-foreground/20"
        />

        <div className="relative mt-[clamp(2rem,4vw,3.5rem)] [container-type:inline-size]">
          {ghost && (
            <motion.p
              aria-hidden="true"
              style={reduce ? undefined : { x: drift }}
              className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap font-script text-[length:28cqw] leading-none text-accent/25 will-change-transform"
            >
              {ghost}
            </motion.p>
          )}
          {logoSrc ? (
            <motion.img
              src={logoSrc}
              alt={brand}
              loading="lazy"
              decoding="async"
              initial={reduce ? false : { opacity: 0, y: "20%" }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              transition={{ duration: 1.3, ease, delay: 0.1 }}
              className="relative mx-auto block h-auto w-full max-h-[clamp(4rem,14vw,12rem)] object-contain object-center"
            />
          ) : (
            <motion.div
              initial={reduce ? false : "hidden"}
              whileInView="shown"
              viewport={{ once: true, margin: "0px 0px -5% 0px" }}
              style={{ fontSize: `calc(100cqw / ${fit})` }}
              className="relative flex justify-center whitespace-nowrap font-serif leading-[0.92]"
            >
              <p className="sr-only">{brand}</p>
              {words.map((word, i) => (
                <div key={i} aria-hidden="true" className="-mb-[0.12em] -mt-[0.14em] overflow-hidden pb-[0.12em] pt-[0.14em] [&:not(:last-child)]:mr-[0.25em]">
                  <motion.p variants={{ hidden: { y: "105%" }, shown: { y: "0%", transition: { duration: 1.3, ease, delay: 0.1 + i * 0.08 } } }} className="inline-block">
                    {word}
                  </motion.p>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        <div className="mt-[clamp(1.5rem,3vw,2.5rem)] flex flex-col gap-[0.75rem] sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[length:var(--text-small)] font-light text-foreground/60">{copyright}</p>
          <ul className="flex flex-wrap gap-x-[1.5rem] gap-y-[0.5rem]">
            {legalLinks.map((link, i) => (
              <li key={`${i}-${link.text}`}>
                <a href={link.href} className="whitespace-nowrap text-[length:var(--text-small)] font-light text-foreground/60 transition-opacity duration-500 hover:opacity-60">
                  {link.text}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default FooterScriptWordmark;
