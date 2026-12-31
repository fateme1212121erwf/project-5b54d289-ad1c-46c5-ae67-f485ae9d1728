import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { pictures } from "@/data/images";
import { AiLabel, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const tag = "absolute top-3 z-10 bg-(--soft-white)/90 px-3 py-1 text-sm text-(--espresso)";

export function Compare() {
  const { t, number } = useSite();
  const [position, setPosition] = useState(50);
  const { before, after } = pictures;
  return (
    <section id="compare" aria-labelledby="compare-title" className="ivory py-20 lg:py-28">
      <div className="shell grid items-center gap-12 lg:grid-cols-[5fr_6fr] lg:gap-20">
        <div>
          <SectionTitle
            id="compare-title"
            title={{ fa: "قبل و بعد", en: "Before and after" }}
            echo={{ fa: "قبل و بعد", en: "Before & After" }}
            lead={{
              fa: "خط میان تصویر را بکشید تا ببینید یک میکاپ آرام چه چیزی را تغییر می‌دهد و چه چیزی را دست‌نخورده می‌گذارد.",
              en: "Drag the line to see what quiet makeup changes, and what it leaves alone.",
            }}
          />
          <p data-reveal className="mt-8 max-w-[52ch] border-s-2 border-champagne ps-4">
            {t({
              fa: "هر دو تصویر با هوش مصنوعی و فقط برای نمایش ساخته شده‌اند؛ نتیجه کار روی مشتری واقعی نیستند.",
              en: "Both images were made with AI as a demonstration. They are not the result of work on a real client.",
            })}
          </p>
        </div>
        {/* Left to right in both languages, so the slider matches the picture. */}
        <div dir="ltr" data-reveal className="relative aspect-4/5 overflow-hidden bg-muted">
          <img
            src={after.src}
            width={after.width}
            height={after.height}
            alt={t(after.alt)}
            loading="lazy"
            draggable={false}
            className="absolute inset-0 size-full object-cover"
          />
          <img
            src={before.src}
            width={before.width}
            height={before.height}
            alt={t(before.alt)}
            loading="lazy"
            draggable={false}
            style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            className="absolute inset-0 size-full object-cover"
          />
          <span className={`${tag} left-3`}>{t({ fa: "قبل", en: "Before" })}</span>
          <span className={`${tag} right-3`}>{t({ fa: "بعد", en: "After" })}</span>
          <input
            type="range"
            min={0}
            max={100}
            value={position}
            onChange={(event) => setPosition(Number(event.target.value))}
            aria-label={t({ fa: "مرز تصویر قبل و بعد", en: "Before and after divider" })}
            aria-valuetext={t({
              fa: `${number(position)} درصد تصویر قبل`,
              en: `${number(position)} percent before`,
            })}
            className="peer absolute inset-0 z-20 size-full cursor-ew-resize touch-pan-y opacity-0"
          />
          <span
            aria-hidden
            style={{ left: `${position}%` }}
            className="pointer-events-none absolute inset-y-0 z-10 w-0.5 -translate-x-1/2 bg-(--soft-white) peer-focus-visible:bg-(--espresso)"
          >
            <span className="absolute top-1/2 left-1/2 grid size-12 -translate-1/2 place-items-center rounded-full bg-(--soft-white) text-(--espresso) shadow-md">
              <MoveHorizontal className="size-5" strokeWidth={1.5} />
            </span>
          </span>
          <AiLabel />
        </div>
      </div>
    </section>
  );
}
