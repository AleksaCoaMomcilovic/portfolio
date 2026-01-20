"use client";

import Image from "next/image";
import TransitionLink from "../../../../components/TransitionLink/TransitionLink";
import type {
  HeadingSubheadingBodyGalleryContent,
  ContentfulImage,
} from "../../../../types/pageContent.types";
import styles from "./styles.module.scss";

type AboutBViewProps = {
  content: HeadingSubheadingBodyGalleryContent | null;
};

function getImageAlt(image: ContentfulImage | null | undefined, fallback: string) {
  return image?.alt || image?.title || fallback;
}

const AboutBView = ({ content }: AboutBViewProps) => {
  if (!content) return null;

  return (
    <section className={styles.section}>
      {content.image?.url ? (
        <div className={styles.imageWrap}>
          <Image
            className={styles.image}
            src={content.image.url}
            width={content.image.width ?? 1600}
            height={content.image.height ?? 900}
            alt={getImageAlt(content.image, "About B image")}
            priority
          />
          {content.heading ? (
            <h1 className={styles.heading}>{content.heading}</h1>
          ) : null}
        </div>
      ) : null}
      <div className={styles.textBlock}>
        {content.subheading ? (
          <h2 className={styles.subheading}>{content.subheading}</h2>
        ) : null}
        {content.body ? <p className={styles.body}>{content.body}</p> : null}
      </div>
      <div className={styles.backRow}>
        <TransitionLink className={styles.backLink} href="/about">
          Back
        </TransitionLink>
      </div>
    </section>
  );
};

export default AboutBView;
