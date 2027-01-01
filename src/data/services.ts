import { picture, type Picture } from "./images";
import type { Category, Text } from "./types";

export const serviceCategories: Category[] = [
  { id: "bridal", name: { fa: "میکاپ عروس", en: "Bridal makeup" } },
  { id: "makeup", name: { fa: "میکاپ حرفه‌ای", en: "Professional makeup" } },
  { id: "styling", name: { fa: "حالت‌دهی مو", en: "Hairstyling" } },
  { id: "color", name: { fa: "رنگ مو", en: "Hair coloring" } },
  { id: "cut", name: { fa: "کوتاهی مو", en: "Haircut" } },
  { id: "treatment", name: { fa: "درمان و احیای مو", en: "Hair treatments" } },
  { id: "facial", name: { fa: "مراقبت صورت", en: "Facial care" } },
  { id: "brows", name: { fa: "ابرو و مژه", en: "Eyebrows and eyelashes" } },
  { id: "nails", name: { fa: "مراقبت ناخن", en: "Nail care" } },
];

export type Service = {
  id: string;
  category: string;
  name: Text;
  description: Text;
  minutes: number;
  picture: Picture;
  /** Demo starting price in toman. */
  price: number;
};

export const services: Service[] = [
  {
    id: "wedding-day-makeup",
    category: "bridal",
    name: { fa: "میکاپ روز عروسی", en: "Wedding-day makeup" },
    description: {
      fa: "هماهنگ با لباس، تور و نور مراسم؛ برای ماندن تا آخر شب.",
      en: "Tuned to your gown, veil and venue light, and made to last the evening.",
    },
    picture: picture(
      "svc-bridal-makeup",
      "4:5",
      "عروس در حال میکاپ با قلم‌مو",
      "Bride having powder brushed on",
    ),
    minutes: 150,
    price: 16_000_000,
  },
  {
    id: "bridal-makeup-trial",
    category: "bridal",
    name: { fa: "تست میکاپ عروس", en: "Bridal makeup trial" },
    description: {
      fa: "یک جلسه آرام برای دیدن و تغییردادن میکاپ پیش از روز مراسم.",
      en: "An unhurried session to see and adjust the look before the day.",
    },
    picture: picture(
      "svc-bridal-trial",
      "4:5",
      "زنی که در آینه دستی میکاپش را می‌بیند",
      "Woman checking her makeup in a hand mirror",
    ),
    minutes: 120,
    price: 5_200_000,
  },
  {
    id: "evening-makeup",
    category: "makeup",
    name: { fa: "میکاپ شب", en: "Evening makeup" },
    description: {
      fa: "تمرکز روی چشم‌ها یا لب‌ها، با پوستی که هنوز شبیه پوست است.",
      en: "Emphasis on eyes or lips, with skin that still looks like skin.",
    },
    picture: picture(
      "svc-evening-makeup",
      "4:5",
      "زنی با سایه دودی خاکی و بلوز ساتن",
      "Woman with taupe smoky eyes and a satin blouse",
    ),
    minutes: 90,
    price: 4_200_000,
  },
  {
    id: "soft-makeup",
    category: "makeup",
    name: { fa: "میکاپ ملایم روز", en: "Soft day makeup" },
    description: {
      fa: "پوششی سبک برای مهمانی‌های روز، عکاسی و جلسات مهم.",
      en: "Light coverage for daytime gatherings, portraits and important meetings.",
    },
    picture: picture(
      "svc-soft-makeup",
      "4:5",
      "زنی با میکاپ شفاف در نور پنجره",
      "Woman with dewy makeup in window light",
    ),
    minutes: 60,
    price: 2_800_000,
  },
  {
    id: "blow-dry",
    category: "styling",
    name: { fa: "براشینگ و موج‌دهی", en: "Blow-dry and waves" },
    description: {
      fa: "حجم طبیعی یا موج‌های براق، متناسب با جنس موی شما.",
      en: "Natural volume or polished waves, chosen for your hair type.",
    },
    picture: picture(
      "svc-blow-dry",
      "4:5",
      "براشینگ موهای موج‌دار بلند",
      "Long waves being blow-dried",
    ),
    minutes: 60,
    price: 1_600_000,
  },
  {
    id: "evening-updo",
    category: "styling",
    name: { fa: "شینیون مهمانی", en: "Evening updo" },
    description: {
      fa: "شینیون ساده یا بافته‌شده که تا پایان شب مرتب می‌ماند.",
      en: "A clean or braided updo that stays composed all evening.",
    },
    picture: picture(
      "svc-evening-updo",
      "4:5",
      "شینیون پیچیده با سنجاق مروارید",
      "Twisted chignon with pearl pins",
    ),
    minutes: 90,
    price: 3_400_000,
  },
  {
    id: "balayage",
    category: "color",
    name: { fa: "بالیاژ", en: "Balayage" },
    description: {
      fa: "روشنی تدریجی و دست‌ساز، بدون خط رشد مشخص.",
      en: "Hand-painted, gradual lightness without a hard regrowth line.",
    },
    picture: picture(
      "svc-balayage",
      "4:5",
      "بالیاژ عسلی روی موی بلند",
      "Honey balayage on long hair",
    ),
    minutes: 240,
    price: 9_800_000,
  },
  {
    id: "root-color",
    category: "color",
    name: { fa: "رنگ ریشه", en: "Root color" },
    description: {
      fa: "یکدست‌کردن ریشه با رنگ موجود مو.",
      en: "Roots blended evenly into your existing color.",
    },
    picture: picture(
      "svc-root-color",
      "4:5",
      "گذاشتن رنگ روی ریشه مو",
      "Color being applied to the roots",
    ),
    minutes: 120,
    price: 3_200_000,
  },
  {
    id: "signature-cut",
    category: "cut",
    name: { fa: "کوتاهی اختصاصی", en: "Signature cut" },
    description: {
      fa: "گفت‌وگو، کوتاهی و حالت‌دهی بر اساس فرم صورت و عادت‌های روزانه.",
      en: "Conversation, cut and finish, based on face shape and daily habits.",
    },
    picture: picture("svc-signature-cut", "4:5", "کوتاهی دقیق باب", "A precise bob being cut"),
    minutes: 75,
    price: 2_200_000,
  },
  {
    id: "fringe-trim",
    category: "cut",
    name: { fa: "مرتب‌کردن چتری و نوک مو", en: "Fringe and ends trim" },
    description: {
      fa: "یک اصلاح کوتاه برای حفظ فرم میان دو کوتاهی.",
      en: "A short tidy-up to keep the shape between cuts.",
    },
    picture: picture("svc-fringe-trim", "4:5", "مرتب‌کردن چتری با قیچی", "Fringe being trimmed"),
    minutes: 30,
    price: 900_000,
  },
  {
    id: "deep-repair",
    category: "treatment",
    name: { fa: "احیای عمیق مو", en: "Deep hair repair" },
    description: {
      fa: "ماسک، بخار ملایم و ماساژ برای موهای خشک یا رنگ‌شده.",
      en: "Mask, gentle steam and massage for dry or colored hair.",
    },
    picture: picture(
      "svc-deep-repair",
      "4:5",
      "ماسک مو کنار روشویی سنگی",
      "Hair mask at a stone basin",
    ),
    minutes: 90,
    price: 3_600_000,
  },
  {
    id: "scalp-ritual",
    category: "treatment",
    name: { fa: "آیین مراقبت کف سر", en: "Scalp ritual" },
    description: {
      fa: "پاک‌سازی و ماساژ آرام کف سر، پیش از هر حالت‌دهی.",
      en: "A calm scalp cleanse and massage, before any styling.",
    },
    picture: picture("svc-scalp-ritual", "4:5", "ماساژ آرام کف سر", "Gentle scalp massage"),
    minutes: 45,
    price: 1_900_000,
  },
  {
    id: "glow-facial",
    category: "facial",
    name: { fa: "فیشیال شفافیت", en: "Glow facial" },
    description: {
      fa: "پاک‌سازی، ماسک و ماساژ صورت برای پوستی آرام و شاداب.",
      en: "Cleanse, mask and facial massage for calm, fresh-looking skin.",
    },
    picture: picture(
      "svc-glow-facial",
      "4:5",
      "ماساژ کرم روی صورت",
      "Cream massaged onto the face",
    ),
    minutes: 75,
    price: 3_100_000,
  },
  {
    id: "bridal-skin-prep",
    category: "facial",
    name: { fa: "آماده‌سازی پوست پیش از مراسم", en: "Pre-event skin prep" },
    description: {
      fa: "آب‌رسانی ملایم تا میکاپ یکنواخت‌تر روی پوست بنشیند.",
      en: "Gentle hydration so makeup sits more evenly.",
    },
    picture: picture(
      "svc-skin-prep",
      "4:5",
      "زنی در حال زدن سرم به گونه",
      "Woman pressing serum onto her cheek",
    ),
    minutes: 60,
    price: 2_600_000,
  },
  {
    id: "brow-shaping",
    category: "brows",
    name: { fa: "فرم‌دهی ابرو", en: "Brow shaping" },
    description: {
      fa: "اصلاح با حفظ پُری و خط طبیعی ابرو.",
      en: "Shaping that keeps the brow's fullness and natural line.",
    },
    picture: picture(
      "svc-brow-shaping",
      "4:5",
      "شانه‌زدن ابروی طبیعی",
      "Natural brow being combed",
    ),
    minutes: 30,
    price: 800_000,
  },
  {
    id: "lash-lift",
    category: "brows",
    name: { fa: "لیفت مژه", en: "Lash lift" },
    description: {
      fa: "حالت‌دادن به مژه‌های خودتان، بدون اکستنشن.",
      en: "A lift for your own lashes, without extensions.",
    },
    picture: picture(
      "svc-lash-lift",
      "4:5",
      "نمای نزدیک مژه‌های طبیعی",
      "Close view of natural lashes",
    ),
    minutes: 60,
    price: 1_700_000,
  },
  {
    id: "manicure",
    category: "nails",
    name: { fa: "مانیکور کلاسیک", en: "Classic manicure" },
    description: {
      fa: "فرم‌دهی، مراقبت کوتیکول و لاک انتخابی شما.",
      en: "Shaping, cuticle care and a polish of your choice.",
    },
    picture: picture(
      "svc-manicure",
      "4:5",
      "دست‌هایی با لاک بژ شفاف",
      "Hands with sheer nude polish",
    ),
    minutes: 50,
    price: 1_100_000,
  },
  {
    id: "gel-polish",
    category: "nails",
    name: { fa: "لاک ژل", en: "Gel polish" },
    description: {
      fa: "رنگ براق و یکدست برای ماندگاری بیشتر.",
      en: "Glossy, even color with a longer wear.",
    },
    picture: picture("svc-gel-polish", "4:5", "زدن لاک ژل موکا", "Mocha gel polish being applied"),
    minutes: 70,
    price: 1_500_000,
  },
];
