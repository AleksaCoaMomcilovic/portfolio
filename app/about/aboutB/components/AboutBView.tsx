"use client";

import Image from "next/image";
import { useState } from "react";
import TransitionLink from "../../../../components/TransitionLink/TransitionLink";
import type {
  HeadingSubheadingBodyGalleryContent,
  ContentfulImage,
} from "../../../../types/pageContent.types";
import styles from "./styles.module.scss";
import { Bebas_Neue } from "next/font/google";

type AboutBViewProps = {
  content: HeadingSubheadingBodyGalleryContent | null;
};

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

function getImageAlt(
  image: ContentfulImage | null | undefined,
  fallback: string,
) {
  return image?.alt || image?.title || fallback;
}

const AboutBView = ({ content }: AboutBViewProps) => {
  const [isExiting, setIsExiting] = useState(false);
  if (!content) return null;

  return (
    <section
      className={`${styles.section} ${isExiting ? styles.isExiting : ""}`}
    >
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
        </div>
      ) : null}
      <div className={styles.textBlock}>
        {content.heading ? (
          <h1
            className={`${styles.heading} ${styles.delayedText} ${bebas.className}`}
          >
            {content.heading}
          </h1>
        ) : null}
        <div className={styles.bodyGroup}>
          {content.subheading ? (
            <h2 className={`${styles.subheading} ${styles.delayedText}`}>
              {content.subheading}
            </h2>
          ) : null}
          {content.body ? (
            <TransitionLink
              className={`${styles.backLink} ${styles.body} ${styles.delayedText} ${bebas.className}`}
              href="/about"
              beforeTransition={() => setIsExiting(true)}
              delayMs={100}
            >
              {content.body}
            </TransitionLink>
          ) : null}
        </div>
      </div>
    </section>
  );
};

export default AboutBView;
