/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isCta, setIsCta] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Disable on mobile/touch screens
    const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    if (isTouchDevice) return;

    setIsVisible(true);

    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      const isInteractive = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.closest('button') || 
        target.closest('a') ||
        target.classList.contains('interactive-item');

      setIsHovered(!!isInteractive);

      // Check if hovering CTA Button
      const isCtaButton = 
        target.classList.contains('bg-cta-orange') || 
        target.closest('.bg-cta-orange') ||
        target.classList.contains('cta-trigger');
      
      setIsCta(!!isCtaButton);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* 36px/56px Ring */}
      <div
        className="fixed pointer-events-none z-50 rounded-full transition-all duration-150 ease-out -translate-x-1/2 -translate-y-1/2"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          width: isHovered ? '56px' : '36px',
          height: isHovered ? '56px' : '36px',
          border: `1.5px solid ${isCta ? '#3EA8E5' : isHovered ? '#1A6FBF' : '#1A6FBF66'}`,
          backgroundColor: isCta 
            ? 'rgba(62, 168, 229, 0.08)' 
            : isHovered 
            ? 'rgba(26, 111, 191, 0.06)' 
            : 'transparent',
        }}
      />
      {/* 12px Dot */}
      <div
        className="fixed pointer-events-none z-50 rounded-full w-3 h-3 bg-primary-blue -translate-x-1/2 -translate-y-1/2 transition-transform duration-75"
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          backgroundColor: isCta ? '#3EA8E5' : '#1A6FBF',
          transform: `translate(-50%, -50%) scale(${isHovered ? 0.8 : 1})`,
        }}
      />
    </>
  );
}
