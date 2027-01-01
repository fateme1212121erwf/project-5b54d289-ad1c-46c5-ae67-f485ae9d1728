import { cva } from "class-variance-authority";
import type { CSSProperties } from "react";
import type { Text } from "@/data/types";
import type { Picture } from "@/data/images";
import { cn } from "@/lib/utils";
import { jumpTo } from "@/lib/page-position";
import { useSite } from "./site-context";

export const ctaClass = cva(
  "inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 px-7 py-2 text-center text-[0.95rem] font-medium transition-colors duration-300",
  {
    variants: {
      variant: {
        solid: "bg-primary text-primary-foreground hover:bg-(--charcoal)",
        line: "border border-input text-foreground hover:border-foreground hover:bg-foreground hover:text-background",
      },
    },
    defaultVariants: { variant: "solid" },
  },
);

/** Delays an element in a staggered reveal by its place in the group. */
export const reveal = (step: number) => ({ "--step": step }) as CSSProperties;

export function Wordmark({ className }: { className?: string }) {
  return (
    <span lang="en" dir="ltr" className={cn("font-latin font-medium tracking-[0.3em]", className)}>
      ELENA
    </span>
  );
}

/**
 * ELENA's signature: every heading is answered by its counterpart in the other
 * language, set in gold.
 */
export function SectionTitle({
  title,
  echo,
  lead,
  id,
  className,
}: {
  title: Text;
  echo?: Text;
  lead?: Text;
  id: string;
  className?: string;
}) {
  const { t, lang } = useSite();
  const other = lang === "fa" ? "en" : "fa";
  return (
    <div data-reveal="text" className={cn("max-w-3xl", className)}>
      <h2 id={id} className="display title-lg">
        {t(title)}
      </h2>
      <p
        aria-hidden
        lang={other}
        dir={other === "fa" ? "rtl" : "ltr"}
        className={cn(
          "mt-1 w-fit text-detail",
          other === "en" ? "font-latin text-2xl italic lg:text-3xl" : "font-persian text-lg",
        )}
      >
        {(echo ?? title)[other]}
      </p>
      {lead && <p className="mt-6 max-w-[58ch] text-muted-foreground">{t(lead)}</p>}
    </div>
  );
}

export const aiLabel: Text = {
  fa: "تصویر مفهومی هوش مصنوعی",
  en: "AI concept image",
};

export function AiLabel({ className }: { className?: string }) {
  const { t } = useSite();
  return (
    <span
      className={cn(
        "pointer-events-none absolute start-0 bottom-0 z-10 bg-(--soft-white)/90 px-2.5 py-1 text-[0.7rem] leading-relaxed text-(--espresso)",
        className,
      )}
    >
      {t(aiLabel)}
    </span>
  );
}

/** A generated picture. It always carries its label, so none can ship without one. */
export function ConceptImage({
  picture,
  className,
  imgClassName,
  decorative = false,
  step,
}: {
  picture: Picture;
  className?: string;
  imgClassName?: string;
  decorative?: boolean;
  /** Place in a staggered group; leave out inside an element that already reveals. */
  step?: number;
}) {
  const { t } = useSite();
  return (
    <span
      {...(step !== undefined && { "data-reveal": "image", style: reveal(step) })}
      className={cn("relative block overflow-hidden bg-muted", className)}
    >
      <img
        src={picture.src}
        width={picture.width}
        height={picture.height}
        alt={decorative ? "" : t(picture.alt)}
        loading="lazy"
        decoding="async"
        className={cn("size-full object-cover", imgClassName)}
      />
      <AiLabel />
    </span>
  );
}

export function DemoPrice({
  value,
  from = false,
  className,
}: {
  value: number;
  from?: boolean;
  className?: string;
}) {
  const { t, number } = useSite();
  return (
    <p className={cn("leading-relaxed", className)}>
      <span className="block text-xs text-detail">
        {t({ fa: "قیمت نمایشی", en: "Demo price" })}
      </span>
      <span className="whitespace-nowrap">
        {from && `${t({ fa: "از", en: "from" })} `}
        {number(value)} {t({ fa: "تومان", en: "toman" })}
      </span>
    </p>
  );
}

/** Takes the visitor to the consultation form with the subject filled in. */
export function InquiryButton({
  service,
  about,
  children,
  className,
}: {
  service: string;
  about: Text;
  children: string;
  className?: string;
}) {
  const { t, setInquiry } = useSite();
  return (
    <button
      type="button"
      aria-label={`${children}: ${t(about)}`}
      onClick={() => {
        setInquiry({ service, about });
        jumpTo("contact");
      }}
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center border-b border-champagne text-sm font-medium transition-colors hover:border-foreground hover:text-detail",
        className,
      )}
    >
      {children}
    </button>
  );
}

export function FilterBar({
  label,
  options,
  value,
  onChange,
}: {
  label: string;
  options: { id: string; name: Text }[];
  value: string | undefined;
  onChange: (id: string | undefined) => void;
}) {
  const { t } = useSite();
  const all = { id: undefined, name: { fa: "همه", en: "All" } };
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-x-1 gap-y-1">
      {[all, ...options].map((option) => (
        <button
          key={option.id ?? "all"}
          type="button"
          aria-pressed={value === option.id}
          onClick={() => onChange(option.id)}
          className="min-h-11 min-w-11 cursor-pointer border border-transparent px-4 text-sm transition-colors hover:border-border aria-pressed:bg-primary aria-pressed:text-primary-foreground"
        >
          {t(option.name)}
        </button>
      ))}
    </div>
  );
}
