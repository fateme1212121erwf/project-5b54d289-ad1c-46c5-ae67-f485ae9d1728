import type { Category, Text } from "./types";
import hairOil from "@/assets/img/prd-hair-oil.jpg";
import hairMask from "@/assets/img/prd-hair-mask.jpg";
import serum from "@/assets/img/prd-serum.jpg";
import cream from "@/assets/img/prd-cream.jpg";
import lipstick from "@/assets/img/prd-lipstick.jpg";
import highlighter from "@/assets/img/prd-highlighter.jpg";
import polish from "@/assets/img/prd-polish.jpg";
import cuticle from "@/assets/img/prd-cuticle.jpg";

export const productCategories: Category[] = [
  { id: "hair", name: { fa: "مراقبت مو", en: "Haircare" } },
  { id: "skin", name: { fa: "مراقبت پوست", en: "Skincare" } },
  { id: "makeup", name: { fa: "آرایشی", en: "Makeup" } },
  { id: "nails", name: { fa: "مراقبت ناخن", en: "Nail care" } },
];

export type Product = {
  id: string;
  category: string;
  name: Text;
  description: Text;
  image: string;
  /** Demo price in toman. */
  price: number;
};

export const products: Product[] = [
  {
    id: "satin-lipstick",
    category: "makeup",
    name: { fa: "رژ لب ساتن زرشکی", en: "Satin lipstick, burgundy" },
    description: {
      fa: "رنگی عمیق با پایانی نرم؛ امضای آرایش‌های شب.",
      en: "A deep shade with a soft finish, made for evening looks.",
    },
    image: lipstick,
    price: 980_000,
  },
  {
    id: "silk-hair-oil",
    category: "hair",
    name: { fa: "روغن موی ابریشم", en: "Silk hair oil" },
    description: {
      fa: "چند قطره برای درخشش ساقه و نوک مو.",
      en: "A few drops for shine through lengths and ends.",
    },
    image: hairOil,
    price: 1_250_000,
  },
  {
    id: "dew-serum",
    category: "skin",
    name: { fa: "سرم شبنم", en: "Dew serum" },
    description: {
      fa: "بافت سبک و آب‌رسان برای زیر میکاپ.",
      en: "A light, hydrating texture to wear under makeup.",
    },
    image: serum,
    price: 1_680_000,
  },
  {
    id: "burgundy-polish",
    category: "nails",
    name: { fa: "لاک زرشکی النا", en: "Elena burgundy polish" },
    description: {
      fa: "زرشکی تیره و براق در دو لایه.",
      en: "Dark, glossy burgundy in two coats.",
    },
    image: polish,
    price: 420_000,
  },
  {
    id: "velvet-mask",
    category: "hair",
    name: { fa: "ماسک موی مخمل", en: "Velvet hair mask" },
    description: {
      fa: "ماسک غلیظ هفتگی برای موهای خشک.",
      en: "A rich weekly mask for dry hair.",
    },
    image: hairMask,
    price: 1_120_000,
  },
  {
    id: "champagne-highlighter",
    category: "makeup",
    name: { fa: "هایلایتر شامپاینی", en: "Champagne highlighter" },
    description: {
      fa: "درخششی ریز و گرم برای گونه‌ها و پلک.",
      en: "Fine, warm light for cheekbones and lids.",
    },
    image: highlighter,
    price: 1_390_000,
  },
  {
    id: "night-cream",
    category: "skin",
    name: { fa: "کرم شب آرام", en: "Calm night cream" },
    description: {
      fa: "کرمی نرم برای پایان روزهای طولانی.",
      en: "A soft cream for the end of long days.",
    },
    image: cream,
    price: 1_540_000,
  },
  {
    id: "cuticle-oil",
    category: "nails",
    name: { fa: "روغن کوتیکول شکوفه", en: "Blossom cuticle oil" },
    description: {
      fa: "مراقبت روزانه برای دور ناخن.",
      en: "Daily care for the skin around your nails.",
    },
    image: cuticle,
    price: 560_000,
  },
];
