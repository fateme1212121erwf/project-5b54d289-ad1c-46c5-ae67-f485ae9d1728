import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { looks } from "@/data/editorial";
import { ConceptImage, InquiryButton, reveal, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const arrow =
  "grid size-12 cursor-pointer place-items-center border border-input transition-colors hover:bg-primary hover:text-primary-foreground";

export function Looks() {
  const { t, dir } = useSite();
  const track = useRef<HTMLUListElement>(null);

  /** One card forward or back; from either end it continues at the other. */
  const step = (by: 1 | -1) => {
    const list = track.current;
    const card = list?.firstElementChild;
    if (!list || !card) return;
    const sign = dir === "rtl" ? -1 : 1;
    const at = Math.abs(list.scrollLeft);
    const end = list.scrollWidth - list.clientWidth;
    if (by === 1 && at >= end - 8) list.scrollTo({ left: 0 });
    else if (by === -1 && at <= 8) list.scrollTo({ left: sign * end });
    else list.scrollBy({ left: sign * by * (card.clientWidth + 24) });
  };

  return (
    <section
      id="looks"
      aria-labelledby="looks-title"
      className="soft overflow-hidden py-20 lg:py-28"
    >
      <div className="shell flex flex-wrap items-end justify-between gap-8">
        <SectionTitle
          id="looks-title"
          title={{ fa: "سبک‌های امضادار", en: "Signature looks" }}
          echo={{ fa: "سبک‌های امضادار", en: "Signature Looks" }}
          lead={{
            fa: "شش حال‌وهوا برای شروع گفتگو؛ هر کدام با چهره شما دوباره تنظیم می‌شود.",
            en: "Six moods to begin the conversation. Each is adjusted to your own face.",
          }}
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => step(-1)}
            aria-label={t({ fa: "سبک قبلی", en: "Previous look" })}
            className={arrow}
          >
            <ChevronLeft className="size-5 rtl:rotate-180" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={() => step(1)}
            aria-label={t({ fa: "سبک بعدی", en: "Next look" })}
            className={arrow}
          >
            <ChevronRight className="size-5 rtl:rotate-180" strokeWidth={1.5} />
          </button>
        </div>
      </div>
      <ul
        ref={track}
        tabIndex={0}
        aria-label={t({ fa: "سبک‌ها", en: "Looks" })}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory scroll-px-[clamp(1.25rem,5vw,5rem)] gap-6 overflow-x-auto scroll-smooth px-[clamp(1.25rem,5vw,5rem)] motion-reduce:scroll-auto"
      >
        {looks.map((look, i) => (
          <li
            key={look.id}
            id={`look-${look.id}`}
            data-reveal
            style={reveal(Math.min(i, 3))}
            className="flex w-[74vw] max-w-88 shrink-0 snap-start flex-col sm:w-80"
          >
            <ConceptImage picture={look.picture} className="aspect-3/4" />
            <h3 className="display title-sm mt-5">{t(look.name)}</h3>
            <p className="mt-1 mb-2 text-muted-foreground">{t(look.description)}</p>
            <InquiryButton
              service={look.id === "evening" ? "makeup" : "bridal"}
              about={look.name}
              className="mt-auto self-start"
            >
              {t({ fa: "گفتگو درباره این سبک", en: "Ask about this look" })}
            </InquiryButton>
          </li>
        ))}
      </ul>
    </section>
  );
}
