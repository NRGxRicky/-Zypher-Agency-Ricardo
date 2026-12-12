import React, { useState, useRef, useEffect } from "react";
import gsap from "gsap";
import WavyBackground from "./WavyBackground.jsx";

export default function HeroTabs({ eyebrow, trust, socials, tabs }) {
  const [activeTab, setActiveTab] = useState(0);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const bgRefs = useRef([]);

  const handleTabClick = (index) => {
    if (index === activeTab) return;

    const currentBg = bgRefs.current[activeTab];
    const nextBg = bgRefs.current[index];

    // GSAP animations for tab change
    gsap.killTweensOf([titleRef.current, descRef.current, currentBg, nextBg]);

    // Cross-fade background images
    gsap.to(currentBg, { opacity: 0, scale: 1.05, duration: 0.6, ease: "power2.inOut" });
    gsap.fromTo(
      nextBg,
      { opacity: 0, scale: 0.95 },
      { opacity: 1, scale: 1, duration: 0.6, ease: "power2.inOut" }
    );

    // Slide/fade text
    gsap.fromTo(
      titleRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }
    );
    gsap.fromTo(
      descRef.current,
      { opacity: 0, y: 15 },
      { opacity: 1, y: 0, duration: 0.4, ease: "power2.out", delay: 0.1 }
    );

    setActiveTab(index);
  };

  return (
    <div class="px-4 pt-4">
      <div class="relative mx-auto overflow-hidden rounded-[2.5rem] bg-hero-bg max-w-360">
        
        {/* Background Images */}
        <div class="absolute inset-0">
          {tabs.map((tab, i) => (
            <div
              key={tab.key}
              ref={(el) => (bgRefs.current[i] = el)}
              className="absolute inset-0 transition-all duration-300"
              style={{
                opacity: i === activeTab ? 1 : 0,
                zIndex: i === activeTab ? 1 : 0,
              }}
            >
              <img
                src={tab.image}
                alt=""
                className="block w-full h-full object-cover rounded-none! h-full w-full"
              />
            </div>
          ))}
          <div class="hero-grain absolute inset-0 mix-blend-overlay z-10"></div>
          <div class="absolute inset-0 bg-linear-to-b from-black/15 via-transparent to-black/35 z-10"></div>
          <WavyBackground />
        </div>

        {/* Hero Content Container */}
        <div class="relative z-20 grid min-h-[640px] grid-rows-[auto_1fr_auto] gap-10 p-8 md:p-14 md:min-h-[720px]">
          {/* Decorative Corner Ornaments */}
          <span class="absolute h-5 w-5 border-white/40 top-6 left-6 border-t border-l rounded-tl"></span>
          <span class="absolute h-5 w-5 border-white/40 top-6 right-6 border-t border-r rounded-tr"></span>
          <span class="absolute h-5 w-5 border-white/40 bottom-6 left-6 border-b border-l rounded-bl"></span>
          <span class="absolute h-5 w-5 border-white/40 bottom-6 right-6 border-b border-r rounded-br"></span>

          {/* Eyebrow */}
          <div class="relative z-10 max-w-2xl pt-12 md:pt-20">
            <div class="hero-eyebrow flex items-center gap-2 text-white/80">
              <span class="h-1.5 w-1.5 rounded-full bg-white/80"></span>
              <span class="text-xs uppercase tracking-[0.18em]">{eyebrow}</span>
            </div>
            <h1
              ref={titleRef}
              class="hero-title mt-4 text-balance text-4xl font-medium leading-[1.05] text-white md:text-6xl lg:text-7xl"
            >
              {tabs[activeTab].title}
            </h1>
          </div>

          {/* Lower interactive section */}
          <div class="relative z-10 mt-auto flex flex-col items-start justify-between gap-10 md:flex-row md:items-end w-full">
            {/* Tabs List */}
            <div class="hero-tabs-dots relative" role="tablist" aria-label="Featured services">
              <div class="flex flex-col items-start gap-4">
                {tabs.map((tab, idx) => {
                  const isActive = idx === activeTab;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => handleTabClick(idx)}
                      className={`group flex items-center text-xl uppercase tracking-[0.06em] transition-colors md:text-2xl cursor-pointer ${
                        isActive ? "text-white" : "text-white/55 hover:text-white/80"
                      }`}
                    >
                      <span
                        className={`inline-block transition-[width,opacity] duration-300 overflow-hidden ${
                          isActive ? "w-[0.7em] opacity-100" : "w-0 opacity-0"
                        }`}
                        aria-hidden="true"
                      >
                        [
                      </span>
                      <span class="px-1">{tab.label}</span>
                      <span
                        className={`inline-block transition-[width,opacity] duration-300 overflow-hidden ${
                          isActive ? "w-[0.7em] opacity-100" : "w-0 opacity-0"
                        }`}
                        aria-hidden="true"
                      >
                        ]
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Description & Trust Banner */}
            <div class="flex flex-col items-start gap-4 md:items-end md:text-right">
              <p
                ref={descRef}
                class="hero-description max-w-md text-sm leading-relaxed text-white/85 md:text-base"
              >
                {tabs[activeTab].description}
              </p>
              
              <div class="hero-trust flex items-center gap-4">
                <span class="text-sm text-white/85">{trust}</span>
                <div class="flex items-center gap-2">
                  {socials?.map((soc) => {
                    const labelLower = soc.label.toLowerCase();
                    return (
                      <a
                        key={soc.label}
                        href={soc.href}
                        aria-label={soc.label}
                        className="grid h-8 w-8 place-items-center rounded-full border border-white/20 text-white/80 transition-colors hover:bg-white/10 hover:text-white"
                      >
                        {labelLower === "linkedin" ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                        ) : labelLower === "github" || labelLower === "git" ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                            <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                            <path d="M9 18c-4.51 2-5-2-7-2" />
                          </svg>
                        ) : labelLower === "instagram" ? (
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                            <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                          </svg>
                        ) : (
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                            <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
                          </svg>
                        )}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
