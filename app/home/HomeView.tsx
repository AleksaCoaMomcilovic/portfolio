import type { HomePageContent } from "../../types/pageContent.types";
import styles from "./styles.module.scss";
import { Alfa_Slab_One } from "next/font/google";
import TransitionLink from "@/components/TransitionLink/TransitionLink";
import ScrambleText from "@/components/ScrambleText/ScrambleText";

const alfa = Alfa_Slab_One({
  weight: "400",
  subsets: ["latin"],
});

type HomeViewProps = {
  content: HomePageContent;
};

const HomeView = ({ content }: HomeViewProps) => {
  const intro = content.headingSubheadingBodyHome;
  const detail = content.headingSubheadingBodyButtonHome;

  return (
    <section className={styles.home}>
      <div className={styles.topHalf}>
        {intro && (
          <>
            <div className={styles.topLeft}>
              <p className={styles.topText}>{intro.heading}</p>
            </div>
            <div className={styles.topCenter}>
              <p className={styles.topText}>{intro.subheading}</p>
            </div>
            <div className={styles.topRight}>
              <p className={styles.topText}>{intro.body}</p>
            </div>
          </>
        )}

        {detail && (
          <>
            <div className={styles.centerHeading}>
              <p className={`${styles.topText} ${alfa.className}`}>
                {detail.heading}
              </p>
            </div>
            <div className={styles.bottomLeft}>
              <TransitionLink href="/about" className={styles.topButton}>
                <ScrambleText text={detail.subheading} />
              </TransitionLink>
            </div>
            <div className={styles.bottomRight}>
              <TransitionLink href="/work" className={styles.topButton}>
                <ScrambleText text={detail.body} />
              </TransitionLink>
            </div>
            <div className={styles.bottomCenter}>
              <TransitionLink href="/contact" className={styles.topButton}>
                <ScrambleText text={detail.button} />
              </TransitionLink>
            </div>
          </>
        )}
      </div>
      <div className={styles.bottomHalf} />
    </section>
  );
};

export default HomeView;
