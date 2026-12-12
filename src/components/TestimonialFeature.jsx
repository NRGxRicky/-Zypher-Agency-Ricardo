import React from "react";

export default function TestimonialFeature({ quote, name, role, company, avatar }) {
  return (
    <section className="px-6 py-20 bg-background">
      <div className="mx-auto max-w-3xl">
        <div className="rounded-3xl border border-border bg-card p-10 text-center md:p-14 shadow-sm transition-transform hover:-translate-y-0.5 hover:shadow-md duration-300">
          <p className="text-balance text-2xl font-medium leading-snug tracking-tight text-foreground md:text-3xl">
            “{quote}”
          </p>
          <div className="mt-8 flex items-center justify-center gap-3">
            <img
              src={avatar}
              alt={name}
              width="40"
              height="40"
              loading="lazy"
              className="h-10 w-10 rounded-full bg-muted object-contain border border-border/40"
            />
            <div className="text-left">
              <div className="text-sm font-medium text-foreground">{name}</div>
              <div className="text-xs text-muted-foreground">
                {role} &middot; {company}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
