import type { Category, Text } from "./types";
import type { Picture } from "./images";
import makeup from "@/assets/img/svc-makeup.jpg";
import styling from "@/assets/img/svc-styling.jpg";
import color from "@/assets/img/svc-color.jpg";
import cut from "@/assets/img/svc-cut.jpg";
import treatment from "@/assets/img/svc-treatment.jpg";
import facial from "@/assets/img/svc-facial.jpg";
import brows from "@/assets/img/svc-brows.jpg";
import nails from "@/assets/img/svc-nails.jpg";

export type ServiceCategory = Category & { picture: Picture };

const size = { width: 1152, height: 1440 };

export const serviceCategories: ServiceCategory[] = [
  {
    id: "makeup",
    name: { fa: "میکاپ", en: "Makeup" },
    picture: {
      ...size,
      src: makeup,
      alt: { fa: "زنی با سایه برنزی و چشمان بسته", en: "Woman with bronze eyelids, eyes closed" },
    },
  },
  {
    id: "styling",
    name: { fa: "حالت‌دهی مو", en: "Hair styling" },
    picture: {
      ...size,
      src: styling,
      alt: { fa: "موهای تیره با موج‌های هالیوودی", en: "Dark hair in glossy Hollywood waves" },
    },
  },
  {
    id: "color",
    name: { fa: "رنگ مو", en: "Hair coloring" },
    picture: {
      ...size,
      src: color,
      alt: { fa: "بالیاژ کاراملی روی موی قهوه‌ای بلند", en: "Caramel balayage on long brown hair" },
    },
  },
  {
    id: "cut",
    name: { fa: "کوتاهی مو", en: "Haircut" },
    picture: {
      ...size,
      src: cut,
      alt: { fa: "کوتاهی دقیق مو تا خط فک", en: "Precise bob cut at the jawline" },
    },
  },
  {
    id: "treatment",
    name: { fa: "درمان و احیای مو", en: "Hair treatments" },
    picture: {
      ...size,
      src: treatment,
      alt: {
        fa: "ماساژ ماسک مو کنار روشویی سنگی",
        en: "Hair mask being smoothed in at a stone basin",
      },
    },
  },
  {
    id: "facial",
    name: { fa: "مراقبت صورت", en: "Facial care" },
    picture: {
      ...size,
      src: facial,
      alt: { fa: "ماساژ آرام صورت با روغن", en: "Gentle facial massage with oil" },
    },
  },
  {
    id: "brows",
    name: { fa: "ابرو و مژه", en: "Brows and lashes" },
    picture: {
      ...size,
      src: brows,
      alt: {
        fa: "شانه‌زدن ابروی طبیعی با برس ریز",
        en: "Natural brow being combed with a small brush",
      },
    },
  },
  {
    id: "nails",
    name: { fa: "مراقبت ناخن", en: "Nail care" },
    picture: {
      ...size,
      src: nails,
      alt: { fa: "دست‌هایی با لاک زرشکی براق", en: "Hands with glossy burgundy nails" },
    },
  },
];

export type Service = {
  id: string;
  category: string;
  name: Text;
  description: Text;
  minutes: number;
  /** Demo starting price in toman. */
  price: number;
};

export const services: Service[] = [
  {
    id: "evening-makeup",
    category: "makeup",
    name: { fa: "میکاپ شب", en: "Evening makeup" },
    description: {
      fa: "تمرکز روی چشم‌ها یا لب‌ها، با پوستی که هنوز شبیه پوست است.",
      en: "Emphasis on eyes or lips, with skin that still looks like skin.",
    },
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
    minutes: 70,
    price: 1_500_000,
  },
];
