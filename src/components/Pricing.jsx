import React from "react";
import { Check } from "lucide-react";

export default function Pricing({ section, tiers }) {
  const eyebrow = section?.eyebrow || "Pricing";
  const title = section?.title || "Simple, scoped engagements";
  const description = section?.description || "Three formats, every brief. Custom scopes available for larger work.";
  const displayTiers = tiers || [];

  return (
    <section className="relative py-20 md:py-28 px-6 bg-background">
      <div className="mx-auto max-w-6xl">
        
        {/* Header */}
        <div className="flex flex-col gap-4 mb-16 items-center text-center">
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

        {/* Pricing Cards Grid */}
        <div className="grid gap-6 md:grid-cols-3 md:gap-5 items-stretch">
          {displayTiers.map((tier, idx) => {
            const isFeatured = tier.featured === true;
            
            return (
              <div
                key={idx}
                className={`relative flex flex-col justify-between rounded-3xl p-8 transition-all duration-300 hover:-translate-y-1 ${
                  isFeatured
                    ? "bg-foreground text-background shadow-[0_20px_60px_rgba(0,0,0,0.25)] scale-100 md:scale-[1.03] z-10"
                    : "bg-card text-foreground border border-border/80 shadow-sm hover:shadow-md"
                }`}
              >
                <div>
                  {/* Featured Tag */}
                  {isFeatured && (
                    <span className="absolute top-4 right-4 rounded-full bg-background/20 px-3 py-1 text-[10px] font-semibold text-background uppercase tracking-wider">
                      Popular
                    </span>
                  )}

                  {/* Header info */}
                  <h3 className="text-xl font-semibold tracking-tight">{tier.name}</h3>
                  <p className={`mt-2 text-sm ${isFeatured ? "text-background/70" : "text-muted-foreground"}`}>
                    {tier.summary}
                  </p>

                  {/* Price */}
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className="text-4xl font-bold tracking-tight md:text-5xl">
                      {tier.price}
                    </span>
                    <span className={`text-sm ${isFeatured ? "text-background/60" : "text-muted-foreground"}`}>
                      /{tier.period}
                    </span>
                  </div>

                  {/* Features List */}
                  <ul className="mt-8 space-y-3.5 text-sm">
                    {tier.features?.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-3">
                        <Check className={`h-4 w-4 shrink-0 ${isFeatured ? "text-background" : "text-foreground"}`} />
                        <span className={isFeatured ? "text-background/85" : "text-foreground/85"}>
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Call to Action Button */}
                <div className="mt-10">
                  <a
                    href={tier.cta?.href || "/contact"}
                    className={`block w-full rounded-full py-3 text-center text-sm font-medium transition-all ${
                      isFeatured
                        ? "bg-background text-foreground hover:opacity-90"
                        : "bg-foreground text-background hover:bg-foreground/90"
                    }`}
                  >
                    {tier.cta?.label || "Get started"}
                  </a>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
