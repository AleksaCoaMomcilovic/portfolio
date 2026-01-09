"use client";

import { useState } from "react";
import "./Card.scss";

const Card = () => {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="work-stage">
      <button
        className={`work-card ${collapsed ? "is-collapsed" : "is-expanded"}`}
        onClick={() => setCollapsed((prev) => !prev)}
        aria-label="Toggle card animation"
        type="button"
      />
    </div>
  );
};

export default Card;
