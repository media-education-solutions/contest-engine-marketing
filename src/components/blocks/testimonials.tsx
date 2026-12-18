import Image from "next/image";
import Link from "next/link";
import { Quote } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Kicker } from "@/components/ui/play-mark";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/layout/section";

export type Testimonial = {
  id: string;
  /** Verbatim words, without quotation marks; the card adds them. */
  quote: string;
  name: string;
  event: string;
  role?: string;
  organization?: string;
  photo?: { src: string; alt: string };
  story?: { label: string; href: string };
};

export type TestimonialsProps = {
  kicker?: string;
  title: string;
  items: Testimonial[];
  /** Optional link under the cards. */
  cta?: { label: string; href: string };
  tone?: "default" | "muted";
};

/** Card width by quote count, so one or two quotes don't leave a gap. */
function cardWidth(count: number) {
  if (count === 1) return "w-full max-w-2xl";
  if (count === 2) return "w-full md:w-[calc(50%-0.625rem)]";
  return "w-full md:w-[calc(50%-0.625rem)] lg:w-[calc(33.333%-0.834rem)]";
}

/** Quote cards. Renders nothing while `items` is empty. */
export function Testimonials({
  kicker,
  title,
  items,
  cta,
  tone = "muted",
}: TestimonialsProps) {
  if (items.length === 0) return null;

  return (
    <Section tone={tone}>
      <div className="mx-auto max-w-2xl text-center">
        {kicker && (
          <Reveal>
            <Kicker>{kicker}</Kicker>
          </Reveal>
        )}
        <Reveal delay={80}>
          <h2 className="mt-4 text-3xl text-balance sm:text-4xl">{title}</h2>
        </Reveal>
      </div>

      {/* flex-wrap (not grid) so a partial last row centers */}
      <div className="mt-12 flex flex-wrap justify-center gap-5">
        {items.map((item, i) => {
          const affiliation = [item.role, item.organization]
            .filter(Boolean)
            .join(", ");
          return (
            <Reveal
              key={item.id}
              delay={(i % 3) * 90}
              className={cardWidth(items.length)}
            >
              <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6 sm:p-7">
                <Quote className="size-6 text-brand/40" aria-hidden />
                <blockquote className="mt-4 flex-1 text-xl leading-snug font-medium text-pretty">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-4 border-t border-border pt-4">
                  {item.photo && (
                    <Image
                      src={item.photo.src}
                      alt={item.photo.alt}
                      width={48}
                      height={48}
                      className="size-12 shrink-0 rounded-full object-cover"
                    />
                  )}
                  <div className="min-w-0">
                    <p className="font-medium">{item.name}</p>
                    {affiliation && (
                      <p className="text-sm text-muted-foreground">{affiliation}</p>
                    )}
                    <p className="text-sm text-muted-foreground">{item.event}</p>
                    {item.story && (
                      <Link
                        href={item.story.href}
                        className="mt-2 inline-block text-sm font-medium text-brand underline-offset-4 hover:underline"
                      >
                        {item.story.label}
                      </Link>
                    )}
                  </div>
                </figcaption>
              </figure>
            </Reveal>
          );
        })}
      </div>

      {cta && (
        <Reveal delay={120} className="mt-10 text-center">
          <Button asChild variant="outline" size="lg">
            <Link href={cta.href}>{cta.label}</Link>
          </Button>
        </Reveal>
      )}
    </Section>
  );
}
