import { useEffect, useRef, useState } from "react";
import { looks } from "@/data/editorial";
import { finderQuestions, recommendLook } from "@/lib/style-finder";
import { jumpTo } from "@/lib/page-position";
import { cn } from "@/lib/utils";
import { ConceptImage, ctaClass, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const textButton =
  "inline-flex min-h-11 cursor-pointer items-center border-b border-champagne text-sm font-medium hover:border-foreground";

export function StyleFinder() {
  const { t, number, setInquiry } = useSite();
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [step, setStep] = useState(0);
  const heading = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);

  const question = finderQuestions[step];
  const result = question ? undefined : looks.find((l) => l.id === recommendLook(answers));
  const shown = result ?? looks[(step + 1) % looks.length];

  useEffect(() => {
    if (moved.current) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (to: number) => {
    moved.current = true;
    setStep(to);
  };

  return (
    <section id="finder" aria-labelledby="finder-title" className="soft py-20 lg:py-28">
      <div className="shell">
        <SectionTitle
          id="finder-title"
          title={{ fa: "سبک خودتان را پیدا کنید", en: "Find your style" }}
          echo={{ fa: "سبک‌یاب زیبایی", en: "Beauty Style Finder" }}
          lead={{
            fa: "چهار پرسش کوتاه و یک پیشنهاد. پاسخ‌ها فقط همین‌جا بررسی می‌شوند و جایی ذخیره نمی‌شوند.",
            en: "Four short questions and one suggestion. Your answers stay on this page and are not saved.",
          }}
        />
        <div
          data-reveal
          className="mt-12 grid border border-(--champagne) p-3 sm:p-5 lg:grid-cols-[5fr_7fr]"
        >
          {shown && (
            <ConceptImage
              key={shown.id}
              picture={shown.picture}
              className="arrive aspect-4/5 max-h-[36rem] w-full max-lg:aspect-square"
              imgClassName="object-[50%_20%]"
            />
          )}
          <div className="flex min-h-[29rem] flex-col justify-center px-3 py-9 sm:px-10 lg:px-16">
            {question && (
              <div key={question.id} className="arrive">
                <p className="text-sm text-detail">
                  {t({
                    fa: `پرسش ${number(step + 1)} از ${number(finderQuestions.length)}`,
                    en: `Question ${number(step + 1)} of ${number(finderQuestions.length)}`,
                  })}
                </p>
                <h3
                  ref={heading}
                  id="finder-question"
                  tabIndex={-1}
                  className="display title-lg mt-2 outline-hidden"
                >
                  {t(question.title)}
                </h3>
                <div
                  role="group"
                  aria-labelledby="finder-question"
                  className="mt-7 grid gap-2.5 sm:grid-cols-2"
                >
                  {question.options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      aria-pressed={answers[question.id] === option.id}
                      onClick={() => {
                        setAnswers((prev) => ({ ...prev, [question.id]: option.id }));
                        go(step + 1);
                      }}
                      className="min-h-14 cursor-pointer border border-input px-5 py-3 text-start transition-colors hover:bg-secondary aria-pressed:bg-primary aria-pressed:text-primary-foreground"
                    >
                      {t(option.name)}
                    </button>
                  ))}
                </div>
                {step > 0 && (
                  <button
                    type="button"
                    onClick={() => go(step - 1)}
                    className={cn(textButton, "mt-6")}
                  >
                    {t({ fa: "پرسش قبلی", en: "Previous question" })}
                  </button>
                )}
              </div>
            )}
            {result && (
              <div key="result" className="arrive">
                <p className="text-sm text-detail">
                  {t({ fa: "پیشنهاد ما برای شما", en: "Our suggestion for you" })}
                </p>
                <h3 ref={heading} tabIndex={-1} className="display title-lg mt-2 outline-hidden">
                  {t(result.name)}
                </h3>
                <p className="mt-3 max-w-[46ch] text-muted-foreground">{t(result.description)}</p>
                <dl className="mt-6 border-t text-sm">
                  {finderQuestions.map((q) => {
                    const chosen = q.options.find((o) => o.id === answers[q.id]);
                    return (
                      chosen && (
                        <div key={q.id} className="flex justify-between gap-6 border-b py-2.5">
                          <dt className="text-muted-foreground">{t(q.title)}</dt>
                          <dd className="shrink-0 font-medium">{t(chosen.name)}</dd>
                        </div>
                      )
                    );
                  })}
                </dl>
                <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
                  <button
                    type="button"
                    onClick={() => {
                      const evening = answers["event"] === "evening" || answers["event"] === "day";
                      setInquiry({ service: evening ? "makeup" : "bridal", about: result.name });
                      jumpTo("contact");
                    }}
                    className={ctaClass()}
                  >
                    {t({ fa: "مشاوره درباره این سبک", en: "Ask about this look" })}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      go(0);
                    }}
                    className={textButton}
                  >
                    {t({ fa: "شروع دوباره", en: "Start again" })}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
