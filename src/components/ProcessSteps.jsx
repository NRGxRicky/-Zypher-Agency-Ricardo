import React from "react";

export default function ProcessSteps({ section, steps }) {
  const eyebrow = section?.eyebrow || "Proceso";
  const title = section?.title || "Del brief al lanzamiento";
  const description = section?.description || "Cada proyecto sigue la misma estructura: descubrimiento, creación y entrega.";

  return (
    <section id="process" className="relative py-20 md:py-28 px-6 bg-background">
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

        {/* Bento Grid */}
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          
          {/* Card 1: Grid Art Card */}
          <div className="md:row-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl bg-foreground min-h-[300px]">
              <div 
                className="absolute inset-0" 
                style={{
                  backgroundImage: "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)",
                  backgroundSize: "33.333% 33.333%"
                }}
              ></div>
              <div className="relative grid h-full place-items-center p-10">
                <svg width="120" height="120" viewBox="0 0 120 120" fill="none" aria-hidden="true" className="text-background/80">
                  <path d="M30 90 L90 30 L90 60 L60 60 L60 90 Z" fill="currentColor"></path>
                </svg>
              </div>
            </div>
          </div>

          {/* Card 2: Discovery Phase */}
          <div className="flex flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 md:p-7 min-h-[220px]">
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-8 rounded-full bg-foreground/30"></span>
              <span className="text-base font-semibold text-foreground">20%</span>
              <span className="ml-auto text-base font-semibold text-foreground/40">100%</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="inline-block h-2 w-8 rounded-full bg-foreground/15"></span>
              <span className="text-base font-semibold text-foreground/30">·</span>
            </div>
            <p className="text-sm leading-snug text-muted-foreground">
              {steps?.[0]?.description || "Entrevistas con interesados, auditorías y un briefing creativo escrito..."}
            </p>
          </div>

          {/* Card 3: Senior Designer Art Card */}
          <div className="md:row-span-2">
            <div className="relative h-full overflow-hidden rounded-3xl bg-foreground min-h-[300px]">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgba(255,255,255,0.08),transparent_60%)]"></div>
              <div className="relative grid h-full place-items-end p-8">
                <div className="flex flex-col items-center gap-3 text-background">
                  <div className="grid h-24 w-24 place-items-center rounded-full bg-background/10 backdrop-blur-sm border border-background/10">
                    <svg width="44" height="44" viewBox="0 0 24 24" fill="none" aria-hidden="true" className="text-background">
                      <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="1.6"></circle>
                      <path d="M4 21c0-4 4-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"></path>
                    </svg>
                  </div>
                  <p className="text-xs uppercase tracking-[0.18em] text-background/70">Líder Técnico</p>
                </div>
              </div>
            </div>
          </div>

          {/* Card 4: Craft Phase */}
          <div className="md:row-span-2">
            <div className="flex flex-col justify-between gap-6 rounded-3xl border border-border bg-card p-6 md:p-8 min-h-[300px] h-full">
              <p className="text-6xl font-medium leading-none tracking-tight text-foreground md:text-7xl">
                {steps?.[1]?.stat || "70%"}
              </p>
              <p className="text-sm leading-relaxed text-muted-foreground">
                <span className="text-foreground">{steps?.[1]?.statLabel || "tiempo de diseño, 30% tiempo de revisión."}</span>
                {" "}{steps?.[1]?.description || "Conceptualización, diseño y producción. Hitos semanales, dos rondas de revisión."}
              </p>
            </div>
          </div>

          {/* Card 5: Holographic Brand Card */}
          <div className="relative h-full overflow-hidden rounded-3xl bg-foreground min-h-[220px]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(79,70,229,0.55),transparent_60%)]"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_75%_70%,rgba(169,50,237,0.4),transparent_60%)]"></div>
            <div className="relative grid h-full place-items-center p-8">
              <span className="text-3xl font-semibold tracking-tight text-background md:text-4xl">
                r. delfin<span className="text-background/40">®</span>
              </span>
            </div>
          </div>

          {/* Card 6: Delivery Cards */}
          <div className="relative h-full overflow-hidden rounded-3xl border border-border bg-card p-6 md:p-7 min-h-[220px]">
            <div className="absolute inset-x-6 top-6 flex flex-col gap-2">
              <div className="rounded-xl bg-green-50 dark:bg-green-950/40 px-3 py-2 text-xs font-medium text-green-700 dark:text-green-400 shadow-sm border border-green-100 dark:border-green-950/20">
                ✓ Archivos entregados
              </div>
              <div className="rounded-xl bg-amber-50 dark:bg-amber-950/40 px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-400 shadow-sm border border-amber-100 dark:border-amber-950/20 translate-x-2">
                ↺ Sincronización CI/CD
              </div>
              <div className="rounded-xl border border-border bg-card px-3 py-2 text-xs font-medium text-foreground shadow-sm translate-x-1">
                <p className="font-semibold">Entrega</p>
                <p className="mt-0.5 text-[10px] text-muted-foreground">Producción</p>
              </div>
            </div>
          </div>

          {/* Card 7: Reliability Meter */}
          <div className="flex h-full flex-col items-start justify-between gap-4 rounded-3xl border border-border bg-card p-6 md:p-7 min-h-[220px]">
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Confiabilidad</span>
            <div className="relative grid place-items-center">
              <svg width="96" height="96" className="-rotate-90" aria-hidden="true">
                <circle cx="48" cy="48" r="38" fill="none" strokeWidth="6" className="stroke-border"></circle>
                <circle
                  cx="48"
                  cy="48"
                  r="38"
                  fill="none"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeDasharray="238.76"
                  strokeDashoffset="0"
                  className="stroke-foreground"
                ></circle>
              </svg>
              <span className="absolute text-sm font-semibold text-foreground">100%</span>
            </div>
            <p className="text-sm text-muted-foreground">de los proyectos comienzan con planificación y arquitectura</p>
          </div>

          {/* Card 8: Pace */}
          <div className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 md:p-7 min-h-[220px]">
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Ritmo</span>
            <div>
              <p className="text-4xl font-medium tracking-tight text-foreground md:text-5xl">
                {steps?.[2]?.duration || "Week 9–10"}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">Tiempo de entrega</p>
            </div>
            <div className="flex gap-1.5">
              {[...Array(10)].map((_, i) => (
                <span key={i} className="h-1.5 flex-1 rounded-full bg-foreground/15"></span>
              ))}
            </div>
          </div>

          {/* Card 9: Stack We Ship With */}
          <div className="flex h-full flex-col justify-between gap-4 rounded-3xl border border-border bg-card p-6 md:p-7 min-h-[220px]">
            <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Tecnologías que usamos</span>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">IA & MCP</span>
              <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">TypeScript</span>
              <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">React / Native</span>
              <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">Node.js / Python</span>
              <span className="rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-medium text-foreground">AWS / DevOps</span>
            </div>
            <p className="text-sm text-muted-foreground">Un stack de desarrollo moderno e inteligente: rápido, escalable y automatizado.</p>
          </div>

        </div>
      </div>
    </section>
  );
}
