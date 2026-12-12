import React from 'react';

interface AvenueLogoProps {
  variant?: 'full' | 'compact' | 'mark';
  className?: string;
  slogan?: string;
}

export const AvenueLogo: React.FC<AvenueLogoProps> = ({
  variant = 'compact',
  className = '',
  slogan = 'ŞƏHƏRİN YENİ İMZASI',
}) => {
  const gradId = React.useId();

  const MarkSvg = (
    <svg
      viewBox="0 0 120 132"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={
        variant === 'mark'
          ? 'w-14 h-16'
          : variant === 'full'
          ? 'w-16 h-18 sm:w-20 sm:h-22'
          : 'w-7 h-8 shrink-0'
      }
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="15%" y1="5%" x2="85%" y2="95%">
          <stop offset="0%" stopColor="#F2DFB4" />
          <stop offset="48%" stopColor="#C9A15B" />
          <stop offset="100%" stopColor="#8F6A2E" />
        </linearGradient>
      </defs>

      {/* Left nested architectural shafts forming the rising "A" spire */}
      <path
        d="M20 116V62L36 46V116"
        stroke={`url(#${gradId})`}
        strokeWidth="3.2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M27.5 116V56"
        stroke={`url(#${gradId})`}
        strokeWidth="2.1"
      />
      <path
        d="M36 116V33L55 14V116"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M45.5 116V26"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
      />

      {/* Central tallest angled spire crown */}
      <path
        d="M55 116V14L65 24V116"
        stroke={`url(#${gradId})`}
        strokeWidth="3.4"
        strokeLinejoin="miter"
      />

      {/* Sculptural "R" loop and sweeping curved leg */}
      <path
        d="M65 34H78C88.5 34 94 40.5 94 50.5C94 60.5 87.5 67 77.5 67H65"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="square"
      />
      <path
        d="M74 67C83 78 90 95 103 114H108"
        stroke={`url(#${gradId})`}
        strokeWidth="3.8"
        strokeLinecap="square"
      />
      {/* Subtle architectural crossbar inside A */}
      <path
        d="M20 84H55"
        stroke={`url(#${gradId})`}
        strokeWidth="2.2"
      />
      {/* Ground datum hairline */}
      <path
        d="M14 116H108"
        stroke={`url(#${gradId})`}
        strokeWidth="1.6"
        opacity="0.7"
      />
    </svg>
  );

  if (variant === 'mark') {
    return <div className={`inline-flex items-center justify-center ${className}`}>{MarkSvg}</div>;
  }

  if (variant === 'full') {
    return (
      <div className={`inline-flex flex-col items-center text-center select-none ${className}`}>
        {MarkSvg}
        <span className="mt-3 font-display-track text-2xl sm:text-3xl font-medium text-gold-foil tracking-[0.28em]">
          AVENUE
        </span>
        <span className="mt-0.5 text-[10px] sm:text-[11px] font-medium tracking-[0.42em] text-[#F1E9DC]/85">
          RESIDENCE
        </span>
        <div className="mt-2.5 flex items-center gap-2.5 w-48 justify-center">
          <span className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C9A15B]/70" />
          <span className="text-[#C9A15B] text-[9px] leading-none">✦</span>
          <span className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C9A15B]/70" />
        </div>
        <span className="mt-2 text-[9px] tracking-[0.34em] uppercase text-[#C9A15B]/90">
          {slogan}
        </span>
      </div>
    );
  }

  return (
    <div className={`inline-flex items-center gap-2.5 select-none shrink-0 ${className}`}>
      {MarkSvg}
      <div className="flex flex-col leading-none text-left">
        <span className="font-display-track text-[15px] sm:text-base font-medium text-gold-foil tracking-[0.24em]">
          AVENUE
        </span>
        <span className="mt-1 text-[8px] font-medium tracking-[0.38em] text-[#F1E9DC]/75">
          RESIDENCE
        </span>
      </div>
    </div>
  );
};
