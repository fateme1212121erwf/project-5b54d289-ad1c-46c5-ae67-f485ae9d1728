import { getRouteApi } from "@tanstack/react-router";
import { productCategories, products } from "@/data/products";
import { cn } from "@/lib/utils";
import { ConceptImage, DemoPrice, FilterBar, InquiryButton, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const route = getRouteApi("/");

/** Wide places in the full edit; they fill three rows of four columns. */
const wide = new Set([0, 5, 6, 7]);

export function BeautyEdit() {
  const { t } = useSite();
  const { product: chosen } = route.useSearch();
  const navigate = route.useNavigate();
  const filter = productCategories.find((c) => c.id === chosen)?.id;
  const shown = products.filter((p) => !filter || p.category === filter);

  return (
    <section id="beauty-edit" aria-labelledby="edit-title" className="bg-background py-20 lg:py-32">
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

        <ul className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-4">
          {shown.map((product, i) => {
            const broad = filter !== undefined || wide.has(i);
            const category = productCategories.find((c) => c.id === product.category);
            return (
              <li
                key={product.id}
                id={`product-${product.id}`}
                className={cn(
                  "arrive grid grid-cols-[2fr_3fr] gap-5",
                  broad ? "sm:col-span-2 sm:grid-cols-2 sm:bg-card" : "sm:flex sm:flex-col",
                )}
              >
                <ConceptImage
                  picture={{ src: product.image, width: 1152, height: 1440, alt: product.name }}
                  className="aspect-4/5"
                />
                <div
                  className={cn("flex flex-1 flex-col", broad && "sm:justify-end sm:py-6 sm:pe-6")}
                >
                  {category && <p className="text-sm text-detail">{t(category.name)}</p>}
                  <h3
                    className={cn(
                      "display leading-snug",
                      broad ? "title-sm" : "text-lg in-[html[lang=en]]:text-2xl",
                    )}
                  >
                    {t(product.name)}
                  </h3>
                  <p className="mt-1 text-sm text-muted-foreground">{t(product.description)}</p>
                  <DemoPrice value={product.price} className="mt-3 text-sm" />
                  <InquiryButton service="product" about={product.name} className="mt-2 self-start">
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
