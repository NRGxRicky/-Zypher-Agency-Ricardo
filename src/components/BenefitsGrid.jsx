import React from "react";
import * as Icons from "lucide-react";

export default function BenefitsGrid({ section, items }) {
  const eyebrow = section?.eyebrow || "Why us";
  const title = section?.title || "Built around outcomes, not deliverables";
  const description = section?.description || "Every engagement is structured to make your team faster, sharper.";
  const displayItems = items || section?.items || [];

  return (
    <section id="benefits" className="relative py-20 md:py-28 px-6 bg-background">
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

        {/* Benefits Grid */}
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {displayItems.map((item, idx) => {
            const IconComponent = Icons[item.icon] || Icons.Sparkles;
            
            return (
              <div
                key={idx}
                className="group flex flex-col gap-4 rounded-3xl border border-border bg-card p-7 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/20 hover:shadow-[0_20px_40px_-20px_rgb(0,0,0,0.15)]"
              >
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-foreground text-background">
                  <IconComponent className="h-5 w-5" />
                </div>
                
                <div className="space-y-2 mt-2">
                  <h3 className="text-lg font-medium text-foreground">{item.title}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                </div>

                <div className="mt-auto pt-4 border-t border-border/40 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground">metric</span>
                  <span className="text-xs font-semibold text-foreground bg-muted px-2.5 py-0.5 rounded-full">
                    {item.stat}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
