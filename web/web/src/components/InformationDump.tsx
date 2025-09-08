"use client";

import React, { useEffect, useMemo, useState } from "react";
import CenterLoader from "./CenterLoader";

const fileIcon = "/file.svg";

interface InformationDumpProps {
  onBack: () => void;
  onNext: (data?: any) => void;
  className?: string;
}

const INITIAL_PRODUCTS = [
  { id: "1", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
  { id: "2", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
  { id: "3", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
  { id: "4", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
  { id: "5", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
  { id: "6", name: "Yeti Cooler", createdAt: "Created 8/25/25" },
];

const InformationDump: React.FC<InformationDumpProps> = ({ onBack, onNext, className = "" }) => {
  const [activeTab, setActiveTab] = useState<"new" | "existing">("new");
  const [phase, setPhase] = useState<"idle" | "loading" | "review">("idle");
  const [query, setQuery] = useState("");
  const [pastedLink, setPastedLink] = useState("");
  const [files, setFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<number[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const initialRules = [
    'This campaign is strictly for gifting; no monetary compensation will be provided. If asked about payment, inform the influencer that this opportunity is for gifting only and paid promotions are not being considered at this time.',
    'Only one New Yeti Cooler will be sent per influencer.',
    "If the influencer provides their full postal address, do not repeat the address back in your response.",
    "Confirm the influencer's interest before requesting their shipping details.",
  ];
  const [rules, setRules] = useState<string[]>(initialRules);
  const removeFileAtIndex = (indexToRemove: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== indexToRemove));
    setUploadProgress((prev) => prev.filter((_, i) => i !== indexToRemove));
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return INITIAL_PRODUCTS;
    return INITIAL_PRODUCTS.filter((p) => p.name.toLowerCase().includes(q));
  }, [query]);

  const isValidUrl = (value: string): boolean => {
    if (!value) return false;
    try {
      const u = new URL(value);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch {
      return false;
    }
  };

  const isScanEnabled = activeTab === "new"
    ? isValidUrl(pastedLink) || files.length > 0
    : selectedProductId !== null;

  const handleScan = () => {
    if (!isScanEnabled) return;
    // Begin loading/scan phase, then show review
    setPhase("loading");
    window.setTimeout(() => {
      setPhase("review");
    }, 1500);
  };

  // When files are selected, initialize and simulate upload progress (visual only)
  useEffect(() => {
    if (files.length === 0) {
      setUploadProgress([]);
      return;
    }
    setUploadProgress(Array(files.length).fill(0));
    const timers = files.map((_, index) => {
      return window.setInterval(() => {
        setUploadProgress((prev) => {
          const next = [...prev];
          if (next[index] < 100) next[index] = Math.min(100, next[index] + 4);
          return next;
        });
      }, 60);
    });
    return () => {
      timers.forEach((t) => window.clearInterval(t));
    };
  }, [files]);

  const handleAddRule = () => {
    setRules((prev) => [...prev, `New rule ${prev.length + 1}`]);
  };

  const handleDeleteRule = (index: number) => {
    setRules((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className={`relative w-full max-w-[55.6875rem] mx-auto ${className}`}>
      <div className="bg-white rounded-[1rem] border-2 border-[#b04adc] shadow-[0rem_0rem_0.375rem_0rem_rgba(0,0,0,0.1)] px-[2.625rem] py-[2.75rem] h-[33.8125rem] flex flex-col">
        {/* Header (hidden during loading) */}
        {phase !== "loading" && (
          <div>
            <div
              className="font-['DM_Sans:Bold',_sans-serif] font-bold text-[1.25rem] mb-[1.25rem] text-black leading-[1.5rem]"
              style={{ fontVariationSettings: "'opsz' 14" }}
            >
              {phase === "review" ? "2. Review Campaign Information" : "2. Add Campaign Information"}
            </div>
            {phase === "idle" && (
              <div
                className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-black leading-[0.9rem]"
                style={{ fontVariationSettings: "'opsz' 14" }}
              >
                Upload a file or paste a link — we’ll pull the product and campaign details for you.
              </div>
            )}
            {phase === "review" && (
              <div
                className="font-['DM_Sans:Regular',_sans-serif] font-normal text-[0.75rem] text-[#5d5d5d] leading-[0.9rem]"
                style={{ fontVariationSettings: "'opsz' 14" }}
              >
                We’ve pulled product info and campaign rules from your files. Review and edit if needed
              </div>
            )}
          </div>
        )}

        {/* Tabs (only in idle) */}
        {phase === "idle" && (
          <div className="mx-auto mt-[1.25rem] bg-[#ededed] rounded-[0.3125rem] p-[0.125rem] flex items-center gap-[0.3125rem] h-[1.8125rem] w-[14.8125rem]">
            <button
              onClick={() => setActiveTab("new")}
              className={`h-[1.5625rem] w-[7.1875rem] rounded-[0.25rem] text-[0.625rem] tracking-[-0.011rem] font-['DM_Sans:Medium',_sans-serif] ${
                activeTab === "new" ? "bg-white font-semibold text-black" : "text-[#7a7a7a]"
              }`}
              style={{ fontVariationSettings: "'opsz' 14" }}
            >
              New Product
            </button>
            <button
              onClick={() => setActiveTab("existing")}
              className={`h-[1.5625rem] w-[7.0625rem] rounded-[0.25rem] text-[0.625rem] tracking-[-0.011rem] font-['DM_Sans:SemiBold',_sans-serif] ${
                activeTab === "existing" ? "bg-white font-semibold text-black" : "text-[#7a7a7a]"
              }`}
              style={{ fontVariationSettings: "'opsz' 14" }}
            >
              Existing Products
            </button>
          </div>
        )}

        {/* Body */}
        {phase === "idle" && activeTab === "new" ? (
          <div className="flex-1 mt-[1.875rem] px-[0.5rem] flex flex-col gap-6">
            {/* Product URL (optional) */}
            <div>
              <div className="text-[0.75rem] font-semibold text-black mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>Product URL (optional)</div>
              <div className="relative">
                <span className="absolute left-[0.75rem] top-1/2 -translate-y-1/2 text-[#a8a8a8]">
                  {/* link icon */}
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 13.5l3-3" stroke="#A8A8A8" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M8 15a4 4 0 010-5.657l1.172-1.172A4 4 0 0115 9" stroke="#A8A8A8" strokeWidth="2" strokeLinecap="round"/>
                    <path d="M9 16a4 4 0 005.657 0l1.172-1.172A4 4 0 0015 9" stroke="#A8A8A8" strokeWidth="2" strokeLinecap="round"/>
                  </svg>
                </span>
                <input
                  value={pastedLink}
                  onChange={(e) => setPastedLink(e.target.value)}
                  placeholder="Paste link"
                  className="w-full h-10 rounded-[0.625rem] border border-[#d9d9d9] pl-[2.5rem] pr-3 text-[0.75rem] text-[#a8a8a8] focus:outline-none"
                />
              </div>
            </div>

            {/* File Upload */}
            <div>
              <div className="text-[0.75rem] font-semibold text-black mb-2" style={{ fontVariationSettings: "'opsz' 14" }}>File Upload</div>
              <div className="border border-dashed border-[#b9b9b9] rounded-[0.625rem] flex flex-col items-center justify-center text-center p-6 h-[7.125rem]">
                <input
                  id="file-input"
                  type="file"
                  multiple
                  className="hidden"
                  onChange={(e) => setFiles(e.target.files ? Array.from(e.target.files) : [])}
                />
                <label htmlFor="file-input" className="cursor-pointer flex flex-col items-center">
                  {/* cloud upload icon */}
                  <svg width="25" height="20" viewBox="0 0 25 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 12a5 5 0 019.9-1.25A3.5 3.5 0 0116.5 19h-9A4.5 4.5 0 016 12z" stroke="#5d5d5d" strokeWidth="1.5"/>
                    <path d="M12.5 6v8M9.5 9l3-3 3 3" stroke="#5d5d5d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <div className="mt-3 text-[0.8125rem] text-black">Drop in your product/campaign info</div>
                  <div className="text-[0.8125rem] font-semibold text-black">Click to upload</div>
                  <div className="text-[0.625rem] text-[#5d5d5d] mt-2">PDF/CSV</div>
                </label>
              </div>
              {/* Uploaded file rows - outside dashed box per design */}
              {files.length > 0 && (
                <div className="mt-4 space-y-3">
                  {files.map((f, i) => {
                    const progress = Math.round(uploadProgress[i] ?? 0);
                    const isUploading = progress < 100;
                    return (
                      <div key={f.name + i} className="w-full h-[2.6875rem] bg-white border border-[#e5e5e5] rounded-[0.625rem] flex items-center px-3 gap-3">
                        <img alt="file" src={fileIcon} className="w-4 h-5" />
                        <div className="text-[0.75rem] text-[#3d3d3d] truncate max-w-[18rem]">{f.name}</div>
                        <div className="flex-1" />
                        {isUploading ? (
                          <div className="w-[22rem] h-2 bg-[#e6e6e6] rounded-full overflow-hidden">
                            <div
                              className="h-full transition-all"
                              style={{ width: `${progress}%`, background: "linear-gradient(90deg,#ff7a18,#ff3d81,#b04adc)" }}
                            />
                          </div>
                        ) : (
                          <button
                            type="button"
                            onClick={() => removeFileAtIndex(i)}
                            className="text-[#5d5d5d] hover:text-black"
                            aria-label="Remove file"
                            title="Remove file"
                          >
                            <svg width="16" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M5 6h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                              <path d="M9 6V4a2 2 0 012-2h2a2 2 0 012 2v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                              <path d="M6 6l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                            </svg>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        ) : phase === "idle" ? (
          <>
            {/* Search */}
            <div className="mt-[1.875rem] px-[0.5rem]">
              <div className="relative">
                <span className="absolute left-[0.875rem] top-1/2 -translate-y-1/2 text-[#bbbbbb]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M21 21l-4.35-4.35" stroke="#BBBBBB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="11" cy="11" r="7" stroke="#BBBBBB" strokeWidth="2" />
                  </svg>
                </span>
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Summer Yeti Cooler..."
                  className="w-full h-10 rounded-[0.625rem] border border-[#d9d9d9] pl-[2.5rem] pr-3 text-[0.75rem] text-[#5d5d5d] focus:outline-none"
                />
              </div>
            </div>

            {/* List */}
            <div className="mt-[1rem] overflow-y-auto px-[0.5rem]">
              <div className="space-y-[0.625rem]">
                {filtered.map((p) => {
                  const selected = selectedProductId === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedProductId(p.id)}
                      className={`w-full bg-[#e8e8e8] rounded-[0.625rem] h-8 flex items-center justify-between px-3 text-left border ${
                        selected ? 'border-black' : 'border-transparent'
                      }`}
                    >
                      <div className="font-['DM_Sans:SemiBold',_sans-serif] text-[0.75rem] text-black" style={{ fontVariationSettings: "'opsz' 14" }}>{p.name}</div>
                      <div className="text-[0.625rem] text-[#5d5d5d]">{p.createdAt}</div>
                    </button>
                  );
                })}
              </div>
            </div>
          </>
        ) : null}

        {/* Loading Phase - overlay on blurred review content */}
        {phase === "loading" && (
          <div className="relative flex-1">
            {/* Background: review content with blur and opacity */}
            <div className="absolute inset-0 pointer-events-none opacity-40 blur-sm">
              <div className="h-full overflow-hidden p-2">
                {/* reuse review layout visuals */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <div className="h-[2.3125rem] bg-gray-200 rounded-[0.625rem]" />
                    <div className="mt-6 h-[12rem] bg-gray-200 rounded-[0.625rem]" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-6 bg-gray-200 rounded" />
                    <div className="h-20 bg-gray-200 rounded" />
                    <div className="h-10 bg-gray-200 rounded" />
                    <div className="h-10 bg-gray-200 rounded" />
                  </div>
                </div>
              </div>
            </div>
            {/* Centered loader */}
            <div className="absolute inset-0 flex items-center justify-center">
              <CenterLoader text="Gathering your campaign information" />
            </div>
          </div>
        )}

        {/* Review Phase (Scraped Info) */}
        {phase === "review" && (
          <div className="flex-1 min-h-0 mt-[1.25rem]">
            <div className="h-full overflow-auto pr-[0.25rem]">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left column: product name & description */}
                <div className="text-black">
              <div className="text-[0.875rem] font-semibold mb-2">Product Name</div>
              <input
                defaultValue="YETI GlacierX 55"
                className="w-full h-[2.3125rem] border border-[#d9d9d9] rounded-[0.625rem] px-3 text-[0.875rem] text-black"
              />
              <div className="mt-6 text-[0.875rem] font-semibold mb-2">Product Description</div>
              <textarea
                defaultValue={`Experience unmatched cooling performance with the YETI Tundra 45 Cooler. Built with military-grade construction and up to 3 inches of PermaFrost™ insulation, this premium cooler keeps ice frozen for days, not hours. The rotomolded construction creates an incredibly durable exterior that can withstand drops, falls, and whatever adventure throws at it.\n\nKey Features:\n• Keeps ice up to 4–6 days in normal conditions\n• Bear-proof certified and virtually indestructible\n• Holds up to 54 cans with recommended 2:1 ice-to-contents ratio`}
                className="w-full min-h-[12rem] max-h-[12rem] overflow-auto border border-[#d9d9d9] rounded-[0.625rem] px-3 py-3 text-[0.875rem] leading-6 text-black"
              />
                </div>
                {/* Right column: campaign rules */}
                <div>
              <div className="flex items-center justify-between mb-3">
                <div className="text-[0.875rem] font-semibold">Campaign Rules</div>
                <button className="text-[0.75rem] flex items-center gap-2 px-3 py-1 rounded-[0.375rem] border border-[#d9d9d9] hover:bg-gray-50">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3l1.5 3 3 .5-2.25 2.25.5 3L12 10.5 9.25 12.75l.5-3L7.5 6.5l3-.5L12 3z" fill="#7a42f4"/></svg>
                  Regenerate with AI
                </button>
              </div>
              <div className="mt-1 space-y-2">
                {rules.map((rule, idx) => (
                  <div key={idx} className="w-full rounded-[0.625rem] bg-[#f0f0f0] px-3 py-2 flex items-start gap-3 shadow-[0_1px_0_rgba(0,0,0,0.05)]">
                    <div className="flex-none h-[1.25rem] w-[1.25rem] rounded-full border border-[#d9d9d9] grid place-items-center text-[0.75rem] bg-white">{idx + 1}</div>
                    <div className="text-[0.8125rem] text-[#3d3d3d] flex-1">{rule}</div>
                    <div className="flex items-center gap-3">
                      <button className="text-[#6b6b6b] hover:text-black" aria-label="Edit rule">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25z" fill="currentColor"/></svg>
                      </button>
                      <button onClick={() => handleDeleteRule(idx)} className="text-[#6b6b6b] hover:text-black" aria-label="Delete rule">
                        <svg width="14" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 6h12M9 6V4a2 2 0 012-2h2a2 2 0 012 2v2m-9 0l1 14a2 2 0 002 2h6a2 2 0 002-2l1-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg>
                      </button>
                    </div>
                  </div>
                ))}
                <button onClick={handleAddRule} className="w-full rounded-[0.5rem] h-8 border border-[#d9d9d9] text-[0.75rem] text-[#3d3d3d] hover:bg-gray-50">Add Rule</button>
              </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="mt-auto pt-[1.125rem] border-t border-[#d9d9d9] flex items-center justify-between">
          <button
            onClick={() => {
              if (phase === "idle") onBack();
              else setPhase("idle");
            }}
            className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] border border-black bg-white hover:bg-gray-50 transition-colors duration-200 font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] text-black"
            style={{ fontVariationSettings: "'opsz' 14" }}
          >
            Back
          </button>
          {phase === "review" ? (
            <button
              onClick={() => onNext({ from: "review" })}
              className="h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] bg-black text-white hover:bg-gray-800"
              style={{ fontVariationSettings: "'opsz' 14" }}
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleScan}
              disabled={phase !== "idle" || !isScanEnabled}
              className={`h-[2.3125rem] w-[5.625rem] rounded-[0.3125rem] font-['DM_Sans:Bold',_sans-serif] font-bold text-[0.875rem] ${
                phase === 'idle' && isScanEnabled ? 'bg-black text-white hover:bg-gray-800' : 'bg-[#cdcdcd] text-[#8a8a8a] cursor-not-allowed'
              }`}
              style={{ fontVariationSettings: "'opsz' 14" }}
              aria-disabled={phase !== "idle" || !isScanEnabled}
            >
              {phase === "loading" ? "Scanning..." : "Scan"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default InformationDump;


