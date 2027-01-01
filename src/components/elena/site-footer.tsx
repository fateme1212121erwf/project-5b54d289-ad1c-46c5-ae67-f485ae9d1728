import { getRouteApi } from "@tanstack/react-router";
import { ArrowUp, Instagram, Send } from "lucide-react";
import { contactDetails, sections, socialLinks } from "@/data/content";
import { pictures } from "@/data/images";
import { serviceCategories } from "@/data/services";
import { jumpTo } from "@/lib/page-position";
import { ConceptImage, Wordmark } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");
const link =
  "flex min-h-11 cursor-pointer items-center text-start hover:underline underline-offset-8";
const heading = "mb-2 text-sm font-medium text-detail";

function Pinterest({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <path d="m9.5 20.500 2.800-11M8.600 13.200c-2.200-3.600.6-6.900 4-6.700 3.200.2 4.700 3 3.700 6-.9 2.800-3.900 3.400-5 1.300" />
    </svg>
  );
}

const icons: Record<string, typeof Pinterest> = {
  Instagram,
  Pinterest,
  Telegram: Send,
};

function SocialIcons() {
  const { t } = useSite();
  return (
    <ul className="flex gap-2">
      {socialLinks.map(({ name, href }) => {
        const Icon = icons[name.en];
        return (
          <li key={href}>
            <a
              href={href}
              target="_blank"
              rel="noreferrer"
              aria-label={t({
                fa: `${name.fa} (صفحه اصلی سرویس، در پنجره تازه)`,
                en: `${name.en} (service home page, opens in a new tab)`,
              })}
              className="grid size-12 place-items-center border border-input transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              {Icon ? <Icon className="size-5" /> : t(name)}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

export function SiteFooter() {
  const { t } = useSite();
  const navigate = route.useNavigate();
  return (
    <footer
      id="footer"
      className="beige flex flex-col justify-between overflow-hidden pt-16 pb-8 lg:min-h-[max(34rem,50svh)] lg:pt-20"
    >
      <div className="shell">
        <div className="grid items-end gap-10 lg:grid-cols-[7fr_5fr] lg:gap-16">
          <div data-reveal>
            <Wordmark className="-ms-1 block text-[clamp(4rem,15vw,11rem)] leading-[0.85] tracking-[0.1em]" />
            <p className="mt-7 max-w-[40ch] text-lg">
              {t({
                fa: "آتلیه عروس و زیبایی؛ برای روزی که می‌خواهید خودتان باشید.",
                en: "A bridal and beauty atelier, for the day you want to be yourself.",
              })}
            </p>
          </div>
          <div data-reveal className="soft grid grid-cols-[2fr_3fr] border">
            <ConceptImage
              picture={pictures.salon}
              className="h-full min-h-48"
              imgClassName="absolute inset-0"
            />
            <div className="p-5 sm:p-7">
              <p className="display title-sm leading-snug">
                {t({ fa: "نامه‌های النا", en: "Letters from Elena" })}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {t({
                  fa: "یادداشت‌هایی آرام درباره پوست، مو و روزهای پیش از مراسم. بدون ثبت‌نام، همین‌جا بخوانید.",
                  en: "Quiet notes on skin, hair and the days before a ceremony. Read them here, no sign-up.",
                })}
              </p>
              <a
                href="#journal"
                className="mt-2 inline-flex min-h-11 items-center border-b border-champagne text-sm font-medium hover:border-foreground"
              >
                {t({ fa: "خواندن ژورنال", en: "Read the journal" })}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t pt-10 lg:grid-cols-[4fr_3fr_3fr]">
          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className={heading}>
              {t({ fa: "در این صفحه", en: "On this page" })}
            </h2>
            <ul className="sm:columns-2 lg:columns-3">
              {sections.map((section) => (
                <li key={section.id} className="break-inside-avoid">
                  <a href={`#${section.id}`} className={link}>
                    {t(section.name)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className={heading}>
              {t({ fa: "خدمات", en: "Services" })}
            </h2>
            <ul className="sm:columns-2">
              {serviceCategories.map((category) => (
                <li key={category.id} className="break-inside-avoid">
                  <button
                    type="button"
                    className={link}
                    onClick={() => {
                      void navigate({
                        to: ".",
                        search: (prev) => ({ ...prev, service: category.id }),
                        replace: true,
                        resetScroll: false,
                      }).then(() => jumpTo("services"));
                    }}
                  >
                    {t(category.name)}
                  </button>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-lg:col-span-2">
            <h2 className={heading}>{t({ fa: "تماس نمایشی", en: "Demo contact" })}</h2>
            {contactDetails.map((detail) => (
              <p key={detail.label.en} className="py-1.5">
                <span {...(detail.ltr && { dir: "ltr" })}>{t(detail.value)}</span>
              </p>
            ))}
            <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
              <SocialIcons />
              <a
                href="#top"
                className="inline-flex min-h-12 items-center gap-3 border border-input px-5 transition-colors hover:bg-primary hover:text-primary-foreground"
              >
                {t({ fa: "بازگشت به بالا", en: "Back to top" })}
                <ArrowUp aria-hidden className="size-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>
      </div>
      <p className="shell mt-12 text-sm">
        {t({
          fa: "این سایت یک نمونه‌کار نمایشی است. النا کسب‌وکار واقعی نیست و قیمت‌ها، افراد، نظرات، شبکه‌های اجتماعی و اطلاعات تماس ساختگی‌اند.",
          en: "This site is a portfolio demonstration. ELENA is not a real business; prices, people, reviews, social links and contact details are fictional.",
        })}
      </p>
    </footer>
  );
}
