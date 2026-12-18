import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, articleSchema } from "@/lib/jsonld";
import { PageIntro } from "@/components/blocks/page-intro";
import { StatRow } from "@/components/blocks/stat-row";
import { Narrative } from "@/components/blocks/narrative";
import { Testimonials } from "@/components/blocks/testimonials";
import { CtaBanner } from "@/components/blocks/cta-banner";
import { customerStories, findStory, storyPath } from "@/content/customer-stories";
import { testimonialsForStory } from "@/content/testimonials";
import * as content from "@/content/pages/customer-stories";

type Props = { params: Promise<{ slug: string }> };

/** Unknown slugs 404 instead of rendering on demand. */
export const dynamicParams = false;

export function generateStaticParams() {
  return customerStories.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const story = findStory((await params).slug);
  if (!story) notFound();

  return pageMetadata({
    title: content.storyMetaTitle(story.customer),
    description: story.summary,
    path: storyPath(story.slug),
  });
}

export default async function CustomerStoryPage({ params }: Props) {
  const story = findStory((await params).slug);
  if (!story) notFound();

  /** Alternates section backgrounds; the quotes continue the pattern. */
  const toneAt = (i: number) => (i % 2 ? "muted" : "default");

  return (
    <>
      <JsonLd
        data={articleSchema({
          title: story.title,
          description: story.summary,
          path: storyPath(story.slug),
          publishedOn: story.publishedOn,
        })}
      />
      <PageIntro
        kicker={story.customer}
        title={story.title}
        subtitle={story.summary}
      />
      <StatRow items={story.stats} tone="muted" />
      {story.sections.map((section, i) => (
        <Narrative key={section.title} {...section} tone={toneAt(i)} />
      ))}
      <Testimonials
        {...content.quotes}
        items={testimonialsForStory(story.slug)}
        tone={toneAt(story.sections.length)}
      />
      <CtaBanner {...content.storyCtaBanner} />
    </>
  );
}
