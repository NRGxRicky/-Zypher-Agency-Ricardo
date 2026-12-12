import React from "react";

export default function LegalPage({ title, lastUpdated, intro, sections }) {
  return (
    <article className="px-6 py-20 bg-background text-foreground">
      <div className="mx-auto max-w-3xl">
        <header className="border-b border-border/40 pb-8">
          <h1 className="text-4xl font-medium tracking-tight md:text-5xl text-foreground">
            {title}
          </h1>
          {lastUpdated && (
            <p className="mt-2 text-xs uppercase tracking-wider text-muted-foreground">
              Última actualización: {lastUpdated}
            </p>
          )}
          {intro && (
            <p className="mt-6 text-base leading-relaxed text-muted-foreground font-light">
              {intro}
            </p>
          )}
        </header>

        <div className="mt-12 space-y-10">
          {sections?.map((sec, idx) => (
            <section key={idx} className="space-y-4">
              <h2 className="text-lg font-semibold tracking-tight text-foreground">
                {sec.heading}
              </h2>
              {sec.body && (
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {sec.body}
                </p>
              )}
              {sec.list && (
                <ul className="list-disc pl-5 space-y-2 text-sm text-muted-foreground">
                  {sec.list.map((item, itemIdx) => (
                    <li key={itemIdx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
