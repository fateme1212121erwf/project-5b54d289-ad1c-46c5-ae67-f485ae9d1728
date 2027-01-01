import { createFileRoute } from "@tanstack/react-router";
import { BeautyEdit } from "@/components/elena/beauty-edit";
import { Bridal, Packages } from "@/components/elena/bridal";
import { Compare } from "@/components/elena/compare";
import { Contact } from "@/components/elena/contact";
import { Conversation } from "@/components/elena/conversation";
import { Faq } from "@/components/elena/faq";
import { Hero } from "@/components/elena/hero";
import { Journal, Seasonal } from "@/components/elena/journal";
import { Looks } from "@/components/elena/looks";
import { SectionRail } from "@/components/elena/section-rail";
import { Services } from "@/components/elena/services";
import { SiteProvider, useSite } from "@/components/elena/site-context";
import { SiteFooter } from "@/components/elena/site-footer";
import { SiteHeader } from "@/components/elena/site-header";
import { Stories } from "@/components/elena/stories";
import { Difference, Guide, Notes, Team } from "@/components/elena/story-sections";
import { StyleFinder } from "@/components/elena/style-finder";
import { useScrollReveal } from "@/lib/page-position";

/** Language and filters live in the address, so a link or reload keeps them. */
type HomeSearch = { lang?: "en"; service?: string; product?: string };

const meta = {
  fa: {
    title: "ELENA | آتلیه عروس و زیبایی در تهران",
    description:
      "النا، آتلیه نمایشی عروس و زیبایی در تهران: میکاپ و شینیون عروس، خدمات نامزدی، مراقبت پوست، مو و ناخن.",
  },
  en: {
    title: "ELENA | Bridal and beauty atelier in Tehran",
    description:
      "ELENA is a demonstration bridal and beauty atelier in Tehran: bridal hair and makeup, engagement styling, skin, hair and nail care.",
  },
};

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): HomeSearch => ({
    ...(search["lang"] === "en" && { lang: "en" as const }),
    ...(typeof search["service"] === "string" && { service: search["service"] }),
    ...(typeof search["product"] === "string" && { product: search["product"] }),
  }),
  head: ({ match }) => {
    const { title, description } = meta[match.search.lang ?? "fa"];
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { name: "twitter:card", content: "summary_large_image" },
      ],
    };
  },
  component: Home,
});

function SkipLink() {
  const { t } = useSite();
  return (
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:start-4 focus:top-4 focus:z-50 focus:bg-primary focus:px-5 focus:py-3 focus:text-primary-foreground"
    >
      {t({ fa: "رفتن به محتوای اصلی", en: "Skip to main content" })}
    </a>
  );
}

function Home() {
  const { lang } = Route.useSearch();
  useScrollReveal();
  return (
    <SiteProvider lang={lang ?? "fa"}>
      <SkipLink />
      <SiteHeader />
      <div className="pe-(--rail) pb-(--dock)">
        <main id="main" tabIndex={-1} className="outline-hidden">
          <Hero />
          <Bridal />
          <Packages />
          <Looks />
          <Services />
          <Difference />
          <StyleFinder />
          <Compare />
          <Guide />
          <Team />
          <Stories />
          <Seasonal />
          <BeautyEdit />
          <Journal />
          <Conversation />
          <Notes />
          <Faq />
          <Contact />
        </main>
        <SiteFooter />
      </div>
      <SectionRail />
    </SiteProvider>
  );
}
