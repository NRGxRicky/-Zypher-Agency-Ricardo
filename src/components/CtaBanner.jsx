import React from "react";
import { ArrowUpRight } from "lucide-react";

export default function CtaBanner({ eyebrow, title, description, primary, secondary }) {
  return (
    <section className="px-6 py-20 bg-background">
      <div className="mx-auto max-w-6xl">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground px-8 py-16 text-background md:px-16 md:py-24">
          <div className="hero-grain absolute inset-0 opacity-30"></div>
          
          <div className="relative flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div className="max-w-xl">
              <p className="text-xs uppercase tracking-[0.18em] text-background/60">{eyebrow}</p>
              <h2 className="mt-4 text-balance text-3xl font-medium tracking-tight md:text-5xl">
                {title}
              </h2>
              <p className="mt-4 max-w-md text-sm text-background/70 md:text-base">
                {description}
              </p>
            </div>
            
            <div className="flex flex-col gap-3 sm:flex-row">
              {primary && (
                <a
                  href={primary.href}
                  className="inline-flex items-center gap-2 rounded-full bg-background px-6 py-3 text-sm font-medium text-foreground transition-transform hover:-translate-y-0.5"
                >
                  {primary.label}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
              {secondary && (
                <a
                  href={secondary.href}
                  className="inline-flex items-center gap-2 rounded-full border border-background/30 px-6 py-3 text-sm font-medium text-background transition-colors hover:bg-background/10"
                >
                  {secondary.label}
                </a>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
