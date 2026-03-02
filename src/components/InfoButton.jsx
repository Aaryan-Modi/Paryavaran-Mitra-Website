import { useState } from "react";
import "./InfoButton.css";

export default function InfoButton() {
  const [tooltipVisible, setTooltipVisible] = useState(false);

  const scrollToFooter = () => {
    document.getElementById("footer")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div
      className="info-btn-wrap"
      onMouseEnter={() => setTooltipVisible(true)}
      onMouseLeave={() => setTooltipVisible(false)}
    >
      {tooltipVisible && (
        <div className="info-btn__tooltip" role="tooltip">
          Contact &amp; Details
        </div>
      )}
      <button
        className="info-btn"
        onClick={scrollToFooter}
        aria-label="Contact and details — scroll to footer"
      >
        ⓘ
      </button>
    </div>
  );
}
