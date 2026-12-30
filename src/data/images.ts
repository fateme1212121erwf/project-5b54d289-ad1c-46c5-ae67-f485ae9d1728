import type { Text } from "./types";
import heroPointer from "@/assets/elena-hero-portrait.jpg.asset.json";

import bridalMain from "@/assets/img/bridal-main.jpg";
import engagement from "@/assets/img/engagement.jpg";
import salon from "@/assets/img/salon.jpg";
import ritual from "@/assets/img/ritual.jpg";
import storyVeil from "@/assets/img/story-veil.jpg";
import storyEye from "@/assets/img/story-eye.jpg";
import storyUpdo from "@/assets/img/story-updo.jpg";
import storyVanity from "@/assets/img/story-vanity.jpg";
import storyLips from "@/assets/img/story-lips.jpg";
import storyHands from "@/assets/img/story-hands.jpg";

/** `width`/`height` are the file's own pixels, so the browser can reserve space. */
export type Picture = { src: string; width: number; height: number; alt: Text };

/** The client's own approved portrait. Replace the file, not the composition. */
export const heroPortrait: Picture = {
  src: heroPointer.url,
  width: 736,
  height: 1104,
  alt: {
    fa: "پرتره زنی با میکاپ گلم، موهای بسته، گردن‌بند درخشان و لباس زرشکی",
    en: "Portrait of a woman in glamour makeup, sleek ponytail, crystal necklace and a burgundy gown",
  },
};

export const pictures = {
  bridalMain: {
    src: bridalMain,
    width: 1104,
    height: 1472,
    alt: {
      fa: "عروس از نیم‌رخ پشت، با شینیون کوتاه و تور بلند",
      en: "Bride seen from behind in soft profile, with a low chignon and long veil",
    },
  },
  engagement: {
    src: engagement,
    width: 1152,
    height: 1440,
    alt: {
      fa: "زنی با آرایش ملایم نامزدی و لباس ساتن زرشکی",
      en: "Woman in soft engagement makeup and a burgundy satin dress",
    },
  },
  salon: {
    src: salon,
    width: 1792,
    height: 1008,
    alt: {
      fa: "فضای آرام آتلیه با دیوارهای سبز تیره و آینه‌های روشن",
      en: "Quiet atelier interior with dark green walls and lit mirrors",
    },
  },
  ritual: {
    src: ritual,
    width: 1152,
    height: 1440,
    alt: {
      fa: "دست آرایشگر در حال کشیدن قلم‌مو روی پلک بسته",
      en: "An artist's hand drawing a fine brush across a closed eyelid",
    },
  },
} satisfies Record<string, Picture>;

export type Story = Picture & { id: string; title: Text };

export const stories: Story[] = [
  {
    id: "veil",
    src: storyVeil,
    width: 1024,
    height: 1536,
    title: { fa: "پشت تور", en: "Behind the veil" },
    alt: {
      fa: "نیم‌رخ عروس از پشت تور مرواریددوزی‌شده",
      en: "Bride in profile through a pearl-dotted veil",
    },
  },
  {
    id: "eye",
    src: storyEye,
    width: 1536,
    height: 1024,
    title: { fa: "سایه شامپاینی", en: "Champagne light" },
    alt: {
      fa: "نمای نزدیک چشم بسته با سایه شامپاینی",
      en: "Close-up of a closed eye with champagne shimmer",
    },
  },
  {
    id: "updo",
    src: storyUpdo,
    width: 1104,
    height: 1472,
    title: { fa: "بافت و شکوفه", en: "Braid and blossom" },
    alt: {
      fa: "شینیون بافته‌شده با گل‌های ریز عاجی",
      en: "Braided updo with small ivory flowers",
    },
  },
  {
    id: "vanity",
    src: storyVanity,
    width: 1024,
    height: 1024,
    title: { fa: "پیش از مراسم", en: "Before the ceremony" },
    alt: {
      fa: "آینه دستی، سنجاق مروارید و روبان زرشکی روی سنگ سبز",
      en: "Hand mirror, pearl pins and burgundy ribbon on green marble",
    },
  },
  {
    id: "lips",
    src: storyLips,
    width: 1152,
    height: 1440,
    title: { fa: "زرشکیِ ساتن", en: "Satin burgundy" },
    alt: {
      fa: "نمای نزدیک لب‌ها با رژ زرشکی ساتن",
      en: "Close crop of lips in satin burgundy",
    },
  },
  {
    id: "hands",
    src: storyHands,
    width: 1536,
    height: 1024,
    title: { fa: "آخرین سنجاق", en: "The last pin" },
    alt: {
      fa: "بستن شانه مروارید در موهای عروس",
      en: "A pearl comb being fastened into a bride's hair",
    },
  },
];
