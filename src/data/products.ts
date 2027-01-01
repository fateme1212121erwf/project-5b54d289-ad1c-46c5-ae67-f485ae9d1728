import { picture, type Picture } from "./images";
import type { Category, Text } from "./types";

export const productCategories: Category[] = [
  { id: "hair", name: { fa: "مراقبت مو", en: "Haircare" } },
  { id: "skin", name: { fa: "مراقبت پوست", en: "Skincare" } },
  { id: "makeup", name: { fa: "آرایشی", en: "Makeup" } },
  { id: "nails", name: { fa: "مراقبت ناخن", en: "Nail care" } },
  { id: "accessories", name: { fa: "اکسسوری زیبایی", en: "Beauty accessories" } },
];

export type Product = {
  id: string;
  category: string;
  name: Text;
  description: Text;
  picture: Picture;
  /** Demo price in toman. */
  price: number;
};

export const products: Product[] = [
  {
    id: "satin-lipstick",
    category: "makeup",
    name: { fa: "رژ لب ساتن بژ", en: "Satin lipstick, beige" },
    description: {
      fa: "بژ گرم با پایانی نرم؛ برای روز و شب.",
      en: "A warm beige with a soft finish, for day and evening.",
    },
    picture: picture(
      "prd-lipstick",
      "4:5",
      "رژ لب باز با بدنه عاجی",
      "Open lipstick in an ivory case",
    ),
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
    picture: picture(
      "prd-hair-oil",
      "4:5",
      "شیشه قطره‌چکانی روغن مو",
      "Dropper bottle of hair oil",
    ),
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
    picture: picture("prd-serum", "4:5", "شیشه باریک سرم", "Slim serum bottle"),
    price: 1_680_000,
  },
  {
    id: "mocha-polish",
    category: "nails",
    name: { fa: "لاک موکای النا", en: "Elena mocha polish" },
    description: {
      fa: "بژ موکای براق در دو لایه.",
      en: "Glossy mocha beige in two coats.",
    },
    picture: picture("prd-polish", "4:5", "شیشه لاک بژ موکا", "Bottle of mocha-beige polish"),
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
    picture: picture(
      "prd-hair-mask",
      "4:5",
      "ظرف ماسک مو کنار شانه چوبی",
      "Jar of hair mask with a wooden comb",
    ),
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
    picture: picture(
      "prd-highlighter",
      "4:5",
      "هایلایتر باز کنار قلم‌مو",
      "Open highlighter compact with a brush",
    ),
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
    picture: picture("prd-cream", "4:5", "ظرف باز کرم شب", "Open jar of night cream"),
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
    picture: picture(
      "prd-cuticle",
      "4:5",
      "شیشه روغن کوتیکول کنار شکوفه خشک",
      "Cuticle oil beside a dried blossom",
    ),
    price: 560_000,
  },
  {
    id: "brush-set",
    category: "accessories",
    name: { fa: "ست قلم‌موی آتلیه", en: "Atelier brush set" },
    description: {
      fa: "پنج قلم‌موی نرم با دسته چوبی روشن.",
      en: "Five soft brushes with pale wooden handles.",
    },
    picture: picture(
      "prd-brushes",
      "4:5",
      "پنج قلم‌مو در ظرف سرامیکی",
      "Five brushes in a ceramic cup",
    ),
    price: 2_150_000,
  },
  {
    id: "pearl-comb",
    category: "accessories",
    name: { fa: "شانه مروارید", en: "Pearl hair comb" },
    description: {
      fa: "شانه‌ای ظریف برای شینیون عروس و نامزدی.",
      en: "A fine comb for bridal and engagement updos.",
    },
    picture: picture("prd-pearl-comb", "4:5", "شانه مروارید روی ابریشم", "Pearl comb on silk"),
    price: 1_850_000,
  },
];
