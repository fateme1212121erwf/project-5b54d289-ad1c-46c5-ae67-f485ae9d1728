import type { Text } from "./types";
import { picture, type Picture } from "./images";

/** Anchors on the page, in order. `nav` marks those in the main navigation. */
export const sections: { id: string; name: Text; about: Text; nav?: boolean }[] = [
  {
    id: "bridal",
    name: { fa: "آتلیه عروس", en: "Bridal atelier" },
    about: { fa: "خدمات عروس، نامزدی و عقد", en: "Bridal, engagement and civil ceremony services" },
  },
  {
    id: "packages",
    name: { fa: "پکیج‌ها", en: "Packages" },
    about: { fa: "سه پکیج عروس با قیمت نمایشی", en: "Three bridal packages with demo prices" },
    nav: true,
  },
  {
    id: "looks",
    name: { fa: "سبک‌ها", en: "Looks" },
    about: {
      fa: "عروس طبیعی، گلم ملایم، کلاسیک، رمانتیک، مینیمال و شب",
      en: "Natural, soft glam, classic, romantic, minimal and evening looks",
    },
    nav: true,
  },
  {
    id: "services",
    name: { fa: "خدمات", en: "Services" },
    about: {
      fa: "همه خدمات میکاپ، مو، پوست و ناخن",
      en: "All makeup, hair, skin and nail services",
    },
    nav: true,
  },
  {
    id: "difference",
    name: { fa: "تفاوت النا", en: "The Elena difference" },
    about: {
      fa: "زیبایی متناسب با شخصیت، توجه به جزئیات و مشاوره شخصی",
      en: "Beauty that suits you, attention to detail and personal consultation",
    },
  },
  {
    id: "finder",
    name: { fa: "سبک‌یاب", en: "Style finder" },
    about: {
      fa: "چهار پرسش برای پیدا کردن سبک مناسب",
      en: "Four questions to find a style that suits you",
    },
  },
  {
    id: "compare",
    name: { fa: "قبل و بعد", en: "Before and after" },
    about: {
      fa: "مقایسه مفهومی چهره پیش و پس از میکاپ",
      en: "A conceptual comparison before and after makeup",
    },
  },
  {
    id: "experience",
    name: { fa: "راهنمای آمادگی", en: "Preparation guide" },
    about: {
      fa: "پنج مرحله از مشاوره تا روز مراسم",
      en: "Five stages from consultation to the day itself",
    },
  },
  {
    id: "team",
    name: { fa: "تیم", en: "Team" },
    about: { fa: "پروفایل‌های نمایشی تیم", en: "Demonstration team profiles" },
  },
  {
    id: "stories",
    name: { fa: "گالری", en: "Gallery" },
    about: { fa: "تصاویر عروس، میکاپ و شینیون", en: "Bridal, makeup and hairstyle images" },
    nav: true,
  },
  {
    id: "seasonal",
    name: { fa: "زیبایی فصل‌ها", en: "Seasonal edit" },
    about: {
      fa: "الهام زیبایی برای بهار، تابستان، پاییز و زمستان",
      en: "Beauty inspiration for spring, summer, autumn and winter",
    },
  },
  {
    id: "beauty-edit",
    name: { fa: "محصولات", en: "Products" },
    about: {
      fa: "گزیده محصولات و اکسسوری‌های زیبایی",
      en: "An edit of beauty products and accessories",
    },
    nav: true,
  },
  {
    id: "journal",
    name: { fa: "ژورنال", en: "Journal" },
    about: {
      fa: "یادداشت‌هایی درباره پوست، مو، میکاپ و آمادگی عروس",
      en: "Notes on skin, hair, makeup and bridal preparation",
    },
    nav: true,
  },
  {
    id: "conversation",
    name: { fa: "گفتگو", en: "Conversation" },
    about: {
      fa: "گفتگوی نمایشی با پاسخ‌های آماده",
      en: "A demo conversation with prepared answers",
    },
  },
  {
    id: "notes",
    name: { fa: "یادداشت‌ها", en: "Client notes" },
    about: { fa: "نمونه‌نظرات نمایشی", en: "Fictional sample reviews" },
  },
  {
    id: "faq",
    name: { fa: "پرسش‌ها", en: "FAQ" },
    about: { fa: "پاسخ پرسش‌های رایج", en: "Answers to common questions" },
  },
  {
    id: "contact",
    name: { fa: "تماس", en: "Contact" },
    about: {
      fa: "فرم مشاوره، نشانی، تلفن و ساعت کاری نمایشی",
      en: "Consultation form, demo address, phone and opening hours",
    },
    nav: true,
  },
];

export const principles: { title: Text; body: Text }[] = [
  {
    title: { fa: "زیبایی متناسب با شخصیت شما", en: "Beauty that suits your character" },
    body: {
      fa: "از چهره، سلیقه و راحتی شما شروع می‌کنیم، نه از ترند روز.",
      en: "We begin with your face, your taste and your comfort, not with this season's trend.",
    },
  },
  {
    title: { fa: "توجه به جزئیات", en: "Attention to detail" },
    body: {
      fa: "نور، پارچه، زاویه عکس؛ هر چیزی که در تصویر نهایی دیده می‌شود.",
      en: "Light, fabric, camera angle: everything the final picture will show.",
    },
  },
  {
    title: { fa: "مشاوره شخصی‌سازی‌شده", en: "Personal consultation" },
    body: {
      fa: "پیش از هر انتخاب، درباره مراسم و انتظار شما گفت‌وگو می‌کنیم.",
      en: "Before anything is chosen, we talk about your occasion and what you hope for.",
    },
  },
  {
    title: { fa: "تجربه‌ای آرام و حرفه‌ای", en: "A calm, professional experience" },
    body: {
      fa: "زمان کافی، فضای خلوت و برنامه‌ای که از پیش می‌دانید.",
      en: "Enough time, a quiet room and a plan you know in advance.",
    },
  },
];

export type TeamMember = { id: string; name: Text; role: Text; note: Text; picture: Picture };

export const team: TeamMember[] = [
  {
    id: "nava",
    name: { fa: "ناوا رستگار", en: "Nava Rastegar" },
    role: { fa: "میکاپ عروس", en: "Bridal makeup" },
    note: {
      fa: "میکاپی را دوست دارد که اول خودِ شما در آن دیده شوید.",
      en: "Likes makeup in which you are the first thing people see.",
    },
    picture: picture(
      "team-makeup",
      "3:4",
      "پرتره مفهومی آرایشگر با قلم‌مو",
      "Concept portrait of a makeup artist with a brush",
    ),
  },
  {
    id: "tara",
    name: { fa: "تارا مهرگان", en: "Tara Mehregan" },
    role: { fa: "طراحی مو و شینیون", en: "Hair design and updos" },
    note: {
      fa: "به شینیونی باور دارد که با حرکت شما زنده بماند.",
      en: "Believes an updo should stay alive when you move.",
    },
    picture: picture(
      "team-hair",
      "3:4",
      "پرتره مفهومی طراح مو با پیش‌بند",
      "Concept portrait of a hairstylist in an apron",
    ),
  },
  {
    id: "mahin",
    name: { fa: "مهین آذری", en: "Mahin Azari" },
    role: { fa: "مراقبت پوست", en: "Facial care" },
    note: {
      fa: "آرامش را نخستین مرحله هر مراقبت می‌داند.",
      en: "Treats calm as the first step of any facial.",
    },
    picture: picture(
      "team-skin",
      "3:4",
      "پرتره مفهومی متخصص مراقبت پوست",
      "Concept portrait of a facial care specialist",
    ),
  },
];

export const testimonials: { id: string; name: Text; occasion: Text; quote: Text }[] = [
  {
    id: "sample-1",
    name: { fa: "نمونه اول", en: "Sample one" },
    occasion: { fa: "سناریوی عروسی", en: "Wedding scenario" },
    quote: {
      fa: "وقتی در آینه نگاه کردم، هنوز خودم بودم؛ فقط آرام‌تر و روشن‌تر.",
      en: "When I looked in the mirror I was still myself, only calmer and brighter.",
    },
  },
  {
    id: "sample-2",
    name: { fa: "نمونه دوم", en: "Sample two" },
    occasion: { fa: "سناریوی نامزدی", en: "Engagement scenario" },
    quote: {
      fa: "جلسه تست باعث شد روز مراسم هیچ چیز غافلگیرم نکند.",
      en: "After the trial session, nothing about the day itself took me by surprise.",
    },
  },
  {
    id: "sample-3",
    name: { fa: "نمونه سوم", en: "Sample three" },
    occasion: { fa: "سناریوی مراسم عقد", en: "Civil ceremony scenario" },
    quote: {
      fa: "ساده خواسته بودم و ساده ماند، با جزئیاتی که خودم هم انتظارش را نداشتم.",
      en: "I asked for simple and it stayed simple, with details I had not thought of.",
    },
  },
];

export const faqs: { id: string; question: Text; answer: Text }[] = [
  {
    id: "consultation",
    question: {
      fa: "برای مشاوره عروس چطور اقدام کنم؟",
      en: "How do I ask for a bridal consultation?",
    },
    answer: {
      fa: "در بخش تماس، خدمت «عروس» را انتخاب و فرم را کامل کنید. این سایت نمایشی است، بنابراین درخواستی ارسال نمی‌شود و نوبتی ثبت نخواهد شد.",
      en: "Choose “Bridal” in the contact section and complete the form. This is a demonstration site, so nothing is sent and no appointment is made.",
    },
  },
  {
    id: "trial",
    question: {
      fa: "آیا تست میکاپ عروس انجام می‌شود؟",
      en: "Is a bridal makeup trial available?",
    },
    answer: {
      fa: "در این طرح نمایشی، پکیج ظرافت یک جلسه و پکیج ممتاز دو جلسه تست دارد. تست به‌صورت جداگانه هم در فهرست خدمات آمده است.",
      en: "In this demo, Bridal Elegance includes one trial and Bridal Privilege includes two. A trial is also listed on its own under services.",
    },
  },
  {
    id: "engagement",
    question: {
      fa: "خدمات نامزدی شامل چه مواردی است؟",
      en: "What do the engagement services include?",
    },
    answer: {
      fa: "میکاپ نامزدی، حالت‌دهی مو و گفت‌وگوی انتخاب سبک. پکیج ممتاز میکاپ و موی نامزدی را هم در بر می‌گیرد.",
      en: "Engagement makeup, hairstyling and a style conversation. The Bridal Privilege package includes engagement hair and makeup.",
    },
  },
  {
    id: "pricing",
    question: {
      fa: "قیمت خدمات چگونه مشخص می‌شود؟",
      en: "How are prices decided?",
    },
    answer: {
      fa: "همه قیمت‌های این سایت نمایشی‌اند. در یک آتلیه واقعی، قیمت نهایی معمولاً پس از مشاوره و بر اساس نوع خدمت و زمان لازم مشخص می‌شود.",
      en: "Every price here is a demo price. In a real atelier, the final price is usually set after a consultation, based on the service and the time it needs.",
    },
  },
  {
    id: "portfolio",
    question: {
      fa: "آیا امکان مشاهده نمونه‌کارها وجود دارد؟",
      en: "Can I see examples of your work?",
    },
    answer: {
      fa: "گالری این سایت با تصاویر مفهومی هوش مصنوعی ساخته شده و نمونه‌کار واقعی مشتریان نیست.",
      en: "The gallery is made of AI concept images. It does not show real client work.",
    },
  },
  {
    id: "form-data",
    question: {
      fa: "آیا فرم مشاوره اطلاعات را ارسال می‌کند؟",
      en: "Does the consultation form send my information?",
    },
    answer: {
      fa: "خیر. فرم صرفاً نمایشی است؛ اطلاعات واردشده نه ذخیره می‌شود و نه ارسال.",
      en: "No. The form is for demonstration only. What you type is neither stored nor sent.",
    },
  },
];

export const contactDetails: { label: Text; value: Text; ltr?: boolean }[] = [
  {
    label: { fa: "تلفن نمایشی", en: "Demo phone" },
    value: { fa: "۰۲۱ ۰۰۰۰ ۰۰۰۰", en: "+98 21 0000 0000" },
    ltr: true,
  },
  {
    label: { fa: "نشانی نمایشی", en: "Demo address" },
    value: {
      fa: "تهران، خیابان نمونه، پلاک ۰",
      en: "0 Nemouneh (Sample) Street, Tehran",
    },
  },
  {
    label: { fa: "ساعت کاری نمایشی", en: "Demo opening hours" },
    value: { fa: "شنبه تا پنجشنبه، ۱۰ تا ۲۰", en: "Saturday to Thursday, 10:00 to 20:00" },
  },
];

/** Platform home pages: ELENA is fictional and has no accounts. */
export const socialLinks = [
  { name: { fa: "اینستاگرام", en: "Instagram" }, href: "https://www.instagram.com/" },
  { name: { fa: "پینترست", en: "Pinterest" }, href: "https://www.pinterest.com/" },
  { name: { fa: "تلگرام", en: "Telegram" }, href: "https://telegram.org/" },
];
