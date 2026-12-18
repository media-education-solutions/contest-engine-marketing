import type { PageIntroProps } from "@/components/blocks/page-intro";
import type { CtaBannerProps } from "@/components/blocks/cta-banner";
import { site } from "@/content/site";

/** Copy shared by the stories list and every story page. Stories live in `content/customer-stories.ts`. */

export const metaTitle = "Customer Stories";

/** Search title for a story page; names the customer, which the headline may not. */
export const storyMetaTitle = (customer: string) => `${customer} Customer Story`;

export const intro = {
  kicker: "Customer stories",
  title: "Real contests, start to finish.",
  subtitle: `See how organizers use ${site.productName} to collect entries, judge them, and share the results.`,
} satisfies PageIntroProps;

export const cardLinkLabel = "Read the story";

export const quotes = {
  kicker: "In their words",
  title: "What the team said",
};

export const ctaBanner: CtaBannerProps = {
  title: "Running a media contest?",
  subtitle: "Tell us about it and we'll show you how it would work.",
  cta: { label: "Talk to Us", href: "/contact" },
};

export const storyCtaBanner: CtaBannerProps = {
  ...ctaBanner,
  secondaryCta: { label: "All Customer Stories", href: "/customer-stories" },
};
