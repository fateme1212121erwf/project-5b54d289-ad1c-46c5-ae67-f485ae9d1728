import { useMemo, useRef, useState, type KeyboardEvent } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useNavigate } from "@tanstack/react-router";
import { Search, X } from "lucide-react";
import type { Text } from "@/data/types";
import { highlight, search, type SearchGroup, type SearchItem } from "@/lib/search";
import { jumpTo } from "@/lib/page-position";
import { cn } from "@/lib/utils";
import { useSite } from "./site-context";

const groups: { id: SearchGroup; name: Text }[] = [
  { id: "bridal", name: { fa: "عروس و پکیج‌ها", en: "Bridal and packages" } },
  { id: "services", name: { fa: "خدمات", en: "Services" } },
  { id: "products", name: { fa: "محصولات", en: "Products" } },
  { id: "looks", name: { fa: "سبک‌ها", en: "Looks" } },
  { id: "journal", name: { fa: "ژورنال", en: "Journal" } },
  { id: "faq", name: { fa: "پرسش‌ها", en: "Questions" } },
  { id: "page", name: { fa: "بخش‌های سایت", en: "On this page" } },
];

const suggestions: Text[] = [
  { fa: "میکاپ عروس", en: "Bridal makeup" },
  { fa: "تست", en: "Trial" },
  { fa: "بالیاژ", en: "Balayage" },
  { fa: "سرم", en: "Serum" },
  { fa: "قیمت", en: "Price" },
];

function Marked({ text, query }: { text: string; query: string }) {
  return highlight(text, query).map((run, i) =>
    run.hit ? (
      <mark key={i} className="bg-(--champagne) text-foreground">
        {run.text}
      </mark>
    ) : (
      <span key={i}>{run.text}</span>
    ),
  );
}

export function SiteSearch() {
  const { t, lang, number, setOpenFaq } = useSite();
  const navigate = useNavigate({ from: "/" });
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const destination = useRef<string | null>(null);

  // The group holding the best match leads, so Enter opens the likeliest result.
  const { results, order } = useMemo(() => {
    const found = search(query, lang);
    const rank = (id: SearchGroup) => found.findIndex((item) => item.group === id);
    const order = groups.filter((g) => rank(g.id) !== -1).sort((a, b) => rank(a.id) - rank(b.id));
    return {
      order,
      results: order.flatMap((group) => found.filter((item) => item.group === group.id)),
    };
  }, [query, lang]);

  const update = (value: string) => {
    setQuery(value);
    setActive(0);
    input.current?.focus();
  };

  const select = (item: SearchItem) => {
    // Clear a filter that would keep the chosen item off the page.
    if (item.group === "services" || item.group === "products") {
      const key = item.group === "services" ? "service" : "product";
      void navigate({
        to: ".",
        search: (prev) => {
          const next = { ...prev };
          if (next[key] !== item.category) delete next[key];
          return next;
        },
        replace: true,
        resetScroll: false,
      });
    }
    if (item.group === "faq") setOpenFaq(item.target.replace("faq-", ""));
    destination.current = item.target;
    setOpen(false);
  };

  const move = (to: number) => {
    setActive(to);
    document.getElementById(`search-option-${to}`)?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (results.length === 0 || event.nativeEvent.isComposing) return;
    if (event.key === "ArrowDown") move((active + 1) % results.length);
    else if (event.key === "ArrowUp") move((active - 1 + results.length) % results.length);
    else if (event.key === "Enter") {
      const item = results[active];
      if (item) select(item);
    } else return;
    event.preventDefault();
  };

  const label = t({ fa: "جست‌وجو در النا", en: "Search ELENA" });

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (next) {
          setQuery("");
          setActive(0);
        }
      }}
    >
      <Dialog.Trigger
        aria-label={label}
        className="grid size-11 cursor-pointer place-items-center transition-colors hover:text-detail"
      >
        <Search className="size-5" strokeWidth={1.5} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="arrive fixed inset-0 z-50 bg-scrim" />
        <Dialog.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(event) => {
            event.preventDefault();
            input.current?.focus();
          }}
          onCloseAutoFocus={(event) => {
            if (!destination.current) return;
            event.preventDefault();
            jumpTo(destination.current);
            destination.current = null;
          }}
          className="soft arrive fixed inset-x-0 top-0 z-50 flex max-h-dvh flex-col border-b md:max-h-[85dvh]"
        >
          <Dialog.Title className="sr-only">{label}</Dialog.Title>
          <div className="shell flex items-center gap-2 border-b py-4 md:py-7">
            <Search aria-hidden className="size-5 shrink-0 text-detail" strokeWidth={1.5} />
            <input
              ref={input}
              type="text"
              role="combobox"
              aria-label={label}
              aria-expanded={results.length > 0}
              aria-controls="search-results"
              aria-autocomplete="list"
              {...(results.length > 0 && { "aria-activedescendant": `search-option-${active}` })}
              autoComplete="off"
              value={query}
              onChange={(event) => update(event.target.value)}
              onKeyDown={onKeyDown}
              placeholder={t({ fa: "خدمت، محصول یا پرسش", en: "Service, product or question" })}
              className="display h-12 min-w-0 flex-1 bg-transparent px-2 text-xl outline-hidden placeholder:text-muted-foreground md:text-3xl"
            />
            {query && (
              <button
                type="button"
                onClick={() => update("")}
                className="min-h-11 shrink-0 cursor-pointer px-2 text-sm text-muted-foreground hover:text-foreground"
              >
                {t({ fa: "پاک کردن", en: "Clear" })}
              </button>
            )}
            <Dialog.Close
              aria-label={t({ fa: "بستن جست‌وجو", en: "Close search" })}
              className="grid size-11 shrink-0 cursor-pointer place-items-center hover:text-detail"
            >
              <X className="size-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <div className="shell min-h-0 overflow-y-auto py-6">
            <p role="status" className="sr-only">
              {query.trim() &&
                t({
                  fa: `${number(results.length)} نتیجه`,
                  en: `${number(results.length)} results`,
                })}
            </p>

            {!query.trim() && (
              <div className="flex flex-wrap items-center gap-2">
                <span className="me-3 text-sm text-muted-foreground">
                  {t({ fa: "پیشنهاد جست‌وجو", en: "Try searching for" })}
                </span>
                {suggestions.map((suggestion) => (
                  <button
                    key={suggestion.en}
                    type="button"
                    onClick={() => update(t(suggestion))}
                    className="min-h-11 cursor-pointer border px-4 text-sm hover:border-champagne"
                  >
                    {t(suggestion)}
                  </button>
                ))}
              </div>
            )}

            {query.trim() && results.length === 0 && (
              <div className="py-8">
                <p className="display title-sm">
                  {t({
                    fa: `برای «${query.trim()}» چیزی پیدا نشد.`,
                    en: `Nothing found for “${query.trim()}”.`,
                  })}
                </p>
                <p className="mt-2 text-muted-foreground">
                  {t({
                    fa: "واژه کوتاه‌تری بنویسید، مثل «مو» یا «عروس».",
                    en: "Try a shorter word, such as “hair” or “bridal”.",
                  })}
                </p>
              </div>
            )}

            <div id="search-results" role="listbox" aria-label={t({ fa: "نتایج", en: "Results" })}>
              {order.map((group) => {
                const items = results.filter((item) => item.group === group.id);
                return (
                  <div
                    key={group.id}
                    role="group"
                    aria-labelledby={`search-group-${group.id}`}
                    className="grid border-b py-4 last:border-0 md:grid-cols-[12rem_1fr]"
                  >
                    <p id={`search-group-${group.id}`} className="py-3 text-sm text-detail">
                      {t(group.name)}
                    </p>
                    <div>
                      {items.map((item) => {
                        const index = results.indexOf(item);
                        return (
                          <div
                            key={`${item.target}-${item.title.en}`}
                            id={`search-option-${index}`}
                            role="option"
                            aria-selected={index === active}
                            tabIndex={-1}
                            onClick={() => select(item)}
                            onMouseMove={() => setActive(index)}
                            className={cn(
                              "cursor-pointer px-4 py-3",
                              index === active && "bg-card",
                            )}
                          >
                            <span className="block font-medium">
                              <Marked text={t(item.title)} query={query} />
                            </span>
                            <span className="line-clamp-2 text-sm text-muted-foreground">
                              <Marked text={t(item.detail)} query={query} />
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
