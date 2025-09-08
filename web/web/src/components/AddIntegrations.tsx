"use client";

import React, { useState } from "react";

interface AddIntegrationsProps {
  onBack: () => void;
  onNext: () => void;
  className?: string;
}

const AddIntegrations: React.FC<AddIntegrationsProps> = ({ onBack, onNext, className = "" }) => {
  const [googleOn, setGoogleOn] = useState(false);

  return (
    <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
      <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col">
        {/* Header */}
        <div>
          <div
            className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[1.25rem] text-black leading-[1.5rem]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            3. Add Integrations
          </div>
          <div
            className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-black leading-[0.9rem]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Connect your tools to save time and reduce manual work
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 mt-[1.25rem] overflow-auto pr-1 space-y-4 pb-24">
          {/* Google Sheet card */}
          <div className="p-4 border border-[#d9d9d9] rounded-[0.625rem]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-9 h-9 bg-[url('/assets/ae2e2d693d56d8ef8cef0929aed3e85f859c5366.png')] bg-no-repeat bg-center bg-cover" />
                <div>
                  <div className="text-[0.875rem] font-semibold">Google Sheet</div>
                  <div className="text-[0.75rem] text-[#5d5d5d]">Automatically track campaign results in your Google Sheet</div>
                </div>
              </div>
              <button
                onClick={() => setGoogleOn((v) => !v)}
                aria-pressed={googleOn}
                className={`w-[38.25px] h-[23.25px] rounded-[12px] relative transition-colors ${
                  googleOn ? 'bg-black' : 'bg-[#e9e9ea]'
                }`}
              >
                {/* Knob positioned with explicit left values to avoid drift */}
                <span
                  className={`absolute top-0.5 w-[16px] h-[16px] bg-white rounded-full shadow transition-all ${
                    googleOn ? 'left-[16px]' : 'left-[2px]'
                  }`}
                />
              </button>
            </div>

            {/* Expanded content when enabled */}
            {googleOn && (
              <div className="mt-4 max-h-[18rem] overflow-auto space-y-4 pr-1">
                <input
                  placeholder="https://docs.google.com/spreadsheets/d/..."
                  className="w-full h-10 rounded-[0.625rem] border border-[#d9d9d9] px-3 text-[0.75rem]"
                />
                <div className="text-[0.6875rem] text-[#8a8a8a]">Tip: Set your sheet permissions to 'Anyone with the link can edit'</div>
                <div className="flex items-center justify-between">
                  <div className="text-[0.875rem] font-semibold">What to Track:</div>
                  <button className="text-[0.75rem] flex items-center gap-2 px-3 py-1 rounded-[0.375rem] border border-[#d9d9d9] hover:bg-gray-50">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l1.5 3 3 .5-2.25 2.25.5 3L12 10.5 9.25 12.75l.5-3L7.5 6.5l3-.5L12 3z" fill="#7a42f4"/></svg>
                    Regenerate with AI
                  </button>
                </div>

                {[ 
                  'In "Email", verify the influencer\'s email from the reply is on the row; add if missing; if asked about payment, respond gifting only.',
                  'In "Name", confirm the influencer\'s name from the reply; update if blank or mismatched.',
                  'In "Channel Name", fill in the creator\'s channel name if provided in the reply.',
                ].map((rule, idx) => (
                  <div key={idx} className="w-full rounded-[0.625rem] bg-[#f0f0f0] px-3 py-2 flex items-start gap-3">
                    <div className="flex-none h-[1.25rem] w-[1.25rem] rounded-full border border-[#d9d9d9] grid place-items-center text-[0.75rem] bg-white">{idx + 1}</div>
                    <div className="text-[0.8125rem] text-[#3d3d3d] flex-1">{rule}</div>
                    <div className="flex items-center gap-3">
                      <button className="text-[#6b6b6b] hover:text-black" aria-label="Edit rule">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor"/></svg>
                      </button>
                      <button className="text-[#6b6b6b] hover:text-black" aria-label="Delete rule">
                        <svg width="14" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h12M9 6V4a2 2 0 012-2h2a2 2 0 012 2v2m-9 0l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Shopify card */}
          <div className="flex items-center justify-between p-4 border border-[#d9d9d9] rounded-[0.625rem]">
            <div className="flex items-center gap-4">
              <div className="w-9 h-9 bg-[url('/assets/35fc87c277ac3be2eb27aeb26d18531f342de2bc.png')] bg-no-repeat bg-center bg-cover" />
              <div>
                <div className="text-[0.875rem] font-semibold">Shopify</div>
                <div className="text-[0.75rem] text-[#5d5d5d]">Coming soon</div>
              </div>
            </div>
            <div className="w-[38.25px] h-[23.25px] rounded-[12px] bg-[#e9e9ea] relative">
              <div className="absolute left-1 top-1 w-[15px] h-[15px] bg-white rounded-full shadow" />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-[1.125rem] border-t border-[#d9d9d9] flex items-center justify-between relative z-10 bg-white">
          <button
            onClick={onBack}
            className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] text-black"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Back
          </button>
          <button
            onClick={onNext}
            className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] bg-black text-white hover:bg-gray-800"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddIntegrations;


