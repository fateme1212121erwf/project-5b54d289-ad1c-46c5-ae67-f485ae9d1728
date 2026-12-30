import * as Accordion from "@radix-ui/react-accordion";
import { Plus } from "lucide-react";
import { faqs } from "@/data/content";
import { SectionTitle } from "./primitives";
import { useSite } from "./site-context";

export function Faq() {
  const { t, dir, openFaq, setOpenFaq } = useSite();
  return (
    <section id="faq" aria-labelledby="faq-title" className="champagne py-20 lg:py-32">
      <div className="shell grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <SectionTitle
          id="faq-title"
          title={{ fa: "پیش از گفت‌وگو", en: "Before we talk" }}
          echo={{ fa: "پرسش‌های رایج", en: "Questions" }}
          className="lg:sticky lg:top-28 lg:self-start"
        />
        <Accordion.Root
          type="single"
          collapsible
          dir={dir}
          value={openFaq}
          onValueChange={setOpenFaq}
          className="border-t"
        >
          {faqs.map((faq) => (
            <Accordion.Item key={faq.id} value={faq.id} id={`faq-${faq.id}`} className="border-b">
              <Accordion.Header>
                <Accordion.Trigger className="group flex min-h-18 w-full cursor-pointer items-center justify-between gap-6 py-4 text-start text-lg font-medium transition-colors hover:text-primary">
                  {t(faq.question)}
                  <Plus
                    aria-hidden
                    strokeWidth={1.4}
                    className="size-5 shrink-0 text-primary transition-transform duration-300 group-data-[state=open]:rotate-45"
                  />
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="overflow-hidden data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down">
                <p className="max-w-[62ch] pb-7 text-muted-foreground">{t(faq.answer)}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </section>
  );
}
