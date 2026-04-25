import React from 'react';

const UncleAvatar = ({ className = "" }) => {
  return (
    <div className={`relative w-48 h-48 mx-auto ${className}`}>
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Body/Shirt */}
        <path
          d="M40 180C40 150 60 130 100 130C140 130 160 150 160 180"
          stroke="white"
          strokeWidth="8"
          strokeLinecap="round"
        />
        
        {/* Head Group for Animation */}
        <g className="animate-head">
          {/* Face */}
          <circle cx="100" cy="80" r="50" fill="#0A0A0A" stroke="white" strokeWidth="8" />
          
          {/* Mustache */}
          <path
            d="M75 100C75 100 85 105 100 105C115 105 125 100 125 100"
            stroke="white"
            strokeWidth="6"
            strokeLinecap="round"
          />
          
          {/* Spectacles */}
          <circle cx="75" cy="80" r="12" stroke="white" strokeWidth="4" />
          <circle cx="125" cy="80" r="12" stroke="white" strokeWidth="4" />
          <line x1="87" y1="80" x2="113" y2="80" stroke="white" strokeWidth="4" />
          
          {/* Glint on spectacles */}
          <circle cx="75" cy="80" r="6" className="glint" />
          <circle cx="125" cy="80" r="6" className="glint" />
          
          {/* Eyebrows */}
          <path d="M65 60C70 55 80 55 85 60" stroke="white" strokeWidth="3" strokeLinecap="round" />
          <path d="M115 60C120 55 130 55 135 60" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export default UncleAvatar;
