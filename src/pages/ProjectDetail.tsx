import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import {
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  GitBranch,
  Github,
  GitFork,
  Globe2,
  SearchCheck,
  Terminal,
  Wrench,
  ZoomIn,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ImageLightbox } from '../components/ImageLightbox';
import { PROJECTS } from '../data/projects';

export const ProjectDetail = () => {
  const { slug } = useParams();
  const project = PROJECTS.find((item) => item.slug === slug);
  const [activeScreenshot, setActiveScreenshot] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  useEffect(() => {
    setActiveScreenshot(0);
    setIsLightboxOpen(false);
  }, [slug]);

  if (!project) {
    return (
      <div className="mx-auto min-h-[60vh] max-w-3xl px-4 py-24 text-center sm:px-6">
        <div className="font-mono text-sm text-accent-500">404 / project not found</div>
        <h1 className="mt-4 text-3xl font-bold text-neutral-100">
          This verified project does not exist.
        </h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 text-primary-500 hover:text-primary-400"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to projects
        </Link>
      </div>
    );
  }

  const selectedScreenshot = project.screenshots[activeScreenshot];
  const projectIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const previousProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject =
    projectIndex < PROJECTS.length - 1 ? PROJECTS[projectIndex + 1] : null;

  return (
    <div className="min-h-screen bg-bg-page">
      <header className="border-b border-neutral-800 bg-bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 font-mono text-sm text-neutral-400 hover:text-primary-500"
          >
            <ArrowLeft className="h-4 w-4" />
            All verified projects
          </Link>

          <div className="mt-8 grid gap-8 xl:grid-cols-[0.86fr_1.14fr] xl:items-start">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded border border-primary-500/40 bg-primary-500/10 px-2 py-1 text-xs font-semibold text-primary-400">
                  {project.platform}
                </span>
                <span className="rounded border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-neutral-300">
                  {project.status}
                </span>
                <span className="rounded border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-neutral-300">
                  {project.maturity}
                </span>
              </div>

              <h1 className="mt-5 font-mono text-3xl font-bold leading-tight text-neutral-100 md:text-5xl">
                {project.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-neutral-300">
                {project.description}
              </p>

              <div className="mt-7 border-l-2 border-primary-500 bg-primary-500/5 px-4 py-4">
                <div className="font-mono text-xs uppercase text-accent-500">
                  Verified scope
                </div>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {project.outcome}
                </p>
              </div>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary-500 px-4 py-3 text-sm font-semibold text-bg-page hover:bg-primary-400"
                >
                  <Github className="h-4 w-4" />
                  View repository
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <a
                  href={project.forkLink}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neutral-700 px-4 py-3 text-sm font-semibold text-neutral-200 hover:border-primary-500 hover:text-primary-500"
                >
                  <GitFork className="h-4 w-4" />
                  Fork on GitHub
                </a>
                {project.websiteLink && (
                  <a
                    href={project.websiteLink}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neutral-700 px-4 py-3 text-sm font-semibold text-neutral-200 hover:border-primary-500 hover:text-primary-500"
                  >
                    <Globe2 className="h-4 w-4" />
                    Open live site
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="mt-7 border-t border-neutral-800 pt-5">
                <p className="text-sm leading-relaxed text-neutral-400">{project.sourceNote}</p>
                {project.attributionUrl && (
                  <a
                    href={project.attributionUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-accent-500 hover:text-accent-400"
                  >
                    <ExternalLink className="h-4 w-4" />
                    Open attributed sample source
                  </a>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <figure className="overflow-hidden rounded-lg border border-neutral-800 bg-neutral-950">
                <button
                  type="button"
                  onClick={() => setIsLightboxOpen(true)}
                  className="group relative block aspect-[16/10] w-full overflow-hidden bg-black"
                  aria-label={`Enlarge screenshot: ${selectedScreenshot.alt}`}
                >
                  <img
                    src={selectedScreenshot.src}
                    alt={selectedScreenshot.alt}
                    className="h-full w-full object-contain"
                    decoding="async"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-2 rounded-md border border-white/20 bg-black/75 px-3 py-2 text-xs font-medium text-white opacity-100 backdrop-blur-sm transition-colors group-hover:border-primary-500 group-hover:text-primary-400">
                    <ZoomIn className="h-4 w-4" />
                    Enlarge
                  </span>
                </button>
                <figcaption className="border-t border-neutral-800 px-4 py-4">
                  <p className="text-sm leading-relaxed text-neutral-300">
                    {selectedScreenshot.caption}
                  </p>
                  <a
                    href={selectedScreenshot.evidenceUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-primary-500 hover:text-primary-400"
                  >
                    Open original evidence
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </figcaption>
              </figure>

              <div
                className="mt-3 grid grid-cols-3 gap-3 sm:grid-cols-4"
                aria-label="Project screenshot gallery"
              >
                {project.screenshots.map((screenshot, index) => (
                  <button
                    key={screenshot.src}
                    type="button"
                    onClick={() => setActiveScreenshot(index)}
                    aria-label={`Show screenshot ${index + 1}: ${screenshot.alt}`}
                    aria-pressed={activeScreenshot === index}
                    className={`relative aspect-[16/10] overflow-hidden rounded-md border bg-black transition-colors ${
                      activeScreenshot === index
                        ? 'border-primary-500 ring-1 ring-primary-500'
                        : 'border-neutral-800 hover:border-neutral-600'
                    }`}
                  >
                    <img
                      src={screenshot.src}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                    <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 font-mono text-[10px] text-white">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <section aria-labelledby="repository-facts-heading">
          <div className="flex items-center justify-between gap-4">
            <h2
              id="repository-facts-heading"
              className="flex items-center gap-2 font-mono text-2xl font-bold text-neutral-100"
            >
              <SearchCheck className="h-5 w-5 text-primary-500" />
              Repository facts
            </h2>
            <span className="hidden font-mono text-xs text-neutral-500 sm:block">
              Verified {project.lastVerified}
            </span>
          </div>
          <dl className="mt-6 grid gap-px overflow-hidden rounded-lg border border-neutral-800 bg-neutral-800 sm:grid-cols-2 lg:grid-cols-3">
            {project.repositoryFacts.map((fact) => (
              <div key={fact.label} className="min-w-0 bg-bg-surface px-5 py-4">
                <dt className="text-xs uppercase text-neutral-500">{fact.label}</dt>
                <dd className="mt-2 break-words text-sm font-medium text-neutral-200">
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14" aria-labelledby="architecture-heading">
          <h2
            id="architecture-heading"
            className="flex items-center gap-2 font-mono text-2xl font-bold text-neutral-100"
          >
            <GitBranch className="h-5 w-5 text-primary-500" />
            Implemented path
          </h2>
          <div className="mt-6 grid gap-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {project.architecture.map((component, index) => (
              <div key={component} className="relative">
                <div className="flex min-h-16 items-center border border-neutral-800 bg-bg-surface px-4 py-3 text-sm font-medium text-neutral-200">
                  <span className="mr-3 font-mono text-xs text-accent-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  {component}
                </div>
                {index < project.architecture.length - 1 && (
                  <ArrowDown className="mx-auto my-1 h-4 w-4 text-neutral-600 xl:hidden" />
                )}
              </div>
            ))}
          </div>
        </section>

        <section className="mt-14 grid gap-10 border-y border-neutral-800 py-12 lg:grid-cols-2">
          <div>
            <h2 className="flex items-center gap-2 font-mono text-xl font-bold text-neutral-100">
              <CheckCircle2 className="h-5 w-5 text-primary-500" />
              What the repository implements
            </h2>
            <ul className="mt-5 space-y-3">
              {project.implemented.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-mono text-xl font-bold text-neutral-100">
              <AlertTriangle className="h-5 w-5 text-amber-400" />
              Current repository review
            </h2>
            <ul className="mt-5 space-y-3">
              {project.auditFindings.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                  <AlertTriangle className="mt-0.5 h-4 w-4 flex-none text-amber-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="mt-14" aria-labelledby="run-project-heading">
          <div className="max-w-3xl">
            <div className="font-mono text-sm text-accent-500">
              $ git clone &amp;&amp; verify
            </div>
            <h2
              id="run-project-heading"
              className="mt-2 text-3xl font-bold text-neutral-100"
            >
              Run and validate the project
            </h2>
            <p className="mt-3 leading-relaxed text-neutral-400">
              These steps follow the current repository structure. Review credentials, network
              rules, and cloud cost before running infrastructure commands.
            </p>
          </div>

          <ol className="mt-8 space-y-5">
            {project.runSteps.map((step, index) => (
              <li
                key={step.title}
                className="grid gap-4 rounded-lg border border-neutral-800 bg-bg-surface p-5 md:grid-cols-[56px_1fr]"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-primary-500 font-mono text-lg font-bold text-bg-page">
                  {index + 1}
                </div>
                <div className="min-w-0">
                  <h3 className="text-lg font-semibold text-neutral-100">{step.title}</h3>
                  <p className="mt-2 leading-relaxed text-neutral-300">{step.detail}</p>
                  {step.command && (
                    <div className="mt-4 overflow-x-auto rounded-md border border-neutral-800 bg-neutral-950 px-4 py-3">
                      <pre className="whitespace-pre-wrap break-words font-mono text-xs leading-relaxed text-accent-500">
                        <code>{step.command}</code>
                      </pre>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section className="mt-14 grid gap-10 border-y border-neutral-800 py-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="flex items-center gap-2 font-mono text-xl font-bold text-neutral-100">
              <FileCode2 className="h-5 w-5 text-primary-500" />
              Source evidence
            </h2>
            <div className="mt-5 divide-y divide-neutral-800 border-y border-neutral-800">
              {project.evidence.map((item) => (
                <a
                  key={item.url}
                  href={item.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-2 py-4 sm:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_auto] sm:items-center sm:gap-4"
                >
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-neutral-200 group-hover:text-primary-500">
                      {item.label}
                    </div>
                    <code className="mt-1 block break-all font-mono text-xs text-accent-500">
                      {item.path}
                    </code>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-500">{item.summary}</p>
                  <ExternalLink className="h-4 w-4 text-neutral-600 group-hover:text-primary-500" />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h2 className="flex items-center gap-2 font-mono text-xl font-bold text-neutral-100">
              <Wrench className="h-5 w-5 text-primary-500" />
              Production hardening
            </h2>
            <ol className="mt-5 space-y-4">
              {project.nextImprovements.map((item, index) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-neutral-300">
                  <span className="flex h-6 w-6 flex-none items-center justify-center rounded border border-neutral-700 font-mono text-xs text-accent-500">
                    {index + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="mt-12" aria-labelledby="technology-stack-heading">
          <h2
            id="technology-stack-heading"
            className="flex items-center gap-2 font-mono text-xl font-bold text-neutral-100"
          >
            <Terminal className="h-5 w-5 text-primary-500" />
            Technology stack
          </h2>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                key={technology}
                className="rounded border border-neutral-700 bg-bg-surface px-3 py-2 text-sm text-neutral-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        <nav
          className="mt-14 grid gap-px overflow-hidden rounded-lg border border-neutral-800 bg-neutral-800 md:grid-cols-2"
          aria-label="Other verified projects"
        >
          <div className="bg-bg-surface p-5">
            {previousProject ? (
              <Link
                to={`/projects/${previousProject.slug}`}
                className="group block"
                rel="prev"
              >
                <span className="flex items-center gap-2 text-xs uppercase text-neutral-500">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Previous project
                </span>
                <span className="mt-2 block text-sm font-semibold text-neutral-200 group-hover:text-primary-500">
                  {previousProject.shortTitle}
                </span>
              </Link>
            ) : (
              <Link to="/projects" className="group block">
                <span className="flex items-center gap-2 text-xs uppercase text-neutral-500">
                  <ArrowLeft className="h-3.5 w-3.5" />
                  Project index
                </span>
                <span className="mt-2 block text-sm font-semibold text-neutral-200 group-hover:text-primary-500">
                  All verified projects
                </span>
              </Link>
            )}
          </div>

          <div className="bg-bg-surface p-5 md:text-right">
            {nextProject ? (
              <Link
                to={`/projects/${nextProject.slug}`}
                className="group block"
                rel="next"
              >
                <span className="flex items-center gap-2 text-xs uppercase text-neutral-500 md:justify-end">
                  Next project
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-2 block text-sm font-semibold text-neutral-200 group-hover:text-primary-500">
                  {nextProject.shortTitle}
                </span>
              </Link>
            ) : (
              <Link to="/contact" className="group block">
                <span className="flex items-center gap-2 text-xs uppercase text-neutral-500 md:justify-end">
                  Next step
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
                <span className="mt-2 block text-sm font-semibold text-neutral-200 group-hover:text-primary-500">
                  Discuss a DevOps project
                </span>
              </Link>
            )}
          </div>
        </nav>
      </div>

      <AnimatePresence>
        {isLightboxOpen && (
          <ImageLightbox
            src={selectedScreenshot.src}
            alt={selectedScreenshot.alt}
            caption={selectedScreenshot.caption}
            onClose={() => setIsLightboxOpen(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
