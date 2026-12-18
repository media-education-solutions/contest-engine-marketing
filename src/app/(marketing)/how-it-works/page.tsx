import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { PageIntro } from "@/components/blocks/page-intro";
import { FeatureSplit } from "@/components/blocks/feature-split";
import { MediaSteps } from "@/components/blocks/media-steps";
import { CtaBanner } from "@/components/blocks/cta-banner";
import { VideoEmbed } from "@/components/blocks/video-embed";
import * as content from "@/content/pages/how-it-works";
import {
  contestSetupClip,
  ownerDashboardClip,
  rankingClip,
  registrationClip,
  studentResultsClip,
  studentSubmissionClip,
} from "@/content/product-media";

export const metadata = pageMetadata({
  title: "How It Works",
  description: content.intro.subtitle,
  path: "/how-it-works",
});

const studentMedia: Record<content.StudentStepId, ReactNode> = {
  join: <VideoEmbed {...registrationClip} />,
  submit: <VideoEmbed {...studentSubmissionClip} />,
  results: <VideoEmbed {...studentResultsClip} />,
};

export default function HowItWorksPage() {
  return (
    <>
      <PageIntro {...content.intro} />

      <FeatureSplit {...content.organizers} media={<VideoEmbed {...contestSetupClip} />} />
      <MediaSteps
        {...content.studentExperience}
        steps={content.studentExperience.steps.map((step) => ({
          ...step,
          media: studentMedia[step.id],
        }))}
      />
      <FeatureSplit {...content.judges} media={<VideoEmbed {...rankingClip} />} />
      <FeatureSplit {...content.results} media={<VideoEmbed {...ownerDashboardClip} />} />

      <CtaBanner {...content.ctaBanner} />
    </>
  );
}
