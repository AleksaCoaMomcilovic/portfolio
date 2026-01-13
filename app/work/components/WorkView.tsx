"use client";

import Image from "next/image";
import type { WorkPageContent, ContentfulImage } from "../../../types/pageContent.types";

type WorkViewProps = {
  content: WorkPageContent;
};

function getImageAlt(image: ContentfulImage | null | undefined, fallback: string) {
  return image?.alt || image?.title || fallback;
}

const WorkView = ({ content }: WorkViewProps) => {
  return (
    <section className="work-content">
      {content.headingGallery ? (
        <div className="work-block">
          {content.headingGallery.heading ? (
            <h1>{content.headingGallery.heading}</h1>
          ) : null}
          {content.headingGallery.image?.url ? (
            <Image
              src={content.headingGallery.image.url}
              width={content.headingGallery.image.width ?? 1200}
              height={content.headingGallery.image.height ?? 800}
              alt={getImageAlt(content.headingGallery.image, "Work image")}
              priority
            />
          ) : null}
        </div>
      ) : null}
      {content.headingBodyGallery ? (
        <div className="work-block">
          {content.headingBodyGallery.heading ? (
            <h2>{content.headingBodyGallery.heading}</h2>
          ) : null}
          {content.headingBodyGallery.body ? (
            <p>{content.headingBodyGallery.body}</p>
          ) : null}
          {content.headingBodyGallery.image?.url ? (
            <Image
              src={content.headingBodyGallery.image.url}
              width={content.headingBodyGallery.image.width ?? 1200}
              height={content.headingBodyGallery.image.height ?? 800}
              alt={getImageAlt(
                content.headingBodyGallery.image,
                "Work image",
              )}
            />
          ) : null}
        </div>
      ) : null}
    </section>
  );
};

export default WorkView;
