import type { Text } from "./types";

export type BridalService = { id: string; name: Text; description: Text };

export const bridalServices: BridalService[] = [
  {
    id: "bridal-makeup",
    name: { fa: "میکاپ عروس", en: "Bridal makeup" },
    description: {
      fa: "هماهنگ با چهره، لباس و نور مراسم؛ طراحی‌شده برای ماندن تا آخر شب.",
      en: "Tuned to your face, your gown and the light of the venue, and made to last the evening.",
    },
  },
  {
    id: "bridal-hair",
    name: { fa: "شینیون و موی عروس", en: "Bridal hairstyling" },
    description: {
      fa: "از شینیون کلاسیک تا موج‌های رها، متناسب با تور و تاج شما.",
      en: "From a classic chignon to loose waves, shaped around your veil and headpiece.",
    },
  },
  {
    id: "engagement-makeup",
    name: { fa: "میکاپ نامزدی", en: "Engagement makeup" },
    description: {
      fa: "درخششی ملایم‌تر و نزدیک‌تر به چهره هر روز شما.",
      en: "A softer glow, closer to the face you wear every day.",
    },
  },
  {
    id: "engagement-hair",
    name: { fa: "موی نامزدی", en: "Engagement hairstyling" },
    description: {
      fa: "حالت‌دهی سبک و طبیعی که با لباس شما کامل می‌شود.",
      en: "Light, natural styling that completes your outfit.",
    },
  },
  {
    id: "civil-ceremony",
    name: { fa: "استایل مراسم عقد", en: "Civil ceremony styling" },
    description: {
      fa: "مو و میکاپ متعادل برای نور روز و عکس‌های نزدیک.",
      en: "Balanced hair and makeup for daylight and close photographs.",
    },
  },
  {
    id: "bridal-trial",
    name: { fa: "مشاوره و تست عروس", en: "Bridal trial consultation" },
    description: {
      fa: "یک جلسه آرام برای دیدن، تغییردادن و رسیدن به تصویر نهایی.",
      en: "An unhurried session to see the look, adjust it and settle on the final one.",
    },
  },
];

export type BridalPackage = {
  id: string;
  name: Text;
  summary: Text;
  includes: Text[];
  /** Demo price in toman. */
  price: number;
};

export const bridalPackages: BridalPackage[] = [
  {
    id: "mahtab",
    name: { fa: "مهتاب", en: "Mahtab" },
    summary: { fa: "برای نامزدی و مراسم عقد", en: "For engagements and civil ceremonies" },
    includes: [
      { fa: "میکاپ نامزدی یا عقد", en: "Engagement or ceremony makeup" },
      { fa: "حالت‌دهی مو", en: "Hairstyling" },
      { fa: "گفت‌وگوی انتخاب سبک", en: "Style conversation" },
    ],
    price: 18_000_000,
  },
  {
    id: "elena",
    name: { fa: "النا", en: "Elena" },
    summary: { fa: "آماده‌سازی کامل روز عروسی", en: "Complete wedding-day preparation" },
    includes: [
      { fa: "میکاپ و شینیون عروس", en: "Bridal makeup and hairstyling" },
      { fa: "یک جلسه تست کامل", en: "One full trial session" },
      { fa: "آماده‌سازی پوست پیش از مراسم", en: "Skin preparation before the day" },
      { fa: "مانیکور عروس", en: "Bridal manicure" },
    ],
    price: 46_000_000,
  },
  {
    id: "golestan",
    name: { fa: "گلستان", en: "Golestan" },
    summary: { fa: "از نامزدی تا روز عروسی", en: "From engagement to wedding day" },
    includes: [
      { fa: "میکاپ و موی نامزدی", en: "Engagement hair and makeup" },
      { fa: "میکاپ و شینیون عروس", en: "Bridal makeup and hairstyling" },
      { fa: "دو جلسه تست", en: "Two trial sessions" },
      { fa: "برنامه مراقبت پوست و مو", en: "Skin and hair care plan" },
    ],
    price: 72_000_000,
  },
];
