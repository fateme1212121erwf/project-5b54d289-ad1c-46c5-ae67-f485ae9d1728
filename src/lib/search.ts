import type { Lang, Text } from "@/data/types";
import { bridalPackages, bridalServices } from "@/data/bridal";
import { serviceCategories, services } from "@/data/services";
import { productCategories, products } from "@/data/products";
import { faqs, principles, sections } from "@/data/content";
import { articles, guide, looks } from "@/data/editorial";

export type SearchGroup = "bridal" | "services" | "products" | "looks" | "journal" | "faq" | "page";

export type SearchItem = {
  /** DOM id the result leads to. */
  target: string;
  group: SearchGroup;
  title: Text;
  detail: Text;
  category?: string;
};

const nameOf = (list: { id: string; name: Text }[], id: string): Text =>
  list.find((c) => c.id === id)?.name ?? { fa: "", en: "" };

const withCategory = (category: Text, text: Text): Text => ({
  fa: `${category.fa}، ${text.fa}`,
  en: `${category.en}. ${text.en}`,
});

export const searchItems: SearchItem[] = [
  ...bridalPackages.map((p) => ({
    target: `package-${p.id}`,
    group: "bridal" as const,
    title: { fa: `پکیج ${p.name.fa}`, en: `${p.name.en}` },
    detail: {
      fa: `${p.summary.fa}؛ ${p.includes.map((i) => i.fa).join("، ")}`,
      en: `${p.summary.en}: ${p.includes.map((i) => i.en).join(", ")}`,
    },
  })),
  ...bridalServices.map((s) => ({
    target: `bridal-${s.id}`,
    group: "bridal" as const,
    title: s.name,
    detail: s.description,
  })),
  ...services.map((s) => ({
    target: `service-${s.id}`,
    group: "services" as const,
    title: s.name,
    detail: withCategory(nameOf(serviceCategories, s.category), s.description),
    category: s.category,
  })),
  ...products.map((p) => ({
    target: `product-${p.id}`,
    group: "products" as const,
    title: p.name,
    detail: withCategory(nameOf(productCategories, p.category), p.description),
    category: p.category,
  })),
  ...looks.map((l) => ({
    target: `look-${l.id}`,
    group: "looks" as const,
    title: l.name,
    detail: l.description,
  })),
  ...articles.map((a) => ({
    target: `article-${a.id}`,
    group: "journal" as const,
    title: a.title,
    detail: withCategory(a.topic, a.excerpt),
  })),
  ...faqs.map((f) => ({
    target: `faq-${f.id}`,
    group: "faq" as const,
    title: f.question,
    detail: f.answer,
  })),
  ...sections.map((s) => ({
    target: s.id,
    group: "page" as const,
    title: s.name,
    detail: s.about,
  })),
  ...principles.map((p) => ({
    target: "difference",
    group: "page" as const,
    title: p.title,
    detail: p.body,
  })),
  ...guide.map((s) => ({
    target: "experience",
    group: "page" as const,
    title: s.title,
    detail: s.body,
  })),
];

/**
 * Folds spelling variants (Arabic ye/kaf, half-space, Persian digits, case) so
 * that they match. One character in, one out: highlight offsets stay valid.
 */
export function fold(text: string): string {
  return Array.from(text, (ch) => {
    if (ch === "ي" || ch === "ى") return "ی";
    if (ch === "ك") return "ک";
    if (ch === "أ" || ch === "إ" || ch === "آ") return "ا";
    if (ch === "\u200c") return " ";
    if (ch >= "۰" && ch <= "۹") return String(ch.charCodeAt(0) - 0x06f0);
    const lower = ch.toLowerCase();
    return lower.length === ch.length ? lower : ch;
  }).join("");
}

const terms = (query: string) => fold(query).split(/\s+/).filter(Boolean);

/** Items containing every word of the query; matches in the title come first. */
export function search(query: string, lang: Lang): SearchItem[] {
  const words = terms(query);
  if (words.length === 0) return [];
  return searchItems
    .map((item) => {
      const title = fold(item.title[lang]);
      const all = `${title} ${fold(item.detail[lang])}`;
      if (!words.every((w) => all.includes(w))) return null;
      return { item, score: words.filter((w) => title.includes(w)).length };
    })
    .filter((hit) => hit !== null)
    .sort((a, b) => b.score - a.score)
    .map((hit) => hit.item);
}

/** Splits text into matched and unmatched runs for highlighting. */
export function highlight(text: string, query: string): { text: string; hit: boolean }[] {
  const folded = fold(text);
  const marks = new Array<boolean>(text.length).fill(false);
  for (const word of terms(query)) {
    for (let at = folded.indexOf(word); at !== -1; at = folded.indexOf(word, at + word.length)) {
      marks.fill(true, at, at + word.length);
    }
  }
  const runs: { text: string; hit: boolean }[] = [];
  for (let i = 0; i < text.length; i++) {
    const hit = marks[i] ?? false;
    const last = runs.at(-1);
    if (last && last.hit === hit) last.text += text[i];
    else runs.push({ text: text[i] ?? "", hit });
  }
  return runs;
}
