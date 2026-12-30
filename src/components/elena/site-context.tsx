import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import type { Lang, Text } from "@/data/types";

/** What the visitor is asking about when they reach the consultation form. */
export type Inquiry = { service: string; about: Text | null };

type Site = {
  lang: Lang;
  dir: "rtl" | "ltr";
  t: (text: Text) => string;
  number: (value: number) => string;
  inquiry: Inquiry;
  setInquiry: (inquiry: Inquiry) => void;
  openFaq: string;
  setOpenFaq: (id: string) => void;
};

const SiteContext = createContext<Site | null>(null);

export function SiteProvider({ lang, children }: { lang: Lang; children: ReactNode }) {
  const [inquiry, setInquiry] = useState<Inquiry>({ service: "", about: null });
  const [openFaq, setOpenFaq] = useState("");

  const site = useMemo<Site>(() => {
    const format = new Intl.NumberFormat(lang === "fa" ? "fa-IR" : "en-US");
    return {
      lang,
      dir: lang === "fa" ? "rtl" : "ltr",
      t: (text) => text[lang],
      number: (value) => format.format(value),
      inquiry,
      setInquiry,
      openFaq,
      setOpenFaq,
    };
  }, [lang, inquiry, openFaq]);

  return <SiteContext.Provider value={site}>{children}</SiteContext.Provider>;
}

export function useSite(): Site {
  const site = useContext(SiteContext);
  if (!site) throw new Error("useSite needs a SiteProvider above it");
  return site;
}
