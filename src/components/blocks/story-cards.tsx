import Link from "next/link";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

export type StoryCardsProps = {
  items: {
    href: string;
    kicker: string;
    title: string;
    summary: string;
    linkLabel: string;
  }[];
};

/** Story cards. Each whole card is one link. */
export function StoryCards({ items }: StoryCardsProps) {
  return (
    <Section>
      <div
        className={cn(
          "grid gap-5",
          items.length === 1 ? "mx-auto max-w-2xl" : "md:grid-cols-2",
        )}
      >
        {items.map((item, i) => (
          <Reveal key={item.href} delay={(i % 2) * 90}>
            <Link
              href={item.href}
              className="flex h-full cursor-pointer flex-col rounded-xl border border-border bg-card p-6 outline-none select-none focus-visible:ring-3 focus-visible:ring-ring/50 sm:p-7"
            >
              <p className="text-sm font-medium text-muted-foreground">{item.kicker}</p>
              <h2 className="mt-3 text-2xl text-balance">{item.title}</h2>
              <p className="mt-3 flex-1 leading-relaxed text-muted-foreground">
                {item.summary}
              </p>
              <span aria-hidden className="mt-6 text-sm font-medium text-brand">
                {item.linkLabel}
              </span>
            </Link>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
