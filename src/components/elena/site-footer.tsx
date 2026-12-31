import { getRouteApi } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { contactDetails, sections } from "@/data/content";
import { serviceCategories } from "@/data/services";
import { jumpTo } from "@/lib/page-position";
import { SocialLinks } from "./contact";
import { Wordmark } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");
const link =
  "flex min-h-11 cursor-pointer items-center text-start text-muted-foreground hover:text-detail";

export function SiteFooter() {
  const { t } = useSite();
  const navigate = route.useNavigate();
  return (
    <footer id="footer" className="noir-deep pt-20 pb-10">
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b pb-12">
          <div>
            <Wordmark className="text-5xl lg:text-7xl" />
            <p className="mt-4 max-w-[42ch] text-muted-foreground">
              {t({
                fa: "آتلیه عروس و زیبایی؛ برای روزی که می‌خواهید خودتان باشید.",
                en: "A bridal and beauty atelier, for the day you want to be yourself.",
              })}
            </p>
          </div>
          <a
            href="#top"
            className="inline-flex min-h-12 items-center gap-3 border px-5 hover:border-champagne hover:text-detail"
          >
            {t({ fa: "بازگشت به بالا", en: "Back to top" })}
            <ArrowUp aria-hidden className="size-4" strokeWidth={1.5} />
          </a>
        </div>

        <div className="grid grid-cols-2 gap-x-8 gap-y-12 py-12 lg:grid-cols-[3fr_3fr_2fr_2fr]">
          <nav aria-labelledby="footer-nav">
            <h2 id="footer-nav" className="mb-2 text-sm text-detail">
              {t({ fa: "در این صفحه", en: "On this page" })}
            </h2>
            <ul className="lg:columns-2">
              {sections.map((section) => (
                <li key={section.id}>
                  <a href={`#${section.id}`} className={link}>
                    {t(section.name)}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-services">
            <h2 id="footer-services" className="mb-2 text-sm text-detail">
              {t({ fa: "خدمات", en: "Services" })}
            </h2>
            <ul className="lg:columns-2">
              {serviceCategories.map((category) => (
                <li key={category.id}>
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
          <div>
            <h2 className="mb-2 text-sm text-detail">
              {t({ fa: "تماس نمایشی", en: "Demo contact" })}
            </h2>
            {contactDetails.map((detail) => (
              <p key={detail.label.en} className="py-2 text-muted-foreground">
                <span {...(detail.ltr && { dir: "ltr" })}>{t(detail.value)}</span>
              </p>
            ))}
          </div>
          <div>
            <h2 className="mb-2 text-sm text-detail">
              {t({ fa: "شبکه‌های اجتماعی نمایشی", en: "Demo social links" })}
            </h2>
            <div className="flex flex-col items-start">
              <SocialLinks />
            </div>
          </div>
        </div>

        <p className="border-t pt-8 text-sm text-muted-foreground">
          {t({
            fa: "این سایت یک نمونه‌کار نمایشی است. النا کسب‌وکار واقعی نیست و قیمت‌ها، افراد، نظرات و اطلاعات تماس ساختگی‌اند.",
            en: "This site is a portfolio demonstration. ELENA is not a real business; prices, people, reviews and contact details are fictional.",
          })}
        </p>
      </div>
    </footer>
  );
}
