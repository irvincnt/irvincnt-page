import type { Lang, ExperienceItem, ProjectItem } from "@/lib/content";
import ScrollReveal from "@/components/ScrollReveal";

type AboutProps = {
  lang: Lang;
  about: {
    description_one: string;
    description_two: string;
    description_three: string;
  };
  title: string;
};

export function About({ lang, about, title }: AboutProps) {
  return (
    <section
      id="about"
      className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24 relative z-20"
    >
      <div className="sticky top-0 -mx-6 mb-4 w-full bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0 z-10">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {title}
        </h2>
      </div>
      <ScrollReveal>
        <div className="space-y-5">
          <p className="text-base leading-relaxed text-slate-300">{about.description_one}</p>
          <p className="text-base leading-relaxed text-slate-400">
            {about.description_two}
          </p>
          <p className="text-base leading-relaxed text-slate-400">
            {about.description_three}
          </p>
        </div>
      </ScrollReveal>
    </section>
  );
}

type ExperienceProps = {
  title: string;
  items: ExperienceItem[];
};

export function Experience({ title, items }: ExperienceProps) {
  const [featured, ...rest] = items;

  return (
    <section
      id="experience"
      className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-full bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {title}
        </h2>
      </div>

      {/* Featured / most recent role */}
      {featured && (
        <ScrollReveal className="mb-14">
          <div className="rounded-lg border border-slate-800/80 bg-slate-800/30 p-5 sm:p-6 border-l-amber-200/30 border-l-2 transition-[transform,box-shadow] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/30">
            <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
              <h3 className="text-lg font-semibold text-slate-100">
                {featured.role} · {featured.company}
              </h3>
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {featured.period}
              </span>
            </div>
            <ul className="mt-4 space-y-2.5 text-sm leading-normal text-slate-300">
              {featured.achievements.map((achievement) => (
                <li key={achievement} className="flex gap-2.5">
                  <span className="text-amber-200/70 mt-0.5 shrink-0">▹</span>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
              {featured.tech.map((tech) => (
                <li key={tech}>
                  <span className="inline-flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                    {tech}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </ScrollReveal>
      )}

      {/* Previous roles */}
      <ol className="group/list">
        {rest.map((job, idx) => (
          <ScrollReveal
            key={`${job.company}-${job.role}`}
            as="li"
            className="mb-12"
            delay={idx * 100}
          >
            <div className="group relative grid pb-1 transition-all sm:grid-cols-8 sm:gap-8 md:gap-4 lg:hover:!opacity-100 lg:group-hover/list:opacity-50">
              <div className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-md transition motion-reduce:transition-none lg:-inset-x-6 lg:block lg:group-hover:bg-slate-800/50 lg:group-hover:shadow-[inset_0_1px_0_0_rgba(148,163,184,0.1)] lg:group-hover:drop-shadow-lg" />
              <header className="z-10 mb-2 mt-1 text-xs font-semibold uppercase tracking-wide text-slate-500 sm:col-span-2">
                {job.period}
              </header>
              <div className="z-10 sm:col-span-6">
                <h3 className="font-medium leading-snug text-slate-200">
                  <div>
                    <span className="inline-flex items-baseline font-medium leading-tight text-slate-200 hover:text-amber-200 focus-visible:text-amber-200 transition-colors group/link text-base">
                      <span className="absolute -inset-x-4 -inset-y-2.5 hidden rounded md:-inset-x-6 md:-inset-y-4 lg:block" />
                      <span>
                        {job.role} · {job.company}
                      </span>
                    </span>
                  </div>
                </h3>
                <ul className="mt-2 text-sm leading-normal space-y-2">
                  {job.achievements.map((achievement) => (
                    <li key={achievement} className="flex gap-2">
                      <span className="text-amber-200/70 mt-1 shrink-0">▹</span>
                      <span>{achievement}</span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Technologies used">
                  {job.tech.map((tech) => (
                    <li key={tech}>
                      <span className="inline-flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                        {tech}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </ol>
    </section>
  );
}

type SkillsProps = {
  title: string;
  groups: Record<string, string[]>;
  lang: Lang;
};

const skillLabels = {
  es: {
    languages: "Lenguajes",
    librariesandframeworks: "Librerías & Frameworks",
    toolsandplatforms: "Herramientas & Plataformas",
  },
  en: {
    languages: "Languages",
    librariesandframeworks: "Libraries & Frameworks",
    toolsandplatforms: "Tools & Platforms",
  },
} as const;

export function Skills({ title, groups, lang }: SkillsProps) {
  const labels = skillLabels[lang];
  const groupEntries = [
    { key: "languages" as const, label: labels.languages, items: groups.languages },
    { key: "librariesandframeworks" as const, label: labels.librariesandframeworks, items: groups.librariesandframeworks },
    { key: "toolsandplatforms" as const, label: labels.toolsandplatforms, items: groups.toolsandplatforms },
  ];

  return (
    <section
      id="skills"
      className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-full bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {title}
        </h2>
      </div>
      <div className="space-y-8">
        {groupEntries.map((group, idx) => (
          <ScrollReveal key={group.key} delay={idx * 120}>
            {idx > 0 && <div className="mb-8 h-px bg-slate-800/60" />}
            <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">
              {group.label}
            </h3>
            <div className="flex flex-wrap gap-2">
              {group.items.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-700/50 bg-slate-800/40 px-3 py-1.5 text-xs font-medium text-slate-300 hover:border-slate-600 hover:text-slate-200 transition-colors"
                >
                  {skill}
                </span>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}

type ProjectsProps = {
  title: string;
  items: ProjectItem[];
};

export function Projects({ title, items }: ProjectsProps) {
  return (
    <section
      id="projects"
      className="mb-24 scroll-mt-16 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-full bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {title}
        </h2>
      </div>
      <ul className="group/list space-y-6">
        {items.map((project, idx) => (
          <ScrollReveal key={project.title} as="li" delay={idx * 150}>
            <div className="group relative rounded-lg border border-slate-800/60 p-5 transition-[transform,border-color,background-color,opacity,box-shadow] duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] hover:border-slate-700/80 hover:bg-slate-800/30 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-950/30 lg:hover:!opacity-100 lg:group-hover/list:opacity-60">
              <h3 className="font-medium text-slate-200 group-hover:text-amber-200 transition-colors">
                {project.link !== "#" ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="after:absolute after:inset-0"
                    aria-label={`${project.title} (opens in a new tab)`}
                  >
                    {project.title}
                    <span className="inline-block ml-1 text-slate-500 group-hover:text-amber-200 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span>{project.title}</span>
                )}
              </h3>
              <p className="mt-2 text-sm leading-normal text-slate-400">
                {project.description}
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5" aria-label="Technologies used">
                {project.tech.map((tech) => (
                  <li key={tech}>
                    <span className="inline-flex items-center rounded-full bg-teal-400/10 px-3 py-1 text-xs font-medium text-teal-300">
                      {tech}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </ScrollReveal>
        ))}
      </ul>
    </section>
  );
}

export function Education({
  title,
  degree,
}: {
  title: string;
  degree: string;
}) {
  return (
    <section
      id="education"
      className="mb-16 scroll-mt-16 lg:mb-36 lg:scroll-mt-24"
    >
      <div className="sticky top-0 z-20 -mx-6 mb-4 w-full bg-slate-900/75 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:sr-only lg:relative lg:top-auto lg:mx-auto lg:w-full lg:px-0 lg:py-0 lg:opacity-0">
        <h2 className="text-sm font-bold uppercase tracking-widest text-slate-200 lg:sr-only">
          {title}
        </h2>
      </div>
      <ScrollReveal>
        <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
          <div>
            <h3 className="font-medium text-slate-200">{degree}</h3>
            <p className="mt-1 text-sm text-slate-400">
              Instituto Tecnológico de Iztapalapa I
            </p>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            2011 — 2015 · CDMX, México
          </span>
        </div>
      </ScrollReveal>
    </section>
  );
}
