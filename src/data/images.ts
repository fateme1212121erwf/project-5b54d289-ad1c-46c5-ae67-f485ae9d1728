import type { Text } from "./types";

/** `width`/`height` give the file's proportions, so the browser can reserve space. */
export type Picture = { src: string; width: number; height: number; alt: Text };

const files = import.meta.glob<string>("../assets/img/*.webp", { eager: true, import: "default" });

const shapes = {
  "2:3": [1000, 1500],
  "3:4": [990, 1320],
  "4:5": [1000, 1250],
  "1:1": [1000, 1000],
  "3:2": [1400, 933],
  "16:9": [1792, 1008],
} as const;

/** A generated picture from src/assets/img. A misspelled name fails at once. */
export function picture(name: string, shape: keyof typeof shapes, fa: string, en: string): Picture {
  const src = files[`../assets/img/${name}.webp`];
  if (!src) throw new Error(`No picture named ${name}`);
  const [width, height] = shapes[shape];
  return { src, width, height, alt: { fa, en } };
}

export const pictures = {
  /** The client's own portrait with the outfit and background restyled. */
  hero: picture(
    "hero",
    "2:3",
    "پرتره زنی با موی بسته، گوشواره مروارید و لباس عاجی یقه‌بسته",
    "Portrait of a woman with a sleek ponytail, pearl earring and a high-necked ivory dress",
  ),
  bridalMain: picture(
    "bridal-main",
    "3:4",
    "عروس با لباس یقه‌بسته و تور بلند کنار پنجره",
    "Bride in a high-necked gown and long veil beside a window",
  ),
  engagement: picture(
    "engagement",
    "4:5",
    "زنی با کت بژ که به حلقه‌اش نگاه می‌کند",
    "Woman in a beige blazer looking at her ring",
  ),
  ritual: picture(
    "ritual",
    "4:5",
    "دست آرایشگر در حال کشیدن قلم‌مو روی پلک بسته",
    "An artist's hand drawing a fine brush across a closed eyelid",
  ),
  salon: picture(
    "salon",
    "16:9",
    "فضای روشن آتلیه با دیوارهای عاجی و آینه‌های قوسی",
    "Bright atelier with ivory walls and arched mirrors",
  ),
  conversation: picture(
    "conversation",
    "4:5",
    "زنی با کت‌وشلوار بژ روی مبل کرم، در حال گفتگو",
    "Woman in a beige suit seated in a cream armchair, mid-conversation",
  ),
  notes: picture(
    "notes",
    "3:2",
    "زنی با لباس عاجی که کنار پنجره می‌خندد",
    "Woman in an ivory dress laughing by a window",
  ),
  contact: picture(
    "contact",
    "3:4",
    "زنی با کت بژ و دفترچه در آستانه در قوسی",
    "Woman in an oatmeal blazer with a notebook beside an arched doorway",
  ),
  before: picture(
    "cmp-before",
    "4:5",
    "چهره بدون آرایش با موی ساده",
    "The face without makeup, hair loosely tied",
  ),
  after: picture(
    "cmp-after",
    "4:5",
    "همان چهره با میکاپ عروس و موی مرتب",
    "The same face with bridal makeup and smooth hair",
  ),
} satisfies Record<string, Picture>;

export type Story = Picture & { id: string; title: Text };

export const stories: Story[] = [
  {
    id: "veil",
    title: { fa: "پشت تور", en: "Behind the veil" },
    ...picture(
      "story-veil",
      "2:3",
      "نیم‌رخ عروس از پشت تور مرواریددوزی‌شده",
      "Bride in profile through a pearl-dotted veil",
    ),
  },
  {
    id: "eye",
    title: { fa: "سایه شامپاینی", en: "Champagne light" },
    ...picture(
      "story-eye",
      "3:2",
      "نمای نزدیک چشم بسته با سایه شامپاینی",
      "Close-up of a closed eye with champagne shimmer",
    ),
  },
  {
    id: "updo",
    title: { fa: "بافت و شکوفه", en: "Braid and blossom" },
    ...picture(
      "story-updo",
      "3:4",
      "شینیون بافته‌شده با گل‌های ریز عاجی",
      "Braided updo with small ivory flowers",
    ),
  },
  {
    id: "vanity",
    title: { fa: "پیش از مراسم", en: "Before the ceremony" },
    ...picture(
      "story-vanity",
      "1:1",
      "آینه دستی، سنجاق مروارید و روبان ابریشمی روی سنگ تراورتن",
      "Hand mirror, pearl pins and silk ribbon on travertine",
    ),
  },
  {
    id: "lips",
    title: { fa: "بژِ ساتن", en: "Satin beige" },
    ...picture(
      "story-lips",
      "4:5",
      "نمای نزدیک لب‌ها با رژ بژ ساتن و گوشواره مروارید",
      "Close crop of satin beige lips and a pearl earring",
    ),
  },
  {
    id: "hands",
    title: { fa: "آخرین دکمه", en: "The last button" },
    ...picture(
      "story-hands",
      "3:2",
      "بستن دکمه‌های پشت لباس عروس",
      "The buttons of a wedding gown being fastened",
    ),
  },
];
