import { useId, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import DrawOnScroll from "@/components/animation/DrawOnScroll";
import EraTitle from "@/components/kit/EraTitle";
import { useKitMotion } from "@/components/kit/kitMotion";
import { useSiteForm } from "@/components/kit/submitForm";
import { directionsHref, emailHref, filledHours, phoneHref, todayKey, type VisitDetails } from "@/components/kit/visitDetails";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type ContactVisitArchProps = VisitDetails & {
  title?: string;
  script?: string;
  openTitle?: string;
  askTime?: boolean;
  nameLabel?: string;
  emailLabel?: string;
  dayLabel?: string;
  timeLabel?: string;
  messageLabel?: string;
  submitText?: string;
  sentText?: string;
  sendingText?: string;
  errorText?: string;
  ariaLabel?: string;
  className?: string;
};

const RAYS = [0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5];

const ContactVisitArch = ({
  title = "Plan your stay",
  script = "hola",
  openTitle = "The door is open",
  hours = [],
  address = "",
  phone = "",
  email = "",
  askTime = false,
  nameLabel = "Name",
  emailLabel = "Email",
  dayLabel = "Day",
  timeLabel = "Time",
  messageLabel = "Message",
  submitText = "Send enquiry",
  sentText = "Thank you, we will write soon",
  sendingText = "Sending...",
  errorText = "Not sent, please try again",
  ariaLabel,
  className,
}: ContactVisitArchProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const form = useSiteForm();
  const uid = useId();
  const [minDay] = useState(todayKey);
  const rows = filledHours(hours);
  const compact = rows.length > 4;
  const hasWays = [address, phone, email].some((value) => value.trim());
  const arch = rows.length > 0 || hasWays;
  const longest = Math.max(4, ...title.split(/\s+/).map((word) => word.length));

  return (
    <section aria-label={ariaLabel ?? title} className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <div className={cn("mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3.5rem,6vw,6rem)]", arch ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:items-center" : "max-w-[44rem]")}>
        <div className="flex min-w-0 flex-col gap-[clamp(2.5rem,5vw,4rem)]">
          <div style={{ "--fit": `${160 / longest}cqi` } as CSSProperties} className="w-full [container-type:inline-size]">
            <EraTitle text={title} script={script} align={arch ? "left" : "center"} className="text-[length:min(var(--text-h1),var(--fit))]" />
          </div>
          <motion.form
            initial={reduce ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            transition={{ duration: kit.base, ease: kit.ease, delay: 0.2 }}
            onSubmit={form.onSubmit}
            className="grid grid-cols-1 gap-x-[var(--gap)] gap-y-7 sm:grid-cols-2"
          >
            {form.honeypot}
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor={`${uid}-name`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">{nameLabel}</label>
              <input id={`${uid}-name`} name="name" required autoComplete="name" className="min-h-11 w-full min-w-0 border-0 border-b border-secondary-foreground/40 bg-transparent py-2 text-[length:var(--text-body-lg)] outline-none transition-colors duration-300 focus:border-secondary-foreground" />
            </div>
            <div className="flex min-w-0 flex-col gap-1.5">
              <label htmlFor={`${uid}-email`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">{emailLabel}</label>
              <input id={`${uid}-email`} name="email" type="email" required autoComplete="email" className="min-h-11 w-full min-w-0 border-0 border-b border-secondary-foreground/40 bg-transparent py-2 text-[length:var(--text-body-lg)] outline-none transition-colors duration-300 focus:border-secondary-foreground" />
            </div>
            {askTime && (
              <>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={`${uid}-day`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">{dayLabel}</label>
                  <input id={`${uid}-day`} name="day" type="date" min={minDay} required className="min-h-11 w-full min-w-0 appearance-none rounded-none border-0 border-b border-secondary-foreground/40 bg-transparent py-2 text-[length:var(--text-body-lg)] outline-none transition-colors duration-300 focus:border-secondary-foreground" />
                </div>
                <div className="flex min-w-0 flex-col gap-1.5">
                  <label htmlFor={`${uid}-time`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">{timeLabel}</label>
                  <input id={`${uid}-time`} name="time" type="time" required className="min-h-11 w-full min-w-0 appearance-none rounded-none border-0 border-b border-secondary-foreground/40 bg-transparent py-2 text-[length:var(--text-body-lg)] outline-none transition-colors duration-300 focus:border-secondary-foreground" />
                </div>
              </>
            )}
            <div className="flex min-w-0 flex-col gap-1.5 sm:col-span-2">
              <label htmlFor={`${uid}-message`} className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/80">{messageLabel}</label>
              <textarea id={`${uid}-message`} name="message" required={!askTime} rows={askTime ? 2 : 3} className="w-full min-w-0 resize-none border-0 border-b border-secondary-foreground/40 bg-transparent py-2 text-[length:var(--text-body-lg)] leading-[1.5] outline-none transition-colors duration-300 focus:border-secondary-foreground" />
            </div>
            <div className={cn("pt-1 sm:col-span-2", !arch && "flex justify-center")}>
              <button type="submit" disabled={form.sent || form.sending} className="btn-primary min-h-12 w-full max-w-full whitespace-normal disabled:cursor-default sm:w-auto">
                <p className="btn-label">{form.sent ? sentText : form.sending ? sendingText : form.failed ? errorText : submitText}</p>
              </button>
              <p role="status" className="sr-only">{form.sent ? sentText : form.failed ? errorText : ""}</p>
            </div>
          </motion.form>
        </div>

        {arch && (
          <motion.div
            initial={reduce ? false : "hidden"}
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            className="mx-auto w-full min-w-0 max-w-[34rem]"
          >
            <motion.div
              variants={{ hidden: { clipPath: "inset(100% 0% 0% 0%)" }, show: { clipPath: "inset(0% 0% 0% 0%)", transition: { duration: kit.slow, ease: kit.easeInOut } } }}
              className="rounded-t-[9999px] border border-secondary-foreground/35 p-[clamp(0.5rem,1vw,0.75rem)]"
            >
              <div className="flex flex-col items-center rounded-t-[9999px] bg-deep px-[clamp(1.25rem,3vw,2.75rem)] pb-[clamp(2.5rem,4vw,3.5rem)] pt-[15%] text-center text-deep-foreground">
                <svg viewBox="0 0 40 40" aria-hidden="true" className="h-9 w-9 text-current lg:h-10 lg:w-10">
                  {RAYS.map((deg) => (
                    <line key={deg} x1="20" y1="4" x2="20" y2="36" stroke="currentColor" strokeWidth="1" transform={`rotate(${deg} 20 20)`} />
                  ))}
                </svg>
                <div className="mt-4 h-12 w-px">
                  <DrawOnScroll d="M0.5 0 V48" viewBox="0 0 1 48" strokeWidth={1} className="h-12 text-current opacity-60" />
                </div>
                {rows.length > 0 && (
                  <>
                    <h3 className="mt-5 max-w-full text-balance text-[length:var(--text-h2)] leading-[0.95] [overflow-wrap:break-word]">{openTitle}</h3>
                    <ul className={cn("mt-[clamp(1.75rem,3vw,2.5rem)] flex w-full flex-col", compact ? "border-t border-deep-foreground/20" : "gap-[clamp(1.1rem,1.8vw,1.5rem)]")}>
                      {rows.map((row, index) => (
                        <li key={index} className={cn("flex min-w-0", compact ? "flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-deep-foreground/20 py-2.5 text-left" : "flex-col items-center gap-1.5")}>
                          <p className="text-[length:var(--text-label)] font-semibold uppercase leading-[1.4] tracking-[var(--label-tracking)] text-deep-foreground/75">{row.day}</p>
                          <p className={cn("text-balance uppercase leading-[1.05] tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)]", compact ? "text-[length:var(--text-body-lg)]" : "text-[length:var(--text-h3)]")}>{row.hours}</p>
                        </li>
                      ))}
                    </ul>
                  </>
                )}
                {rows.length > 0 && hasWays && (
                  <div className="my-[clamp(1.25rem,2vw,1.75rem)] h-10 w-px">
                    <DrawOnScroll d="M0.5 0 V40" viewBox="0 0 1 40" strokeWidth={1} className="h-10 text-current opacity-60" />
                  </div>
                )}
                {hasWays && (
                  <div className={cn("flex w-full flex-col items-center gap-4", rows.length === 0 && "mt-6")}>
                    {phone.trim() && (
                      <a href={phoneHref(phone)} className="max-w-full transition-opacity duration-300 hover:opacity-75">
                        <p className="text-[length:var(--text-h2)] leading-[1] tabular-nums [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]">{phone}</p>
                      </a>
                    )}
                    {address.trim() && (
                      <a href={directionsHref(address)} target="_blank" rel="noopener noreferrer" className="max-w-[20rem] transition-opacity duration-300 hover:opacity-75">
                        <p className="text-balance text-[length:var(--text-body)] leading-[1.5] text-deep-foreground/85 [overflow-wrap:anywhere]">{address}</p>
                      </a>
                    )}
                    {email.trim() && (
                      <a href={emailHref(email)} className="max-w-full border-b border-deep-foreground/50 pb-1 transition-colors duration-300 hover:border-deep-foreground">
                        <p className="text-[length:var(--text-body)] leading-[1.4] [overflow-wrap:anywhere]">{email}</p>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default ContactVisitArch;
