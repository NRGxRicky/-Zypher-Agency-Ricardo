import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";

export default function PageTransition({ children }) {
  const overlayRef = useRef(null);
  const wordmarkRef = useRef(null);
  const containerRef = useRef(null);

  useEffect(() => {
    // Initial mount transition (slide out)
    if (overlayRef.current && wordmarkRef.current) {
      // Set initial state
      gsap.set(overlayRef.current, { translateY: "0%" });
      gsap.set(wordmarkRef.current, { opacity: 1, y: 0 });
      gsap.set(containerRef.current, { opacity: 0 });

      // Animate out
      const tl = gsap.timeline({
        onComplete: () => {
          gsap.set(overlayRef.current, { translateY: "-100%" });
        }
      });
      
      tl.to(containerRef.current, { opacity: 1, duration: 0.3 })
        .to(wordmarkRef.current, { opacity: 0, y: -50, duration: 0.4, ease: "power2.in" }, 0.2)
        .to(overlayRef.current, { translateY: "-100%", duration: 0.6, ease: "power3.inOut" }, 0.3);
    }

    // Astro transition listeners
    const handleBeforePreparation = () => {
      if (overlayRef.current && wordmarkRef.current) {
        gsap.killTweensOf([overlayRef.current, wordmarkRef.current, containerRef.current]);
        gsap.set(overlayRef.current, { translateY: "100%" });
        gsap.set(wordmarkRef.current, { opacity: 0, y: 50 });
        
        gsap.timeline()
          .to(overlayRef.current, { translateY: "0%", duration: 0.6, ease: "power3.inOut" })
          .to(wordmarkRef.current, { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, 0.3)
          .to(containerRef.current, { opacity: 0, duration: 0.3 }, 0);
      }
    };

    const handlePageLoad = () => {
      if (overlayRef.current && wordmarkRef.current) {
        gsap.killTweensOf([overlayRef.current, wordmarkRef.current, containerRef.current]);
        
        const tl = gsap.timeline({
          onComplete: () => {
            gsap.set(overlayRef.current, { translateY: "-100%" });
          }
        });

        tl.to(containerRef.current, { opacity: 1, duration: 0.3 })
          .to(wordmarkRef.current, { opacity: 0, y: -50, duration: 0.4, ease: "power2.in" }, 0.1)
          .to(overlayRef.current, { translateY: "-100%", duration: 0.6, ease: "power3.inOut" }, 0.2);
      }
    };

    document.addEventListener("astro:before-preparation", handleBeforePreparation);
    document.addEventListener("astro:page-load", handlePageLoad);

    return () => {
      document.removeEventListener("astro:before-preparation", handleBeforePreparation);
      document.removeEventListener("astro:page-load", handlePageLoad);
    };
  }, []);

  return (
    <>
      {/* Brand Overlay */}
      <div
        ref={overlayRef}
        className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-foreground"
        style={{ transform: "translateY(0%)" }}
        aria-hidden="true"
      >
        <div
          ref={wordmarkRef}
          className="flex flex-col items-center text-center px-4"
        >
          <span className="text-[11vw] font-semibold leading-none tracking-tight text-background md:text-[8.5vw]">
            RICARDO DELFIN<span className="text-background/40">®</span>
          </span>
          <span className="mt-4 text-[4vw] font-bold uppercase tracking-[0.16em] text-background/90 md:text-[2.2vw] leading-tight">
            Ingeniería de Software<br />& Soluciones Enterprise
          </span>
        </div>
      </div>

      {/* Children Page Content */}
      <div ref={containerRef} style={{ opacity: 0 }}>
        {children}
      </div>
    </>
  );
}
