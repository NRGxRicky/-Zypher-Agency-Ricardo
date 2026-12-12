import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import { getLocalMedia } from "../utils/media";

// Register Draggable plugin on client side
if (typeof window !== "undefined") {
  gsap.registerPlugin(Draggable);
}

export default function PortfolioCarousel({ section, items }) {
  const eyebrow = section?.eyebrow || "Featured work";
  const title = section?.title || "Recent client work";
  const description = section?.description || "A selection of digital projects — brand systems, marketing sites, and product apps.";
  
  const displayItems = Array.isArray(items) ? items : [];
  const containerRef = useRef(null);
  const ringRef = useRef(null);
  const cardsRef = useRef([]);
  const draggableRef = useRef(null);
  const timelineRef = useRef(null);
  const total = displayItems.length;

  useEffect(() => {
    if (total === 0) return;

    // Helper to get parent container dimensions
    const getDims = () => {
      const container = containerRef.current;
      if (!container) {
        return { width: window.innerWidth, height: window.innerHeight };
      }
      const rect = container.getBoundingClientRect();
      return { width: rect.width, height: rect.height };
    };

    // Helper to calculate card layout positions (2D Orbit circle)
    const updateLayout = (animate = true) => {
      const cards = cardsRef.current;
      const dims = getDims();
      
      // Calculate radius as 32% of the minimum dimension of the container
      const radius = Math.min(dims.width, dims.height) * 0.32;
      const angleStep = (2 * Math.PI) / total;
      
      // Get current rotation of the ringRef element
      const currentRotation = gsap.getProperty(ringRef.current, "rotation") || 0;
      const rotationInRadians = currentRotation * (Math.PI / 180);
      
      const tl = gsap.timeline();

      cards.forEach((card, idx) => {
        if (!card) return;
        const angle = idx * angleStep + rotationInRadians;
        
        // Math.cos for X and Math.sin for Y
        const x = radius * Math.cos(angle);
        const y = radius * Math.sin(angle);
        
        const props = {
          x: x,
          y: y,
          rotation: -currentRotation, // Counter-rotation keeps card upright
          scale: 0.8
        };

        if (animate) {
          tl.to(card, { ...props, duration: 1.1, ease: "power2.inOut" }, 0);
        } else {
          gsap.set(card, props);
        }
      });

      return tl;
    };

    // Counter-rotation callback during dragging (regular function for correct 'this' context)
    const onDragOrThrow = function () {
      const rotation = this.rotation || 0;
      cardsRef.current.forEach((card) => {
        if (card) {
          gsap.set(card, { rotation: -rotation });
        }
      });
    };

    // Initialize Draggable
    const initDraggable = () => {
      if (draggableRef.current) {
        draggableRef.current.kill();
        draggableRef.current = null;
      }
      if (ringRef.current) {
        draggableRef.current = Draggable.create(ringRef.current, {
          type: "rotation",
          inertia: true,
          onDrag: onDragOrThrow,
          onThrowUpdate: onDragOrThrow
        })[0];
      }
    };

    // Set initial card states (hidden and centered)
    cardsRef.current.forEach((card, idx) => {
      if (card) {
        gsap.set(card, {
          x: 0,
          y: 0,
          scale: 0,
          opacity: 0,
          zIndex: 100 + (total - 1 - idx)
        });
      }
    });

    // Run introduction animation sequence
    const introTimeline = gsap.timeline({
      onComplete: () => {
        initDraggable();
      }
    });

    cardsRef.current.forEach((card, idx) => {
      if (card) {
        introTimeline.to(
          card,
          {
            opacity: 1,
            scale: 0.8,
            duration: 0.5,
            ease: "power2.out"
          },
          (total - 1 - idx) * 0.08
        );
      }
    });

    introTimeline.to({}, { duration: 0.2 });
    // Animate cards into their initial orbit positions
    introTimeline.add(updateLayout(true));
    timelineRef.current = introTimeline;

    // Handle resize
    const handleResize = () => {
      gsap.killTweensOf(cardsRef.current);
      const resizeTimeline = updateLayout(true);
      if (resizeTimeline) {
        resizeTimeline.play();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (draggableRef.current) {
        draggableRef.current.kill();
      }
      gsap.killTweensOf(cardsRef.current);
      gsap.killTweensOf(ringRef.current);
      if (timelineRef.current) {
        timelineRef.current.kill();
      }
    };
  }, [total]);

  if (total === 0) return null;

  const cardWidth = "min(70vw, 320px)";
  const cardHeight = "min(85vh, 460px)";

  return (
    <section className="relative px-6 py-20 bg-background overflow-hidden">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
          {eyebrow}
        </p>
        <h2 className="text-balance text-center text-3xl font-medium tracking-tight md:text-5xl">
          {title}
        </h2>
        {description && (
          <p className="mx-auto mt-3 max-w-2xl text-center text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        )}

        {/* Outer container */}
        <div
          ref={containerRef}
          className="relative mt-12 select-none"
          style={{
            height: "min(95vh, 900px)",
            perspective: "2500px"
          }}
        >
          {/* Inner ring */}
          <div
            ref={ringRef}
            className="absolute left-1/2 top-1/2 cursor-grab active:cursor-grabbing"
            style={{
              transform: "translate(-50%, -50%)"
            }}
          >
            {displayItems.map((item, idx) => {
              const cardNumber = String(idx + 1).padStart(3, "0");
              const linkUrl = item.slug ? `/portfolios/${item.slug}` : "#";
              const mediaUrl = getLocalMedia(item.media);
              const posterUrl = getLocalMedia(item.poster);
              const isVideo = mediaUrl.endsWith(".mp4") || mediaUrl.endsWith(".webm");

              return (
                <a
                  key={item.slug || idx}
                  ref={(el) => (cardsRef.current[idx] = el)}
                  href={linkUrl}
                  className="absolute overflow-hidden rounded-2xl bg-muted shadow-[0_4px_16px_rgba(0,0,0,0.18)]"
                  style={{
                    width: cardWidth,
                    height: cardHeight,
                    top: 0,
                    left: 0,
                    transform: "translate(-50%, -50%)"
                  }}
                >
                  {/* Media Content */}
                  {isVideo ? (
                    <video
                      src={mediaUrl}
                      poster={posterUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  ) : (
                    <img
                      src={posterUrl || mediaUrl}
                      alt={item.title || ""}
                      loading="lazy"
                      className="absolute inset-0 h-full w-full object-cover"
                    />
                  )}

                  {/* Indicator */}
                  <span
                    className="absolute left-3 top-3 z-10 text-xs font-bold text-white/90"
                    style={{ textShadow: "0 1px 2px rgba(0,0,0,0.5)" }}
                  >
                    {cardNumber}
                  </span>

                  {/* Info Overlay */}
                  <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/70 via-black/20 to-transparent p-4">
                    {item.category && (
                      <p className="text-[10px] uppercase tracking-[0.16em] text-white/70">
                        {item.category}
                      </p>
                    )}
                    <p className="mt-1 truncate text-sm font-medium text-white">
                      {item.title}
                    </p>
                  </div>
                </a>
              );
            })}
          </div>
        </div>

        <p className="mt-6 text-center text-xs uppercase tracking-[0.18em] text-muted-foreground">
          DRAG TO ROTATE
        </p>
      </div>
    </section>
  );
}
