import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectRow({ project, index }: { project: Project; index: number }) {
  const { id, title, kind, description, stack, links, shots, snippet } = project;
  // A project with several screenshots gets the full width to show them off.
  const wide = (shots?.length ?? 0) > 1;

  return (
    <li className="grid gap-x-8 gap-y-6 border-t-2 border-ink py-10 md:grid-cols-[3rem_minmax(0,5fr)_minmax(0,6fr)] md:py-14">
      <span aria-hidden="true" className="font-mono text-sm text-accent md:pt-2">
        {String(index + 1).padStart(2, "0")}
      </span>

      <div className={wide ? "max-w-2xl md:col-span-2" : undefined}>
        <p className="font-mono text-sm text-muted">{kind}</p>
        <h2 id={id} className="mt-2 scroll-mt-6 text-4xl font-bold tracking-tight text-balance md:text-5xl">
          {title}
        </h2>
        <p className="mt-4 text-lg leading-relaxed">{description}</p>
        <ul aria-label={`${title} technologies`} className="mt-5 flex flex-wrap gap-x-4 gap-y-1 font-mono text-sm text-muted">
          {stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        {links && (
          <p className="mt-5 flex flex-wrap gap-x-6">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${link.label}: ${title}`}
                className="inline-flex min-h-11 items-center text-lg font-bold text-accent underline decoration-2 underline-offset-4 hover:text-ink"
              >
                {link.label} <span aria-hidden="true">&nbsp;↗</span>
              </a>
            ))}
          </p>
        )}
      </div>

      {shots && (
        <div className={wide ? "grid gap-4 sm:grid-cols-2 md:col-span-2 md:col-start-2" : undefined}>
          {shots.map((shot, i) => (
            <Image
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={shot.width}
              height={shot.height}
              sizes={wide && i === 0 ? "(min-width: 768px) 1100px, 100vw" : "(min-width: 768px) 600px, 100vw"}
              loading={index === 0 && i === 0 ? "eager" : "lazy"}
              className={`h-auto w-full border border-ink/15 ${wide && i === 0 ? "sm:col-span-2" : ""}`}
            />
          ))}
        </div>
      )}

      {snippet && (
        <figure className="min-w-0">
          <pre
            tabIndex={0}
            aria-label={snippet.caption}
            className="overflow-x-auto bg-ink p-6 font-mono text-sm leading-relaxed text-paper"
          >
            <code>{snippet.text}</code>
          </pre>
          <figcaption className="mt-2 font-mono text-sm text-muted">{snippet.caption}</figcaption>
        </figure>
      )}
    </li>
  );
}
