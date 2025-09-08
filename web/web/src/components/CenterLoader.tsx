"use client";

import React from "react";

interface CenterLoaderProps {
  text?: string;
}

/**
 * Centered loader used across screens
 * Renders concentric gradient ring with a simple bot-like glyph, title, and bouncing dots
 */
const CenterLoader: React.FC<CenterLoaderProps> = ({ text }) => {
  return (
    <div className="flex flex-col items-center">
      <div className="relative">
        <div className="absolute -inset-6 rounded-full bg-gradient-to-r from-[#ff7a18] via-[#ff3d81] to-[#b04adc] opacity-20 blur-xl" />
        <div className="rounded-full p-[6px] bg-gradient-to-r from-[#ff7a18] via-[#ff3d81] to-[#b04adc] animate-pulse">
          <div className="rounded-full p-[6px] bg-white">
            <div className="rounded-full border-2 border-transparent bg-gradient-to-r from-[#ff7a18] via-[#ff3d81] to-[#b04adc] p-[26px]">
              <div className="rounded-full bg-white size-[90px] grid place-items-center">
                {/* simplified bot glyph */}
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="6" y="8" width="12" height="8" rx="2" strokeWidth="2" stroke="#ff3d81"/>
                  <path d="M12 6v2" stroke="#ff7a18" strokeWidth="2" strokeLinecap="round"/>
                  <circle cx="10" cy="12" r="1" fill="#b04adc"/>
                  <circle cx="14" cy="12" r="1" fill="#ff7a18"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {text && (
        <div className="mt-6 text-transparent bg-clip-text bg-gradient-to-r from-[#a25ef7] via-[#ff3d81] to-[#ff7a18] font-['DM_Sans:SemiBold',_sans-serif] text-[1.125rem]">
          {text}
        </div>
      )}

      <div className="mt-3 flex items-center gap-2">
        <span className="w-2.5 h-2.5 rounded-full bg-[#a25ef7] animate-bounce" style={{ animationDelay: '0ms' }} />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff3d81] animate-bounce" style={{ animationDelay: '150ms' }} />
        <span className="w-2.5 h-2.5 rounded-full bg-[#ff7a18] animate-bounce" style={{ animationDelay: '300ms' }} />
      </div>
    </div>
  );
};

export default CenterLoader;


