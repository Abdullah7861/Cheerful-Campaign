"use client";

import React, { useState } from "react";
import CenterLoader from "./CenterLoader";

interface EmailSetupProps {
  onBack: () => void;
  onNext: () => void;
  className?: string;
}

const EmailSetup: React.FC<EmailSetupProps> = ({ onBack, onNext, className = "" }) => {
  const [provider, setProvider] = useState<'cheerful' | 'external'>('cheerful');
  const [accounts, setAccounts] = useState<string[]>([
    'sarah.marketing@brightwave.co',
    'john.sales@nexustech.com',
  ]);
  const [input, setInput] = useState("");
  const [phase, setPhase] = useState<'setup' | 'loading' | 'draft'>('setup');

  const addAccount = () => {
    const email = input.trim();
    if (!email) return;
    setAccounts((prev) => (prev.includes(email) ? prev : [...prev, email]));
    setInput("");
  };

  const removeAccount = (email: string) => {
    setAccounts((prev) => prev.filter((e) => e !== email));
  };

  if (phase === 'loading') {
    return (
      <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
        <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex items-center justify-center">
          <CenterLoader text="Generating Your Email" />
        </div>
      </div>
    );
  }

  if (phase === 'draft') {
    return (
      <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
        <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col overflow-hidden">
          <div className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[0.75rem] text-black" style={{ fontVariationSettings: "'opsz' 14" }}>4. Review Email Draft</div>
          <div className="text-[0.75rem] text-[#5d5d5d] mb-4">Cheerful has drafted an email for you. Feel free to edit as you please.</div>
          <div className="flex-1 overflow-auto pr-1 space-y-4">
            <div>
              <div className="text-[0.875rem] font-semibold mb-2">To</div>
              <div className="h-12 border border-dashed border-[#d9d9d9] rounded-[0.625rem] grid place-items-center text-[0.75rem] text-[#5d5d5d]">Click to upload CSV of Receipts</div>
            </div>
            <div>
              <div className="text-[0.875rem] font-semibold mb-2">Subject Line</div>
              <input defaultValue="Hey {name}, a gift from Yeti just for you" className="w-full h-10 rounded-[0.625rem] border border-[#d9d9d9] px-3" />
            </div>
            <div>
              <div className="text-[0.875rem] font-semibold mb-2">Email Body</div>
              <div className="border border-[#d9d9d9] rounded-t-[0.625rem] h-10 flex items-center px-3 text-[0.75rem] text-[#3d3d3d]">
                <div className="flex items-center gap-4">
                  <span>B</span><span>I</span><span>U</span><span>🔗</span>
                  <span className="ml-4"># Merge Tags</span>
                  <button className="ml-4 px-3 py-1 rounded-full bg-[#e9ddff] text-[#7a42f4] text-[0.75rem]">✦ Cheerify</button>
                </div>
              </div>
              <textarea defaultValue={`Hi {name},\n\nI've been really enjoying your content on {channel_name} and your honest gear reviews. Your authentic approach and the way you connect with the outdoors community is exactly why the New Yeti Cooler feels like a perfect fit for you...`}
                className="w-full h-[12rem] border border-t-0 border-[#d9d9d9] rounded-b-[0.625rem] px-3 py-2 text-[0.875rem]" />
            </div>
          </div>

          <div className="mt-auto pt-[1.125rem] border-t border-[#d9d9d9] flex items-center justify-between">
            <button onClick={() => setPhase('setup')} className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem]">Back</button>
            <button onClick={() => onNext()} className="h-[2.3125rem] px-4 rounded-[0.3125rem] bg-[#7a42f4] text-white font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem]">Launch!</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
      <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col text-black">
        {/* Header */}
        <div>
          <div
            className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[1.25rem] text-black leading-[1.5rem]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            4. Email Setup
          </div>
          <div
            className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-black leading-[0.9rem]"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Configure your email provider, accounts, and recipients to launch your campaign
          </div>
        </div>

        {/* Providers */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 text-black">
          <button
            onClick={() => setProvider('cheerful')}
            className={`text-left p-4 rounded-[0.625rem] border ${
              provider === 'cheerful' ? 'bg-[#f0f0f0] border-[#d9d9d9]' : 'border-[#d9d9d9]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`inline-block w-3 h-3 rounded-full border ${provider==='cheerful' ? 'bg-black border-black' : 'border-[#999]'}`} />
              <div className="text-[0.875rem] font-semibold">Cheerful (Recommended)</div>
            </div>
            <div className="text-[0.75rem] text-[#5d5d5d] mt-2">Our email system with automatic optimization</div>
          </button>
          <button
            onClick={() => setProvider('external')}
            className={`text-left p-4 rounded-[0.625rem] border ${
              provider === 'external' ? 'bg-[#f0f0f0] border-[#d9d9d9]' : 'border-[#d9d9d9]'
            }`}
          >
            <div className="flex items-center gap-3">
              <span className={`inline-block w-3 h-3 rounded-full border ${provider==='external' ? 'bg-black border-black' : 'border-[#999]'}`} />
              <div className="text-[0.875rem] font-semibold">Other external provider</div>
            </div>
            <div className="text-[0.75rem] text-[#5d5d5d] mt-2">providers like Instantly, Mixmax, etc. Cheerful will handle replies only</div>
          </button>
        </div>

        {/* Accounts input */}
        <div className="mt-6 text-black">
          <div className="text-[0.875rem] font-semibold mb-2">Add Connect Sending Accounts</div>
          <div className="flex items-center gap-2 border border-[#d9d9d9] rounded-[0.625rem] h-10 px-3">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addAccount();
              }}
              placeholder="Search connected emails"
              className="flex-1 text-[0.75rem] outline-none"
            />
            <button onClick={addAccount} className="text-[0.75rem] px-2 py-1 rounded border border-[#d9d9d9] hover:bg-gray-50">Add</button>
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            {accounts.map((email) => (
              <span key={email} className="text-[0.75rem] bg-[#f0f0f0] rounded-full px-3 py-1 flex items-center gap-2">
                {email}
                <button onClick={() => removeAccount(email)} className="text-[#555] hover:text-black">×</button>
              </span>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-auto pt-[1.125rem] border-t border-[#d9d9d9] flex items-center justify-between">
          <button
            onClick={onBack}
            className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] text-black"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Back
          </button>
          <button
            onClick={() => {
              setPhase('loading');
              setTimeout(() => setPhase('draft'), 1200);
            }}
            className="h-[2.3125rem] rounded-[0.3125rem] px-4 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] bg-black text-white hover:bg-gray-800 flex items-center gap-2"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            {/* star icon substitute */}
            <span className="inline-block w-3 h-3 bg-white rounded-sm" />
            Generate Email
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmailSetup;


