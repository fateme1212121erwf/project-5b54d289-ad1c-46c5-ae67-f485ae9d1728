import { picture, type Picture } from "./images";
import type { Text } from "./types";

export type LookId = "natural" | "soft-glam" | "classic" | "romantic" | "minimal" | "evening";
export type Look = { id: LookId; name: Text; description: Text; picture: Picture };

export const looks: Look[] = [
  {
    id: "natural",
    name: { fa: "عروس طبیعی", en: "Natural bridal" },
    description: {
      fa: "پوستی روشن و سبک، ابروی نرم و موی نیمه‌باز؛ برای عروسی که می‌خواهد شبیه خودش بماند.",
      en: "Light, luminous skin, soft brows and half-up hair, for a bride who wants to look like herself.",
    },
    picture: picture(
      "look-natural",
      "3:4",
      "عروس با میکاپ بسیار ملایم و موی نیمه‌باز",
      "Bride with barely-there makeup and half-up hair",
    ),
  },
  {
    id: "soft-glam",
    name: { fa: "گلم ملایم", en: "Soft glam" },
    description: {
      fa: "سایه شامپاینی، مژه‌های مشخص و موج‌های پرحجم، بدون سنگینی.",
      en: "Champagne lids, defined lashes and full waves, with nothing heavy about it.",
    },
    picture: picture(
      "look-soft-glam",
      "3:4",
      "زنی با موج‌های پرحجم و کت‌وشلوار کرم",
      "Woman with full waves and a cream suit",
    ),
  },
  {
    id: "classic",
    name: { fa: "وقار کلاسیک", en: "Classic elegance" },
    description: {
      fa: "خط چشم باریک، شینیون فرانسوی و مروارید؛ انتخابی که قدیمی نمی‌شود.",
      en: "A fine line, a French twist and pearls: a choice that does not date.",
    },
    picture: picture(
      "look-classic",
      "3:4",
      "نیم‌رخ زنی با شینیون فرانسوی و پالتوی شتری",
      "Profile of a woman with a French twist and camel coat",
    ),
  },
  {
    id: "romantic",
    name: { fa: "میکاپ رمانتیک", en: "Romantic makeup" },
    description: {
      fa: "گرمای بژ روی گونه‌ها و بافتی آزاد که چند تار مو از آن رها مانده است.",
      en: "Warm beige on the cheeks and a loose braid with a few strands left free.",
    },
    picture: picture(
      "look-romantic",
      "3:4",
      "زنی با بافت آزاد و بلوز یقه‌چین‌دار",
      "Woman with a loose braid and ruffled collar",
    ),
  },
  {
    id: "minimal",
    name: { fa: "زیبایی مینیمال", en: "Minimal beauty" },
    description: {
      fa: "پوست تمیز، موی صاف و یک جزئیات دقیق؛ همین.",
      en: "Clean skin, sleek hair and one precise detail. That is all.",
    },
    picture: picture(
      "look-minimal",
      "3:4",
      "پرتره روبه‌رو با موی کوتاه صاف و یقه‌اسکی",
      "Frontal portrait with short sleek hair and a turtleneck",
    ),
  },
  {
    id: "evening",
    name: { fa: "آرایش شب", en: "Evening looks" },
    description: {
      fa: "چشم‌های موکا و شینیون کج برای نور گرم مهمانی.",
      en: "Mocha eyes and a side-swept bun, made for warm evening light.",
    },
    picture: picture(
      "look-evening",
      "3:4",
      "زنی با لباس ساتن خاکی و شینیون کج",
      "Woman in a taupe satin dress with a side-swept bun",
    ),
  },
];

export type GuideStage = { title: Text; when: Text; body: Text; picture: Picture };

export const guide: GuideStage[] = [
  {
    title: { fa: "مشاوره اولیه", en: "Initial consultation" },
    when: { fa: "حدود سه ماه پیش از مراسم", en: "About three months before" },
    body: {
      fa: "تاریخ، لباس و نوع مراسم را مرور می‌کنید و تصویرهایی را که دوست دارید کنار هم می‌گذارید.",
      en: "You go over the date, the gown and the occasion, and lay out the images you love.",
    },
    picture: picture(
      "guide-consult",
      "4:5",
      "دو زن پشت میز با نمونه پارچه‌ها",
      "Two women at a table with fabric swatches",
    ),
  },
  {
    title: { fa: "آماده‌سازی پوست", en: "Skin preparation" },
    when: { fa: "هشت هفته پیش", en: "Eight weeks before" },
    body: {
      fa: "برنامه‌ای ساده برای پاک‌سازی و آب‌رسانی. محصول تازه را نزدیک مراسم امتحان نکنید.",
      en: "A simple cleansing and hydrating routine. Avoid trying new products close to the day.",
    },
    picture: picture(
      "guide-skin",
      "4:5",
      "زنی با حوله عاجی در حال ماساژ صورت با سنگ",
      "Woman in an ivory robe massaging her cheek with a stone",
    ),
  },
  {
    title: { fa: "برنامه‌ریزی مدل مو", en: "Hairstyle planning" },
    when: { fa: "شش هفته پیش", en: "Six weeks before" },
    body: {
      fa: "مدل مو را با تور، یقه لباس و اکسسوری‌ها هماهنگ می‌کنید.",
      en: "The hairstyle is matched to your veil, neckline and accessories.",
    },
    picture: picture(
      "guide-hair",
      "4:5",
      "نشاندن شانه مروارید در شینیون عروس",
      "Pearl comb being placed in a bride's chignon",
    ),
  },
  {
    title: { fa: "تست میکاپ", en: "Makeup trial" },
    when: { fa: "سه تا چهار هفته پیش", en: "Three to four weeks before" },
    body: {
      fa: "میکاپ را در نور روز و شب می‌بینید و هرچه لازم است تغییر می‌کند.",
      en: "You see the makeup in daylight and evening light, and change whatever needs changing.",
    },
    picture: picture(
      "guide-trial",
      "4:5",
      "تست سایه چشم روی چهره زنی با موی مسی",
      "Eyeshadow trial on a woman with copper hair",
    ),
  },
  {
    title: { fa: "آماده‌سازی نهایی", en: "Final preparation" },
    when: { fa: "روز مراسم", en: "On the day" },
    body: {
      fa: "با برنامه زمانی مشخص و بدون عجله آماده می‌شوید؛ آخرین قدم، تور است.",
      en: "You get ready unhurried, on a clear schedule. The veil comes last.",
    },
    picture: picture(
      "guide-final",
      "4:5",
      "مرتب‌کردن تور عروس مقابل آینه قدی",
      "A bride's veil being straightened at a tall mirror",
    ),
  },
];

export type Season = { id: string; name: Text; title: Text; description: Text; picture: Picture };

export const seasons: Season[] = [
  {
    id: "spring",
    name: { fa: "بهار", en: "Spring" },
    title: { fa: "شبنم صبح", en: "Morning dew" },
    description: {
      fa: "پوست مرطوب، موی باز و رنگ‌هایی نزدیک به شکوفه.",
      en: "Dewy skin, loose hair and shades close to blossom.",
    },
    picture: picture(
      "sea-spring",
      "3:4",
      "زنی با موی روشن کنار شاخه‌های شکوفه",
      "Fair-haired woman beside blossom branches",
    ),
  },
  {
    id: "summer",
    name: { fa: "تابستان", en: "Summer" },
    title: { fa: "سایه کلاه", en: "Under the brim" },
    description: {
      fa: "پوشش سبک، برنزه‌ای ملایم و مویی که با باد کنار می‌آید.",
      en: "Sheer coverage, a hint of bronze and hair that welcomes the wind.",
    },
    picture: picture(
      "sea-summer",
      "3:4",
      "زنی با کلاه حصیری و پیراهن کتان",
      "Woman in a straw hat and linen shirt",
    ),
  },
  {
    id: "autumn",
    name: { fa: "پاییز", en: "Autumn" },
    title: { fa: "گرمای موکا", en: "Mocha warmth" },
    description: {
      fa: "سایه موکا، لب مات و موج‌هایی به رنگ شاه‌بلوط.",
      en: "Mocha lids, a soft matte lip and chestnut waves.",
    },
    picture: picture(
      "sea-autumn",
      "3:4",
      "زنی با پالتوی شتری و موهای موج‌دار",
      "Woman in a camel coat with wavy hair",
    ),
  },
  {
    id: "winter",
    name: { fa: "زمستان", en: "Winter" },
    title: { fa: "نور برفی", en: "Snow light" },
    description: {
      fa: "پوستی درخشان، موی کشیده و لبی بی‌رنگ کنار بافت ضخیم.",
      en: "Luminous skin, sleek hair and a bare lip against heavy knit.",
    },
    picture: picture(
      "sea-winter",
      "3:4",
      "زنی با بافت یقه‌بلند کنار پنجره برفی",
      "Woman in a high-collared knit by a snowy window",
    ),
  },
];

export type Article = {
  id: string;
  topic: Text;
  title: Text;
  excerpt: Text;
  body: Text[];
  picture: Picture;
};

export const articles: Article[] = [
  {
    id: "bridal-morning",
    topic: { fa: "آمادگی عروس", en: "Bridal beauty preparation" },
    title: { fa: "صبحِ عروسی، بدون عجله", en: "A wedding morning without the rush" },
    excerpt: {
      fa: "چطور ساعت‌های پیش از مراسم را بچینید تا آرام به لحظه اصلی برسید.",
      en: "How to arrange the hours before the ceremony so you arrive calm.",
    },
    body: [
      {
        fa: "از ساعت مراسم به عقب بروید. زمان عکاسی، پوشیدن لباس، میکاپ و مو را بنویسید و میان هر دو مرحله کمی فاصله بگذارید.",
        en: "Work backwards from the ceremony. Write down photographs, dressing, makeup and hair, and leave a little space between each.",
      },
      {
        fa: "صبحانه سبک بخورید، آب بنوشید و لباسی بپوشید که از جلو باز شود تا مو و میکاپ دست‌نخورده بماند.",
        en: "Eat something light, drink water and wear a top that opens at the front, so hair and makeup stay untouched.",
      },
      {
        fa: "یک نفر را مسئول تلفن‌ها کنید. سکوت آن ساعت‌ها، بخشی از آماده‌شدن است.",
        en: "Give one person charge of the phone. The quiet of those hours is part of getting ready.",
      },
    ],
    picture: picture(
      "jrn-prep",
      "3:2",
      "زنی با بیگودی کنار پنجره در حال نوشتن",
      "Woman in rollers writing by a window",
    ),
  },
  {
    id: "quiet-skincare",
    topic: { fa: "مراقبت پوست", en: "Skincare" },
    title: { fa: "روتین کوتاه، پوست آرام", en: "A short routine for calm skin" },
    excerpt: {
      fa: "سه قدمی که معمولاً بیشتر از ده محصول به کار می‌آید.",
      en: "Three steps that often do more than ten products.",
    },
    body: [
      {
        fa: "پاک‌کننده ملایم، مرطوب‌کننده و ضدآفتاب روزانه، پایه هر روتین ساده‌اند.",
        en: "A gentle cleanser, a moisturizer and daily sunscreen are the base of any simple routine.",
      },
      {
        fa: "محصولات تازه را یکی‌یکی اضافه کنید تا بدانید پوستتان به کدام واکنش نشان می‌دهد. برای مشکل پوستی، با متخصص پوست مشورت کنید.",
        en: "Add new products one at a time, so you know what your skin responds to. For a skin concern, speak to a dermatologist.",
      },
    ],
    picture: picture(
      "jrn-skin",
      "3:2",
      "دست‌هایی که ظرف کرم را باز می‌کنند",
      "Hands opening a jar of cream",
    ),
  },
  {
    id: "low-bun",
    topic: { fa: "الهام مدل مو", en: "Hairstyle inspiration" },
    title: { fa: "یک شینیون پایین، سه حال‌وهوا", en: "One low bun, three moods" },
    excerpt: {
      fa: "با روبان، مروارید یا بدون هیچ چیز؛ یک فرم و سه نتیجه.",
      en: "With ribbon, with pearls or with nothing: one shape, three results.",
    },
    body: [
      {
        fa: "روبان ساتن فرم را نرم می‌کند و برای نامزدی مناسب است. مروارید همان شینیون را رسمی‌تر نشان می‌دهد.",
        en: "Satin ribbon softens the shape and suits an engagement. Pearls make the same bun more formal.",
      },
      {
        fa: "بدون اکسسوری، خط گردن و یقه لباس دیده می‌شود. در جلسه تست هر سه را از پشت سر هم عکس بگیرید.",
        en: "With no accessory, the neck and collar take over. At your trial, photograph all three from behind too.",
      },
    ],
    picture: picture(
      "jrn-hair",
      "3:2",
      "شینیون بافته‌شده با روبان ساتن",
      "Woven low bun with a satin ribbon",
    ),
  },
  {
    id: "beige-palette",
    topic: { fa: "گرایش‌های میکاپ", en: "Makeup trends" },
    title: { fa: "پالت بژ؛ سکوتِ رنگ‌ها", en: "The beige palette" },
    excerpt: {
      fa: "وقتی همه چیز از یک خانواده رنگ می‌آید، بافت مهم می‌شود.",
      en: "When everything comes from one family of color, texture matters.",
    },
    body: [
      {
        fa: "روی پلک سایه مات خاکی، کنار آن کمی درخشش شامپاینی و روی لب پایان ساتن بگذارید. رنگ یکی است؛ نور فرق می‌کند.",
        en: "Matte taupe on the lid, a touch of champagne beside it and satin on the lips. The color is one; the light changes.",
      },
      {
        fa: "برای عکس، یک نقطه تاکید انتخاب کنید: چشم یا لب.",
        en: "For photographs, choose one point of emphasis: eyes or lips.",
      },
    ],
    picture: picture(
      "jrn-makeup",
      "3:2",
      "نمونه رنگ‌های بژ و موکا روی کاغذ",
      "Beige and mocha makeup swatches on paper",
    ),
  },
  {
    id: "small-habits",
    topic: { fa: "نکته‌های زیبایی", en: "Beauty tips" },
    title: { fa: "پنج دقیقه پیش از بیرون رفتن", en: "Five minutes before you leave" },
    excerpt: {
      fa: "چند عادت کوچک که آرایش روز را مرتب نگه می‌دارد.",
      en: "Small habits that keep a day look tidy.",
    },
    body: [
      {
        fa: "آرایش را کنار پنجره بررسی کنید، نه فقط زیر نور حمام. نور روز مرز رنگ‌ها را نشان می‌دهد.",
        en: "Check your makeup by a window, not only in bathroom light. Daylight shows where colors end.",
      },
      {
        fa: "رژ را با دستمال کم‌رنگ کنید و یک لایه نازک دیگر بزنید. در کیف فقط رژ، دستمال و یک سنجاق اضافه بگذارید.",
        en: "Blot your lipstick and add one more thin layer. In your bag, carry only lipstick, tissues and a spare pin.",
      },
    ],
    picture: picture(
      "jrn-tips",
      "3:2",
      "زنی که مقابل آینه گرد رژ می‌زند",
      "Woman applying lipstick at a round mirror",
    ),
  },
];
