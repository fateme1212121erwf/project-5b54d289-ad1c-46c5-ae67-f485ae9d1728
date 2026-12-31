import { useEffect, useRef, useState, type FormEvent } from "react";
import { useHydrated } from "@tanstack/react-router";
import { SendHorizontal } from "lucide-react";
import { pictures } from "@/data/images";
import type { Text } from "@/data/types";
import {
  fallback,
  matchTopic,
  openingTopics,
  topicById,
  welcome,
  type ChatTopic,
} from "@/lib/demo-chat";
import { cn } from "@/lib/utils";
import { ConceptImage, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

type Message = { id: number; from: "elena" | "visitor"; text: Text; link?: ChatTopic["link"] };

/** Local demonstration: replies are prepared texts and nothing leaves the page. */
export function Conversation() {
  const { t } = useSite();
  const ready = useHydrated();
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "elena", text: welcome }]);
  const [choices, setChoices] = useState(openingTopics);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState("");
  const log = useRef<HTMLDivElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timer.current), []);
  useEffect(() => {
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [messages, typing]);

  const ask = (text: Text, topic: ChatTopic | undefined) => {
    if (typing) return;
    setMessages((prev) => [...prev, { id: prev.length, from: "visitor", text }]);
    setTyping(true);
    timer.current = setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: prev.length,
          from: "elena",
          text: topic?.answer ?? fallback,
          ...(topic?.link && { link: topic.link }),
        },
      ]);
      setChoices(topic?.next ?? openingTopics);
    }, 1100);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const text = draft.trim();
    if (!text || typing) return;
    setDraft("");
    ask({ fa: text, en: text }, matchTopic(text));
  };

  return (
    <section
      id="conversation"
      aria-labelledby="conversation-title"
      className="sand grid lg:min-h-[max(46rem,100svh)] lg:grid-cols-2"
    >
      {/* Photo on the left in both languages. */}
      <ConceptImage
        picture={pictures.conversation}
        step={0}
        className="aspect-4/5 max-h-[80svh] w-full sm:aspect-square lg:aspect-auto lg:h-full lg:max-h-none rtl:lg:order-2"
        imgClassName="object-[50%_20%] lg:absolute lg:inset-0"
      />
      <div className="flex flex-col px-[clamp(1.25rem,4.5vw,5rem)] py-14 lg:py-16">
        <SectionTitle
          id="conversation-title"
          title={{ fa: "گفتگو با النا", en: "A conversation with Elena" }}
          echo={{ fa: "گفتگو با النا", en: "In Conversation" }}
        />
        <p className="mt-4 text-muted-foreground">
          {t({
            fa: "برای انتخاب سبک زیبایی مناسب خودت، با ما گفتگو کن.",
            en: "Talk with us to choose the beauty style that suits you.",
          })}
        </p>

        <div className="soft mt-7 flex min-h-0 flex-1 flex-col border">
          <p className="border-b px-5 py-3 text-sm text-muted-foreground">
            {t({
              fa: "گفتگوی نمایشی با پاسخ‌های آماده؛ پیام شما ذخیره یا ارسال نمی‌شود.",
              en: "Demo conversation with prepared answers. Your messages are not saved or sent.",
            })}
          </p>
          <div
            ref={log}
            role="log"
            tabIndex={0}
            aria-label={t({ fa: "پیام‌ها", en: "Messages" })}
            className="flex h-80 flex-col gap-3 overflow-y-auto p-5 lg:h-auto lg:min-h-64 lg:flex-[1_1_0]"
          >
            {messages.map((message) => {
              const own = message.from === "visitor";
              return (
                <div
                  key={message.id}
                  className={cn(
                    "arrive max-w-[85%] px-4 py-3",
                    own
                      ? "self-end rounded-t-xl rounded-es-xl bg-primary text-primary-foreground"
                      : "self-start rounded-t-xl rounded-ee-xl bg-secondary",
                  )}
                >
                  <span className="sr-only">
                    {own ? t({ fa: "شما:", en: "You:" }) : t({ fa: "النا:", en: "Elena:" })}{" "}
                  </span>
                  <p className="wrap-anywhere">{t(message.text)}</p>
                  {message.link && (
                    <a
                      href={`#${message.link.target}`}
                      className="inline-flex min-h-11 items-center text-sm font-medium underline decoration-champagne underline-offset-8"
                    >
                      {t(message.link.name)}
                    </a>
                  )}
                </div>
              );
            })}
            {typing && (
              <div className="arrive flex gap-1.5 self-start rounded-t-xl rounded-ee-xl bg-secondary px-5 py-5">
                <span className="sr-only">
                  {t({ fa: "النا در حال نوشتن است", en: "Elena is typing" })}
                </span>
                {[0, 1, 2].map((dot) => (
                  <span
                    key={dot}
                    aria-hidden
                    style={{ animationDelay: `${dot * 160}ms` }}
                    className="typing-dot size-1.5 rounded-full bg-(--espresso)"
                  />
                ))}
              </div>
            )}
          </div>
          <div
            role="group"
            aria-label={t({ fa: "پرسش‌های پیشنهادی", en: "Suggested questions" })}
            className="flex flex-wrap gap-2 border-t p-4"
          >
            {choices.map((id) => {
              const topic = topicById(id);
              return (
                topic && (
                  <button
                    key={id}
                    type="button"
                    disabled={!ready || typing}
                    onClick={() => ask(topic.question, topic)}
                    className="min-h-11 cursor-pointer border border-input px-4 py-1.5 text-start text-sm transition-colors hover:bg-secondary disabled:cursor-default disabled:opacity-60"
                  >
                    {t(topic.question)}
                  </button>
                )
              );
            })}
          </div>
          <form method="post" onSubmit={submit} className="flex border-t">
            <input
              value={draft}
              onChange={(event) => setDraft(event.target.value)}
              maxLength={300}
              autoComplete="off"
              aria-label={t({ fa: "پیام شما", en: "Your message" })}
              placeholder={t({ fa: "پرسش خود را بنویسید", en: "Write your question" })}
              className="h-14 min-w-0 flex-1 bg-transparent px-5 -outline-offset-2 placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!ready}
              aria-label={t({ fa: "ارسال پیام", en: "Send message" })}
              className="grid size-14 shrink-0 cursor-pointer place-items-center bg-primary text-primary-foreground transition-colors hover:bg-(--charcoal)"
            >
              <SendHorizontal className="size-5 rtl:rotate-180" strokeWidth={1.5} />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
