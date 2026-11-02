import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import './InitialsLogo.css';

export const InitialsLogo = ({ onAnimationEnd }) => {
  const [fading, setFading] = useState(false);
  const endedRef = useRef(false);

  const handleFinish = () => {
    if (endedRef.current) return;
    endedRef.current = true;
    setFading(true);
    setTimeout(() => {
      if (onAnimationEnd) onAnimationEnd();
    }, 400);
  };

  useEffect(() => {
    // Automatically transition to login after drawing animation
    const fadeTimer = setTimeout(() => {
      setFading(true);
    }, 2100);

    const endTimer = setTimeout(() => {
      if (!endedRef.current) {
        endedRef.current = true;
        if (onAnimationEnd) onAnimationEnd();
      }
    }, 2500);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(endTimer);
    };
  }, []);

  return (
    <div
      className={`campusunify-splash-overlay ${fading ? 'fade-out' : ''}`}
      onClick={handleFinish}
      title="Click anywhere to continue to login"
    >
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

        {/* Quick Skip / Continue Prompt */}
        <button
          type="button"
          className="splash-continue-btn"
          onClick={(e) => {
            e.stopPropagation();
            handleFinish();
          }}
        >
          <span>Continue to Login & Site</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
