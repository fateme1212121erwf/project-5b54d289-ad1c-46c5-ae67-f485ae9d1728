import { getRouteApi } from "@tanstack/react-router";
import { serviceCategories, services } from "@/data/services";
import { useActiveSection } from "@/lib/page-position";
import { ConceptImage, DemoPrice, FilterBar, InquiryButton, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");

export function Services() {
  const { t, number } = useSite();
  const { service: chosen } = route.useSearch();
  const navigate = route.useNavigate();

  const filter = serviceCategories.find((c) => c.id === chosen)?.id;
  const shown = serviceCategories.filter((c) => !filter || c.id === filter);
  const count = services.filter((s) => !filter || s.category === filter).length;
  // The large picture follows the category being read.
  const reading = useActiveSection(
    shown.map((c) => `services-${c.id}`),
    { keepLast: true },
  );
  const pictured = shown.find((c) => `services-${c.id}` === reading) ?? shown[0];

  return (
    <section id="services" aria-labelledby="services-title" className="noir py-20 lg:py-32">
      <div className="shell">
        <SectionTitle
          id="services-title"
          title={{ fa: "خدمات زیبایی", en: "Beauty services" }}
          echo={{ fa: "خدمات زیبایی", en: "Beauty Services" }}
        />
        <div className="mt-10">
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
          <p role="status" className="mt-4 text-sm text-muted-foreground">
            {t({ fa: `${number(count)} خدمت`, en: `${number(count)} services` })}
          </p>
        </div>

        <div className="mt-8 grid gap-x-16 lg:grid-cols-12">
          <div className="hidden lg:col-span-5 lg:block">
            {pictured && (
              <div className="sticky top-24">
                <ConceptImage
                  key={pictured.id}
                  picture={pictured.picture}
                  className="arrive aspect-4/5 max-h-[calc(100svh-8rem)] w-full"
                />
              </div>
            )}
          </div>

          <div className="lg:col-span-7">
            {shown.map((category) => (
              <div key={category.id} id={`services-${category.id}`} className="pb-14 last:pb-0">
                <ConceptImage
                  picture={category.picture}
                  className="mb-5 aspect-3/2 lg:hidden"
                  imgClassName="object-[50%_35%]"
                />
                <h3 className="display title-sm text-detail">{t(category.name)}</h3>
                <ul className="mt-3 border-t">
                  {services
                    .filter((service) => service.category === category.id)
                    .map((service) => (
                      <li
                        key={service.id}
                        id={`service-${service.id}`}
                        className="grid grid-cols-[1fr_auto] items-end gap-x-6 gap-y-3 border-b py-6 sm:grid-cols-[1fr_9.5rem_auto]"
                      >
                        <div className="col-span-2 sm:col-span-1">
                          <h4 className="flex flex-wrap items-baseline gap-x-3 text-lg font-medium">
                            {t(service.name)}
                            <span className="text-sm font-normal text-muted-foreground">
                              {t({
                                fa: `حدود ${number(service.minutes)} دقیقه`,
                                en: `about ${number(service.minutes)} min`,
                              })}
                            </span>
                          </h4>
                          <p className="mt-1 text-muted-foreground">{t(service.description)}</p>
                        </div>
                        <DemoPrice value={service.price} from className="text-sm" />
                        <InquiryButton service={category.id} about={service.name}>
                          {t({ fa: "پرسش", en: "Inquire" })}
                        </InquiryButton>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
