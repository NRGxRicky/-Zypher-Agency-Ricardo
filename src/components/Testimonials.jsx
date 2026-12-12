import React from "react";

export default function Testimonials({ section, items }) {
  const eyebrow = section?.eyebrow || "Testimonials";
  const title = section?.title || "What clients say";
  const description = section?.description || "A small slice of feedback from teams we've shipped with.";
  const testimonials = items || section?.items || [];

  return (
    <section id="testimonials" className="relative py-20 md:py-28 px-6 bg-background">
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

        {/* Testimonials Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, idx) => (
            <figure
              key={idx}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-7 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md duration-300"
            >
              <blockquote className="text-base leading-relaxed text-foreground">
                <span className="text-3xl leading-none text-muted-foreground block select-none h-4">“</span>
                {item.quote}
              </blockquote>
              
              <figcaption className="flex items-center gap-3 border-t border-border pt-5 mt-4">
                <img
                  src={item.avatar}
                  alt={item.name}
                  width="40"
                  height="40"
                  loading="lazy"
                  className="h-10 w-10 rounded-full bg-muted object-contain border border-border/40"
                />
                <div>
                  <div className="text-sm font-medium text-foreground">{item.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {item.role} &middot; {item.company}
                  </div>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>

      </div>
    </section>
  );
}
