import {
  ArrowUp,
  Flower2,
  Gem,
  House,
  Images,
  Mail,
  MessageCircle,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import type { Text } from "@/data/types";
import { useActiveSection } from "@/lib/page-position";
import { cn } from "@/lib/utils";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useSite } from "./site-context";

/** `compact` items also fit the phone bar; the others start on wider screens. */
const items: { id: string; name: Text; icon: LucideIcon; compact?: boolean }[] = [
  { id: "top", name: { fa: "خانه", en: "Home" }, icon: House, compact: true },
  { id: "packages", name: { fa: "پکیج‌ها", en: "Packages" }, icon: Gem, compact: true },
  { id: "looks", name: { fa: "سبک‌ها", en: "Looks" }, icon: Sparkles },
  { id: "services", name: { fa: "خدمات", en: "Services" }, icon: Flower2, compact: true },
  { id: "stories", name: { fa: "گالری", en: "Gallery" }, icon: Images },
  { id: "conversation", name: { fa: "گفتگو", en: "Chat" }, icon: MessageCircle, compact: true },
  { id: "contact", name: { fa: "تماس", en: "Contact" }, icon: Mail, compact: true },
];

/**
 * Fixed icon navigation: a column in its own gutter on desktop, a bar at the foot
 * of smaller screens. The page leaves room for both, so nothing is covered.
 */
export function SectionRail() {
  const { t, dir } = useSite();
  const active = useActiveSection(items.map((item) => item.id));
  return (
    <TooltipProvider delayDuration={150}>
      <nav
        aria-label={t({ fa: "ناوبری بخش‌ها", en: "Section shortcuts" })}
        className="soft fixed inset-x-0 bottom-0 z-40 flex border-t pb-[env(safe-area-inset-bottom)] lg:inset-y-0 lg:start-auto lg:w-(--rail) lg:flex-col lg:items-center lg:justify-center lg:gap-1 lg:border-s lg:border-t-0 lg:pb-0"
      >
        {items.map(({ id, name, icon: Icon, compact }) => (
          <Tooltip key={id}>
            <TooltipTrigger asChild>
              <a
                href={`#${id}`}
                aria-label={t(name)}
                {...(active === id && { "aria-current": "true" as const })}
                className={cn(
                  "relative h-17 flex-1 flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground aria-current:text-foreground lg:size-13 lg:flex-none",
                  "after:absolute after:inset-x-3 after:top-0 after:h-0.5 after:bg-(--espresso) after:opacity-0 aria-current:after:opacity-100 lg:after:inset-x-auto lg:after:inset-y-2 lg:after:start-0 lg:after:h-auto lg:after:w-0.5",
                  compact ? "flex" : "hidden md:flex",
                )}
              >
                <Icon aria-hidden className="size-5" strokeWidth={1.4} />
                <span aria-hidden className="text-[0.7rem] leading-snug lg:hidden">
                  {t(name)}
                </span>
              </a>
            </TooltipTrigger>
            <TooltipContent
              side={dir === "rtl" ? "right" : "left"}
              className="max-lg:hidden"
            >
              {t(name)}
            </TooltipContent>
          </Tooltip>
        ))}
        <Tooltip>
          <TooltipTrigger asChild>
            <a
              href="#top"
              aria-label={t({ fa: "بازگشت به بالا", en: "Back to top" })}
              className="hidden h-17 flex-1 flex-col items-center justify-center gap-0.5 text-muted-foreground transition-colors hover:text-foreground md:flex lg:mt-3 lg:size-13 lg:flex-none lg:border-t"
            >
              <ArrowUp aria-hidden className="size-5" strokeWidth={1.4} />
              <span aria-hidden className="text-[0.7rem] leading-snug lg:hidden">
                {t({ fa: "بالا", en: "Top" })}
              </span>
            </a>
          </TooltipTrigger>
          <TooltipContent side={dir === "rtl" ? "right" : "left"} className="max-lg:hidden">
            {t({ fa: "بازگشت به بالا", en: "Back to top" })}
          </TooltipContent>
        </Tooltip>
      </nav>
    </TooltipProvider>
  );
}
