import { heroPortrait } from "@/data/images";
import { ctaClass } from "./primitives";
import { useSite } from "./site-context";

/** Approved composition: portrait on the far side, copy on the reading side. */
export function Hero() {
  const { t, setInquiry } = useSite();
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="noir relative isolate overflow-hidden lg:flex lg:min-h-[max(42rem,100svh)] lg:items-center"
    >
      <div className="relative -z-10 h-[66svh] min-h-96 md:h-[72svh] lg:absolute lg:inset-y-0 lg:end-0 lg:h-auto lg:w-[56%]">
        <img
          src={heroPortrait.src}
          width={heroPortrait.width}
          height={heroPortrait.height}
          alt={t(heroPortrait.alt)}
          fetchPriority="high"
          className="size-full object-cover object-[50%_12%] md:object-[50%_18%] lg:object-[50%_8%]"
        />
        <div aria-hidden className="hero-veil" />
      </div>

      <div className="shell relative -mt-28 pb-16 lg:mt-0 lg:py-28">
        <div className="lg:w-[44%]">
          <p lang="en" dir="ltr" className="w-fit font-latin text-base tracking-[0.18em] text-detail">
            ELENA BRIDAL ATELIER
          </p>
          <h1 id="hero-title" className="display title-xl mt-4">
            {t({ fa: "روزِ شما، به سبک خودتان", en: "Your day, in your own style" })}
          </h1>
          <p className="mt-5 max-w-[46ch] text-lg text-muted-foreground">
            {t({
              fa: "زیبایی شما، با ظرافتی ماندگار؛ از لحظه‌های خاص نامزدی تا روز باشکوه عروسی.",
              en: "Your beauty, with lasting refinement; from the quiet moments of an engagement to the splendor of your wedding day.",
            })}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:whitespace-nowrap">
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
