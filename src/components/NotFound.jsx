import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function NotFound({ code, eyebrow, title, description, primary, secondary, suggestions }) {
  return (
    <article className="px-6 py-20 bg-background text-foreground min-h-[70vh] flex flex-col justify-center">
      <div className="mx-auto max-w-2xl text-center">
        
        {/* Error Code Bubble */}
        <div className="inline-flex h-16 w-16 place-items-center justify-center rounded-full bg-foreground text-background font-bold text-lg mb-6 shadow-md">
          {code || "404"}
        </div>

        <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">
          {eyebrow}
        </p>
        <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight md:text-5xl text-foreground">
          {title}
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-md mx-auto">
          {description}
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-col sm:flex-row justify-center gap-3">
          {primary && (
            <a
              href={primary.href}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-transform hover:-translate-y-0.5"
            >
              <ArrowLeft className="h-4 w-4" />
              {primary.label}
            </a>
          )}
          {secondary && (
            <a
              href={secondary.href}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              {secondary.label}
            </a>
          )}
        </div>

        {/* Suggestions */}
        {suggestions && (
          <div className="mt-16 text-left border-t border-border/40 pt-10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground mb-4">
              O explora nuestro sitio
            </h2>
            <div className="grid gap-3 sm:grid-cols-3">
              {suggestions.map((sug, idx) => (
                <a
                  key={idx}
                  href={sug.href}
                  className="group flex flex-col justify-between rounded-2xl border border-border bg-card p-4 transition-all duration-300 hover:border-foreground/20 hover:shadow-sm"
                >
                  <div className="flex items-center justify-between w-full">
                    <span className="text-sm font-semibold text-foreground">{sug.label}</span>
                    <ArrowRight className="h-3.5 w-3.5 text-muted-foreground group-hover:translate-x-1 group-hover:text-foreground transition-all" />
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground">
                    {sug.description}
                  </p>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </article>
  );
}
