import React from 'react';

interface LogoProps {
  className?: string;
  lightMode?: boolean; // If true, text will be white (for dark backgrounds without containers)
}

export const Logo: React.FC<LogoProps> = ({ className = "h-16 w-auto", lightMode = false }) => {
  return (
    <svg
      viewBox="0 0 200 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="Esteem Media Logo"
    >
      <defs>
        <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="2" dy="4" stdDeviation="3" floodOpacity="0.2"/>
        </filter>
        <linearGradient id="tealGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1DBF73" />
          <stop offset="100%" stopColor="#0f5c56" />
        </linearGradient>
        <linearGradient id="goldGradient" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFD700" />
          <stop offset="100%" stopColor="#DAA520" />
        </linearGradient>
      </defs>

      {/* Diamond Shape */}
      <rect
        x="100"
        y="85"
        width="100"
        height="100"
        rx="15"
        transform="translate(0 -20) rotate(45 100 85)"
        fill="url(#tealGradient)"
        filter="url(#shadow)"
      />
      
      {/* Letter E - Cursive Style */}
      <text
        x="100"
        y="115"
        fontFamily="serif"
        fontStyle="italic"
        fontSize="90"
        fontWeight="bold"
        fill="url(#goldGradient)"
        textAnchor="middle"
        style={{ textShadow: '1px 1px 2px rgba(0,0,0,0.2)' }}
      >
        E
      </text>

      {/* Text ESTEEM */}
      <text
        x="100"
        y="190"
        fontFamily="sans-serif"
        fontWeight="800"
        fontSize="34"
        fill={lightMode ? "#FFFFFF" : "#0f5c56"}
        textAnchor="middle"
        letterSpacing="1"
      >
        ESTEEM
      </text>

      {/* Text MEDIA */}
      <text
        x="100"
        y="215"
        fontFamily="sans-serif"
        fontWeight="500"
        fontSize="14"
        fill={lightMode ? "#DDDDDD" : "#0f5c56"}
        textAnchor="middle"
        letterSpacing="6"
      >
        MEDIA
      </text>
    </svg>
  );
};

export default Logo;