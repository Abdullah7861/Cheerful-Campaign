"use client";

import React, { useState } from 'react';

// Asset imports  
const imgGroup2 = "/assets/e5fa85be76906a18c777672dbd5c7253ee63f1f3.svg";

interface CampaignTypeDetailsProps {
  selectedType: string;
  onBack: () => void;
  onNext: (details: { goal: string }) => void;
  className?: string;
}

const campaignTypeInfo = {
  seeding: {
    title: 'Seeding/Gifting',
    description: 'Send free products to creators in exchange for organic content.',
    icon: "/assets/7429c9dd909e4c010751a05029121ae1f4a281a0.svg"
  },
  paid: {
    title: 'Paid Promotion',
    description: 'Pay creators for guaranteed content and deliverables.',
    icon: "/assets/321f3c21fcaa070ab3f2d258f34b0f14504ec815.svg"
  },
  other: {
    title: 'Other',
    description: 'For all other types of creator collaboration campaigns.',
    icon: imgGroup2
  }
};

const CampaignTypeDetails: React.FC<CampaignTypeDetailsProps> = ({ 
  selectedType, 
  onBack, 
  onNext, 
  className = "" 
}) => {
  const [goal, setGoal] = useState('');
  const typeInfo = campaignTypeInfo[selectedType as keyof typeof campaignTypeInfo] || campaignTypeInfo.other;

  const handleNext = () => {
    onNext({ goal });
  };

  const isNextDisabled = selectedType === 'other' && goal.trim().length === 0;

  return (
    <div className={`relative w-full max-w-[55.6875rem] mx-auto transition-all duration-500 ease-in-out ${className}`}>
      <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col">
        
        {/* Header content */}
        <div className="mb-[3.125rem]">
          <div className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[1.25rem] text-black leading-[1.5rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
            1. Campaign Type
          </div>
          <div className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-black leading-[0.9rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
            Select the best one that fits your goal.
          </div>
        </div>

        {/* Selected Campaign Type Display */}
        <div className="mb-[2rem] transition-all duration-300 ease-in-out">
          <div className="flex items-center gap-[1rem] mb-[1.5rem]">
            <div className="h-[2rem] w-[2rem] flex items-center justify-center">
              <img alt={typeInfo.title} className="block max-w-none size-full" src={typeInfo.icon} />
            </div>
            <div>
              <div className="font-['DM_Sans:SemiBold',_sans-serif] font-semibold text-[0.875rem] text-black leading-[1rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
                {typeInfo.title}
              </div>
              <div className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.625rem] text-[#5c5c5c] leading-[0.75rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
                {typeInfo.description}
              </div>
            </div>
          </div>

          {/* Goal Input for "Other" type */}
          {selectedType === 'other' && (
            <div className="transition-all duration-300 ease-in-out">
              <textarea
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                placeholder="Tell us what your goal is for this campaign..."
                className="w-full h-[12rem] p-[1rem] border border-[#d9d9d9] rounded-[0.625rem] resize-none focus:outline-none focus:border-[#b04adc] transition-colors duration-200 font-['DM_Sans:Regular',_sans-serif] text-[0.875rem] leading-[1.25rem]"
                style={{ fontVariationSettings: "'opsz' 14" }}
              />
            </div>
          )}
        </div>

        {/* Footer with navigation buttons */}
        <div className="flex justify-between items-center pt-[1.125rem] border-t border-[#d9d9d9]">
          <button
            onClick={onBack}
            className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] text-black"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Back
          </button>
          <button
            onClick={handleNext}
            disabled={isNextDisabled}
            className={`h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] text-white transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] ${
              isNextDisabled 
                ? 'bg-gray-400 cursor-not-allowed' 
                : 'bg-black hover:bg-gray-800'
            }`}
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignTypeDetails;
