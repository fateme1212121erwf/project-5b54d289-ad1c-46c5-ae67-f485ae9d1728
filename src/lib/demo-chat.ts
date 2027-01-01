import type { Text } from "@/data/types";
import { fold } from "./search";

/** Predefined, local conversation: no service and no AI model is involved. */
export type ChatTopic = {
  id: string;
  question: Text;
  answer: Text;
  /** Words that lead a typed message here, written as `fold` returns them. */
  words: string[];
  /** Topics offered next. */
  next: string[];
  /** Section the answer points to. */
  link?: { target: string; name: Text };
};

export const chatTopics: ChatTopic[] = [
  {
    id: "style",
    question: { fa: "کدام سبک به من می‌آید؟", en: "Which style suits me?" },
    answer: {
      fa: "از مراسم و لباس شروع کنید: برای نور روز، میکاپ طبیعی و برای شب، چشم‌های مشخص‌تر معمولاً بهتر دیده می‌شود. سبک‌یاب با چهار پرسش یک پیشنهاد مشخص می‌دهد.",
      en: "Start with the occasion and the outfit. Natural makeup usually reads best in daylight, and more defined eyes in the evening. The style finder gives you one suggestion in four questions.",
    },
    words: ["سبک", "استایل", "میاد", "می اید", "مدل", "style", "look", "suit"],
    next: ["bridal", "engagement", "trial"],
    link: { target: "finder", name: { fa: "رفتن به سبک‌یاب", en: "Open the style finder" } },
  },
  {
    id: "bridal",
    question: { fa: "پکیج‌های عروس چه تفاوتی دارند؟", en: "How do the bridal packages differ?" },
    answer: {
      fa: "«امضا» میکاپ، شینیون و مشاوره سبک دارد. «ظرافت» تست کامل، آماده‌سازی پوست و مانیکور را اضافه می‌کند و «ممتاز» دو جلسه تست، خدمات نامزدی و برنامه مراقبت را هم در بر می‌گیرد.",
      en: "Signature covers makeup, hair and a style consultation. Elegance adds a full trial, skin preparation and a manicure. Privilege also includes two trials, engagement styling and a care plan.",
    },
    words: ["عروس", "پکیج", "عروسی", "bridal", "bride", "wedding", "package"],
    next: ["price", "trial", "prepare"],
    link: { target: "packages", name: { fa: "دیدن پکیج‌ها", en: "See the packages" } },
  },
  {
    id: "engagement",
    question: {
      fa: "برای نامزدی چه پیشنهادی دارید؟",
      en: "What do you suggest for an engagement?",
    },
    answer: {
      fa: "میکاپی ملایم و گرم با موی نیمه‌باز یا بافت آزاد. سبک «رمانتیک» نقطه شروع خوبی است.",
      en: "Soft, warm makeup with half-up hair or a loose braid. The Romantic look is a good place to start.",
    },
    words: ["نامزدی", "عقد", "engagement", "civil", "ceremony"],
    next: ["price", "trial", "style"],
    link: { target: "looks", name: { fa: "دیدن سبک‌ها", en: "See the looks" } },
  },
  {
    id: "price",
    question: { fa: "قیمت‌ها چطور است؟", en: "What are the prices?" },
    answer: {
      fa: "همه قیمت‌های این سایت نمایشی‌اند و کنار هر خدمت نوشته شده‌اند. پکیج‌ها از ۲۸٬۰۰۰٬۰۰۰ تومان نمایشی شروع می‌شوند.",
      en: "Every price on this site is a demo price, shown beside each service. Packages start at a demo price of 28,000,000 toman.",
    },
    words: ["قیمت", "هزینه", "چند", "تومان", "price", "cost", "how much"],
    next: ["bridal", "booking", "trial"],
    link: { target: "services", name: { fa: "دیدن خدمات", en: "See the services" } },
  },
  {
    id: "trial",
    question: { fa: "تست میکاپ لازم است؟", en: "Do I need a makeup trial?" },
    answer: {
      fa: "پیشنهاد می‌شود. در تست، میکاپ را در نورهای مختلف می‌بینید و پیش از روز مراسم اصلاحش می‌کنید؛ سه تا چهار هفته قبل زمان خوبی است.",
      en: "It is recommended. A trial lets you see the makeup in different light and adjust it before the day. Three to four weeks ahead is a good time.",
    },
    words: ["تست", "امتحان", "trial", "test"],
    next: ["prepare", "bridal", "booking"],
  },
  {
    id: "prepare",
    question: { fa: "از کی آماده شوم؟", en: "When should I start preparing?" },
    answer: {
      fa: "حدود سه ماه پیش از مراسم با مشاوره شروع کنید، بعد پوست، مدل مو و تست. راهنمای آمادگی هر مرحله را نشان می‌دهد.",
      en: "Begin with a consultation about three months ahead, then skin, hairstyle and trial. The preparation guide shows each stage.",
    },
    words: ["اماده", "پوست", "زمان", "کی ", "prepare", "skin", "when", "start"],
    next: ["trial", "bridal", "booking"],
    link: { target: "experience", name: { fa: "دیدن راهنما", en: "See the guide" } },
  },
  {
    id: "booking",
    question: { fa: "چطور مشاوره بگیرم؟", en: "How do I ask for a consultation?" },
    answer: {
      fa: "فرم مشاوره را ببینید. چون این سایت نمایشی است، چیزی ارسال نمی‌شود و نوبتی ثبت نخواهد شد.",
      en: "Take a look at the consultation form. Because this site is a demonstration, nothing is sent and no appointment is made.",
    },
    words: ["مشاوره", "رزرو", "نوبت", "وقت", "تماس", "book", "appointment", "consult", "contact"],
    next: ["style", "price", "bridal"],
    link: { target: "contact", name: { fa: "رفتن به فرم", en: "Go to the form" } },
  },
];

export const welcome: Text = {
  fa: "سلام، به النا خوش آمدید. درباره سبک، عروس، نامزدی، قیمت‌ها یا زمان آماده‌شدن بپرسید.",
  en: "Hello, and welcome to ELENA. Ask about style, bridal, engagements, prices or when to begin preparing.",
};

export const fallback: Text = {
  fa: "این گفتگو نمایشی است و فقط پاسخ‌های آماده دارد. یکی از پرسش‌های زیر را انتخاب کنید.",
  en: "This is a demonstration with prepared answers only. Please choose one of the questions below.",
};

export const openingTopics = ["style", "bridal", "engagement", "price"];

export const topicById = (id: string) => chatTopics.find((topic) => topic.id === id);

/** The topic whose words appear most in the message, if any. */
export function matchTopic(message: string): ChatTopic | undefined {
  const text = `${fold(message)} `;
  let best: { topic: ChatTopic; hits: number } | undefined;
  for (const topic of chatTopics) {
    const hits = topic.words.filter((word) => text.includes(word)).length;
    if (hits > (best?.hits ?? 0)) best = { topic, hits };
  }
  return best?.topic;
}
