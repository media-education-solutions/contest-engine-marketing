import type { ReactNode } from "react";
import { Kicker, PlayMark } from "@/components/ui/play-mark";
import { Reveal } from "@/components/ui/reveal";
import { Section } from "@/components/layout/section";
import { cn } from "@/lib/utils";

export type MediaStep = {
  id: string;
  title: string;
  body: string;
  bullets?: string[];
  /** Screenshot or video. A step without one runs its copy across the full row. */
  media?: ReactNode;
};

export type MediaStepsProps = {
  id?: string;
  kicker?: string;
  title: string;
  intro?: string;
  steps: MediaStep[];
  tone?: "default" | "muted";
};

/** Numbered walkthrough, one row per step, each with its own screenshot or video. */
export function MediaSteps({
  id,
  kicker,
  title,
  intro,
  steps,
  tone = "default",
}: MediaStepsProps) {
  return (
    <Section id={id} tone={tone}>
      <div className="mx-auto max-w-2xl text-center">
        {kicker && (
          <Reveal>
            <Kicker>{kicker}</Kicker>
          </Reveal>
        )}
        <Reveal delay={80}>
          <h2 className="mt-4 text-3xl text-balance sm:text-4xl">{title}</h2>
        </Reveal>
        {intro && (
          <Reveal delay={160}>
            <p className="mt-4 text-lg leading-relaxed text-balance text-muted-foreground">
              {intro}
            </p>
          </Reveal>
        )}
      </div>

      <ol className="mt-12 space-y-10 sm:mt-16 sm:space-y-14">
        {steps.map((step, i) => (
          <li
            key={step.id}
            className={cn(
              "grid items-center gap-8 border-t border-border pt-10 sm:pt-14",
              step.media && "lg:grid-cols-2 lg:gap-16",
            )}
          >
            <Reveal>
              <div className="flex gap-4 sm:gap-6">
                <span
                  aria-hidden
                  className="flex size-11 shrink-0 items-center justify-center rounded-full border-2 border-brand/20 bg-brand/5 font-heading text-lg font-bold text-brand sm:size-14 sm:text-xl"
                >
                  {i + 1}
                </span>
                <div
                  className={cn(
                    "min-w-0 flex-1",
                    !step.media && "lg:grid lg:grid-cols-2 lg:gap-16",
                  )}
                >
                  <div>
                    <h3 className="text-2xl text-balance">{step.title}</h3>
                    <p className="mt-3 leading-relaxed text-muted-foreground">
                      {step.body}
                    </p>
                  </div>
                  {step.bullets && step.bullets.length > 0 && (
                    <ul className={cn("mt-5 space-y-3", !step.media && "lg:mt-1")}>
                      {step.bullets.map((bullet) => (
                        <li key={bullet} className="flex items-start gap-3 leading-relaxed">
                          <PlayMark className="mt-1.5 shrink-0" />
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            </Reveal>

            {step.media && (
              <Reveal delay={120} className="min-w-0">
                <div className="rounded-xl border border-border bg-card shadow-[0_24px_60px_-28px_rgb(50_1_10/0.3)]">
                  {step.media}
                </div>
              </Reveal>
            )}
          </li>
        ))}
      </ol>
    </Section>
  );
}
