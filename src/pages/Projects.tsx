import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  ExternalLink,
  FileCode2,
  Filter,
  Github,
  Search,
  ShieldCheck,
  TerminalSquare,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  PROJECT_FOCUSES,
  PROJECTS,
  type PortfolioProject,
  type ProjectFocus,
} from '../data/projects';

const getFact = (project: PortfolioProject, label: string) =>
  project.repositoryFacts.find((fact) => fact.label === label)?.value ?? 'Not listed';

export const Projects = () => {
  const [activeFocus, setActiveFocus] = useState<'All' | ProjectFocus>('All');
  const [query, setQuery] = useState('');

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return PROJECTS.filter((project) => {
      const matchesFocus =
        activeFocus === 'All' || project.focusAreas.includes(activeFocus);
      const searchableText = [
        project.title,
        project.description,
        project.platform,
        project.status,
        ...project.technologies,
        ...project.focusAreas,
      ]
        .join(' ')
        .toLowerCase();

      return matchesFocus && (!normalizedQuery || searchableText.includes(normalizedQuery));
    });
  }, [activeFocus, query]);

  const screenshotCount = PROJECTS.reduce(
    (total, project) => total + project.screenshots.length,
    0,
  );
  const evidenceCount = PROJECTS.reduce(
    (total, project) => total + project.evidence.length,
    0,
  );
  const liveCount = PROJECTS.filter((project) => project.websiteLink).length;

  return (
    <div className="min-h-screen bg-bg-page">
      <header className="border-b border-neutral-800 bg-bg-surface/50">
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-18">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <div className="mb-4 flex items-center gap-2 font-mono text-sm text-accent-500">
              <TerminalSquare className="h-4 w-4" />
              $ gh repo list 852hamza --verified
            </div>
            <h1 className="font-mono text-4xl font-bold text-neutral-100 md:text-6xl">
              Verified GitHub Projects
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-300">
              Public repositories selected for verifiable DevOps, application, database, and
              deployment work. Every entry links to source files, documents how to run the project,
              and includes screenshots from the repository or deployed system.
            </p>
            <div className="mt-6 flex max-w-3xl items-start gap-3 border-l-2 border-primary-500 bg-bg-elevated px-4 py-3 text-sm leading-relaxed text-neutral-300">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-none text-primary-500" />
              <p>
                Empty repositories, forks, copied course projects, sensitive document samples, and
                unverifiable result claims are excluded. Labs and third-party sample applications
                are identified explicitly on their detail pages.
              </p>
            </div>
          </motion.div>

          <motion.dl
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-neutral-800 bg-neutral-800 lg:grid-cols-4"
          >
            {[
              { label: 'Verified repositories', value: PROJECTS.length, icon: Github },
              { label: 'Project screenshots', value: screenshotCount, icon: Camera },
              { label: 'Source evidence links', value: evidenceCount, icon: FileCode2 },
              { label: 'Live deployments', value: liveCount, icon: CheckCircle2 },
            ].map((stat) => (
              <div key={stat.label} className="bg-bg-surface px-5 py-5">
                <stat.icon className="mb-3 h-5 w-5 text-primary-500" />
                <dd className="font-mono text-2xl font-bold text-neutral-100">{stat.value}</dd>
                <dt className="mt-1 text-xs text-neutral-500">{stat.label}</dt>
              </div>
            ))}
          </motion.dl>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section
          className="border-y border-neutral-800 py-6"
          aria-labelledby="project-filters-heading"
        >
          <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
            <div className="min-w-0 lg:flex-1">
              <h2
                id="project-filters-heading"
                className="flex items-center gap-2 text-sm font-semibold text-neutral-300"
              >
                <Filter className="h-4 w-4 text-primary-500" />
                Filter by engineering focus
              </h2>
              <div
                className="mt-3 flex gap-2 overflow-x-auto pb-2 lg:flex-wrap lg:overflow-visible"
                aria-label="Project focus filters"
              >
                {PROJECT_FOCUSES.map((focus) => {
                  const count =
                    focus === 'All'
                      ? PROJECTS.length
                      : PROJECTS.filter((project) => project.focusAreas.includes(focus)).length;

                  return (
                    <button
                      key={focus}
                      type="button"
                      onClick={() => setActiveFocus(focus)}
                      aria-pressed={activeFocus === focus}
                      className={`flex min-h-10 flex-none items-center gap-2 rounded-md border px-3 py-2 text-sm font-medium transition-colors ${
                        activeFocus === focus
                          ? 'border-primary-500 bg-primary-500 text-bg-page'
                          : 'border-neutral-700 bg-bg-elevated text-neutral-300 hover:border-primary-500/60 hover:text-primary-500'
                      }`}
                    >
                      <span>{focus}</span>
                      <span
                        className={`font-mono text-xs ${
                          activeFocus === focus ? 'text-bg-page/70' : 'text-neutral-500'
                        }`}
                      >
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <label className="relative block w-full lg:mt-7 lg:max-w-xs lg:flex-none">
              <span className="sr-only">Search projects</span>
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-500" />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search tools, platform, or project"
                className="min-h-11 w-full rounded-md border border-neutral-700 bg-bg-elevated py-2 pl-10 pr-4 text-sm text-neutral-100 outline-none transition-colors placeholder:text-neutral-600 focus:border-primary-500"
              />
            </label>
          </div>
        </section>

        <div className="mb-6 mt-8 flex items-center justify-between gap-4">
          <p className="font-mono text-sm text-neutral-500">
            Showing <span className="text-neutral-200">{filteredProjects.length}</span> of{' '}
            {PROJECTS.length}
          </p>
          {(activeFocus !== 'All' || query) && (
            <button
              type="button"
              onClick={() => {
                setActiveFocus('All');
                setQuery('');
              }}
              className="text-sm font-medium text-primary-500 hover:text-primary-400"
            >
              Clear filters
            </button>
          )}
        </div>

        {filteredProjects.length > 0 ? (
          <div className="grid gap-6 lg:grid-cols-2">
            {filteredProjects.map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(index * 0.04, 0.2) }}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-neutral-800 bg-bg-surface transition-colors hover:border-primary-500/50"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="relative block aspect-[16/9] overflow-hidden bg-neutral-950"
                  aria-label={`View details for ${project.title}`}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20" />
                  <div className="absolute left-4 top-4 flex flex-wrap gap-2">
                    <span className="rounded border border-primary-400/40 bg-black/75 px-2 py-1 text-xs font-semibold text-primary-300 backdrop-blur-sm">
                      {project.platform}
                    </span>
                    <span className="rounded border border-white/20 bg-black/75 px-2 py-1 text-xs text-white/85 backdrop-blur-sm">
                      {project.status}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-4 flex items-center gap-1.5 rounded bg-black/75 px-2 py-1 text-xs text-white/80 backdrop-blur-sm">
                    <Camera className="h-3.5 w-3.5" />
                    {project.screenshots.length} screenshots
                  </div>
                </Link>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-neutral-500">
                    <span className="flex items-center gap-1.5">
                      <Github className="h-3.5 w-3.5 text-neutral-400" />
                      {getFact(project, 'Repository')}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <CalendarDays className="h-3.5 w-3.5 text-accent-500" />
                      Updated {getFact(project, 'Last repository push')}
                    </span>
                  </div>

                  <h2 className="mt-4 text-xl font-semibold leading-snug text-neutral-100 sm:text-2xl">
                    {project.title}
                  </h2>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                    {project.description}
                  </p>

                  <dl className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-md border border-neutral-800 bg-neutral-800 sm:grid-cols-3">
                    <div className="min-w-0 bg-neutral-950 px-3 py-3">
                      <dt className="text-[11px] uppercase text-neutral-600">Maturity</dt>
                      <dd className="mt-1 text-xs leading-snug text-neutral-300">
                        {project.maturity}
                      </dd>
                    </div>
                    <div className="min-w-0 bg-neutral-950 px-3 py-3">
                      <dt className="text-[11px] uppercase text-neutral-600">Evidence files</dt>
                      <dd className="mt-1 font-mono text-sm text-neutral-300">
                        {project.evidence.length}
                      </dd>
                    </div>
                    <div className="min-w-0 bg-neutral-950 px-3 py-3">
                      <dt className="text-[11px] uppercase text-neutral-600">Verified</dt>
                      <dd className="mt-1 text-xs text-neutral-300">{project.lastVerified}</dd>
                    </div>
                  </dl>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 6).map((technology) => (
                      <span
                        key={technology}
                        className="rounded border border-neutral-800 bg-neutral-900 px-2 py-1 text-xs text-neutral-400"
                      >
                        {technology}
                      </span>
                    ))}
                    {project.technologies.length > 6 && (
                      <span className="rounded border border-neutral-800 px-2 py-1 text-xs text-neutral-500">
                        +{project.technologies.length - 6}
                      </span>
                    )}
                  </div>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-neutral-800 pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex min-h-10 items-center gap-2 font-mono text-sm font-semibold text-primary-500 hover:text-primary-400"
                    >
                      View project evidence
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-10 items-center gap-2 rounded-md border border-neutral-700 px-3 py-2 text-sm font-medium text-neutral-300 hover:border-primary-500 hover:text-primary-500"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        ) : (
          <div className="border-y border-neutral-800 py-16 text-center">
            <Search className="mx-auto h-8 w-8 text-neutral-600" />
            <h2 className="mt-4 text-xl font-semibold text-neutral-200">No matching projects</h2>
            <p className="mt-2 text-sm text-neutral-500">
              Change the focus filter or search term.
            </p>
          </div>
        )}

        <section className="mt-16 border-t border-neutral-800 pt-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
            <div>
              <h2 className="font-mono text-2xl font-bold text-neutral-100">
                Need help with cloud delivery?
              </h2>
              <p className="mt-2 max-w-2xl text-neutral-400">
                Discuss infrastructure automation, CI/CD, containers, cloud migrations, monitoring,
                or production troubleshooting.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-primary-500 px-5 py-3 font-semibold text-primary-500 hover:bg-primary-500 hover:text-bg-page"
            >
              Discuss a project
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
