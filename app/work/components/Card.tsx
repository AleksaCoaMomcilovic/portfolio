"use client";

import { useEffect, useState } from "react";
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
  const [isClickSmall, setIsClickSmall] = useState(false);
  const [isTextSmall, setIsTextSmall] = useState(false);

  useEffect(() => {
    const textQuery = window.matchMedia("(max-width: 768px)");
    const clickQuery = window.matchMedia("(max-width: 650px)");

    const handleTextChange = (
      event: MediaQueryListEvent | MediaQueryList
    ) => {
      setIsTextSmall(event.matches);
    };

    const handleClickChange = (
      event: MediaQueryListEvent | MediaQueryList
    ) => {
      setIsClickSmall(event.matches);
    };

    handleTextChange(textQuery);
    handleClickChange(clickQuery);

    textQuery.addEventListener("change", handleTextChange);
    clickQuery.addEventListener("change", handleClickChange);
    return () => {
      textQuery.removeEventListener("change", handleTextChange);
      clickQuery.removeEventListener("change", handleClickChange);
    };
  }, []);

  const handleCollapse = () => {
    if (isClickSmall) {
      return;
    }
    if (!collapsed) {
      setCollapsed(true);
    }
  };

  const handleExpand = () => {
    if (isClickSmall) {
      return;
    }
    if (collapsed) {
      setCollapsed(false);
    }
  };

  const handleCardClick = () => {
    if (isClickSmall || collapsed) {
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
          {isTextSmall ? (
            <>
              {sideHeading ? <h3>{sideHeading}</h3> : null}
              {sideBody ? <p>{sideBody}</p> : null}
            </>
          ) : (
            <>
              {heading ? <h3>{heading}</h3> : null}
              {body ? <p>{body}</p> : null}
            </>
          )}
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
