import { bridalPackages, bridalServices } from "@/data/bridal";
import { pictures } from "@/data/images";
import { cn } from "@/lib/utils";
import { ConceptImage, ctaClass, DemoPrice, InquiryButton, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Bridal() {
  const { t, setInquiry } = useSite();
  return (
    <section id="bridal" aria-labelledby="bridal-title" className="bg-background pt-20 lg:pt-32">
      <div className="shell grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="relative pb-20 lg:col-span-6 lg:-mt-16 lg:pb-32">
          <ConceptImage
            picture={pictures.bridalMain}
            className="aspect-3/4 w-[88%] lg:w-[90%]"
            imgClassName="drift"
          />
          <ConceptImage
            picture={pictures.engagement}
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
            {bridalServices.map((service) => (
              <div
                key={service.id}
                id={`bridal-${service.id}`}
                className="grid gap-x-8 gap-y-1 border-b py-5 sm:grid-cols-[minmax(0,11rem)_1fr]"
              >
                <dt className="display text-lg in-[html[lang=en]]:text-2xl">{t(service.name)}</dt>
                <dd className="text-muted-foreground">{t(service.description)}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="shell mt-24 pb-24 lg:mt-32 lg:pb-32">
        <h3 className="display title-lg">
          {t({ fa: "سه پکیج نمایشی", en: "Three demo packages" })}
        </h3>
        <div className="mt-10 grid lg:grid-cols-[1fr_1.3fr_1fr] lg:items-center">
          {bridalPackages.map((item) => {
            const signature = item.id === "elena";
            return (
              <article
                key={item.id}
                id={`package-${item.id}`}
                className={cn(
                  "flex flex-col border-y px-6 py-10 lg:px-9",
                  signature ? "wine lg:min-h-[36rem] lg:py-16" : "lg:min-h-[28rem]",
                )}
              >
                <h4 className={cn("display", signature ? "title-lg" : "title-sm")}>
                  {t(item.name)}
                </h4>
                <p className="text-muted-foreground">{t(item.summary)}</p>
                <ul className="my-8 space-y-2">
                  {item.includes.map((line) => (
                    <li key={line.en} className="flex gap-3">
                      <span aria-hidden className="mt-[0.9em] h-px w-4 shrink-0 bg-champagne" />
                      {t(line)}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto flex flex-wrap items-end justify-between gap-4">
                  <DemoPrice value={item.price} className="text-lg" />
                  <InquiryButton
                    service={item.id === "mahtab" ? "engagement" : "bridal"}
                    about={{ fa: `پکیج ${item.name.fa}`, en: `${item.name.en} package` }}
                  >
                    {t({ fa: "پرسش درباره پکیج", en: "Ask about this" })}
                  </InquiryButton>
                </div>
              </article>
            );
          })}
        </div>
        <div className="mt-12 flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <p className="max-w-[56ch] text-muted-foreground">
            {t({
              fa: "پکیج‌ها و قیمت‌ها نمایشی‌اند و رزرو واقعی انجام نمی‌شود.",
              en: "Packages and prices are for demonstration. No real reservation can be made.",
            })}
          </p>
          <a
            href="#contact"
            onClick={() => setInquiry({ service: "bridal", about: null })}
            className={ctaClass()}
          >
            {t({ fa: "درخواست مشاوره عروس", en: "Request a bridal consultation" })}
          </a>
        </div>
      </div>
    </section>
  );
}
