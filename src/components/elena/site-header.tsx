import { useRef, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { sections } from "@/data/content";
import { jumpTo, useActiveSection, useScrolled } from "@/lib/page-position";
import { cn } from "@/lib/utils";
import { ctaClass, Wordmark } from "./primitives";
import { SiteSearch } from "./site-search";
import { useSite } from "./site-context";

const navigation = sections.filter((section) => section.nav);
const sectionIds = sections.map((section) => section.id);

function LanguageToggle() {
  const { lang } = useSite();
  const toEnglish = lang === "fa";
  return (
    <Link
      from="/"
      to="."
      search={(prev) => {
        const next = { ...prev };
        if (toEnglish) next.lang = "en";
        else delete next.lang;
        return next;
      }}
      resetScroll={false}
      lang={toEnglish ? "en" : "fa"}
      aria-label={toEnglish ? "Switch to English" : "نمایش سایت به فارسی"}
      className={cn(
        "grid h-11 min-w-11 place-items-center px-2 transition-colors hover:text-detail",
        toEnglish ? "font-latin text-lg" : "font-persian text-sm",
      )}
    >
      {toEnglish ? "EN" : "فا"}
    </Link>
  );
}

function MobileMenu({ active }: { active: string }) {
  const { t } = useSite();
  const [open, setOpen] = useState(false);
  const destination = useRef<string | null>(null);
  const go = (id: string) => {
    destination.current = id;
    setOpen(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger
        aria-label={t({ fa: "باز کردن فهرست", en: "Open menu" })}
        className="grid size-11 cursor-pointer place-items-center hover:text-detail xl:hidden"
      >
        <Menu className="size-6" strokeWidth={1.4} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          onCloseAutoFocus={(event) => {
            if (!destination.current) return;
            event.preventDefault();
            jumpTo(destination.current);
            destination.current = null;
          }}
          className="noir-deep arrive fixed inset-0 z-50 flex flex-col overflow-y-auto"
        >
          <Dialog.Title className="sr-only">
            {t({ fa: "فهرست سایت", en: "Site menu" })}
          </Dialog.Title>
          <div className="shell flex min-h-18 items-center justify-between">
            <Wordmark className="text-2xl" />
            <Dialog.Close
              aria-label={t({ fa: "بستن فهرست", en: "Close menu" })}
              className="grid size-11 cursor-pointer place-items-center hover:text-detail"
            >
              <X className="size-6" strokeWidth={1.4} />
            </Dialog.Close>
          </div>
          <nav
            aria-label={t({ fa: "فهرست موبایل", en: "Mobile" })}
            className="shell flex-1 py-6 md:columns-2 md:gap-16"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                {...(active === section.id && { "aria-current": "true" as const })}
                onClick={() => go(section.id)}
                className="display title-sm flex min-h-13 w-full cursor-pointer items-center border-b text-start hover:text-detail aria-current:text-detail"
              >
                {t(section.name)}
              </button>
            ))}
          </nav>
          <div className="shell pb-8">
            <button
              type="button"
              onClick={() => go("contact")}
              className={cn(ctaClass(), "w-full")}
            >
              {t({ fa: "درخواست مشاوره عروس", en: "Request a bridal consultation" })}
            </button>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function SiteHeader() {
  const { t, setInquiry } = useSite();
  const scrolled = useScrolled(48);
  const active = useActiveSection(sectionIds, { line: 25 });

  return (
    <header
      className={cn(
        "noir-deep fixed inset-x-0 top-0 z-40 border-b transition-colors duration-500",
        !scrolled && "border-transparent bg-transparent",
      )}
    >
      <div className="shell flex min-h-18 items-center gap-2">
        <a href="#top" aria-label="ELENA" className="me-auto flex min-h-11 items-center xl:me-10">
          <Wordmark className="text-2xl lg:text-3xl" />
        </a>
        <nav
          aria-label={t({ fa: "فهرست اصلی", en: "Main" })}
          className="me-auto hidden items-center xl:flex"
        >
          {navigation.map((section) => (
            <a
              key={section.id}
              href={`#${section.id}`}
              {...(active === section.id && { "aria-current": "true" as const })}
              className="flex min-h-11 items-center px-3.5 text-[0.95rem] underline-offset-8 transition-colors hover:text-detail aria-current:text-detail aria-current:underline"
            >
              {t(section.name)}
            </a>
          ))}
        </nav>
        <SiteSearch />
        <LanguageToggle />
        <a
          href="#contact"
          onClick={() => setInquiry({ service: "bridal", about: null })}
          className={cn(ctaClass(), "ms-2 hidden min-h-11 px-5 text-sm md:inline-flex")}
        >
          {t({ fa: "مشاوره عروس", en: "Bridal consultation" })}
        </a>
        <MobileMenu active={active} />
      </div>
    </header>
  );
}

/** Phone-only shortcut, shown between the hero and the form it leads to. */
export function StickyConsultation() {
  const { t, setInquiry } = useSite();
  const pastHero = useScrolled(600);
  const active = useActiveSection(["top", "contact", "footer"]);
  const shown = pastHero && active === "";
  return (
    <div
      inert={!shown}
      className={cn(
        "noir-deep fixed inset-x-0 bottom-0 z-30 border-t p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-transform duration-300 md:hidden",
        !shown && "translate-y-full",
      )}
    >
      <a
        href="#contact"
        onClick={() => setInquiry({ service: "bridal", about: null })}
        className={cn(ctaClass(), "w-full")}
      >
        {t({ fa: "درخواست مشاوره عروس", en: "Request a bridal consultation" })}
      </a>
    </div>
  );
}
