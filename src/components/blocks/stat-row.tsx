import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/layout/section";

export type StatRowProps = {
  items: { value: string; label: string }[];
  tone?: "default" | "muted";
};

/** Headline numbers: two per row on phones, one row on desktop. */
export function StatRow({ items, tone = "default" }: StatRowProps) {
  return (
    <Section tone={tone} className="py-12 sm:py-16">
      <Reveal>
        {/* flex-wrap (not grid) so a partial last row centers */}
        <dl className="flex flex-wrap justify-center gap-y-8">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex w-1/2 flex-col-reverse gap-1 px-2 text-center sm:w-1/3 lg:w-auto lg:flex-1"
            >
              <dt className="text-sm text-muted-foreground">{item.label}</dt>
              <dd className="font-heading text-4xl font-bold text-brand sm:text-5xl">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </Section>
  );
}
