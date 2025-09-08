import React from 'react';

interface HorizontalBarProps {
  title?: string;
  className?: string;
}

const HorizontalBar: React.FC<HorizontalBarProps> = ({ 
  title = "Untitled Campaign", 
  className = "" 
}) => {
  return (
    <div className={`box-border flex gap-[0.625rem] h-[4.125rem] items-center justify-start px-[1.75rem] py-[0.5625rem] w-full bg-white border-b border-[#d9d9d9] ${className}`}>
      <div className="font-['DM_Sans:SemiBold',_sans-serif] font-semibold leading-[0] relative shrink-0 text-[1.25rem] text-black max-w-[16.375rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
        <p className="leading-[normal] truncate">{title}</p>
      </div>
    </div>
  );
};

export default HorizontalBar;
