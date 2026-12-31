import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useHydrated } from "@tanstack/react-router";
import { contactDetails, socialLinks } from "@/data/content";
import { serviceCategories } from "@/data/services";
import type { Text } from "@/data/types";
import {
  validateConsultation,
  type ConsultationErrors,
  type ConsultationField,
} from "@/lib/consultation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";
import { ctaClass, SectionTitle } from "./primitives";
import { useSite } from "./site-context";

const serviceOptions: { id: string; name: Text }[] = [
  { id: "bridal", name: { fa: "عروس", en: "Bridal" } },
  { id: "engagement", name: { fa: "نامزدی و عقد", en: "Engagement and civil ceremony" } },
  ...serviceCategories.map(({ id, name }) => ({ id, name })),
  { id: "product", name: { fa: "محصولات", en: "Products" } },
];

const timeOptions: { id: string; name: Text }[] = [
  { id: "morning", name: { fa: "صبح، ۱۰ تا ۱۳", en: "Morning, 10:00 to 13:00" } },
  { id: "afternoon", name: { fa: "بعدازظهر، ۱۳ تا ۱۷", en: "Afternoon, 13:00 to 17:00" } },
  { id: "evening", name: { fa: "عصر، ۱۷ تا ۲۰", en: "Evening, 17:00 to 20:00" } },
];

const fieldOrder: ConsultationField[] = ["name", "phone", "service", "time"];
const control =
  "h-12 w-full border border-input bg-background px-4 text-base text-foreground shadow-none aria-invalid:border-destructive";
const empty = { name: "", phone: "", time: "", message: "" };

function Field({
  id,
  label,
  error,
  className,
  children,
}: {
  id: string;
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

function ConsultationForm() {
  const { t, dir, inquiry, setInquiry } = useSite();
  // Until the page is interactive the browser itself would submit the form.
  const ready = useHydrated();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState<ConsultationErrors>({});
  const [done, setDone] = useState(false);
  const confirmation = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) confirmation.current?.focus();
  }, [done]);

  // A new inquiry from elsewhere on the page brings the form back.
  useEffect(() => {
    if (inquiry.service) setDone(false);
  }, [inquiry]);

  const set = (key: keyof typeof empty, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    setErrors(({ [key as ConsultationField]: _cleared, ...rest }) => rest);
  };

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const found = validateConsultation({ ...values, service: inquiry.service });
    setErrors(found);
    const first = fieldOrder.find((field) => found[field]);
    if (first) {
      document.getElementById(`consult-${first}`)?.focus();
      return;
    }
    // Demonstration only: nothing leaves the page and nothing is kept.
    setValues(empty);
    setInquiry({ service: "", about: null });
    setDone(true);
  };

  if (done) {
    return (
      <div ref={confirmation} tabIndex={-1} role="status" className="py-10 outline-hidden">
        <h3 className="display title-lg">
          {t({ fa: "نمایش کامل شد", en: "Demonstration complete" })}
        </h3>
        <p className="mt-4 max-w-[46ch] text-muted-foreground">
          {t({
            fa: "این فقط یک پیام نمایشی است. اطلاعات شما ارسال یا ذخیره نشد و کسی با شما تماس نخواهد گرفت.",
            en: "This is only a demonstration message. Your details were not sent or stored, and nobody will contact you.",
          })}
        </p>
        <button
          type="button"
          onClick={() => setDone(false)}
          className={cn(ctaClass({ variant: "line" }), "mt-8")}
        >
          {t({ fa: "بازگشت به فرم", en: "Back to the form" })}
        </button>
      </div>
    );
  }

  const describe = (field: ConsultationField) =>
    errors[field]
      ? { "aria-invalid": true as const, "aria-describedby": `consult-${field}-error` }
      : {};
  const message = (field: ConsultationField) => {
    const error = errors[field];
    return error && t(error);
  };

  return (
    <form method="post" noValidate onSubmit={submit}>
      <p className="border-s-2 border-primary ps-4 font-medium text-primary">
        {t({
          fa: "این فرم صرفاً نمایشی است. اطلاعات واردشده ذخیره یا ارسال نمی‌شوند.",
          en: "This form is for demonstration only. Nothing you enter is stored or sent.",
        })}
      </p>
      {inquiry.about && (
        <p className="mt-5 text-sm">
          {t({ fa: "موضوع:", en: "About:" })} <strong>{t(inquiry.about)}</strong>
        </p>
      )}
      <div className="mt-7 grid gap-x-6 gap-y-5 sm:grid-cols-2">
        <Field id="consult-name" label={t({ fa: "نام", en: "Name" })} error={message("name")}>
          <input
            id="consult-name"
            required
            autoComplete="off"
            value={values.name}
            onChange={(e) => set("name", e.target.value)}
            className={control}
            {...describe("name")}
          />
        </Field>
        <Field
          id="consult-phone"
          label={t({ fa: "شماره تماس", en: "Contact number" })}
          error={message("phone")}
        >
          <input
            id="consult-phone"
            type="tel"
            dir="ltr"
            required
            autoComplete="off"
            value={values.phone}
            onChange={(e) => set("phone", e.target.value)}
            className={cn(control, dir === "rtl" && "text-right")}
            {...describe("phone")}
          />
        </Field>
        <Field
          id="consult-service"
          label={t({ fa: "خدمت مورد نظر", en: "Service of interest" })}
          error={message("service")}
        >
          <Select
            key={dir}
            dir={dir}
            value={inquiry.service}
            onValueChange={(service) => {
              if (!service) return;
              setInquiry({ service, about: null });
              setErrors(({ service: _cleared, ...rest }) => rest);
            }}
          >
            <SelectTrigger id="consult-service" className={control} {...describe("service")}>
              <SelectValue placeholder={t({ fa: "انتخاب کنید", en: "Choose" })} />
            </SelectTrigger>
            <SelectContent>
              {serviceOptions.map((option) => (
                <SelectItem key={option.id} value={option.id} className="min-h-11 text-base">
                  {t(option.name)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field
          id="consult-time"
          label={t({ fa: "زمان مناسب تماس", en: "Preferred contact time" })}
          error={message("time")}
        >
          <Select
            key={dir}
            dir={dir}
            value={values.time}
            onValueChange={(time) => {
              if (time) set("time", time);
            }}
          >
            <SelectTrigger id="consult-time" className={control} {...describe("time")}>
              <SelectValue placeholder={t({ fa: "انتخاب کنید", en: "Choose" })} />
            </SelectTrigger>
            <SelectContent>
              {timeOptions.map((option) => (
                <SelectItem key={option.id} value={option.id} className="min-h-11 text-base">
                  {t(option.name)}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </Field>
        <Field
          id="consult-message"
          label={t({ fa: "پیام (اختیاری)", en: "Message (optional)" })}
          className="sm:col-span-2"
        >
          <textarea
            id="consult-message"
            rows={4}
            value={values.message}
            onChange={(e) => set("message", e.target.value)}
            className={cn(control, "h-auto py-3")}
          />
        </Field>
      </div>
      <button type="submit" disabled={!ready} className={cn(ctaClass(), "mt-7 w-full sm:w-auto")}>
        {t({ fa: "ثبت نمایشی درخواست", en: "Submit demo request" })}
      </button>
    </form>
  );
}

export function Contact() {
  const { t } = useSite();
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="noir relative isolate py-20 outline-hidden lg:py-32"
    >
      <div aria-hidden className="wine absolute inset-y-0 end-0 -z-10 hidden w-[32%] lg:block" />
      <div className="shell grid gap-14 lg:grid-cols-[4fr_7fr] lg:gap-20">
        <div className="flex flex-col">
          <SectionTitle
            id="contact-title"
            title={{ fa: "گفت‌وگو را شروع کنیم", en: "Let us begin the conversation" }}
            echo={{ fa: "تماس و مشاوره", en: "Consultation" }}
          />
          <dl className="mt-10 space-y-6 lg:mt-auto lg:pt-10">
            {contactDetails.map((detail) => (
              <div key={detail.label.en}>
                <dt className="text-sm text-detail">{t(detail.label)}</dt>
                <dd className="text-lg">
                  <span {...(detail.ltr && { dir: "ltr" })}>{t(detail.value)}</span>
                </dd>
              </div>
            ))}
            <div>
              <dt className="text-sm text-detail">
                {t({ fa: "شبکه‌های اجتماعی نمایشی", en: "Demo social links" })}
              </dt>
              <dd className="flex flex-wrap gap-x-6">
                <SocialLinks />
              </dd>
            </div>
          </dl>
        </div>
        <div className="border bg-(--ivory) p-6 text-(--forest) sm:p-10 lg:p-12">
          <LightScope>
            <ConsultationForm />
          </LightScope>
        </div>
      </div>
    </section>
  );
}

/** Restores the light tokens inside a dark section. */
function LightScope({ children }: { children: ReactNode }) {
  return <div className="ivory">{children}</div>;
}

export function SocialLinks() {
  const { t } = useSite();
  return socialLinks.map((link) => (
    <a
      key={link.href}
      href={link.href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex min-h-11 items-center underline decoration-champagne underline-offset-8 hover:text-detail"
    >
      {t(link.name)}
      <span className="sr-only">
        {" "}
        {t({
          fa: "(صفحه اصلی سرویس، در پنجره تازه)",
          en: "(service home page, opens in a new tab)",
        })}
      </span>
    </a>
  ));
}
