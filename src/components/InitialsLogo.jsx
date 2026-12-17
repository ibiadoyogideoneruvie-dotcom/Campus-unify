import React, { useEffect, useState, useRef, useCallback } from 'react';
import { ArrowRight } from 'lucide-react';
import './InitialsLogo.css';

export const InitialsLogo = ({ onAnimationEnd }) => {
  const [shifting, setShifting] = useState(false);
  const endedRef = useRef(false);
  const exitTimerRef = useRef(null);
  const onAnimationEndRef = useRef(onAnimationEnd);

  useEffect(() => {
    onAnimationEndRef.current = onAnimationEnd;
  }, [onAnimationEnd]);

  const triggerShiftToLogin = useCallback(() => {
    if (endedRef.current) return;
    endedRef.current = true;
    setShifting(true);

    // After the slide-up shift finishes (650ms), tell parent to unmount splash
    exitTimerRef.current = setTimeout(() => {
      if (onAnimationEndRef.current) onAnimationEndRef.current();
    }, 650);
  }, []);

  useEffect(() => {
    // 1. Draw SVG emblem & text: 1.8 seconds
    // 2. Automatically shift screen to reveal the login page
    const autoShiftTimer = setTimeout(() => {
      triggerShiftToLogin();
    }, 1900);

    return () => {
      clearTimeout(autoShiftTimer);
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
      }
    };
  }, [triggerShiftToLogin]);

  return (
    <div
      className={`campusunify-splash-overlay ${shifting ? 'slide-away' : ''}`}
      onClick={triggerShiftToLogin}
      title="Click to shift directly to login"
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

        {/* Shift to Login Button */}
        <button
          type="button"
          className="splash-continue-btn"
          onClick={(e) => {
            e.stopPropagation();
            triggerShiftToLogin();
          }}
        >
          <span>Shift to Login Page</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};
