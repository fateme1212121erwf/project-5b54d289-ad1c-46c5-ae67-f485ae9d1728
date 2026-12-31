import { bridalPackages, bridalServices } from "@/data/bridal";
import { pictures } from "@/data/images";
import { cn } from "@/lib/utils";
import { ConceptImage, ctaClass, DemoPrice, reveal, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Bridal() {
  const { t } = useSite();
  return (
    <section id="bridal" aria-labelledby="bridal-title" className="soft py-20 lg:py-28">
      <div className="shell grid items-center gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="relative pb-16 lg:col-span-6 lg:pb-24">
          <ConceptImage
            picture={pictures.bridalMain}
            step={0}
            className="aspect-3/4 w-[86%]"
            imgClassName="drift"
          />
          <ConceptImage
            picture={pictures.engagement}
            step={2}
            className="absolute end-0 bottom-0 aspect-4/5 w-[46%] border-8 border-background"
          />
        </div>
        <div className="lg:col-span-6">
          <SectionTitle
            id="bridal-title"
            title={{ fa: "آتلیه عروس", en: "The bridal atelier" }}
            echo={{ fa: "آتلیه عروس", en: "Bridal Atelier" }}
            lead={{
              fa: "هر عروس تصویری از خودش در ذهن دارد. کار ما شنیدن آن تصویر و رساندنش به آینه است.",
              en: "Every bride carries a picture of herself. Our work is to listen for it, then bring it to the mirror.",
            }}
          />
          <dl className="mt-10 border-t">
            {bridalServices.map((service, i) => (
              <div
                key={service.id}
                id={`bridal-${service.id}`}
                data-reveal
                style={reveal(i % 3)}
                className="grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[minmax(0,11rem)_1fr]"
              >
                <dt className="display text-lg in-[html[lang=en]]:text-2xl">{t(service.name)}</dt>
                <dd className="text-muted-foreground">{t(service.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

export function Packages() {
  const { t, lang, setInquiry } = useSite();
  return (
    <section id="packages" aria-labelledby="packages-title" className="sand py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="packages-title"
          title={{ fa: "پکیج‌های عروس", en: "Bridal packages" }}
          echo={{ fa: "پکیج‌های عروس", en: "Bridal Packages" }}
          lead={{
            fa: "سه پکیج نمایشی، از یک آماده‌سازی دقیق تا همراهی کامل. قیمت‌ها نمایشی‌اند و رزرو واقعی انجام نمی‌شود.",
            en: "Three demo packages, from one precise preparation to full support. Prices are for demonstration and no real reservation can be made.",
          }}
        />
        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {bridalPackages.map((item, i) => (
            <article
              key={item.id}
              id={`package-${item.id}`}
              className="grid items-center lg:grid-cols-12"
            >
              <ConceptImage
                picture={item.picture}
                step={0}
                className={cn(
                  "aspect-4/5 lg:col-span-7 lg:row-start-1 lg:max-h-[50rem] lg:w-full",
                  i % 2 === 1 && "lg:col-start-6",
                )}
              />
              <div
                data-reveal
                style={reveal(2)}
                className={cn(
                  "soft relative mx-4 -mt-16 border p-7 sm:mx-10 sm:p-10 lg:row-start-1 lg:mx-0 lg:mt-0 lg:p-12",
                  i % 2 === 1 ? "lg:col-span-6 lg:col-start-1" : "lg:col-span-6 lg:col-start-7",
                )}
              >
                <p aria-hidden className="font-latin text-5xl leading-none text-(--champagne)">
                  0{i + 1}
                </p>
                <h3 className="display title-lg mt-4">
                  {lang === "fa" ? `پکیج ${item.name.fa}` : item.name.en}
                </h3>
                {lang === "fa" && (
                  <p lang="en" dir="ltr" className="w-fit font-latin text-xl text-detail italic">
                    {item.name.en}
                  </p>
                )}
                <p className="mt-3 text-muted-foreground">{t(item.summary)}</p>
                <ul className="my-7 border-t">
                  {item.includes.map((line) => (
                    <li key={line.en} className="border-b py-2.5">
                      {t(line)}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-end justify-between gap-5">
                  <DemoPrice value={item.price} className="text-xl" />
                  <a
                    href="#contact"
                    onClick={() =>
                      setInquiry({
                        service: "bridal",
                        about: { fa: `پکیج ${item.name.fa}`, en: item.name.en },
                      })
                    }
                    className={ctaClass()}
                  >
                    {t({ fa: "مشاوره این پکیج", en: "Ask about this package" })}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
