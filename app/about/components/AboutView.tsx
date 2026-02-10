"use client";

import Image from "next/image";
import TransitionLink from "../../../components/TransitionLink/TransitionLink";
import type {
  AboutPageContent,
  ContentfulImage,
} from "../../../types/pageContent.types";
import styles from "./styles.module.scss";
import { Alfa_Slab_One, Bebas_Neue } from "next/font/google";
import { useEffect, useState } from "react";

export type AboutViewProps = {
  content: AboutPageContent;
};

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

function getImageAlt(
  image: ContentfulImage | null | undefined,
  fallback: string
) {
  return image?.alt || image?.title || fallback;
}

const AboutView = ({ content }: AboutViewProps) => {
  const buttonLabel = content.aboutButtonLabel ?? "View";
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const handleTransition = () => setIsExiting(true);
    window.addEventListener("page-transition-start", handleTransition);
    return () => {
      window.removeEventListener("page-transition-start", handleTransition);
    };
  }, []);

  return (
    <section
      className={`${styles.aboutView} ${isExiting ? styles.isExiting : ""}`}
    >
      <div className={styles.container}>
        {content.aboutSectionA ? (
          <div className={styles.block}>
            {content.aboutSectionA.heading ? (
              <h2 className={`${styles.sectionHeading} ${alfa.className}`}>
                {content.aboutSectionA.heading}
              </h2>
            ) : null}
            {content.aboutSectionA.subheading ? (
              <h3 className={styles.subheading}>
                {content.aboutSectionA.subheading}
              </h3>
            ) : null}
            {content.aboutSectionA.image?.url ? (
              <div className={styles.imageWrap}>
                <Image
                  className={styles.image}
                  src={content.aboutSectionA.image.url}
                  width={content.aboutSectionA.image.width ?? 1200}
                  height={content.aboutSectionA.image.height ?? 800}
                  alt={getImageAlt(content.aboutSectionA.image, "About image")}
                  priority
                />
              </div>
            ) : null}
            {content.aboutSectionA.body ? (
              <div className={styles.bodyWrap}>
                <p
                  className={`${styles.body} ${styles.delayedText} ${bebas.className}`}
                >
                  {content.aboutSectionA.body}
                </p>
              </div>
            ) : null}
            <TransitionLink
              className={`${styles.viewButton} ${styles.delayedText}`}
              href="/about/aboutA"
              beforeTransition={() => setIsExiting(true)}
              delayMs={100}
            >
              <span className={styles.buttonLg}>
                <span className={styles.buttonSl} aria-hidden="true" />
                <span className={styles.buttonText}>{buttonLabel}</span>
              </span>
            </TransitionLink>
          </div>
        ) : null}
        {content.aboutSectionB ? (
          <div className={styles.block}>
            {content.aboutSectionB.heading ? (
              <h2 className={`${styles.sectionHeading} ${alfa.className}`}>
                {content.aboutSectionB.heading}
              </h2>
            ) : null}
            {content.aboutSectionB.subheading ? (
              <h3 className={styles.subheading}>
                {content.aboutSectionB.subheading}
              </h3>
            ) : null}
            {content.aboutSectionB.image?.url ? (
              <div className={styles.imageWrap}>
                <Image
                  className={styles.image}
                  src={content.aboutSectionB.image.url}
                  width={content.aboutSectionB.image.width ?? 1200}
                  height={content.aboutSectionB.image.height ?? 800}
                  alt={getImageAlt(content.aboutSectionB.image, "About image")}
                />
              </div>
            ) : null}
            {content.aboutSectionB.body ? (
              <div className={styles.bodyWrap}>
                <p
                  className={`${styles.body} ${styles.delayedText} ${bebas.className}`}
                >
                  {content.aboutSectionB.body}
                </p>
              </div>
            ) : null}
            <TransitionLink
              className={`${styles.viewButton} ${styles.delayedText}`}
              href="/about/aboutB"
              beforeTransition={() => setIsExiting(true)}
              delayMs={100}
            >
              <span className={styles.buttonLg}>
                <span className={styles.buttonSl} aria-hidden="true" />
                <span className={styles.buttonText}>{buttonLabel}</span>
              </span>
            </TransitionLink>
          </div>
        ) : null}
        {content.aboutSectionC ? (
          <div className={styles.block}>
            {content.aboutSectionC.heading ? (
              <h2 className={`${styles.sectionHeading} ${alfa.className}`}>
                {content.aboutSectionC.heading}
              </h2>
            ) : null}
            {content.aboutSectionC.subheading ? (
              <h3 className={styles.subheading}>
                {content.aboutSectionC.subheading}
              </h3>
            ) : null}
            {content.aboutSectionC.image?.url ? (
              <div className={styles.imageWrap}>
                <Image
                  className={styles.image}
                  src={content.aboutSectionC.image.url}
                  width={content.aboutSectionC.image.width ?? 1200}
                  height={content.aboutSectionC.image.height ?? 800}
                  alt={getImageAlt(content.aboutSectionC.image, "About image")}
                />
              </div>
            ) : null}
            {content.aboutSectionC.body ? (
              <div className={styles.bodyWrap}>
                <p
                  className={`${styles.body} ${styles.delayedText} ${bebas.className}`}
                >
                  {content.aboutSectionC.body}
                </p>
              </div>
            ) : null}
            <TransitionLink
              className={`${styles.viewButton} ${styles.delayedText}`}
              href="/about/aboutC"
              beforeTransition={() => setIsExiting(true)}
              delayMs={100}
            >
              <span className={styles.buttonLg}>
                <span className={styles.buttonSl} aria-hidden="true" />
                <span className={styles.buttonText}>{buttonLabel}</span>
              </span>
            </TransitionLink>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default AboutView;
