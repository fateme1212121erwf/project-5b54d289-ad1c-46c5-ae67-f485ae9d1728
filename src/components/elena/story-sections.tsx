import { useState } from "react";
import { principles, steps, team, testimonials } from "@/data/content";
import { pictures } from "@/data/images";
import { cn } from "@/lib/utils";
import { ConceptImage, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Difference() {
  const { t } = useSite();
  return (
    <section
      id="difference"
      aria-labelledby="difference-title"
      className="champagne grid lg:grid-cols-[5fr_7fr]"
    >
      <ConceptImage
        picture={pictures.ritual}
        className="aspect-4/5 lg:aspect-auto lg:min-h-[52rem]"
        imgClassName="drift lg:absolute lg:inset-0"
      />
      <div className="flex flex-col justify-center px-[clamp(1.25rem,5vw,6rem)] py-20 lg:py-32">
        <SectionTitle
          id="difference-title"
          title={{ fa: "تفاوت النا", en: "The Elena difference" }}
          echo={{ fa: "تفاوت النا", en: "The Elena Difference" }}
        />
        <ul className="mt-12 grid gap-x-14 gap-y-12 sm:grid-cols-2">
          {principles.map((principle, i) => (
            <li key={principle.title.en} className={cn("reveal", i % 2 === 1 && "sm:mt-16")}>
              <h3 className="display title-sm">{t(principle.title)}</h3>
              <p className="mt-3 text-muted-foreground">{t(principle.body)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

const offsets = ["", "lg:mt-14", "lg:mt-28", "lg:mt-42"];

export function Experience() {
  const { t, number } = useSite();
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="noir-deep relative isolate overflow-hidden pb-24 lg:pb-32"
    >
      <div className="absolute inset-x-0 top-0 -z-10 h-[27rem] lg:h-[50rem]">
        <ConceptImage picture={pictures.salon} className="size-full" imgClassName="drift" />
        <div aria-hidden className="fade-down absolute inset-0" />
      </div>
      <div className="shell pt-24 lg:pt-36">
        <SectionTitle
          id="experience-title"
          title={{ fa: "مسیر یک تجربه", en: "The experience, step by step" }}
          echo={{ fa: "مسیر یک تجربه", en: "The Experience" }}
        />
        <ol className="mt-64 grid gap-10 lg:mt-64 lg:grid-cols-4 lg:gap-0">
          {steps.map((step, i) => (
            <li
              key={step.title.en}
              className={cn(
                "reveal border-s border-champagne ps-6 lg:border-s-0 lg:border-t lg:pe-8 lg:ps-0 lg:pt-6",
                offsets[i],
              )}
            >
              <span aria-hidden className="display text-3xl text-detail">
                {number(0)}
                {number(i + 1)}
              </span>
              <h3 className="display title-sm mt-2">{t(step.title)}</h3>
              <p className="mt-2 max-w-[32ch] text-muted-foreground">{t(step.body)}</p>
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
    <section id="team" aria-labelledby="team-title" className="bg-background py-20 lg:py-32">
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
            <article key={member.id} className={cn("reveal", frames[i])}>
              <ConceptImage picture={member.picture} className="aspect-3/4" />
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
    <section id="notes" aria-labelledby="notes-title" className="wine py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[1fr_2fr] lg:gap-20">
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
          <figure aria-live="polite" className="min-h-48 lg:min-h-60">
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
                className="-mt-px min-h-16 cursor-pointer border-t border-transparent py-4 text-start text-muted-foreground transition-colors hover:text-foreground aria-pressed:border-champagne aria-pressed:text-foreground"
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
