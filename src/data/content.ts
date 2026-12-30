import type { Text } from "./types";
import type { Picture } from "./images";
import teamMakeup from "@/assets/img/team-makeup.jpg";
import teamHair from "@/assets/img/team-hair.jpg";
import teamSkin from "@/assets/img/team-skin.jpg";

/** Anchors on the page, in order. `nav` marks those in the main navigation. */
export const sections: { id: string; name: Text; about: Text; nav?: boolean }[] = [
  {
    id: "bridal",
    name: { fa: "عروس", en: "Bridal" },
    about: {
      fa: "آتلیه عروس، خدمات نامزدی، عقد و پکیج‌ها",
      en: "Bridal atelier, engagement, civil ceremony and packages",
    },
    nav: true,
  },
  {
    id: "services",
    name: { fa: "خدمات", en: "Services" },
    about: { fa: "همه خدمات زیبایی مو، پوست و ناخن", en: "All hair, skin and nail services" },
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
    id: "experience",
    name: { fa: "مسیر تجربه", en: "The experience" },
    about: {
      fa: "مراحل از درخواست مشاوره تا روز مراسم",
      en: "The steps from consultation request to the day itself",
    },
  },
  {
    id: "team",
    name: { fa: "تیم", en: "Team" },
    about: { fa: "پروفایل‌های نمایشی تیم", en: "Demonstration team profiles" },
    nav: true,
  },
  {
    id: "stories",
    name: { fa: "گالری", en: "Gallery" },
    about: { fa: "تصاویر عروس، میکاپ و شینیون", en: "Bridal, makeup and hairstyle images" },
    nav: true,
  },
  {
    id: "beauty-edit",
    name: { fa: "محصولات", en: "Products" },
    about: { fa: "گزیده محصولات زیبایی", en: "A small edit of beauty products" },
    nav: true,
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
    nav: true,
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

export const steps: { title: Text; body: Text }[] = [
  {
    title: { fa: "درخواست مشاوره", en: "Consultation request" },
    body: {
      fa: "تاریخ تقریبی و نوع مراسم را با ما در میان می‌گذارید.",
      en: "You share your approximate date and the kind of occasion.",
    },
  },
  {
    title: { fa: "گفت‌وگوی تخصصی", en: "In-depth conversation" },
    body: {
      fa: "درباره لباس، سبک، پوست و مو صحبت می‌کنیم.",
      en: "We talk through your gown, style, skin and hair.",
    },
  },
  {
    title: { fa: "تست و هماهنگی", en: "Trial and refinement" },
    body: {
      fa: "تصویر نهایی را می‌بینید و با هم اصلاحش می‌کنیم.",
      en: "You see the look, and we refine it together.",
    },
  },
  {
    title: { fa: "آماده‌سازی روز مراسم", en: "Preparing for the day" },
    body: {
      fa: "با برنامه زمانی مشخص و بدون عجله آماده می‌شوید.",
      en: "You get ready without rushing, on a clear schedule.",
    },
  },
];

export type TeamMember = { id: string; name: Text; role: Text; note: Text; picture: Picture };

const portrait = { width: 1104, height: 1472 };

export const team: TeamMember[] = [
  {
    id: "nava",
    name: { fa: "ناوا رستگار", en: "Nava Rastegar" },
    role: { fa: "میکاپ عروس", en: "Bridal makeup" },
    note: {
      fa: "میکاپی را دوست دارد که اول خودِ شما در آن دیده شوید.",
      en: "Likes makeup in which you are the first thing people see.",
    },
    picture: {
      ...portrait,
      src: teamMakeup,
      alt: {
        fa: "پرتره مفهومی آرایشگر با قلم‌مو",
        en: "Concept portrait of a makeup artist with a brush",
      },
    },
  },
  {
    id: "tara",
    name: { fa: "تارا مهرگان", en: "Tara Mehregan" },
    role: { fa: "طراحی مو و شینیون", en: "Hair design and updos" },
    note: {
      fa: "به شینیونی باور دارد که با حرکت شما زنده بماند.",
      en: "Believes an updo should stay alive when you move.",
    },
    picture: {
      ...portrait,
      src: teamHair,
      alt: {
        fa: "پرتره مفهومی طراح مو با پیش‌بند",
        en: "Concept portrait of a hairstylist in an apron",
      },
    },
  },
  {
    id: "mahin",
    name: { fa: "مهین آذری", en: "Mahin Azari" },
    role: { fa: "مراقبت پوست", en: "Facial care" },
    note: {
      fa: "آرامش را نخستین مرحله هر مراقبت می‌داند.",
      en: "Treats calm as the first step of any facial.",
    },
    picture: {
      ...portrait,
      src: teamSkin,
      alt: {
        fa: "پرتره مفهومی متخصص مراقبت پوست",
        en: "Concept portrait of a facial care specialist",
      },
    },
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
      fa: "در این طرح نمایشی، پکیج النا یک جلسه و پکیج گلستان دو جلسه تست دارد. تست به‌صورت جداگانه هم در فهرست خدمات عروس آمده است.",
      en: "In this demo, the Elena package includes one trial and Golestan includes two. A trial is also listed on its own under bridal services.",
    },
  },
  {
    id: "engagement",
    question: {
      fa: "خدمات نامزدی شامل چه مواردی است؟",
      en: "What do the engagement services include?",
    },
    answer: {
      fa: "میکاپ نامزدی، حالت‌دهی مو و گفت‌وگوی انتخاب سبک. پکیج مهتاب این سه را کنار هم آورده است.",
      en: "Engagement makeup, hairstyling and a style conversation. The Mahtab package brings the three together.",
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
