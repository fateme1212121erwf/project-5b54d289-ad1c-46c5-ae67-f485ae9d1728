import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { articles, seasons } from "@/data/editorial";
import { cn } from "@/lib/utils";
import { ConceptImage, reveal, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Seasonal() {
  const { t } = useSite();
  return (
    <section id="seasonal" aria-labelledby="seasonal-title" className="beige py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="seasonal-title"
          title={{ fa: "زیبایی فصل‌ها", en: "The seasonal edit" }}
          echo={{ fa: "زیبایی فصل‌ها", en: "Seasonal Beauty" }}
          lead={{
            fa: "نور هر فصل فرق می‌کند؛ میکاپ و مو هم می‌توانند با آن تغییر کنند.",
            en: "The light changes with each season. Makeup and hair can change with it.",
          }}
        />
      </div>
      <div className="mt-12 grid grid-cols-2 gap-x-2 gap-y-10 px-2 lg:grid-cols-4 lg:gap-x-3 lg:px-3">
        {seasons.map((season, i) => (
          <article key={season.id} className={cn(i % 2 === 1 && "mt-10 lg:mt-20")}>
            <ConceptImage
              picture={season.picture}
              step={i}
              className={i % 2 ? "aspect-3/4" : "aspect-3/4 lg:aspect-2/3"}
            />
            <div data-reveal style={reveal(i)} className="px-3 pt-4">
              <p className="text-sm text-detail">{t(season.name)}</p>
              <h3 className="display title-sm">{t(season.title)}</h3>
              <p className="mt-1 text-muted-foreground max-sm:text-sm">{t(season.description)}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Journal() {
  const { t } = useSite();
  const [openId, setOpenId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);
  const article = articles.find((a) => a.id === openId);

  return (
    <section id="journal" aria-labelledby="journal-title" className="ivory py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="journal-title"
          title={{ fa: "ژورنال زیبایی", en: "The beauty journal" }}
          echo={{ fa: "ژورنال زیبایی", en: "Beauty Journal" }}
        />
        <div className="mt-12 grid gap-x-16 lg:grid-cols-[7fr_6fr]">
          {articles.map((item, i) => {
            const lead = i === 0;
            return (
              <article
                key={item.id}
                id={`article-${item.id}`}
                data-reveal
                style={reveal(lead ? 0 : i - 1)}
                className={cn(
                  "group relative",
                  lead
                    ? "mb-10 lg:row-span-4 lg:mb-0"
                    : "grid grid-cols-[2fr_3fr] items-center gap-5 border-t py-6 sm:gap-7 lg:last:border-b",
                )}
              >
                <ConceptImage
                  picture={item.picture}
                  className={lead ? "aspect-3/2 lg:aspect-5/4" : "aspect-square sm:aspect-3/2"}
                  imgClassName="transition-transform duration-1000 ease-out group-hover:scale-104"
                />
                <div className={cn("min-w-0", lead && "mt-6")}>
                  <p className="text-sm text-detail">{t(item.topic)}</p>
                  <h3 className={cn("display leading-snug", lead ? "title-lg" : "title-sm")}>
                    {t(item.title)}
                  </h3>
                  <p
                    className={cn(
                      "mt-2 max-w-[52ch] text-muted-foreground",
                      !lead && "text-sm max-sm:hidden",
                    )}
                  >
                    {t(item.excerpt)}
                  </p>
                  <button
                    type="button"
                    aria-label={t({
                      fa: `خواندن: ${item.title.fa}`,
                      en: `Read: ${item.title.en}`,
                    })}
                    onClick={(event) => {
                      opener.current = event.currentTarget;
                      setOpenId(item.id);
                    }}
                    className="mt-2 inline-flex min-h-11 cursor-pointer items-center border-b border-champagne text-sm font-medium after:absolute after:inset-0 hover:border-foreground"
                  >
                    {t({ fa: "خواندن یادداشت", en: "Read the note" })}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Dialog.Root open={article !== undefined} onOpenChange={(open) => !open && setOpenId(null)}>
        <Dialog.Portal>
          <Dialog.Overlay className="arrive fixed inset-0 z-50 bg-scrim" />
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus();
            }}
            className="soft arrive fixed inset-x-0 top-0 z-50 mx-auto max-h-dvh w-full max-w-3xl overflow-y-auto sm:top-[4dvh] sm:max-h-[92dvh]"
          >
            {article && (
              <>
                <ConceptImage picture={article.picture} className="aspect-3/2 sm:aspect-16/9" />
                <Dialog.Close
                  aria-label={t({ fa: "بستن یادداشت", en: "Close note" })}
                  className="soft absolute end-3 top-3 grid size-12 cursor-pointer place-items-center hover:bg-secondary"
                >
                  <X className="size-5" strokeWidth={1.5} />
                </Dialog.Close>
                <div className="p-6 sm:p-12">
                  <p className="text-sm text-detail">{t(article.topic)}</p>
                  <Dialog.Title className="display title-lg">{t(article.title)}</Dialog.Title>
                  <div className="mt-6 max-w-[62ch] space-y-5">
                    {article.body.map((paragraph) => (
                      <p key={paragraph.en}>{t(paragraph)}</p>
                    ))}
                  </div>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
