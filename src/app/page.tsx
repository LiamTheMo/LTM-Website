import ProjectRow from "@/components/ProjectRow";
import { projects } from "@/data/projects";
import { education, experience, type ResumeEntry } from "@/data/resume";

function ResumeList({ id, title, entries }: { id: string; title: string; entries: ResumeEntry[] }) {
  return (
    <section aria-labelledby={id} className="mt-24">
      <h2 id={id} className="pb-6 text-4xl font-bold tracking-tight md:text-5xl">
        {title}
      </h2>
      <ul>
        {entries.map((entry) => (
          <li key={entry.title} className="grid gap-x-8 gap-y-1 border-t-2 border-ink py-6 md:grid-cols-[3rem_minmax(0,5fr)_minmax(0,6fr)]">
            <p className="font-mono text-sm text-muted md:col-span-3 md:col-start-2">{entry.dates}</p>
            <div className="md:col-start-2">
              <h3 className="text-2xl font-bold">{entry.title}</h3>
              <p>{entry.place}</p>
            </div>
            {entry.note && <p className="text-lg leading-relaxed">{entry.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="py-16 md:py-28">
        <h1 className="text-[clamp(3.25rem,11vw,9rem)] leading-[0.92] font-extrabold tracking-tighter text-balance">
          Things I&rsquo;ve built<span className="text-accent">.</span>
        </h1>
        <p className="mt-8 max-w-2xl text-xl leading-relaxed md:text-2xl">
          I&rsquo;m Liam Mo, a fullstack developer in Calgary studying computer science at Mount Royal University.
        </p>
      </div>

      <ol aria-label="Projects">
        {projects.map((project, index) => (
          <ProjectRow key={project.id} project={project} index={index} />
        ))}
      </ol>

      <ResumeList id="experience" title="Experience" entries={experience} />
      <ResumeList id="education" title="Education" entries={education} />
    </>
  );
}
