import React from "react";

export default function ClientMarquee({ section, clients }) {
  const title = section?.title || "Tools we ship with";
  const marqueeItems = clients || [];

  return (
    <section className="py-16 bg-background overflow-hidden border-t border-b border-border/40">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground text-center mb-10">
          {title}
        </p>
      </div>

      {/* Outer wrapper */}
      <div className="relative flex overflow-x-hidden w-full [mask-image:linear-gradient(to_right,transparent,white_15%,white_85%,transparent)]">
        {/* Scrolling row */}
        <div className="flex w-max animate-marquee gap-16 py-2">
          {/* First copy */}
          {marqueeItems.map((client, idx) => (
            <div key={idx} className="flex items-center gap-3 shrink-0">
              <img
                src={client.icon}
                alt={client.name}
                className="h-7 w-7 object-contain dark:invert"
              />
              <span className="text-base font-medium tracking-tight text-foreground/80">
                {client.name}
              </span>
            </div>
          ))}
          {/* Duplicate copy for infinite loop */}
          {marqueeItems.map((client, idx) => (
            <div key={`dup-${idx}`} className="flex items-center gap-3 shrink-0">
              <img
                src={client.icon}
                alt={client.name}
                className="h-7 w-7 object-contain dark:invert"
              />
              <span className="text-base font-medium tracking-tight text-foreground/80">
                {client.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
