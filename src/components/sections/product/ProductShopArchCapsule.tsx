import { useRef, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import ImageScrollParallax from "@/components/animation/ImageScrollParallax";
import { useImageReady, useKitMotion } from "@/components/kit/kitMotion";
import ShopAction from "@/components/kit/ShopAction";

type ShopItem = {
  id?: string;
  name: string;
  price: string;
  compareAtPrice?: string;
  description?: string;
  imageSrc?: string;
  imageAlt?: string;
  soldOut?: boolean;
  href?: string;
  onClick?: () => void;
};

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ProductShopArchCapsuleProps = {
  script?: string;
  ghost?: string;
  title: string;
  description?: string;
  items: ShopItem[];
  buyText?: string;
  soldOutText?: string;
  statusText?: string;
  ariaLabel?: string;
  className?: string;
};

const EASE = [0.19, 1, 0.22, 1] as const;

const columns = (count: number) => {
  if (count === 1) return "w-full max-w-[19rem]";
  if (count === 2) return "w-[calc((100%-var(--arch-gap))/2)] max-w-[19rem]";
  if (count === 4) return "w-[calc((100%-var(--arch-gap))/2)] max-w-[19rem] lg:w-[calc((100%-3*var(--arch-gap))/4)]";
  if (count > 6 && count % 3) return "w-[calc((100%-var(--arch-gap))/2)] lg:w-[calc((100%-2*var(--arch-gap))/3)] xl:w-[calc((100%-3*var(--arch-gap))/4)]";
  return "w-[calc((100%-var(--arch-gap))/2)] lg:w-[calc((100%-2*var(--arch-gap))/3)]";
};

type ArchProps = { item: ShopItem; index: number; width: string; buyText: string; soldOutText: string };

const Arch = ({ item, index, width, buyText, soldOutText }: ArchProps) => {
  const ref = useRef<HTMLLIElement>(null);
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const ready = useImageReady(ref, inView);
  const label = item.soldOut ? soldOutText : buyText;
  const delay = (index % 4) * 0.08;

  return (
    <motion.li
      ref={ref}
      initial={reduce ? false : "hidden"}
      animate={reduce || inView ? "shown" : "hidden"}
      className={cn("flex min-w-0 flex-col items-center text-center", width)}
    >
      <div className="relative aspect-[300/400] w-full max-w-[19rem]">
        <svg viewBox="0 0 300 400" fill="none" aria-hidden="true" className="pointer-events-none absolute inset-0 size-full overflow-visible">
          <motion.path
            d="M1 400 V150 A149 149 0 0 1 299 150 V400"
            stroke="currentColor"
            strokeOpacity="0.45"
            strokeWidth="1"
            variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
            transition={{ duration: 2.4, ease: EASE, delay }}
          />
          <motion.path
            d="M10 400 V150 A140 140 0 0 1 290 150 V400"
            stroke="currentColor"
            strokeOpacity="0.22"
            strokeWidth="1"
            variants={{ hidden: { pathLength: 0 }, shown: { pathLength: 1 } }}
            transition={{ duration: 2.4, ease: EASE, delay: delay + 0.2 }}
          />
        </svg>
        <svg viewBox="0 0 20 20" aria-hidden="true" className="pointer-events-none absolute left-1/2 top-0 size-[clamp(0.75rem,1.1vw,1rem)] -translate-x-1/2 -translate-y-1/2 text-accent">
          <path d="M10 0 C10.8 7 13 9.2 20 10 C13 10.8 10.8 13 10 20 C9.2 13 7 10.8 0 10 C7 9.2 9.2 7 10 0Z" fill="currentColor" />
        </svg>
        <motion.div
          initial={reduce ? false : "hidden"}
          animate={reduce || (inView && ready) ? "shown" : "hidden"}
          variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
          transition={{ duration: kit.slow, ease: EASE, delay: delay + 0.1 }}
          className="absolute inset-x-[8%] bottom-[4%] top-[6%]"
        >
          <ShopAction item={item} className="block size-full overflow-hidden rounded-[var(--photo-radius,999px)] bg-secondary">
            {item.imageSrc && <ImageScrollParallax imageSrc={item.imageSrc} imageAlt={item.imageAlt ?? item.name} strength={0.06} className="aspect-auto size-full rounded-none" />}
          </ShopAction>
        </motion.div>
      </div>

      <motion.div
        aria-hidden="true"
        variants={{ hidden: { scaleX: 0 }, shown: { scaleX: 1 } }}
        transition={{ duration: 1.6, ease: EASE, delay: delay + 0.2 }}
        className="h-px w-full max-w-[21rem] bg-foreground/45"
      />

      <motion.div
        variants={{ hidden: { opacity: 0, y: 16 }, shown: { opacity: 1, y: 0 } }}
        transition={{ duration: kit.slow, ease: EASE, delay: delay + 0.15 }}
        className="flex w-full grow flex-col items-center pt-[clamp(1rem,1.8vw,1.5rem)] [container-type:inline-size]"
      >
        <h3 className="text-balance text-[length:min(var(--text-h3),10cqi)] leading-[1.1] [overflow-wrap:anywhere]">{item.name}</h3>
        {item.description && <p className="mt-[0.5rem] max-w-[17rem] text-balance text-[length:var(--text-body)] leading-[1.45] text-muted-foreground">{item.description}</p>}
        <div className="mt-auto flex w-full flex-col items-center pt-[0.75rem]">
          <p className="flex flex-wrap items-baseline justify-center gap-x-[0.625rem] gap-y-[0.25rem] whitespace-nowrap text-[length:min(calc(var(--text-h2)*0.72),var(--price-fit))] font-normal leading-[1] [font-family:var(--font-heading)] [font-variant-numeric:lining-nums]">
            {item.price}
            {item.compareAtPrice && <s className="text-[length:var(--text-body-lg)] text-muted-foreground">{item.compareAtPrice}</s>}
          </p>
          {buyText && (item.href || item.onClick || item.soldOut) && (
            <ShopAction
              item={item}
              buy
              label={`${label}: ${item.name}`}
              className="btn-primary mt-[clamp(1rem,1.6vw,1.375rem)] max-w-full gap-[0.625rem] whitespace-normal pl-[1rem] sm:gap-[0.875rem] sm:pl-[1.5rem] disabled:cursor-not-allowed disabled:bg-transparent disabled:pr-[1rem] disabled:text-muted-foreground disabled:shadow-[inset_0_0_0_1px_var(--border)] disabled:after:hidden sm:disabled:pr-[1.5rem]"
            >
              <p className="btn-label">{label}</p>
            </ShopAction>
          )}
        </div>
      </motion.div>
    </motion.li>
  );
};

const ProductShopArchCapsule = ({ script, ghost, title, description, items = [], buyText = "Buy now", soldOutText = "Sold out", statusText, ariaLabel, className }: ProductShopArchCapsuleProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const longest = Math.max(4, ...items.map((item) => item.price.length));
  const fade = (delay: number) => ({
    initial: reduce ? (false as const) : { opacity: 0 },
    whileInView: { opacity: 1 },
    viewport: { once: true, margin: "0px 0px 0px 0px" },
    transition: { duration: kit.slow, ease: EASE, delay },
  });

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative overflow-x-clip py-[var(--section-space)] text-foreground", className)}>
      {ghost && (
        <p aria-hidden="true" className="pointer-events-none absolute left-1/2 top-[calc(var(--section-space)+clamp(3rem,6vw,5rem))] -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[length:calc(var(--text-display)*1.7)] leading-none text-accent/15 [font-family:var(--font-accent)]">
          {ghost}
        </p>
      )}
      <div className="relative mx-auto flex w-[var(--container)] flex-col items-center">
        <motion.div {...fade(0)} className="flex items-center justify-center">
          <svg aria-hidden="true" width="9" height="9" viewBox="0 0 8 8" fill="none" className="text-foreground">
            <path fill="currentColor" d="M3.5 0h1v8h-1z" />
            <path fill="currentColor" d="M8 3.5v1H0v-1z" />
          </svg>
        </motion.div>
        {script && (
          <motion.p {...fade(0.1)} className="mt-[clamp(0.75rem,1vw,1rem)] text-[length:var(--text-script)] leading-[0.9] text-accent [font-family:var(--font-accent)]">
            {script}
          </motion.p>
        )}
        <motion.div
          initial={reduce ? false : "hidden"}
          whileInView="shown"
          viewport={{ once: true, margin: "0px 0px -10% 0px" }}
          className="-mb-[max(var(--mask-pad-b,0em),0.3em)] overflow-hidden pb-[max(var(--mask-pad-b,0em),0.3em)] text-[length:min(var(--text-h1),11vw)] pt-[var(--mask-pad-t,0px)] [margin-top:calc(clamp(0.875rem,1.1vw,1.25rem)-var(--mask-pad-t,0px))]"
        >
          <motion.h2
            variants={{ hidden: { y: "150%" }, shown: { y: "0%" } }}
            transition={{ duration: 1.2, ease: EASE }}
            className="bg-[linear-gradient(90deg,var(--foreground),var(--tint-3))] -mb-[0.3em] bg-clip-text pb-[0.3em] text-balance text-center text-[length:1em] font-light leading-[1] [text-transform:var(--display-case,uppercase)] tracking-[0.05em] text-transparent [font-family:var(--font-heading)] [overflow-wrap:anywhere]"
          >
            {title}
          </motion.h2>
        </motion.div>
        {description && (
          <motion.p {...fade(0.3)} className="mt-[clamp(1rem,1.4vw,1.25rem)] max-w-[22rem] text-balance text-center text-[length:var(--text-small)] leading-[1.4] text-muted-foreground">
            {description}
          </motion.p>
        )}
        {items.length > 0 ? (
          <ul
            style={{ "--price-fit": `${(155 / longest).toFixed(2)}cqi` } as CSSProperties}
            className={cn("mt-[clamp(2.5rem,4vw,3.5rem)] flex w-full flex-wrap justify-center gap-x-[var(--arch-gap)] gap-y-[clamp(3rem,6vw,5rem)] [--arch-gap:clamp(1rem,4vw,3.5rem)]", items.length !== 4 && (items.length < 7 || items.length % 3 === 0) && "max-w-[68rem]")}
          >
            {items.map((item, index) => (
              <Arch key={item.id ?? index} item={item} index={index} width={columns(items.length)} buyText={buyText} soldOutText={soldOutText} />
            ))}
          </ul>
        ) : (
          statusText && (
            <p role="status" className="mt-[clamp(1.5rem,3vw,3rem)] text-center text-[length:var(--text-body-lg)] leading-[1.4] text-muted-foreground">
              {statusText}
            </p>
          )
        )}
      </div>
    </section>
  );
};

export default ProductShopArchCapsule;
