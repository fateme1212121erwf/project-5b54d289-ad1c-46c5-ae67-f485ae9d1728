import { getRouteApi } from "@tanstack/react-router";
import { serviceCategories, services } from "@/data/services";
import { ConceptImage, DemoPrice, FilterBar, InquiryButton, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");

export function Services() {
  const { t, number } = useSite();
  const { service: chosen } = route.useSearch();
  const navigate = route.useNavigate();
  const filter = serviceCategories.find((c) => c.id === chosen)?.id;
  const shown = services.filter((s) => !filter || s.category === filter);

  return (
    <section id="services" aria-labelledby="services-title" className="ivory py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="services-title"
          title={{ fa: "خدمات زیبایی", en: "Beauty services" }}
          echo={{ fa: "خدمات زیبایی", en: "Beauty Services" }}
          lead={{
            fa: "از میکاپ عروس تا مراقبت ناخن؛ دسته‌ای را انتخاب کنید تا فقط همان را ببینید.",
            en: "From bridal makeup to nail care. Choose a category to see only that one.",
          }}
        />
        <div className="mt-10 border-y py-3">
          <FilterBar
            label={t({ fa: "فیلتر خدمات", en: "Filter services" })}
            options={serviceCategories}
            value={filter}
            onChange={(id) => {
              void navigate({
                to: ".",
                search: (prev) => {
                  const next = { ...prev };
                  if (id) next.service = id;
                  else delete next.service;
                  return next;
                },
                replace: true,
                resetScroll: false,
              });
            }}
          />
        </div>
        <p role="status" className="mt-4 text-sm text-muted-foreground">
          {t({ fa: `${number(shown.length)} خدمت`, en: `${number(shown.length)} services` })}
        </p>

        <ul className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-2 lg:gap-y-10">
          {shown.map((service, i) => {
            const category = serviceCategories.find((c) => c.id === service.category);
            return (
              <li
                key={service.id}
                id={`service-${service.id}`}
                className="arrive grid grid-cols-[2fr_3fr] gap-5 border-b pb-8 sm:gap-7 lg:pb-10"
              >
                <ConceptImage picture={service.picture} step={i % 2} className="aspect-4/5" />
                <div className="flex min-w-0 flex-col">
                  {category && <p className="text-sm text-detail">{t(category.name)}</p>}
                  <h3 className="display title-sm leading-snug">{t(service.name)}</h3>
                  <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                    {t(service.description)}
                  </p>
                  <p className="mt-1 text-sm text-muted-foreground">
                    {t({
                      fa: `حدود ${number(service.minutes)} دقیقه`,
                      en: `about ${number(service.minutes)} min`,
                    })}
                  </p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-x-4 gap-y-1 pt-3">
                    <DemoPrice value={service.price} from className="text-sm" />
                    <InquiryButton service={service.category} about={service.name}>
                      {t({ fa: "پرسش درباره خدمت", en: "Inquire" })}
                    </InquiryButton>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
