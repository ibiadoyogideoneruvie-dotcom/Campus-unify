import React, { useEffect, useState } from 'react';
import './InitialsLogo.css';

export const InitialsLogo = ({ onAnimationEnd }) => {
  const [animate, setAnimate] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimate(false);
      if (onAnimationEnd) onAnimationEnd();
    }, 2000); // 2 seconds animation
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className={`initials-logo-overlay ${animate ? 'animate' : ''}`}>
      <div className="logo-circle">
        <span className="logo-text">IB</span>
      </div>
    </div>
  );
};
