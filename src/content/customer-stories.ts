import type { StatRowProps } from "@/components/blocks/stat-row";
import { site } from "@/content/site";

/**
 * Every customer story on the site. To add one, add an entry to the list
 * below. Its page, its card on /customer-stories, the sitemap and llms.txt
 * all read from here, so no other file needs to change.
 *
 * Quotes live in `testimonials.ts`: set `storySlug` on a quote to this
 * story's `slug` and it appears on the story page.
 *
 * Get the customer's permission before naming them, and check every figure.
 */
export type CustomerStory = {
  /** URL segment: /customer-stories/<slug>. Don't change it once published. */
  slug: string;
  /** Customer or event name, shown above the headline. */
  customer: string;
  title: string;
  /** Shown under the title and on the card; also the search description. Aim for 160 characters or fewer. */
  summary: string;
  /** ISO date, for structured data. */
  publishedOn: string;
  stats: StatRowProps["items"];
  /** Rendered in order. 4-State uses: the event, how it ran, the results. */
  sections: { kicker?: string; title: string; paragraphs: string[] }[];
};

/** Cards appear in the order they are listed here. */
export const customerStories: CustomerStory[] = [
  {
    slug: "4-state",
    customer: "4-State Video Competition",
    title: "224 student entries, judged in one weekend",
    summary: `How the 4-State Video Competition used ${site.productName} to collect, judge, and share results for 224 student entries in 48 hours.`,
    publishedOn: "2026-12-18",
    stats: [
      { value: "224", label: "Entries" },
      { value: "32", label: "Categories" },
      { value: "23", label: "Judges" },
      { value: "16", label: "Schools" },
      { value: "48", label: "Hours" },
    ],
    sections: [
      {
        kicker: "The event",
        title: "More than a competition",
        paragraphs: [
          "Creative competitions do more than recognize winners. They inspire students to create, collaborate, and grow.",
          "The 4-State Video Competition brought student broadcasters and filmmakers to Missouri State University on November 6–8, 2026. Sixteen schools entered work across 32 categories and three divisions: Novice, Varsity, and Middle School. Everything had to be collected and judged within 48 hours, in time for a Sunday evening awards ceremony.",
        ],
      },
      {
        kicker: "How it ran",
        title: "One platform. Every phase.",
        paragraphs: [
          `Collect: ${site.productName} organized student submissions by school, division, and category, and kept entries and media accessible throughout the event.`,
          "Evaluate: 23 judges worked remotely, reviewing entries and applying performance ratings in one connected workflow.",
          "Activate: organizers managed placements and prepared the results for the closing awards ceremony.",
        ],
      },
      {
        kicker: "The results",
        title: "The value beyond winning",
        paragraphs: [
          "All 32 categories were completed, and every entry was rated. The 129 entries that didn’t place still came away with a performance rating, extending the educational value of the competition beyond the awards.",
          "Of the 224 entries, 182 involved more than one student, showing the collaboration behind student media production.",
          "The organizers now have a process they can use again for future competitions without rebuilding it.",
        ],
      },
    ],
  },
];

export const storyPath = (slug: string) => `/customer-stories/${slug}`;

export const findStory = (slug: string) =>
  customerStories.find((story) => story.slug === slug);
