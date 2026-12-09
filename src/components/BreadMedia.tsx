import { useState } from 'react';
import { Wheat } from 'lucide-react';

interface BreadMediaProps {
  imagePath?: string;
  customArtwork?: 'starter-kit';
  alt: string;
  className?: string;
}

function StarterKitIllustration() {
  return (
    <div className="w-full h-full bg-[#EBE3D5] flex items-center justify-center p-6 select-none relative overflow-hidden">
      <svg
        viewBox="0 0 360 270"
        className="w-full h-full max-w-[320px] max-h-[240px]"
        role="img"
        aria-label="Golden Crust Live Sourdough Starter Jar and Flour Kit"
      >
        {/* Subtle stone surface line */}
        <line x1="28" y1="232" x2="332" y2="232" stroke="#C8B9A2" strokeWidth="1.5" />

        {/* Wheat stalks left */}
        <g stroke="#9E764B" strokeWidth="1.5" fill="none" strokeLinecap="round">
          <path d="M68 232 C66 178 60 120 52 74" />
          <path d="M55 96 C44 88 41 78 48 68 C57 76 60 86 55 96 Z" fill="#D5B88E" />
          <path d="M58 118 C46 110 43 100 50 90 C59 98 62 108 58 118 Z" fill="#D5B88E" />
          <path d="M61 140 C49 132 46 122 53 112 C62 120 65 130 61 140 Z" fill="#D5B88E" />
          <path d="M56 96 C68 90 73 80 67 69 C58 77 54 86 56 96 Z" fill="#C7A372" />
          <path d="M59 118 C71 112 76 102 70 91 C61 99 57 108 59 118 Z" fill="#C7A372" />
        </g>

        {/* Glass Starter Jar */}
        <g>
          {/* Jar body */}
          <rect
            x="118"
            y="88"
            width="104"
            height="144"
            rx="14"
            fill="#FAF7F2"
            stroke="#5C4A3B"
            strokeWidth="2"
          />
          {/* Active levain inside jar */}
          <path
            d="M120 144 Q145 136 170 143 T220 142 L220 218 Q220 230 208 230 L132 230 Q120 230 120 218 Z"
            fill="#E8D8BE"
          />
          {/* Fermentation bubbles */}
          <circle cx="144" cy="176" r="4" fill="#FAF7F2" stroke="#C5AE8D" strokeWidth="1" />
          <circle cx="164" cy="196" r="6" fill="#FAF7F2" stroke="#C5AE8D" strokeWidth="1" />
          <circle cx="188" cy="168" r="3.5" fill="#FAF7F2" stroke="#C5AE8D" strokeWidth="1" />
          <circle cx="195" cy="204" r="5" fill="#FAF7F2" stroke="#C5AE8D" strokeWidth="1" />
          <circle cx="152" cy="212" r="3" fill="#FAF7F2" stroke="#C5AE8D" strokeWidth="1" />

          {/* Jar measurement lines */}
          <line x1="126" y1="128" x2="140" y2="128" stroke="#A85D1E" strokeWidth="1.2" />
          <line x1="126" y1="164" x2="146" y2="164" stroke="#A85D1E" strokeWidth="1.5" />
          <line x1="126" y1="200" x2="138" y2="200" stroke="#8F7D6A" strokeWidth="1.2" />

          {/* Linen cover & twine */}
          <path
            d="M112 86 C112 66 228 66 228 86 L234 98 Q202 104 170 98 Q138 104 106 98 Z"
            fill="#D8C8B0"
            stroke="#5C4A3B"
            strokeWidth="1.8"
          />
          <line x1="115" y1="91" x2="225" y2="91" stroke="#A85D1E" strokeWidth="2.5" />

          {/* Paper Label */}
          <rect
            x="136"
            y="150"
            width="68"
            height="46"
            rx="3"
            fill="#FFFDF9"
            stroke="#D6C7B2"
            strokeWidth="1.2"
          />
          <text
            x="170"
            y="168"
            textAnchor="middle"
            fill="#1E1915"
            fontSize="9"
            fontWeight="700"
            fontFamily="Georgia, serif"
          >
            LEVAIN 2014
          </text>
          <text
            x="170"
            y="184"
            textAnchor="middle"
            fill="#A85D1E"
            fontSize="8"
            fontFamily="monospace"
          >
            100% HYDRATION
          </text>
        </g>

        {/* Stone-Milled Flour Bag on Right */}
        <g>
          <path
            d="M242 126 L306 126 L312 232 L236 232 Z"
            fill="#F4EDE2"
            stroke="#5C4A3B"
            strokeWidth="1.8"
          />
          <path d="M246 126 L252 108 L296 108 L302 126" fill="#E8DEC9" stroke="#5C4A3B" strokeWidth="1.8" />
          <rect x="251" y="156" width="46" height="36" fill="#FAF7F2" stroke="#D6C7B2" strokeWidth="1" />
          <text
            x="274"
            y="173"
            textAnchor="middle"
            fill="#1E1915"
            fontSize="8"
            fontWeight="600"
            fontFamily="Georgia, serif"
          >
            FLOUR
          </text>
          <text
            x="274"
            y="185"
            textAnchor="middle"
            fill="#6E6257"
            fontSize="7"
            fontFamily="monospace"
          >
            1000G
          </text>
        </g>
      </svg>
    </div>
  );
}

export function BreadMedia({ imagePath, customArtwork, alt, className = '' }: BreadMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (customArtwork === 'starter-kit') {
    return (
      <div className={`overflow-hidden bg-[#EBE3D5] ${className}`}>
        <StarterKitIllustration />
      </div>
    );
  }

  if (!imagePath || hasError) {
    return (
      <div
        className={`overflow-hidden bg-gradient-to-br from-[#F2ECE1] to-[#E5DAC7] flex flex-col items-center justify-center gap-2 p-6 text-center ${className}`}
      >
        <Wheat className="w-8 h-8 text-[#A85D1E]" aria-hidden="true" />
        <span className="font-display text-sm text-[#1E1915] font-medium max-w-[180px]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#EBE3D5] ${className}`}>
      <img
        src={imagePath}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}
