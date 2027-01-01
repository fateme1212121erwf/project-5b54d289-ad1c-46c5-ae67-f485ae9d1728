import { picture, type Picture } from "./images";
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
  picture: Picture;
  /** Demo price in toman. */
  price: number;
};

export const bridalPackages: BridalPackage[] = [
  {
    id: "signature",
    name: { fa: "امضا", en: "Bridal Signature" },
    summary: {
      fa: "هر آنچه روز عروسی لازم دارد، بی‌پیرایه و دقیق.",
      en: "Everything the wedding day needs, pared back and precise.",
    },
    includes: [
      { fa: "میکاپ عروس", en: "Bridal makeup" },
      { fa: "شینیون یا حالت‌دهی مو", en: "Updo or hairstyling" },
      { fa: "گفتگوی انتخاب سبک", en: "Style consultation" },
    ],
    picture: picture(
      "pkg-signature",
      "4:5",
      "عروس با لباس ساده یقه‌بلند و دسته‌گل کرم",
      "Bride in a plain high-necked gown with a cream bouquet",
    ),
    price: 28_000_000,
  },
  {
    id: "elegance",
    name: { fa: "ظرافت", en: "Bridal Elegance" },
    summary: {
      fa: "آماده‌سازی کامل، از پوست تا آخرین سنجاق.",
      en: "Complete preparation, from skin to the final pin.",
    },
    includes: [
      { fa: "میکاپ و شینیون عروس", en: "Bridal makeup and hairstyling" },
      { fa: "یک جلسه تست کامل", en: "One full trial session" },
      { fa: "آماده‌سازی پوست پیش از مراسم", en: "Skin preparation before the day" },
      { fa: "مانیکور عروس", en: "Bridal manicure" },
    ],
    picture: picture(
      "pkg-elegance",
      "4:5",
      "عروس نشسته با لباس ساتن دکمه‌دار و تور بلند",
      "Seated bride in a buttoned satin gown and long veil",
    ),
    price: 46_000_000,
  },
  {
    id: "privilege",
    name: { fa: "ممتاز", en: "Bridal Privilege" },
    summary: {
      fa: "همراهی از نامزدی تا روز عروسی.",
      en: "Beside you from the engagement to the wedding day.",
    },
    includes: [
      { fa: "میکاپ و موی نامزدی", en: "Engagement hair and makeup" },
      { fa: "میکاپ و شینیون عروس", en: "Bridal makeup and hairstyling" },
      { fa: "دو جلسه تست", en: "Two trial sessions" },
      { fa: "برنامه مراقبت پوست و مو", en: "Skin and hair care plan" },
      { fa: "مانیکور عروس", en: "Bridal manicure" },
    ],
    picture: picture(
      "pkg-privilege",
      "4:5",
      "عروس با دنباله بلند روی پله‌های سنگی",
      "Bride with a sweeping train on stone stairs",
    ),
    price: 72_000_000,
  },
];
