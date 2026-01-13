"use client";

import React from "react";
import Card from "./Card";
import type {
  WorkPageContent,
  ContentfulVideo,
} from "../../../types/pageContent.types";
import styles from "./styles.module.scss";

export type WorkViewProps = {
  content: WorkPageContent;
};

function getVideoTitle(
  video: ContentfulVideo | null | undefined,
  fallback: string
) {
  return video?.title || video?.description || fallback;
}

const WorkView: React.FC<WorkViewProps> = ({ content }) => {
  return (
    <section className={styles.workView}>
      <div className={styles.container}>
        {content.headingBodyGallery ? (
          <div className={styles.block}>
            <Card
              heading={content.headingBodyGallery.heading}
              body={content.headingBodyGallery.body}
              buttonLabel={content.buttonLabel ?? undefined}
              sideHeading={content.headingBody?.heading}
              sideBody={content.headingBody?.body}
              video={content.headingBodyGallery.video}
              videoTitle={getVideoTitle(
                content.headingBodyGallery.video,
                "Work video"
              )}
            />
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default WorkView;
