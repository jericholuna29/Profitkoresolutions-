import React from 'react';

export default function AnimatedBackground() {
  return (
    <div className="ai-bg" aria-hidden="true">
      {/* Floating neural nodes */}
      <div className="ai-bg__nodes">
        {[...Array(20)].map((_, i) => (
          <div key={`node-${i}`} className={`ai-bg__node ai-bg__node--${i}`} />
        ))}
      </div>

      {/* Connection lines */}
      <svg className="ai-bg__connections" viewBox="0 0 1920 1080" preserveAspectRatio="none">
        <line className="ai-bg__line ai-bg__line--1" x1="10%" y1="20%" x2="35%" y2="45%" />
        <line className="ai-bg__line ai-bg__line--2" x1="25%" y1="10%" x2="60%" y2="30%" />
        <line className="ai-bg__line ai-bg__line--3" x1="50%" y1="60%" x2="80%" y2="25%" />
        <line className="ai-bg__line ai-bg__line--4" x1="70%" y1="80%" x2="95%" y2="50%" />
        <line className="ai-bg__line ai-bg__line--5" x1="15%" y1="70%" x2="45%" y2="90%" />
        <line className="ai-bg__line ai-bg__line--6" x1="40%" y1="15%" x2="75%" y2="65%" />
        <line className="ai-bg__line ai-bg__line--7" x1="60%" y1="5%" x2="90%" y2="40%" />
        <line className="ai-bg__line ai-bg__line--8" x1="5%" y1="50%" x2="30%" y2="80%" />
      </svg>

      {/* Pulsing gradient orbs */}
      <div className="ai-bg__orb ai-bg__orb--1" />
      <div className="ai-bg__orb ai-bg__orb--2" />
      <div className="ai-bg__orb ai-bg__orb--3" />

      {/* Grid overlay */}
      <div className="ai-bg__grid" />

      {/* Scan line effect */}
      <div className="ai-bg__scanline" />
    </div>
  );
}
