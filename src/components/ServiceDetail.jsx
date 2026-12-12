import React from "react";
import { getLocalMedia } from "../utils/media";

export default function ServiceDetail({ service }) {
  if (!service) return null;

  const bgMedia = getLocalMedia(service.media);
  const intro = service.detail?.intro || "";
  const deliverables = service.detail?.deliverables || [];
  const processes = service.detail?.process || [];
  const gallery = service.detail?.gallery || [];

  return (
    <article className="px-6 py-20 bg-background text-foreground">
      <div className="mx-auto max-w-5xl">
        {/* Back Link */}
        <a href="/services" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
          &larr; Todos los servicios
        </a>

        {/* Header Grid */}
        <header className="mt-8 grid gap-8 md:grid-cols-[1.4fr_1fr]">
          <div className="flex flex-col justify-center">
            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {service.tags?.map((t) => (
                <span key={t} className="rounded-full bg-muted px-2.5 py-1 text-xs text-muted-foreground">
                  {t}
                </span>
              ))}
            </div>
            
            <h1 className="mt-4 text-balance text-4xl font-medium tracking-tight md:text-6xl text-foreground">
              {service.title}
            </h1>
            
            <p className="mt-5 max-w-xl text-base text-muted-foreground md:text-lg">
              {intro}
            </p>
            
            <p className="mt-3 max-w-xl text-sm text-muted-foreground/80">
              {service.summary}
            </p>
          </div>

          {/* Visual Container */}
          <div className="aspect-4/5 overflow-hidden rounded-3xl border border-border/40 shadow-sm">
            <img
              src={bgMedia}
              alt={service.title}
              loading="lazy"
              className="block w-full h-full object-cover"
            />
          </div>
        </header>

        {/* Deliverables & Process section */}
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {/* Deliverables Column */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Entregables
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              {deliverables.map((deliv, idx) => (
                <li key={idx} className="flex items-start gap-3 border-b border-border pb-3">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-foreground"></span>
                  <span className="text-foreground/85">{deliv}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Process Timeline Column */}
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
              Proceso
            </h2>
            <ol className="mt-4 space-y-5">
              {processes.map((proc, idx) => (
                <li key={idx} className="flex gap-4">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-foreground text-xs text-background font-medium">
                    0{idx + 1}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-foreground">{proc.step}</div>
                    <p className="text-sm text-muted-foreground mt-0.5">{proc.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>

        {/* Gallery Section */}
        {gallery.length > 0 && (
          <div className="mt-20 grid auto-rows-fr gap-5 md:grid-cols-2">
            <div className="md:col-span-2">
              <div className="relative w-full overflow-hidden rounded-3xl bg-muted aspect-video border border-border/40">
                <img
                  src={getLocalMedia(gallery[0])}
                  alt={`${service.title} Gallery 1`}
                  loading="lazy"
                  className="block w-full h-full object-cover absolute inset-0"
                />
              </div>
            </div>
            
            {gallery.slice(1).map((galImage, galIdx) => (
              <div key={galIdx} className="relative w-full overflow-hidden rounded-3xl bg-muted aspect-video border border-border/40">
                <img
                  src={getLocalMedia(galImage)}
                  alt={`${service.title} Gallery ${galIdx + 2}`}
                  loading="lazy"
                  className="block w-full h-full object-cover absolute inset-0"
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </article>
  );
}
