import React from "react";

// Asset imports
const imgGroup31 = "/assets/082600d64d87c1f206dd05778bf6e32cdbf7db2c.svg"; // active
const imgGroup35 = "/assets/a225a03378b88bbcafca2a0dd9c6d34626a690b5.svg"; // upcoming
const imgVector = "/assets/73ce0db620ac2b7c05721563b6afbb2e7c5591d0.svg";
const imgCompleted = "/assets/progress-complete.svg";

interface VerticalProgressBarProps {
  currentStep: number;
  totalSteps?: number;
  className?: string;
}

const VerticalProgressBar: React.FC<VerticalProgressBarProps> = ({
  currentStep,
  totalSteps = 4,
  className = "",
}) => {
  const lineHeight = 6.25; // spacing between steps (rem)

  const CompletedIcon = () => (
    <img alt="Step completed" className="block max-w-none size-full" src={imgCompleted} />
  );

  return (
    <div className={`fixed top-0 left-0 h-full w-[15rem] z-10 ${className}`}>
      {/* Step indicator text */}
      <div className="absolute top-[12.5rem] left-[6.875rem] font-['DM_Sans:Regular',_sans-serif] font-normal leading-[1.125rem] text-[#3d3d3d] text-[1.125rem] text-nowrap">
        {currentStep}/{totalSteps}
      </div>

      {/* Progress line and steps */}
      <div className="absolute top-[15rem] left-[6.875rem]">
        {/* Background line */}
        <div className="absolute bg-neutral-300 h-[20rem] top-[1.5rem] w-[0.125rem] left-[0.75rem]" />

        {/* Active line segments */}
        {Array.from({ length: totalSteps - 1 }, (_, index) => (
          <div
            key={index}
            className={`absolute w-[0.125rem] ${
              index < currentStep - 1 ? "bg-[#6822c0]" : "bg-neutral-300"
            }`}
            style={{
              left: "0.75rem",
              top: `${1.5 + index * lineHeight}rem`,
              height: `${lineHeight}rem`,
            }}
          />
        ))}

        {/* Step circles */}
        {Array.from({ length: totalSteps }, (_, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div
              key={stepNumber}
              className="absolute w-[1.5rem] h-[1.5rem]"
              style={{
                left: "0rem",
                top: `${0.75 + index * lineHeight}rem`,
              }}
            >
              {isCompleted ? (
                <CompletedIcon />
              ) : isActive ? (
                <img
                  alt={`Step ${stepNumber} active`}
                  className="block max-w-none size-full"
                  src={imgGroup31}
                />
              ) : (
                <img
                  alt={`Step ${stepNumber}`}
                  className="block max-w-none size-full"
                  src={imgGroup35}
                />
              )}
            </div>
          );
        })}

        {/* Arrow dynamically positioned next to active step */}
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: `${1.2 + (currentStep - 1) * lineHeight}rem`, // aligns with active step
            left: "1.5rem", // move arrow to the right of the dot
          }}
        >
          <div className="flex-none h-[0.625rem] rotate-[270deg] w-[1.0625rem]">
            <img alt="Back" className="block max-w-none size-full" src={imgVector} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default VerticalProgressBar;
