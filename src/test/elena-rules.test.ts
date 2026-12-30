import { describe, expect, it } from "vitest";
import { highlight, search } from "@/lib/search";
import { validateConsultation } from "@/lib/consultation";

describe("search", () => {
  it("covers services, packages, products, FAQs and page content", () => {
    const groups = (q: string) => new Set(search(q, "en").map((i) => i.group));
    expect(groups("balayage")).toContain("services");
    expect(groups("golestan")).toContain("bridal");
    expect(groups("serum")).toContain("products");
    expect(groups("form send")).toContain("faq");
    expect(groups("opening hours")).toContain("page");
  });

  it("finds Persian text typed with Arabic letters or without the half-space", () => {
    expect(search("مانيكور", "fa").map((i) => i.target)).toContain("service-manicure");
    expect(search("حالت دهی", "fa").length).toBeGreaterThan(0);
  });

  it("returns nothing for unknown or blank terms", () => {
    expect(search("zzzz", "en")).toEqual([]);
    expect(search("  ", "fa")).toEqual([]);
  });

  it("highlights the searched term in the original text", () => {
    expect(highlight("Lash lift", "LIFT")).toEqual([
      { text: "Lash ", hit: false },
      { text: "lift", hit: true },
    ]);
  });
});

describe("consultation form", () => {
  const valid = { name: "سارا", phone: "۰۹۱۲ ۰۰۰ ۰۰۰۰", service: "bridal", time: "morning" };

  it("accepts a complete form with Persian digits", () => {
    expect(validateConsultation(valid)).toEqual({});
  });

  it("requires name, number, service and time", () => {
    const errors = validateConsultation({ name: "", phone: "", service: "", time: "" });
    expect(Object.keys(errors).sort()).toEqual(["name", "phone", "service", "time"]);
  });

  it("rejects a number that is not a phone number", () => {
    expect(validateConsultation({ ...valid, phone: "abc12345678" }).phone).toBeDefined();
  });
});
