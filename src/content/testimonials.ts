import type { Testimonial } from "@/components/blocks/testimonials";

/**
 * Every customer quote on the site. Pages never copy quote text; they ask for
 * their quotes with `testimonialsFor("<page>")`.
 *
 * To add a quote, add one entry to the list below:
 *   id       unique, any short slug (one person can have several quotes)
 *   quote    their exact words, starting with a capital, WITHOUT quotation
 *            marks (the card adds them)
 *   name     who said it; get their permission first
 *   event    the contest or program it is about
 *   showOn   the pages it appears on; leave it as [] to bank a quote unpublished
 * Optional:
 *   role, organization
 *   photo    { src: "/assets/photo/...", alt: "..." }, cropped to a circle
 *   story    { label: "Read the story", href: "/..." }
 *   storySlug  the `slug` of a story in `customer-stories.ts`; also shows the
 *              quote on that story's page, whatever `showOn` says
 *
 * Cards appear in the order they are listed here. To use quotes on another
 * page, add its name to `TestimonialPage` and render the `Testimonials` block.
 */
export type TestimonialPage = "home" | "why";

type TestimonialEntry = Testimonial & {
  showOn: TestimonialPage[];
  storySlug?: string;
};

const FOUR_STATE_2026 = "4-State Video Competition, 2026";

const testimonials: TestimonialEntry[] = [
  {
    id: "dave-davis-4-state-2026",
    quote: "Made everyone’s job easier",
    name: "Dave Davis",
    role: "Founder & Manager",
    event: FOUR_STATE_2026,
    showOn: ["home", "why"],
    storySlug: "4-state",
  },
  {
    id: "brandon-goodwin-4-state-2026",
    quote: "1000% better and faster",
    name: "Brandon Goodwin",
    role: "Producer",
    event: FOUR_STATE_2026,
    showOn: ["home", "why"],
    storySlug: "4-state",
  },
  {
    id: "jan-sobbe-4-state-2026",
    quote: "So much easier this year",
    name: "Jan Sobbe",
    role: "Contest Coordinator",
    event: FOUR_STATE_2026,
    showOn: ["home", "why"],
    storySlug: "4-state",
  },
];

export function testimonialsFor(page: TestimonialPage): Testimonial[] {
  return testimonials.filter((item) => item.showOn.includes(page));
}

export function testimonialsForStory(slug: string): Testimonial[] {
  return testimonials.filter((item) => item.storySlug === slug);
}
