import { getRouteApi } from "@tanstack/react-router";
import { productCategories, products } from "@/data/products";
import { cn } from "@/lib/utils";
import { ConceptImage, DemoPrice, FilterBar, InquiryButton, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");

export function BeautyEdit() {
  const { t } = useSite();
  const { product: chosen } = route.useSearch();
  const navigate = route.useNavigate();
  const filter = productCategories.find((c) => c.id === chosen)?.id;
  const shown = products.filter((p) => !filter || p.category === filter);

  return (
    <section id="beauty-edit" aria-labelledby="edit-title" className="soft py-20 lg:py-28">
      <div className="shell">
        <div className="grid items-end gap-8 lg:grid-cols-2">
          <SectionTitle
            id="edit-title"
            title={{ fa: "گزیده زیبایی", en: "The beauty edit" }}
            echo={{ fa: "گزیده زیبایی", en: "Beauty Edit" }}
            lead={{
              fa: "همه محصولات این بخش نمایشی‌اند و فروخته نمی‌شوند.",
              en: "Every product here is a demonstration and is not for sale.",
            }}
          />
          <div className="lg:justify-self-end">
            <FilterBar
              label={t({ fa: "فیلتر محصولات", en: "Filter products" })}
              options={productCategories}
              value={filter}
              onChange={(id) => {
                void navigate({
                  to: ".",
                  search: (prev) => {
                    const next = { ...prev };
                    if (id) next.product = id;
                    else delete next.product;
                    return next;
                  },
                  replace: true,
                  resetScroll: false,
                });
              }}
            />
          </div>
        </div>

        <ul
          className={cn(
            "mt-12 grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:gap-y-14",
            !filter && "xl:grid-cols-5",
          )}
        >
          {shown.map((product, i) => {
            const category = productCategories.find((c) => c.id === product.category);
            return (
              <li
                key={product.id}
                id={`product-${product.id}`}
                className={cn(
                  "arrive flex flex-col",
                  filter && "lg:grid lg:grid-cols-2 lg:items-end lg:gap-7",
                )}
              >
                <ConceptImage picture={product.picture} step={i % 5} className="aspect-4/5" />
                <div className="flex flex-1 flex-col pt-4">
                  {category && <p className="text-sm text-detail">{t(category.name)}</p>}
                  <h3
                    className={cn(
                      "display leading-snug",
                      filter ? "title-sm" : "text-lg in-[html[lang=en]]:text-2xl",
                    )}
                  >
                    {t(product.name)}
                  </h3>
                  <p className="mt-1 mb-3 text-sm text-muted-foreground">
                    {t(product.description)}
                  </p>
                  <DemoPrice value={product.price} className="mt-auto text-sm" />
                  <InquiryButton service="product" about={product.name} className="mt-1 self-start">
                    {t({ fa: "پرسش درباره محصول", en: "Ask about this" })}
                  </InquiryButton>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
