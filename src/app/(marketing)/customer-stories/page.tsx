import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/blocks/page-intro";
import { StoryCards } from "@/components/blocks/story-cards";
import { CtaBanner } from "@/components/blocks/cta-banner";
import { customerStories, storyPath } from "@/content/customer-stories";
import * as content from "@/content/pages/customer-stories";

export const metadata = pageMetadata({
  title: content.metaTitle,
  description: content.intro.subtitle,
  path: "/customer-stories",
});

export default function CustomerStoriesPage() {
  return (
    <>
      <PageIntro {...content.intro} />
      <StoryCards
        items={customerStories.map((story) => ({
          href: storyPath(story.slug),
          kicker: story.customer,
          title: story.title,
          summary: story.summary,
          linkLabel: content.cardLinkLabel,
        }))}
      />
      <CtaBanner {...content.ctaBanner} />
    </>
  );
}
