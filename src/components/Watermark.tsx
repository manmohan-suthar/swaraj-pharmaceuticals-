/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function Watermark() {
  return (
    <div className="fixed inset-0 pointer-events-none select-none z-0 overflow-hidden opacity-[0.04]">
      {/* Dynamic drifting large molecular rings */}
      <svg
        className="absolute top-1/4 -right-12 w-[600px] h-[600px] text-primary-blue animate-molecular"
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.4"
      >
        {/* Interconnected Hexagons */}
        <polygon points="50,15 70,25 70,45 50,55 30,45 30,25" />
        <polygon points="70,25 90,15 105,25 105,45 90,55 70,45" />
        <polygon points="30,25 10,15 -5,25 -5,45 10,55 30,45" />
        <polygon points="50,55 70,65 70,85 50,95 30,85 30,65" />
        <polygon points="70,65 90,55 105,65 105,85 90,95 70,85" />
        <polygon points="30,65 10,55 -5,65 -5,85 10,95 30,85" />
        
        {/* Additional covalent bond indicators */}
        <circle cx="50" cy="15" r="1.2" fill="currentColor" />
        <circle cx="70" cy="25" r="1.2" fill="currentColor" />
        <circle cx="70" cy="45" r="1.2" fill="currentColor" />
        <circle cx="50" cy="55" r="1.2" fill="currentColor" />
        <circle cx="30" cy="45" r="1.2" fill="currentColor" />
        <circle cx="30" cy="25" r="1.2" fill="currentColor" />
        <circle cx="90" cy="15" r="1.2" fill="currentColor" />
        <circle cx="90" cy="55" r="1.2" fill="currentColor" />
        <circle cx="10" cy="15" r="1.2" fill="currentColor" />
        <circle cx="10" cy="55" r="1.2" fill="currentColor" />
        <circle cx="50" cy="95" r="1.2" fill="currentColor" />
      </svg>
      
      {/* Secondary cluster in bottom left */}
      <svg
        className="absolute -bottom-16 -left-16 w-[500px] h-[500px] text-sky-accent animate-molecular"
        style={{ animationDirection: 'reverse', animationDuration: '45s' }}
        viewBox="0 0 100 100"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.3"
      >
        <polygon points="50,15 70,25 70,45 50,55 30,45 30,25" />
        <polygon points="70,25 90,15 105,25 105,45 90,55 70,45" />
        <polygon points="30,25 10,15 -5,25 -5,45 10,55 30,45" />
        <polygon points="50,55 70,65 70,85 50,95 30,85 30,65" />
        
        <line x1="50" y1="15" x2="50" y2="5" strokeDasharray="1 1" />
        <line x1="90" y1="15" x2="90" y2="5" strokeDasharray="1 1" />
        <line x1="10" y1="15" x2="10" y2="5" strokeDasharray="1 1" />
      </svg>
    </div>
  );
}
