import type { Text } from "@/data/types";

export type ConsultationField = "name" | "phone" | "service" | "time";
export type ConsultationValues = Record<ConsultationField, string>;
export type ConsultationErrors = Partial<Record<ConsultationField, Text>>;

/** Accepts Persian, Arabic and Latin digits with common separators. */
export function phoneDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/[\s()\-+.]/g, "");
}

export function validateConsultation(values: ConsultationValues): ConsultationErrors {
  const errors: ConsultationErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = { fa: "لطفاً نام خود را بنویسید.", en: "Please enter your name." };
  }
  if (!/^\d{8,15}$/.test(phoneDigits(values.phone))) {
    errors.phone = {
      fa: "شماره تماس باید ۸ تا ۱۵ رقم باشد.",
      en: "A contact number needs 8 to 15 digits.",
    };
  }
  if (!values.service) {
    errors.service = { fa: "یک خدمت را انتخاب کنید.", en: "Choose a service." };
  }
  if (!values.time) {
    errors.time = { fa: "زمان مناسب تماس را انتخاب کنید.", en: "Choose a contact time." };
  }
  return errors;
}
