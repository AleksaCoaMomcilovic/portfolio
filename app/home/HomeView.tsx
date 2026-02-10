"use client";

import type { HomePageContent } from "../../types/pageContent.types";
import styles from "./styles.module.scss";
import { Alfa_Slab_One, Bebas_Neue } from "next/font/google";
import TransitionLink from "@/components/TransitionLink/TransitionLink";
import ScrambleText from "@/components/ScrambleText/ScrambleText";
import { useState } from "react";

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
});

const bebas = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
});

type HomeViewProps = {
  content: HomePageContent;
};

const HomeView = ({ content }: HomeViewProps) => {
  const intro = content.headingSubheadingBodyHome;
  const detail = content.headingSubheadingBodyButtonHome;
  const bottomBody = content.bodyHome;
  const gallery = content.galleryHome;
  const [isExiting, setIsExiting] = useState(false);

  return (
    <section className={`${styles.home} ${isExiting ? styles.isExiting : ""}`}>
      <div className={styles.topHalf}>
        {gallery?.video?.url && (
          <video className={styles.topVideo} autoPlay muted playsInline loop>
            <source src={gallery.video.url} />
          </video>
        )}
        {intro && (
          <>
            <div className={styles.topLeft}>
              <ScrambleText
                text={intro.heading}
                className={styles.topText}
                autoRandom
                minDelayMs={2000}
                maxDelayMs={5200}
                enableHover={false}
              />
            </div>
            <div className={styles.topCenter}>
              <ScrambleText
                text={intro.subheading}
                className={styles.topText}
                autoRandom
                minDelayMs={2600}
                maxDelayMs={5600}
                enableHover={false}
              />
            </div>
            <div className={styles.topRight}>
              <ScrambleText
                text={intro.body}
                className={styles.topText}
                autoRandom
                minDelayMs={2200}
                maxDelayMs={5400}
                enableHover={false}
              />
            </div>
          </>
        )}

        {detail && (
          <>
            <div className={styles.centerHeading}>
              <ScrambleText
                text={detail.heading}
                className={`${styles.topText} ${bebas.className}`}
                autoRandom
                minDelayMs={2800}
                maxDelayMs={6200}
                enableHover={false}
              />
            </div>
          </>
        )}
      </div>
      <div className={styles.bottomHalf}>
        {detail && (
          <>
            <div className={styles.bottomLeft}>
              <TransitionLink
                href="/about"
                className={`${styles.topButton} ${styles.delayedText}`}
                beforeTransition={() => setIsExiting(true)}
                delayMs={100}
              >
                <ScrambleText text={detail.subheading} />
              </TransitionLink>
            </div>
            <div className={styles.bottomRight}>
              <TransitionLink
                href="/work"
                className={`${styles.topButton} ${styles.delayedText}`}
                beforeTransition={() => setIsExiting(true)}
                delayMs={100}
              >
                <ScrambleText text={detail.body} />
              </TransitionLink>
            </div>
            <div className={styles.bottomCenter}>
              <TransitionLink
                href="/contact"
                className={`${styles.topButton} ${styles.delayedText}`}
                beforeTransition={() => setIsExiting(true)}
                delayMs={100}
              >
                <ScrambleText text={detail.button} />
              </TransitionLink>
            </div>
          </>
        )}
        {bottomBody && (
          <p
            className={`${styles.bottomText} ${styles.delayedText} ${bebas.className}`}
          >
            {bottomBody.body}
          </p>
        )}
      </div>
    </section>
  );
};

export default HomeView;
