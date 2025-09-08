"use client";

import React, { useState } from 'react';

// Asset imports
const imgGroup = "/assets/7429c9dd909e4c010751a05029121ae1f4a281a0.svg";
const imgGroup1 = "/assets/321f3c21fcaa070ab3f2d258f34b0f14504ec815.svg";
const imgGroup2 = "/assets/e5fa85be76906a18c777672dbd5c7253ee63f1f3.svg";

interface CampaignTypeSelectionProps {
  onNext: (selectedType: string) => void;
  onTypeSelect?: (selectedType: string) => void; // For immediate transitions (like "Other")
  onBack?: () => void;
  className?: string;
}

const campaignTypes = [
  {
    id: 'seeding',
    title: 'Seeding/Gifting',
    description: 'Send free products to creators in exchange for organic content.',
    icon: imgGroup,
    selected: true
  },
  {
    id: 'paid',
    title: 'Paid Promotion',
    description: 'Pay creators for guaranteed content and deliverables.',
    icon: imgGroup1,
    selected: false
  },
  {
    id: 'other',
    title: 'Other',
    description: 'For all other types of creator collaboration campaigns.',
    icon: imgGroup2,
    selected: false
  }
];

const CampaignTypeSelection: React.FC<CampaignTypeSelectionProps> = ({ 
  onNext, 
  onTypeSelect,
  onBack, 
  className = "" 
}) => {
  const [selectedType, setSelectedType] = useState('seeding');

  const handleTypeClick = (typeId: string) => {
    console.log('handleTypeClick called with:', typeId);
    setSelectedType(typeId);
    
    // If it's "Other" type and onTypeSelect is provided, immediately transition
    if (typeId === 'other' && onTypeSelect) {
      console.log('Calling onTypeSelect for Other type');
      onTypeSelect(typeId);
    }
  };

  const handleNext = () => {
    onNext(selectedType);
  };

  return (
    <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
      <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col">
        
        {/* Header content - positioned as per Figma */}
        <div className="mb-[3.125rem]">
          <div className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[1.25rem] text-black leading-[1.5rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
            1. Choose Campaign Type
          </div>
          <div className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-black leading-[0.9rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
            Select the best one that fits your goal.
          </div>
        </div>

        {/* Campaign type cards - adjusted spacing and sizing from Figma */}
        <div className="flex flex-col lg:flex-row gap-[1.25rem] items-center justify-center mb-[3rem]">
          {campaignTypes.map((type) => (
            <div
              key={type.id}
              onClick={() => handleTypeClick(type.id)}
              className={`cursor-pointer w-full lg:w-[12.51rem] h-[12.51rem] flex flex-col items-center justify-end p-[0.75rem] rounded-[0.625rem] transition-all duration-300 ${
                selectedType === type.id 
                  ? 'bg-[#eaeaea] border border-black' 
                  : 'border border-[#d9d9d9] hover:border-[#b04adc] hover:bg-gray-50'
              }`}
            >
              <div className="flex flex-col gap-[2rem] items-center justify-start w-full h-full">
                <div className="h-[2.62rem] w-[2.62rem] flex items-center justify-center mt-[1.5rem]">
                  <img alt={type.title} className="block max-w-none size-full" src={type.icon} />
                </div>
                <div className="flex flex-col gap-[0.8125rem] items-center justify-start text-center w-full px-[0.5rem]">
                  <div className={`font-['DM_Sans:SemiBold',_sans-serif] ${selectedType === type.id ? 'font-semibold' : 'font-normal'} text-[0.75rem] text-black leading-[0.9375rem]`} style={{ fontVariationSettings: "'opsz' 14" }}>
                    {type.title}
                  </div>
                  <div className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.625rem] text-[#5c5c5c] leading-[0.75rem]" style={{ fontVariationSettings: "'opsz' 14" }}>
                    {type.description}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer with navigation buttons - adjusted positioning */}
        <div className="flex justify-between items-center pt-[1.125rem] border-t border-[#d9d9d9]">
          <div>
            {onBack && (
              <button
                onClick={onBack}
                className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] text-black"
                style={{ fontVariationSettings: "'opsz' 14" }}
              >
                Back
              </button>
            )}
          </div>
          <button
            onClick={handleNext}
            className="bg-black h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] text-white hover:bg-gray-800 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default CampaignTypeSelection;
