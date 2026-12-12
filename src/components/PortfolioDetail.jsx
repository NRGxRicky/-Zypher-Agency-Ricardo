import React from "react";
import { getLocalMedia } from "../utils/media";

export default function PortfolioDetail({ project }) {
  if (!project) return null;

  const mediaUrl = getLocalMedia(project.media);
  const posterUrl = getLocalMedia(project.poster);
  const isVideo = mediaUrl.endsWith(".mp4") || mediaUrl.endsWith(".webm");
  
  const intro = project.detail?.intro || "";
  const year = project.detail?.year || "";
  const role = project.detail?.role || "";
  const gallery = project.detail?.gallery || [];

  return (
    <article className="px-6 py-20 bg-background text-foreground">
      <div className="mx-auto max-w-5xl">
        {/* Back Link */}
        <a href="/portfolios" className="text-sm text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 transition-colors">
          &larr; Todos los proyectos
        </a>

        {/* Header Block */}
        <header className="mt-8 flex flex-col gap-4">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground font-semibold">
            {project.category}
          </p>
          <h1 className="text-balance text-4xl font-medium tracking-tight md:text-6xl text-foreground">
            {project.title}
          </h1>
          <p className="max-w-2xl text-base text-muted-foreground md:text-lg">
            {intro}
          </p>
        </header>

        {/* Project Metadata Card */}
        <dl className="mt-10 flex flex-wrap gap-x-16 gap-y-6 rounded-3xl border border-border bg-card px-6 py-5 text-sm shadow-sm">
          <div>
            <dt class="text-xs uppercase tracking-[0.16em] text-muted-foreground font-medium">Cliente</dt>
            <dd class="mt-1 font-semibold text-foreground">{project.client}</dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-[0.16em] text-muted-foreground font-medium">Año</dt>
            <dd class="mt-1 font-semibold text-foreground">{year}</dd>
          </div>
          <div>
            <dt class="text-xs uppercase tracking-[0.16em] text-muted-foreground font-medium">Rol</dt>
            <dd class="mt-1 font-semibold text-foreground">{role}</dd>
          </div>
        </dl>

        {/* Main Media Showcase */}
        <div className="mt-10 aspect-16/10 overflow-hidden rounded-3xl border border-border/40 shadow-md">
          {isVideo ? (
            <video
              src={mediaUrl}
              poster={posterUrl}
              autoPlay
              muted
              loop
              playsInline
              preload="auto"
              className="block h-full w-full object-cover"
            />
          ) : (
            <img
              src={mediaUrl}
              alt={project.title}
              loading="lazy"
              className="block h-full w-full object-cover"
            />
          )}
        </div>

        {/* Gallery Section */}
        {gallery.length > 0 && (
          <div className="mt-10 grid auto-rows-fr gap-5 md:grid-cols-2">
            {gallery.map((image, idx) => {
              const galUrl = getLocalMedia(image);
              const isGalVideo = galUrl.endsWith(".mp4") || galUrl.endsWith(".webm");

              return (
                <div key={idx} className="relative aspect-4/3 w-full overflow-hidden rounded-3xl bg-muted border border-border/40 shadow-sm">
                  {isGalVideo ? (
                    <video
                      src={galUrl}
                      autoPlay
                      muted
                      loop
                      playsInline
                      preload="auto"
                      className="block h-full w-full object-cover absolute inset-0"
                    />
                  ) : (
                    <img
                      src={galUrl}
                      alt={`${project.title} gallery ${idx + 1}`}
                      loading="lazy"
                      className="block h-full w-full object-cover absolute inset-0"
                    />
                  )}
                </div>
              );
            })}
          </div>
        )}

      </div>
    </article>
  );
}
