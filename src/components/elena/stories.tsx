import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { stories } from "@/data/images";
import { cn } from "@/lib/utils";
import { AiLabel, ConceptImage, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

/** Grid places, matched to `stories` by id. */
const places: Record<string, string> = {
  veil: "col-span-2 aspect-4/5 lg:col-span-5 lg:row-span-2 lg:aspect-auto",
  eye: "col-span-2 aspect-3/2 lg:col-span-7 lg:aspect-16/9",
  updo: "aspect-3/4 lg:col-span-4 lg:aspect-4/5",
  vanity: "col-span-2 aspect-3/2 lg:col-span-4 lg:aspect-auto order-last",
  lips: "aspect-3/4 lg:col-span-3 lg:aspect-auto",
  hands: "col-span-2 aspect-3/2 lg:col-span-8 lg:aspect-2/1",
};

const arrow =
  "grid size-12 shrink-0 cursor-pointer place-items-center border border-input hover:bg-background";

export function Stories() {
  const { t, dir, number } = useSite();
  const [index, setIndex] = useState<number | null>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const story = index === null ? undefined : stories[index];

  const step = (by: number) =>
    setIndex((at) => (at === null ? at : (at + by + stories.length) % stories.length));

  return (
    <section id="stories" aria-labelledby="stories-title" className="soft py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="stories-title"
          title={{ fa: "روایت‌های تصویری", en: "Visual stories" }}
          echo={{ fa: "روایت‌های تصویری", en: "Visual Stories" }}
          lead={{
            fa: "این تصاویر حال‌وهوای النا را نشان می‌دهند و نمونه‌کار واقعی مشتریان نیستند.",
            en: "These images show the mood of ELENA. They are not real client work.",
          }}
        />
      </div>
      <div className="mx-auto mt-12 grid max-w-[110rem] grid-cols-2 gap-2 px-2 lg:grid-cols-12 lg:gap-3 lg:px-3">
        {stories.map((item, i) => (
          <button
            key={item.id}
            type="button"
            aria-label={t({
              fa: `نمایش تمام‌صفحه: ${item.title.fa}، ${item.alt.fa}`,
              en: `View full screen: ${item.title.en}, ${item.alt.en}`,
            })}
            onClick={(event) => {
              opener.current = event.currentTarget;
              setIndex(i);
            }}
            className={cn("group relative cursor-zoom-in overflow-hidden", places[item.id])}
          >
            <ConceptImage
              picture={item}
              step={i % 3}
              decorative
              className="absolute inset-0"
              imgClassName="transition-transform duration-1000 ease-out group-hover:scale-105"
            />
            <span className="display absolute end-0 top-0 bg-(--soft-white)/90 px-4 py-2 transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              {t(item.title)}
            </span>
          </button>
        ))}
      </div>

      <Dialog.Root open={story !== undefined} onOpenChange={(open) => !open && setIndex(null)}>
        <Dialog.Portal>
          <Dialog.Content
            aria-describedby={undefined}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              opener.current?.focus();
            }}
            onKeyDown={(event) => {
              const forward = dir === "rtl" ? "ArrowLeft" : "ArrowRight";
              const back = dir === "rtl" ? "ArrowRight" : "ArrowLeft";
              if (event.key === forward) step(1);
              if (event.key === back) step(-1);
            }}
            className="sand arrive fixed inset-0 z-50 flex flex-col"
          >
            {story && index !== null && (
              <>
                <div className="flex items-center justify-between gap-4 p-3 ps-5">
                  <Dialog.Title className="display title-sm">{t(story.title)}</Dialog.Title>
                  <Dialog.Close
                    aria-label={t({ fa: "بستن تصویر", en: "Close image" })}
                    className="grid size-12 cursor-pointer place-items-center hover:text-detail"
                  >
                    <X className="size-6" strokeWidth={1.4} />
                  </Dialog.Close>
                </div>
                <div className="grid min-h-0 flex-1 place-items-center px-3">
                  <div
                    key={story.id}
                    className="arrive relative flex h-full max-w-full items-center"
                  >
                    <span className="relative max-h-full">
                      <img
                        src={story.src}
                        width={story.width}
                        height={story.height}
                        alt={t(story.alt)}
                        className="h-auto max-h-[calc(100dvh-10rem)] w-auto max-w-full"
                      />
                      <AiLabel />
                    </span>
                  </div>
                </div>
                <div className="flex items-center justify-center gap-6 p-4">
                  <button
                    type="button"
                    onClick={() => step(-1)}
                    aria-label={t({ fa: "تصویر قبلی", en: "Previous image" })}
                    className={arrow}
                  >
                    <ChevronLeft className="size-5 rtl:rotate-180" strokeWidth={1.5} />
                  </button>
                  <p aria-live="polite" className="min-w-16 text-center text-sm">
                    {t({
                      fa: `${number(index + 1)} از ${number(stories.length)}`,
                      en: `${number(index + 1)} of ${number(stories.length)}`,
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => step(1)}
                    aria-label={t({ fa: "تصویر بعدی", en: "Next image" })}
                    className={arrow}
                  >
                    <ChevronRight className="size-5 rtl:rotate-180" strokeWidth={1.5} />
                  </button>
                </div>
              </>
            )}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
