"use client";

import { useState } from "react";
import type { ContentfulVideo } from "../../../types/pageContent.types";
import "./Card.scss";

type CardProps = {
  heading?: string;
  body?: string;
  buttonLabel?: string;
  sideHeading?: string;
  sideBody?: string;
  video?: ContentfulVideo | null;
  videoTitle?: string;
  linkUrl?: string;
};

const Card = ({
  heading,
  body,
  buttonLabel,
  sideHeading,
  sideBody,
  video,
  videoTitle,
  linkUrl,
}: CardProps) => {
  const [collapsed, setCollapsed] = useState(false);

  const handleCollapse = () => {
    if (!collapsed) {
      setCollapsed(true);
    }
  };

  const handleExpand = () => {
    if (collapsed) {
      setCollapsed(false);
    }
  };

  const handleCardClick = () => {
    if (collapsed) {
      const targetUrl = linkUrl || "https://www.hidonix.com/";
      window.open(targetUrl, "_blank", "noopener,noreferrer");
      return;
    }

    handleCollapse();
  };

  return (
    <div className="work-stage">
      <div
        className={`work-card ${collapsed ? "is-collapsed" : "is-expanded"}`}
        onClick={handleCardClick}
        role="button"
        tabIndex={collapsed ? -1 : 0}
        aria-label="Collapse card"
      >
        <span className="work-card__media">
          {video?.url ? (
            <video
              src={video.url}
              className="work-card__video"
              muted
              loop
              autoPlay
              playsInline
              preload="metadata"
              aria-label={videoTitle || "Work video"}
            />
          ) : null}
        </span>
        <span className="work-card__overlay" aria-hidden="true" />
        <span className="work-card__content">
          {heading ? <h3>{heading}</h3> : null}
          {body ? <p>{body}</p> : null}
        </span>
      </div>
      <button
        className="work-card__reset"
        type="button"
        onClick={handleExpand}
      >
        <span>{buttonLabel || "Back"}</span>
      </button>
      {sideHeading || sideBody ? (
        <div className="work-stage__side">
          {sideHeading ? <h4>{sideHeading}</h4> : null}
          {sideBody ? <p>{sideBody}</p> : null}
        </div>
      ) : null}
    </div>
  );
};

export default Card;
