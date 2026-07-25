import {
  Activity,
  ArrowRight,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Cloud,
  ExternalLink,
  Github,
  MapPin,
  Server,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT, FIVERR_PROFILE, PROJECTS } from '../data/portfolio';

const PIPELINE_IMAGE =
  '/images/github-projects/jenkins-notes/jenkins-stage-view-1600.webp';
const PIPELINE_IMAGE_SMALL =
  '/images/github-projects/jenkins-notes/jenkins-stage-view-768.webp';

const services = [
  {
    title: 'Cloud infrastructure and IaC',
    description:
      'Repeatable AWS, Azure, Google Cloud, and DigitalOcean environments designed around the application, access, network, and operating requirements.',
    deliverables: [
      'Terraform, CloudFormation, or ARM templates',
      'Environment variables, state, and deployment runbooks',
    ],
    tools: 'Terraform, AWS, Azure, GCP',
    icon: Cloud,
  },
  {
    title: 'CI/CD automation',
    description:
      'Build, test, image publication, deployment, and rollback workflows that reduce manual release work and make failures easier to diagnose.',
    deliverables: [
      'Pipeline configuration and protected secret setup',
      'Release checks, artifact flow, and rollback guidance',
    ],
    tools: 'Jenkins, GitHub Actions, Azure DevOps, GitLab CI',
    icon: Workflow,
  },
  {
    title: 'Containers and Kubernetes',
    description:
      'Application containerization and cluster delivery paths for teams moving from local builds to managed container platforms.',
    deliverables: [
      'Dockerfiles, Compose files, or Kubernetes manifests',
      'ECS, EKS, AKS, or GKE deployment configuration',
    ],
    tools: 'Docker, Kubernetes, ECS, EKS, AKS, GKE',
    icon: Boxes,
  },
  {
    title: 'Monitoring and reliability',
    description:
      'Practical visibility into service health, deployment behavior, infrastructure signals, and the alerts engineers need during production incidents.',
    deliverables: [
      'Dashboards, alerts, logs, and health checks',
      'Failure review and operational response notes',
    ],
    tools: 'CloudWatch, Azure Monitor, Prometheus, Grafana',
    icon: Activity,
  },
  {
    title: 'Cloud security hardening',
    description:
      'A review of cloud access, exposed services, transport security, secrets, and deployment controls with prioritized remediation work.',
    deliverables: [
      'IAM, network, TLS, and secret-handling review',
      'Documented findings with implementation priorities',
    ],
    tools: 'IAM, KMS, TLS, security groups, secret stores',
    icon: ShieldCheck,
  },
  {
    title: 'Linux, VPS, and web delivery',
    description:
      'Server setup and production troubleshooting for applications running on Linux hosts, VPS platforms, reverse proxies, and managed hosting.',
    deliverables: [
      'Nginx, DNS, SSL, process, and firewall configuration',
      'Deployment, backup, and recovery instructions',
    ],
    tools: 'Linux, Nginx, VPS, cPanel, DNS',
    icon: Server,
  },
];

const engagementSteps = [
  {
    title: 'Define the operating problem',
    detail:
      'Review the application, current environment, failure symptoms, access model, delivery target, and business constraints.',
  },
  {
    title: 'Agree on scope and evidence',
    detail:
      'Turn the request into specific infrastructure, automation, security, or troubleshooting deliverables with clear validation criteria.',
  },
  {
    title: 'Implement in reviewable stages',
    detail:
      'Work through source-controlled changes, test outputs, screenshots, logs, and checkpoints instead of treating deployment as a black box.',
  },
  {
    title: 'Validate and hand over',
    detail:
      'Confirm the delivery path, document commands and configuration, record open risks, and provide practical next actions for the team.',
  },
];

const faqs = [
  {
    question: 'What DevOps consulting work can you take on?',
    answer:
      'Typical work includes cloud environment setup, Terraform automation, CI/CD pipelines, Docker and Kubernetes delivery, Linux or VPS troubleshooting, monitoring, cloud access controls, and production deployment support.',
  },
  {
    question: 'Which cloud platforms do you support?',
    answer:
      'The current portfolio and work history cover AWS, Microsoft Azure, Google Cloud, DigitalOcean, VPS environments, and cPanel-based hosting. The exact service choice depends on the application and operating constraints.',
  },
  {
    question: 'Can you work with an existing repository and infrastructure?',
    answer:
      'Yes. An engagement can start with an existing codebase, pipeline, Terraform configuration, cluster, or server. Access should be least-privilege, and production changes should follow an agreed review and rollback process.',
  },
  {
    question: 'Do you provide documentation after implementation?',
    answer:
      'Documentation is part of the handover: relevant commands, configuration locations, deployment steps, validation checks, known risks, and recommended follow-up work are recorded for the team.',
  },
  {
    question: 'Do you work remotely?',
    answer:
      'Yes. M Hamza Shabbir is based in Lahore, Pakistan and supports remote DevOps and cloud engineering work. Scheduling and access arrangements are confirmed before work begins.',
  },
];

export const DevOpsConsulting = () => {
  const evidenceProject =
    PROJECTS.find((project) => project.slug === 'jenkins-django-notes-pipeline') ?? PROJECTS[0];
  const evidenceScreenshot = evidenceProject.screenshots[0];

  return (
    <div className="min-h-screen bg-bg-page">
      <header className="relative isolate overflow-hidden border-b border-neutral-800">
        <img
          src={PIPELINE_IMAGE}
          srcSet={`${PIPELINE_IMAGE_SMALL} 768w, ${PIPELINE_IMAGE} 1600w`}
          sizes="100vw"
          alt=""
          aria-hidden="true"
          width="1600"
          height="900"
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-top opacity-35"
        />
        <div className="absolute inset-0 -z-10 bg-black/75" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black via-black/90 to-black/40" />

        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
          <div className="max-w-4xl">
            <div className="font-mono text-sm text-accent-500">
              $ improve delivery --with evidence
            </div>
            <h1 className="mt-5 max-w-4xl font-mono text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
              DevOps Consulting for Reliable Cloud Delivery
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed text-neutral-200 sm:text-xl">
              Hands-on DevOps and cloud consulting for teams working with AWS, Azure, Google
              Cloud, Terraform, Kubernetes, CI/CD, Linux, and production infrastructure.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-3 text-sm text-neutral-300">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-primary-500" />
                4+ years of DevOps and cloud experience
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-500" />
                Lahore, Pakistan | Remote delivery
              </span>
            </div>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to="/contact"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-3 font-semibold text-bg-page transition-colors hover:bg-primary-400"
              >
                Discuss your project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={FIVERR_PROFILE.publicGigUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-white/35 bg-black/45 px-5 py-3 font-semibold text-white transition-colors hover:border-primary-500 hover:text-primary-400"
              >
                View verified Fiverr profile
                <ExternalLink className="h-4 w-4" />
              </a>
              <Link
                to="/projects"
                className="inline-flex min-h-12 items-center justify-center gap-2 px-3 py-3 font-semibold text-neutral-200 hover:text-primary-400"
              >
                Review project evidence
                <Github className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </header>

      <section
        aria-label="Professional proof"
        className="border-b border-neutral-800 bg-bg-surface"
      >
        <dl className="mx-auto grid max-w-7xl grid-cols-2 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          {[
            ['4+', 'Years of experience'],
            ['3', 'Major cloud platforms'],
            [FIVERR_PROFILE.completedOrders, 'Fiverr orders completed'],
            [String(PROJECTS.length), 'Verified public repositories'],
          ].map(([value, label]) => (
            <div
              key={label}
              className="border-neutral-800 px-4 py-7 first:pl-0 odd:border-r lg:border-r lg:last:border-r-0 lg:last:pr-0"
            >
              <dt className="text-xs uppercase text-neutral-400">{label}</dt>
              <dd className="mt-2 font-mono text-2xl font-bold text-primary-500">{value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="max-w-3xl">
          <div className="font-mono text-sm text-accent-500">$ list service-capabilities</div>
          <h2 className="mt-3 font-mono text-3xl font-bold text-neutral-100 md:text-4xl">
            DevOps services built around the delivery problem
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-400 sm:text-lg">
            Scope starts with the system and the outcome required. Tools are selected because
            they support that outcome, and each implementation includes a practical validation
            and handover path.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <article
                key={service.title}
                className="flex h-full flex-col rounded-md border border-neutral-800 bg-bg-surface p-6"
              >
                <Icon className="h-6 w-6 text-primary-500" />
                <h3 className="mt-5 text-xl font-semibold text-neutral-100">{service.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-neutral-400">
                  {service.description}
                </p>
                <div className="mt-5 border-t border-neutral-800 pt-5">
                  <div className="text-xs font-semibold uppercase text-neutral-500">
                    Common deliverables
                  </div>
                  <ul className="mt-3 space-y-2">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex gap-2 text-sm leading-relaxed text-neutral-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 flex-none text-primary-500" />
                        {deliverable}
                      </li>
                    ))}
                  </ul>
                </div>
                <p className="mt-auto pt-5 font-mono text-xs leading-relaxed text-accent-500">
                  {service.tools}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      <section className="border-y border-neutral-800 bg-bg-surface/65 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr]">
            <div>
              <div className="font-mono text-sm text-accent-500">$ run engagement</div>
              <h2 className="mt-3 font-mono text-3xl font-bold text-neutral-100">
                A reviewable delivery process
              </h2>
              <p className="mt-4 leading-relaxed text-neutral-400">
                Infrastructure changes affect uptime, cost, security, and the people operating
                the system. The work is broken into clear checkpoints so assumptions and risks
                remain visible.
              </p>
            </div>

            <ol className="border-l border-neutral-700">
              {engagementSteps.map((step, index) => (
                <li
                  key={step.title}
                  className="relative border-b border-neutral-800 px-6 py-6 last:border-b-0 sm:px-8"
                >
                  <span className="absolute -left-4 top-6 flex h-8 w-8 items-center justify-center rounded-full border border-primary-500 bg-bg-page font-mono text-xs text-primary-500">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="text-lg font-semibold text-neutral-100">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-neutral-400">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <figure className="overflow-hidden rounded-md border border-neutral-800 bg-black">
            <img
              src={PIPELINE_IMAGE}
              srcSet={`${PIPELINE_IMAGE_SMALL} 768w, ${PIPELINE_IMAGE} 1600w`}
              sizes="(min-width: 1024px) 58vw, 100vw"
              alt={evidenceScreenshot.alt}
              width="1600"
              height="900"
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover object-top"
            />
            <figcaption className="border-t border-neutral-800 bg-bg-surface px-5 py-4 text-sm leading-relaxed text-neutral-400">
              {evidenceScreenshot.caption}
            </figcaption>
          </figure>

          <div>
            <div className="font-mono text-sm text-accent-500">$ verify before deploy</div>
            <h2 className="mt-3 font-mono text-3xl font-bold text-neutral-100">
              Engineering evidence, not generic claims
            </h2>
            <p className="mt-4 leading-relaxed text-neutral-400">
              The project portfolio links screenshots to the exact public repository,
              configuration, or running output they document. Each project also records run
              steps, current limitations, production risks, and recommended improvements.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to={`/projects/${evidenceProject.slug}`}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-primary-500 px-4 py-3 text-sm font-semibold text-bg-page hover:bg-primary-400"
              >
                Inspect this project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={evidenceProject.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-neutral-700 px-4 py-3 text-sm font-semibold text-neutral-200 hover:border-primary-500 hover:text-primary-500"
              >
                Open source repository
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-neutral-800 bg-bg-surface/65 py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <div className="font-mono text-sm text-accent-500">$ answer common-questions</div>
            <h2 className="mt-3 font-mono text-3xl font-bold text-neutral-100">
              DevOps consulting FAQ
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-neutral-400">
              These are the practical questions to settle before granting access or changing a
              live environment.
            </p>
          </div>

          <div className="divide-y divide-neutral-800 border-y border-neutral-800">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-5">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-semibold text-neutral-200 marker:hidden group-open:text-primary-500">
                  <span>{faq.question}</span>
                  <ChevronDown className="mt-0.5 h-4 w-4 flex-none transition-transform group-open:rotate-180" />
                </summary>
                <p className="mt-3 pr-4 text-sm leading-relaxed text-neutral-400">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24">
        <div className="border-l-2 border-primary-500 py-4 pl-6 sm:pl-8">
          <h2 className="font-mono text-3xl font-bold text-neutral-100">
            Bring the current system, constraint, or failure.
          </h2>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-neutral-400">
            Share the application stack, cloud platform, current delivery process, and the
            outcome you need. The first response will focus on scope, access, risks, and a
            practical next step.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link
              to="/contact"
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-primary-500 px-5 py-3 font-semibold text-bg-page hover:bg-primary-400"
            >
              Contact M Hamza Shabbir
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href={`mailto:${CONTACT.email}`}
              className="inline-flex min-h-12 items-center justify-center rounded-md border border-neutral-700 px-5 py-3 font-semibold text-neutral-200 hover:border-primary-500 hover:text-primary-500"
            >
              {CONTACT.email}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
