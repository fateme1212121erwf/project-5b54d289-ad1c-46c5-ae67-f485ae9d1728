import { useState } from "react";
import { principles, team, testimonials } from "@/data/content";
import { guide } from "@/data/editorial";
import { pictures } from "@/data/images";
import { cn } from "@/lib/utils";
import { ConceptImage, reveal, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Difference() {
  const { t } = useSite();
  return (
    <section
      id="difference"
      aria-labelledby="difference-title"
      className="beige grid lg:grid-cols-[5fr_7fr]"
    >
      <ConceptImage
        picture={pictures.ritual}
        className="aspect-4/5 lg:aspect-auto lg:min-h-[52rem]"
        imgClassName="drift lg:absolute lg:inset-0"
      />
      <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-20 lg:py-28">
        <SectionTitle
          id="difference-title"
          title={{ fa: "تفاوت النا", en: "The Elena difference" }}
          echo={{ fa: "تفاوت النا", en: "The Elena Difference" }}
        />
        <ul className="mt-12 grid gap-x-14 gap-y-12 sm:grid-cols-2">
          {principles.map((principle, i) => (
            <li
              key={principle.title.en}
              data-reveal
              style={reveal(i % 2)}
              className={cn(i % 2 === 1 && "sm:mt-16")}
            >
              <h3 className="display title-sm">{t(principle.title)}</h3>
              <p className="mt-3 text-muted-foreground">{t(principle.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Guide() {
  const { t, number } = useSite();
  return (
    <section id="experience" aria-labelledby="experience-title" className="sand py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="experience-title"
          title={{ fa: "راهنمای آمادگی عروس", en: "The bridal preparation guide" }}
          echo={{ fa: "راهنمای آمادگی عروس", en: "Bridal Preparation" }}
          lead={{
            fa: "پنج مرحله، از نخستین گفتگو تا لحظه‌ای که تور روی موها می‌نشیند.",
            en: "Five stages, from the first conversation to the moment the veil is set.",
          }}
        />
        <ol className="mt-14 lg:mt-20 lg:grid lg:grid-cols-5 lg:gap-x-6">
          {guide.map((stage, i) => (
            <li
              key={stage.title.en}
              className="relative grid grid-cols-[2fr_3fr] gap-5 border-s border-(--mocha) ps-6 pb-10 last:pb-0 sm:grid-cols-[1fr_2fr] lg:block lg:border-s-0 lg:ps-0 lg:pb-0"
            >
              <span
                aria-hidden
                className="absolute -start-[0.3rem] top-0 size-2.5 rounded-full bg-(--espresso) lg:hidden"
              />
              <ConceptImage picture={stage.picture} step={i} className="aspect-4/5" />
              <div
                aria-hidden
                className="relative my-6 hidden h-px bg-(--mocha) lg:-me-6 lg:block lg:in-[li:last-child]:me-0"
              >
                <span className="absolute -top-1 start-0 size-2.5 rounded-full bg-(--espresso)" />
              </div>
              <div data-reveal style={reveal(i)}>
                <p className="text-sm text-detail">
                  {number(i + 1)}. {t(stage.when)}
                </p>
                <h3 className="display title-sm leading-snug">{t(stage.title)}</h3>
                <p className="mt-2 text-muted-foreground max-sm:text-sm">{t(stage.body)}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const frames = ["md:col-span-5", "md:col-span-4 md:mt-28", "md:col-span-3 md:mt-12"];

export function Team() {
  const { t } = useSite();
  return (
    <section id="team" aria-labelledby="team-title" className="ivory py-20 lg:py-28">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionTitle
            id="team-title"
            title={{ fa: "دست‌هایی که همراه شما هستند", en: "The hands beside you" }}
            echo={{ fa: "تیم النا", en: "The Team" }}
          />
          <p className="border-s-2 border-primary ps-4 font-medium text-primary">
            {t({ fa: "اطلاعات تیم نمایشی است", en: "Team information is for demonstration" })}
          </p>
        </div>
        <div className="mt-14 grid gap-x-8 gap-y-14 md:grid-cols-12">
          {team.map((member, i) => (
            <article key={member.id} className={frames[i] ?? ""}>
              <ConceptImage picture={member.picture} step={i} className="aspect-3/4" />
              <h3 className="display title-sm mt-5">{t(member.name)}</h3>
              <p className="text-sm text-detail">{t(member.role)}</p>
              <p className="mt-2 max-w-[38ch] text-muted-foreground">{t(member.note)}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Notes() {
  const { t } = useSite();
  const [current, setCurrent] = useState(testimonials[0]?.id);
  const note = testimonials.find((item) => item.id === current);
  return (
    <section
      id="notes"
      aria-labelledby="notes-title"
      className="ivory relative isolate overflow-hidden lg:flex lg:min-h-[46rem] lg:items-center rtl:lg:justify-end"
    >
      {/* The picture's empty wall is on the left, so the words sit there in both languages. */}
      <ConceptImage
        picture={pictures.notes}
        className="aspect-3/2 lg:absolute lg:inset-0 lg:-z-10 lg:aspect-auto"
        imgClassName="lg:object-right"
      />
      <div aria-hidden className="notes-veil absolute inset-0 -z-10 hidden lg:block" />
      <div className="px-[clamp(1.25rem,5vw,5rem)] py-16 lg:w-[58%] lg:py-24">
        <div>
          <SectionTitle
            id="notes-title"
            title={{ fa: "یادداشت‌ها", en: "Client notes" }}
            echo={{ fa: "یادداشت‌ها", en: "Client Notes" }}
          />
          <p className="mt-8 border-s-2 border-champagne ps-4">
            {t({
              fa: "نمونه‌نظرات نمایشی؛ بازخورد واقعی مشتریان نیستند.",
              en: "Fictional sample reviews; not real client feedback.",
            })}
          </p>
        </div>
        <div>
          <figure aria-live="polite" className="mt-10 min-h-40 lg:min-h-44">
            {note && (
              <div key={note.id} className="arrive">
                <blockquote className="display title-lg">
                  {t({ fa: `«${note.quote.fa}»`, en: `“${note.quote.en}”` })}
                </blockquote>
              </div>
            )}
          </figure>
          <div
            role="group"
            aria-label={t({ fa: "انتخاب نمونه", en: "Choose a sample" })}
            className="mt-10 grid border-t sm:grid-cols-3"
          >
            {testimonials.map((item) => (
              <button
                key={item.id}
                type="button"
                aria-pressed={item.id === current}
                onClick={() => setCurrent(item.id)}
                className="-mt-px min-h-16 cursor-pointer border-t border-transparent py-4 text-start transition-colors hover:bg-background/40 aria-pressed:border-foreground"
              >
                <span className="block font-medium">{t(item.name)}</span>
                <span className="text-sm">{t(item.occasion)}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
