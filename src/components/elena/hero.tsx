import { pictures } from "@/data/images";
import { AiLabel, ctaClass } from "./primitives";
import { useSite } from "./site-context";

/** Approved composition: portrait on the far side, copy on the reading side. */
export function Hero() {
  const { t, setInquiry } = useSite();
  const { hero } = pictures;
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="ivory relative isolate overflow-hidden lg:flex lg:min-h-[max(42rem,100svh)] lg:items-center"
    >
      <div className="relative -z-10 h-[62svh] min-h-96 md:h-[70svh] lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[54%]">
        <img
          src={hero.src}
          width={hero.width}
          height={hero.height}
          alt={t(hero.alt)}
          fetchPriority="high"
          className="size-full object-cover object-[50%_12%] lg:object-[50%_10%]"
        />
        <div aria-hidden className="hero-veil" />
        <AiLabel className="start-auto end-0 top-20 bottom-auto lg:top-auto lg:bottom-0" />
      </div>

      <div className="shell relative -mt-14 pb-16 lg:mt-0 lg:py-28">
        <div className="lg:w-[44%]">
          <span aria-hidden className="block h-px w-16 bg-champagne" />
          <h1 id="hero-title" className="display title-xl mt-7">
            {t({ fa: "روزِ شما، به سبک خودتان", en: "Your day, in your own style" })}
          </h1>
          <p className="mt-6 max-w-[44ch] text-lg text-muted-foreground">
            {t({
              fa: "زیبایی شما، با ظرافتی ماندگار؛ از لحظه‌های خاص نامزدی تا روز باشکوه عروسی.",
              en: "Your beauty, with lasting refinement; from the quiet moments of an engagement to the splendor of your wedding day.",
            })}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
            <a
              href="#contact"
              onClick={() => setInquiry({ service: "bridal", about: null })}
              className={ctaClass()}
            >
              {t({ fa: "درخواست مشاوره عروس", en: "Request a bridal consultation" })}
            </a>
            <a href="#services" className={ctaClass({ variant: "line" })}>
              {t({ fa: "مشاهده خدمات", en: "View services" })}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
