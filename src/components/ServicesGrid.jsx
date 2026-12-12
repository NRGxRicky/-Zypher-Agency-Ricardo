import React, { useState } from "react";

export default function ServicesGrid({ section, items }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const displayItems = items || section?.items || [];
  const title = section?.title || "What we build";
  const eyebrow = section?.eyebrow || "Services";
  const description = section?.description || "A small team designing and shipping digital products end-to-end.";

  return (
    <section id="services" className="relative py-20 md:py-28 px-6 bg-background">
      <div className="mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-12 items-center text-center">
          <span className="inline-flex items-center rounded-full border border-border bg-card px-3 py-1 text-xs font-medium text-muted-foreground">
            {eyebrow}
          </span>
          <h2 className="max-w-3xl text-3xl font-medium tracking-tight md:text-5xl">
            {title}
          </h2>
          <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
            {description}
          </p>
        </div>

        {/* Expanding Cards Grid */}
        <div className="flex flex-col sm:flex-row h-[500px] sm:h-[400px] md:h-[480px] items-stretch gap-3">
          {displayItems.map((item, idx) => {
            const isHovered = hoveredIndex === idx;
            const isAnyHovered = hoveredIndex !== null;
            
            // Flex sizing: grow if hovered, shrink if others are hovered, equal otherwise
            let flexValue = 1;
            if (isHovered) {
              flexValue = 2.2;
            } else if (isAnyHovered) {
              flexValue = 0.6;
            }

            return (
              <a
                key={item.slug}
                href={`/services/${item.slug}`}
                onMouseEnter={() => setHoveredIndex(idx)}
                onMouseLeave={() => setHoveredIndex(null)}
                className="group relative cursor-pointer overflow-hidden rounded-2xl bg-muted"
                style={{
                  flex: flexValue,
                  transition: "flex 500ms cubic-bezier(0.32, 0.72, 0, 1), transform 300ms",
                  minWidth: 0
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={item.media}
                    alt={item.title}
                    className="block w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  {/* Dark overlay gradients */}
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300"></div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>
                </div>

                {/* Index Number */}
                <span className="absolute left-4 top-4 z-10 select-none text-xs font-semibold tabular-nums text-white/80 [text-shadow:0_1px_2px_rgba(0,0,0,0.5)]">
                  0{idx + 1}
                </span>

                {/* Vertical Text Label (visible when not hovered, disappears on hover) */}
                <span
                  className="pointer-events-none absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-base font-medium uppercase tracking-[0.18em] text-white [text-shadow:0_1px_3px_rgba(0,0,0,0.6)]"
                  style={{
                    opacity: isHovered ? 0 : 1,
                    writingMode: "vertical-rl",
                    transform: "translate(-50%, -50%) rotate(180deg)",
                    transition: "opacity 300ms ease"
                  }}
                >
                  {item.title}
                </span>

                {/* Description Box (slides up and fades in on hover) */}
                <div
                  className="absolute inset-x-0 bottom-0 z-10 p-5 transition-all duration-500 flex flex-col justify-end"
                  style={{
                    transform: isHovered ? "translateY(0)" : "translateY(12px)",
                    opacity: isHovered ? 1 : 0
                  }}
                >
                  <h3 className="text-lg font-medium leading-tight text-white md:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-snug text-white/85">
                    {item.summary}
                  </p>
                  
                  {/* Tags */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {item.tags?.map((t) => (
                      <span
                        key={t}
                        className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10px] font-medium text-white/95 backdrop-blur-sm"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </a>
            );
          })}
        </div>

      </div>
    </section>
  );
}
