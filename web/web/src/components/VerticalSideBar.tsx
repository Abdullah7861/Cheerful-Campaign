import React from 'react';

// Asset imports - these will be the actual paths once assets are generated
const imgCheerfulBotIcon31 = "/assets/a953d6b3c2be0375d204f54621b152d7d89e76b3.png";
const imgFrame132 = "/assets/5ae44a7ba3148071c0ef4f798278bd09df5ee2bf.svg";
const imgFrame133 = "/assets/398918a515243fda27a2b11eb6bf859b694d20da.svg";
const imgFrame134 = "/assets/5200f83981f65de3f852025a1bc80e1c3f1c577b.svg";
const imgFrame135 = "/assets/de3a68fcb307f633294d375aee0e0d44b600de19.svg";
const imgEllipse4 = "/assets/f1ad92fb033cda217d7b8607e18512f947610094.png";

interface VerticalSideBarProps {
  className?: string;
}

const VerticalSideBar: React.FC<VerticalSideBarProps> = ({ className = "" }) => {
  return (
    <div className={`fixed left-0 top-0 h-full w-[4.125rem] bg-white border-r border-[#d9d9d9] z-30 ${className}`}>
      {/* Cheerful Bot Icon - positioned exactly as in Figma */}
      <div 
        className="bg-center bg-cover bg-no-repeat absolute left-[0.8125rem] top-[0.8125rem] w-[2.5rem] h-[2.5rem]" 
        style={{ backgroundImage: `url('${imgCheerfulBotIcon31}')` }} 
      />
      
      {/* Navigation Icons - adjusted spacing from Figma measurements */}
      <div className="absolute left-[0.625rem] top-[5.4375rem] w-[2.875rem] flex flex-col gap-[0.5625rem] items-center justify-start">
        <div className="relative shrink-0 w-[2.375rem] h-[2.375rem] hover:bg-gray-100 rounded-[0.375rem] transition-colors duration-200 flex items-center justify-center">
          <img alt="Dashboard" className="block max-w-none w-[1.5rem] h-[1.5rem]" src={imgFrame132} />
        </div>
        <div className="relative shrink-0 w-[2.375rem] h-[2.375rem] hover:bg-gray-100 rounded-[0.375rem] transition-colors duration-200 flex items-center justify-center">
          <img alt="Campaigns" className="block max-w-none w-[1.5rem] h-[1.5rem]" src={imgFrame133} />
        </div>
        <div className="relative shrink-0 w-[2.375rem] h-[2.375rem] hover:bg-gray-100 rounded-[0.375rem] transition-colors duration-200 flex items-center justify-center">
          <img alt="Analytics" className="block max-w-none w-[1.5rem] h-[1.5rem]" src={imgFrame134} />
        </div>
        <div className="relative shrink-0 w-[2.375rem] h-[2.375rem] hover:bg-gray-100 rounded-[0.375rem] transition-colors duration-200 flex items-center justify-center">
          <img alt="Settings" className="block max-w-none w-[1.5rem] h-[1.5rem]" src={imgFrame135} />
        </div>
      </div>
      
      {/* Bottom Profile - adjusted positioning */}
      <div className="absolute left-[1.28125rem] bottom-[2rem] w-[1.5625rem] h-[1.5625rem] hover:opacity-80 transition-opacity duration-200 cursor-pointer">
        <img alt="Profile" className="block max-w-none size-full rounded-full" src={imgEllipse4} />
      </div>
      
      {/* Header border line - positioned more precisely */}
      <div className="absolute h-0 left-0 top-[4.125rem] w-[4.125rem]">
        <div className="absolute bottom-0 left-0 right-0 top-[-0.03125rem] border-b border-[#d9d9d9]" />
      </div>
    </div>
  );
};

export default VerticalSideBar;
