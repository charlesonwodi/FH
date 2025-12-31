
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
}

const Logo: React.FC<LogoProps> = ({ className = "h-12", showText = true }) => {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg viewBox="0 0 300 200" className="h-full w-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sun */}
        <circle cx="170" cy="60" r="25" fill="#FBD200" />
        <g stroke="#FBD200" strokeWidth="4" strokeLinecap="round">
          <line x1="170" y1="20" x2="170" y2="5" />
          <line x1="170" y1="100" x2="170" y2="115" />
          <line x1="130" y1="60" x2="115" y2="60" />
          <line x1="210" y1="60" x2="225" y2="60" />
          <line x1="142" y1="32" x2="132" y2="22" />
          <line x1="198" y1="88" x2="208" y2="98" />
          <line x1="142" y1="88" x2="132" y2="98" />
          <line x1="198" y1="32" x2="208" y2="22" />
        </g>

        {/* House Outline */}
        <path d="M40 120 L40 90 L130 50 L130 120" stroke="#004E92" strokeWidth="6" strokeLinejoin="round" />
        <path d="M25 100 L130 50 L160 65" stroke="#004E92" strokeWidth="6" strokeLinecap="round" />
        <line x1="65" y1="120" x2="65" y2="78" stroke="#004E92" strokeWidth="6" />

        {/* Text Area */}
        {showText && (
          <g fill="#004E92">
            <text x="135" y="105" fontFamily="serif" fontWeight="900" fontSize="38">FIFE</text>
            <text x="135" y="145" fontFamily="serif" fontWeight="900" fontSize="38">HOUSE</text>
            <text x="40" y="180" fontFamily="sans-serif" fontWeight="700" fontSize="18" letterSpacing="2">HOPE HELP HOME</text>
          </g>
        )}

        {/* Red Ribbon */}
        <path d="M260 160 C275 140, 290 160, 275 185 M275 185 L265 200 M275 185 L285 200" stroke="#D21C22" strokeWidth="5" strokeLinecap="round" fill="none" />
        <path d="M275 185 C260 160, 275 140, 290 160" stroke="#D21C22" strokeWidth="5" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export default Logo;
