import type { LookId } from "@/data/editorial";
import type { Text } from "@/data/types";

/** Points an answer gives to each look. */
type Points = Partial<Record<LookId, number>>;
export type FinderQuestion = {
  id: string;
  title: Text;
  options: { id: string; name: Text; points: Points }[];
};

/** The last question counts most, so the visitor's own words settle a close result. */
export const finderQuestions: FinderQuestion[] = [
  {
    id: "event",
    title: { fa: "برای چه مراسمی آماده می‌شوید؟", en: "What are you getting ready for?" },
    options: [
      {
        id: "wedding",
        name: { fa: "عروسی", en: "Wedding" },
        points: { natural: 2, classic: 2, romantic: 1 },
      },
      {
        id: "engagement",
        name: { fa: "نامزدی یا عقد", en: "Engagement or civil ceremony" },
        points: { romantic: 2, natural: 1, "soft-glam": 1 },
      },
      {
        id: "evening",
        name: { fa: "مهمانی شب", en: "Evening event" },
        points: { evening: 3, "soft-glam": 2 },
      },
      {
        id: "day",
        name: { fa: "مناسبت روز یا عکاسی", en: "Daytime event or portraits" },
        points: { minimal: 2, natural: 1 },
      },
    ],
  },
  {
    id: "makeup",
    title: { fa: "چه میکاپی به شما نزدیک‌تر است؟", en: "Which makeup feels closest to you?" },
    options: [
      {
        id: "bare",
        name: { fa: "تقریباً نامرئی", en: "Almost invisible" },
        points: { minimal: 2, natural: 2 },
      },
      {
        id: "soft",
        name: { fa: "ملایم و گرم", en: "Soft and warm" },
        points: { romantic: 2, natural: 1, "soft-glam": 1 },
      },
      {
        id: "defined",
        name: { fa: "چشم‌های مشخص", en: "Defined eyes" },
        points: { evening: 2, "soft-glam": 2, classic: 1 },
      },
    ],
  },
  {
    id: "hair",
    title: { fa: "موهایتان را چطور تصور می‌کنید؟", en: "How do you picture your hair?" },
    options: [
      {
        id: "up",
        name: { fa: "جمع و مرتب", en: "Up and composed" },
        points: { classic: 2, evening: 1 },
      },
      {
        id: "waves",
        name: { fa: "باز با موج", en: "Down in waves" },
        points: { "soft-glam": 2, natural: 1 },
      },
      {
        id: "braid",
        name: { fa: "بافته یا نیمه‌باز", en: "Braided or half-up" },
        points: { romantic: 2, natural: 1 },
      },
      { id: "sleek", name: { fa: "صاف و ساده", en: "Sleek and simple" }, points: { minimal: 2 } },
    ],
  },
  {
    id: "mood",
    title: {
      fa: "دوست دارید در یک کلمه چطور باشید؟",
      en: "In one word, how would you like to look?",
    },
    options: [
      { id: "myself", name: { fa: "خودم", en: "Myself" }, points: { natural: 4 } },
      { id: "timeless", name: { fa: "ماندگار", en: "Timeless" }, points: { classic: 4 } },
      { id: "dreamy", name: { fa: "رویایی", en: "Dreamy" }, points: { romantic: 4 } },
      {
        id: "radiant",
        name: { fa: "درخشان", en: "Radiant" },
        points: { "soft-glam": 3, evening: 3 },
      },
      { id: "quiet", name: { fa: "بی‌ادعا", en: "Understated" }, points: { minimal: 4 } },
    ],
  },
];

/** The look with the most points; a tie goes to the one the later answers favor. */
export function recommendLook(answers: Record<string, string>): LookId {
  const totals = new Map<LookId, number>();
  for (const [order, question] of finderQuestions.entries()) {
    const points = question.options.find((o) => o.id === answers[question.id])?.points ?? {};
    for (const [look, value] of Object.entries(points)) {
      const id = look as LookId;
      totals.set(id, (totals.get(id) ?? 0) + value + order * 0.01);
    }
  }
  const best = [...totals].sort((a, b) => b[1] - a[1])[0];
  return best?.[0] ?? "natural";
}
