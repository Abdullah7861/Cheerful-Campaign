"use client";

import React, { useState } from 'react';
import VerticalSideBar from './VerticalSideBar';
import VerticalProgressBar from './VerticalProgressBar';
import HorizontalBar from './HorizontalBar';
import CampaignTypeSelection from './CampaignTypeSelection';
import CampaignTypeDetails from './CampaignTypeDetails';
import InformationDump from './InformationDump';
import AddIntegrations from './AddIntegrations';
import EmailSetup from './EmailSetup';

interface CampaignCreationLayoutProps {
  className?: string;
}

const CampaignCreationLayout: React.FC<CampaignCreationLayoutProps> = ({ 
  className = "" 
}) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [currentSubStep, setCurrentSubStep] = useState('selection'); // 'selection' or 'details'
  const [campaignData, setCampaignData] = useState({
    type: '',
    goal: '',
    title: 'Untitled Campaign'
  });

  const handleTypeSelection = (selectedType: string) => {
    setCampaignData(prev => ({ ...prev, type: selectedType }));
    // Only transition to details for "Other" type, others go directly to next step
    if (selectedType === 'other') {
      setCurrentSubStep('details');
    } else {
      // For seeding/paid, go directly to next step
      setCurrentStep(prev => Math.min(prev + 1, 4));
    }
  };

  const handleImmediateTypeSelect = (selectedType: string) => {
    console.log('handleImmediateTypeSelect called with:', selectedType);
    setCampaignData(prev => ({ ...prev, type: selectedType }));
    setCurrentSubStep('details');
    console.log('Set currentSubStep to details');
  };

  const handleTypeDetailsNext = (details: { goal: string }) => {
    setCampaignData(prev => ({ ...prev, goal: details.goal }));
    setCurrentStep(prev => Math.min(prev + 1, 4));
    setCurrentSubStep('selection'); // Reset for next step
  };

  const handleTypeDetailsBack = () => {
    setCurrentSubStep('selection');
  };

  const handleNext = (data: any) => {
    console.log('Step data:', data);
    setCurrentStep(prev => Math.min(prev + 1, 4));
  };

  const handleBack = () => {
    if (currentStep === 1 && currentSubStep === 'details') {
      setCurrentSubStep('selection');
    } else {
      setCurrentStep(prev => Math.max(prev - 1, 1));
      setCurrentSubStep('selection');
    }
  };

  const renderStep = (step: number) => {
    switch (step) {
      case 1:
        return (
          <div className="relative w-full h-full">
            {currentSubStep === 'selection' ? (
              <CampaignTypeSelection
                onNext={handleTypeSelection}
                onTypeSelect={handleImmediateTypeSelect}
                onBack={undefined}
              />
            ) : (
              <CampaignTypeDetails
                selectedType={campaignData.type}
                onNext={handleTypeDetailsNext}
                onBack={handleTypeDetailsBack}
              />
            )}
          </div>
        );
      case 2:
        return (
          <InformationDump
            onBack={handleBack}
            onNext={handleNext}
          />
        );
      case 3:
        return (
          <AddIntegrations onBack={handleBack} onNext={() => handleNext(undefined)} />
        );
      case 4:
        return (
          <EmailSetup onBack={handleBack} onNext={() => handleNext(undefined)} />
        );
      default:
        return (
          <CampaignTypeSelection
            onNext={handleTypeSelection}
            onBack={undefined}
          />
        );
    }
  };

  return (
    <div className={`bg-white relative w-full min-h-screen overflow-x-hidden ${className}`}>
      {/* Vertical Sidebar */}
      <VerticalSideBar />
      
      {/* Horizontal Bar */}
      <div className="fixed top-0 left-[4.125rem] right-0 z-20">
        <HorizontalBar title={campaignData.title} />
      </div>
      
      {/* Vertical Progress Bar */}
      <VerticalProgressBar currentStep={currentStep} />
      
      {/* Main Content Area viewport: 891x541px = 55.6875rem x 33.8125rem */}
      <div className="ml-[4.125rem] pt-[4.125rem] min-h-screen">
        <div className="flex justify-center items-start pt-[8.75rem] px-[2rem] lg:px-[4rem]">
          {/* Fixed viewport shows current step with a peek of the next */}
          <div className="w-[55.6875rem] h-[33.8125rem] relative overflow-hidden">
            {(() => {
              const frameHeightPx = 541; // 33.8125rem
              const frameGapPx = 120; // spacing between frames in Figma (661 - 541)
              const peekPx = 40; // show a bit of the next step for steps 1-3
              const totalSteps = 4;
              const baseOffset = (currentStep - 1) * (frameHeightPx + frameGapPx);
              // Keep the active frame fully inside the viewport to avoid clipping at the bottom
              const offsetPx = Math.max(0, baseOffset);
              return (
                <div
                  className="absolute transition-transform duration-500 ease-in-out"
                  style={{
                    transform: `translateY(-${offsetPx}px)`,
                    top: 0,
                    bottom: 0,
                    left: 0,
                    right: 0,
                  }}
                >
                  {/* Step 1 */}
                  <div className={`${currentStep === 1 ? 'opacity-100' : 'opacity-40'} transition-opacity w-full h-[33.8125rem] relative`} style={{ pointerEvents: currentStep === 1 ? 'auto' : 'none', zIndex: currentStep === 1 ? 2 : 1 }}>{renderStep(1)}</div>
                  <div className="h-[7.5rem]" />
                  {/* Step 2 */}
                  <div className={`${currentStep === 2 ? 'opacity-100' : 'opacity-40'} transition-opacity w-full h-[33.8125rem] relative`} style={{ pointerEvents: currentStep === 2 ? 'auto' : 'none', zIndex: currentStep === 2 ? 2 : 1 }}>{renderStep(2)}</div>
                  <div className="h-[7.5rem]" />
                  {/* Step 3 */}
                  <div className={`${currentStep === 3 ? 'opacity-100' : 'opacity-40'} transition-opacity w-full h-[33.8125rem] relative`} style={{ pointerEvents: currentStep === 3 ? 'auto' : 'none', zIndex: currentStep === 3 ? 2 : 1 }}>{renderStep(3)}</div>
                  <div className="h-[7.5rem]" />
                  {/* Step 4 */}
                  <div className={`${currentStep === 4 ? 'opacity-100' : 'opacity-40'} transition-opacity w-full h-[33.8125rem] relative`} style={{ pointerEvents: currentStep === 4 ? 'auto' : 'none', zIndex: currentStep === 4 ? 2 : 1 }}>{renderStep(4)}</div>
                </div>
              );
            })()}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CampaignCreationLayout;
