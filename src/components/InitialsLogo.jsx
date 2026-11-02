import React, { useEffect, useState } from 'react';
import './InitialsLogo.css';

export const InitialsLogo = ({ onAnimationEnd }) => {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    // Total animation runtime: 2.4s draw & glow, then smooth fadeout
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2400);

    const endTimer = setTimeout(() => {
      if (onAnimationEnd) onAnimationEnd();
    }, 2900);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, [onAnimationEnd]);

  return (
    <div className={`campusunify-splash-overlay ${fading ? 'fade-out' : ''}`}>
      <div className="campusunify-splash-content">
        {/* Animated SVG Emblem with drawing keyframes */}
        <div className="svg-logo-wrapper">
          <svg
            className="drawing-svg-emblem"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Outer Hex Shield Path */}
            <polygon
              className="draw-path shield-path"
              points="50,6 90,26 90,74 50,94 10,74 10,26"
            />
            {/* Inner University Graduation Cap Icon */}
            <path
              className="draw-path cap-top-path"
              d="M50 28 L82 42 L50 56 L18 42 Z"
            />
            <path
              className="draw-path cap-bottom-path"
              d="M32 49 L32 64 C32 72 68 72 68 64 L68 49"
            />
            <line
              className="draw-path tassel-path"
              x1="76"
              y1="45"
              x2="76"
              y2="63"
            />
            <circle
              className="tassel-dot"
              cx="76"
              cy="65"
              r="2.5"
            />
          </svg>
        </div>

        {/* Drawn & Animated Brand Name */}
        <div className="brand-text-container">
          <svg className="drawing-svg-text" viewBox="0 0 460 70">
            <text
              x="50%"
              y="52"
              textAnchor="middle"
              className="svg-brand-text"
            >
              CampusUnify
            </text>
          </svg>
          <div className="splash-subtitle">DELTA STATE HIGHER INSTITUTIONS NETWORK</div>
        </div>

        {/* Loading shimmer line */}
        <div className="splash-progress-track">
          <div className="splash-progress-bar"></div>
        </div>
      </div>
    </div>
  );
};
