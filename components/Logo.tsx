
import React from 'react';

const Logo: React.FC<{ className?: string }> = ({ className = "h-8" }) => {
  return (
    <svg 
      viewBox="0 0 240 110" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
    >
      {/* Left White Part */}
      <path 
        d="M65 10L10 10L60 55L10 100H65L115 55L65 10Z" 
        fill="white" 
      />
      {/* Right White Part */}
      <path 
        d="M175 10L230 10L180 55L230 100H175L125 55L175 10Z" 
        fill="white" 
      />
      {/* Center Orange Diamond/Part */}
      <path 
        d="M120 20L150 55L120 90L90 55L120 20Z" 
        fill="#F3A433" 
      />
    </svg>
  );
};

export default Logo;
