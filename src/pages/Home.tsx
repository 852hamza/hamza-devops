import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  Briefcase,
  BriefcaseBusiness,
  CheckCircle,
  Cloud,
  Code2,
  Download,
  ExternalLink,
  Github,
  MapPin,
  Server,
  Star,
  X,
} from 'lucide-react';
import { Grid3DBackground } from '../components/Grid3D';
import { ImageLightbox } from '../components/ImageLightbox';
import {
  CERTIFICATIONS,
  CLOUD_CAPABILITIES,
  EXPERIENCE,
  FIVERR_PROFILE,
  HERO_CONTENT,
  PROJECTS,
  SKILLS,
} from '../data/portfolio';

export const Home = () => {
  const [activePanel, setActivePanel] = useState<'experience' | 'cloud' | 'highlights' | 'certifications' | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<typeof CERTIFICATIONS[number] | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const stats = [
    { label: 'Years Experience', value: '4+', panel: 'experience' as const, icon: Briefcase },
    { label: 'Cloud Platforms', value: '5+', panel: 'cloud' as const, icon: Cloud },
    { label: 'GitHub Projects', value: `${PROJECTS.length}`, panel: 'highlights' as const, icon: Server },
    { label: 'Certifications', value: `${CERTIFICATIONS.length}`, panel: 'certifications' as const, icon: Award },
  ];

  const featuredSkills = SKILLS.slice(0, 6);

  return (
    <div className="min-h-screen bg-bg-page relative overflow-hidden">
      {/* 3D Grid Background */}
      <Grid3DBackground />
      
      {/* Main Hero Section */}
      <section className="relative flex items-center justify-center px-4 py-12 sm:min-h-[calc(100svh-9rem)] sm:px-6 sm:py-16 lg:h-[calc(100svh-10rem)] lg:min-h-[640px] lg:max-h-[780px] lg:px-8">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-6 sm:space-y-8"
          >
            {/* Terminal prompt */}
            <div className="font-mono text-xl font-bold tracking-wide sm:text-2xl md:text-3xl lg:text-4xl">
              <span className="text-accent-500 mr-3">$</span>
              <span className="text-primary-500">whoami</span>
            </div>

            <h1 className="font-mono text-3xl font-bold tracking-normal text-primary-500 sm:text-4xl md:text-6xl lg:text-8xl">
              M Hamza Shabbir
            </h1>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="font-mono text-base text-accent-500 sm:text-lg md:text-2xl"
            >
              DevOps Consultant & Multi-Cloud Engineer | AWS, Azure & GCP
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="mx-auto max-w-4xl text-base leading-relaxed text-neutral-200 sm:text-xl md:text-2xl"
            >
              {HERO_CONTENT}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.25 }}
              className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-xs text-neutral-400 sm:text-sm"
            >
              <span className="inline-flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-primary-500" />
                Available for cloud and DevOps projects
              </span>
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent-500" />
                Lahore, Pakistan | Remote collaboration
              </span>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4"
            >
              <Link
                to="/devops-consulting"
                className="group inline-flex items-center rounded-lg bg-primary-500 px-6 py-3 font-semibold tracking-wide text-bg-page shadow-glow transition-all duration-200 hover:bg-primary-400 hover:shadow-card-hover sm:px-8 sm:py-4"
              >
                <BriefcaseBusiness className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                DevOps Consulting
              </Link>
              <Link
                to="/projects"
                className="group inline-flex items-center rounded-lg border-2 border-primary-500 px-6 py-3 font-semibold tracking-wide text-primary-500 transition-all duration-200 hover:bg-primary-500 hover:text-bg-surface sm:px-8 sm:py-4"
              >
                <Code2 className="mr-2 h-5 w-5 transition-transform group-hover:scale-110" />
                Verified Projects
              </Link>
              <a
                href="/hamza_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center rounded-lg border-2 border-neutral-600 bg-neutral-800 px-6 py-3 font-semibold tracking-wide text-neutral-200 transition-all duration-200 hover:border-primary-500 hover:text-primary-500 sm:px-8 sm:py-4"
              >
                <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Resume
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative z-10 bg-bg-surface/50 py-12 backdrop-blur-sm sm:py-16 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1, duration: 0.4 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <button
                  type="button"
                  onClick={() => setActivePanel(stat.panel)}
                  className="w-full h-full bg-bg-elevated border border-neutral-700 p-6 rounded-lg shadow-card hover:shadow-card-hover transition-all duration-300 hover:border-primary-500/50 text-center group"
                >
                  <stat.icon className="h-6 w-6 mx-auto mb-3 text-accent-500 group-hover:text-primary-500 transition-colors" />
                  <div className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-neutral-400 font-medium">
                    {stat.label}
                  </div>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative z-10 border-y border-neutral-800 bg-bg-surface/30 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <div className="mb-3 font-mono text-sm text-accent-500">
                $ gh repo list 852hamza --limit 3
              </div>
              <h2 className="font-mono text-3xl font-bold text-primary-500 md:text-4xl">
                Selected GitHub Work
              </h2>
              <p className="mt-3 max-w-2xl text-neutral-400">
                Repository-backed work with real screenshots, source evidence, run steps, and
                production-hardening notes.
              </p>
            </div>
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center gap-2 self-start font-mono text-sm font-semibold text-primary-500 hover:text-primary-400 md:self-auto"
            >
              View all verified projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            {PROJECTS.slice(0, 3).map((project, index) => (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                viewport={{ once: true }}
                className="group flex h-full flex-col overflow-hidden rounded-lg border border-neutral-800 bg-bg-elevated hover:border-primary-500/50"
              >
                <Link
                  to={`/projects/${project.slug}`}
                  className="block aspect-video overflow-hidden bg-neutral-950"
                  aria-label={`View ${project.title}`}
                >
                  <img
                    src={project.thumbnail}
                    alt={project.imageAlt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <div className="font-mono text-xs text-accent-500">
                    {project.platform} | {project.status}
                  </div>
                  <h3 className="mt-3 text-xl font-semibold leading-snug text-neutral-100">
                    {project.shortTitle}
                  </h3>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-neutral-400">
                    {project.description}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((technology) => (
                      <span
                        key={technology}
                        className="rounded border border-neutral-700 bg-neutral-900 px-2 py-1 text-xs text-neutral-400"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-4 border-t border-neutral-800 pt-5">
                    <Link
                      to={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-2 text-sm font-semibold text-primary-500 hover:text-primary-400"
                    >
                      Project details
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                    <a
                      href={project.githubLink}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-700 text-neutral-400 hover:border-primary-500 hover:text-primary-500"
                      aria-label={`Open ${project.shortTitle} on GitHub`}
                    >
                      <Github className="h-4 w-4" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Fiverr Proof Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="grid gap-8 lg:grid-cols-12 items-stretch"
          >
            <div className="lg:col-span-5 bg-bg-elevated border border-primary-500/30 rounded-xl p-8 shadow-glow">
              <div className="font-mono text-accent-500 text-sm mb-3">$ open marketplace-proof</div>
              <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-4">
                Fiverr Client Work
              </h2>
              <p className="text-neutral-300 leading-relaxed mb-6">
                Real marketplace delivery across Terraform, Kubernetes, Docker, Nginx, VPS, cPanel, Azure, AWS, and Google Cloud infrastructure work.
              </p>
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="rounded-lg border border-neutral-700 bg-bg-surface p-4">
                  <div className="flex items-center gap-1 font-mono text-xl text-primary-500">
                    <Star size={16} className="fill-current" />
                    {FIVERR_PROFILE.rating}
                  </div>
                  <div className="text-xs text-neutral-500">{FIVERR_PROFILE.reviews} reviews</div>
                </div>
                <div className="rounded-lg border border-neutral-700 bg-bg-surface p-4">
                  <div className="font-mono text-xl text-primary-500">{FIVERR_PROFILE.completedOrders}</div>
                  <div className="text-xs text-neutral-500">orders completed</div>
                </div>
                <div className="rounded-lg border border-neutral-700 bg-bg-surface p-4">
                  <div className="font-mono text-xl text-primary-500">{FIVERR_PROFILE.sellerLevel}</div>
                  <div className="text-xs text-neutral-500">seller status</div>
                </div>
              </div>
              <p className="mb-5 text-xs text-neutral-500">
                Public profile figures checked {FIVERR_PROFILE.lastVerified}.
              </p>
              <a
                href={FIVERR_PROFILE.publicGigUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-lg bg-primary-500 px-6 py-3 font-semibold text-bg-surface shadow-glow hover:bg-primary-700 transition-colors"
              >
                <BriefcaseBusiness className="mr-2 h-5 w-5" />
                View Fiverr Gig
              </a>
            </div>

            <div className="lg:col-span-7 grid md:grid-cols-2 gap-5">
              {FIVERR_PROFILE.gigs.map((gig, index) => (
                <motion.div
                  key={gig}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.08, duration: 0.4 }}
                  viewport={{ once: true }}
                  className="bg-bg-elevated border border-neutral-700 rounded-lg p-5 hover:border-primary-500/50 transition-colors"
                >
                  <div className="flex gap-3">
                    <div className="h-10 w-10 rounded-lg border border-primary-500/40 bg-bg-surface flex items-center justify-center text-primary-500 flex-shrink-0">
                      <Server size={18} />
                    </div>
                    <div>
                      <div className="text-neutral-100 font-semibold leading-snug">{gig}</div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {FIVERR_PROFILE.briefHighlights.slice(index, index + 3).map((highlight) => (
                          <span key={highlight} className="text-xs px-2 py-1 rounded border border-neutral-700 bg-neutral-900 text-neutral-400">
                            {highlight}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-4">
              Credentials & Training
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              Current and previously earned cloud credentials with transparent issue and expiry dates.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CERTIFICATIONS.map((certificate, index) => (
              <motion.button
                key={certificate.title}
                type="button"
                onClick={() => setActiveCertificate(certificate)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                viewport={{ once: true }}
                className="text-left bg-bg-elevated border border-neutral-700 rounded-lg overflow-hidden hover:border-primary-500/60 hover:shadow-glow transition-all duration-300 group"
              >
                <div className="aspect-video bg-black overflow-hidden">
                  <img
                    src={certificate.thumbnail}
                    alt={certificate.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="mb-2 flex items-center justify-between gap-3">
                    <div className="font-mono text-xs text-accent-500">{certificate.provider}</div>
                    <span className={`rounded border px-2 py-0.5 text-[10px] font-semibold ${
                      certificate.status === 'Active'
                        ? 'border-primary-500/40 text-primary-500'
                        : certificate.status === 'Expired'
                          ? 'border-amber-500/40 text-amber-400'
                          : 'border-neutral-600 text-neutral-400'
                    }`}>
                      {certificate.status}
                    </span>
                  </div>
                  <h3 className="text-neutral-100 font-semibold leading-snug mb-3">{certificate.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {certificate.skills.slice(0, 3).map((skill) => (
                      <span key={skill} className="text-xs px-2 py-1 bg-neutral-800 border border-neutral-700 rounded text-neutral-300">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Skills Section */}
      <section className="py-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-4">
              Featured Technologies
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              A curated selection of the technologies I work with daily to build and deploy scalable systems
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, staggerChildren: 0.1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6"
          >
            {featuredSkills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05, duration: 0.4 }}
                viewport={{ once: true }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-bg-elevated border border-neutral-700 p-4 rounded-lg text-center hover:border-primary-500/50 transition-all duration-300 group"
              >
                <img
                  src={skill.icon}
                  alt={skill.name}
                  loading="lazy"
                  decoding="async"
                  className="w-8 h-8 mx-auto mb-3 filter brightness-0 invert opacity-70 group-hover:opacity-100 transition-opacity"
                />
                <div className="font-mono text-sm text-neutral-200 font-medium">
                  {skill.name}
                </div>
              </motion.div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link
              to="/skills"
              className="inline-flex items-center text-primary-500 hover:text-primary-400 font-mono font-semibold group"
            >
              <span className="mr-2">View all skills</span>
              <ExternalLink className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 border-t border-neutral-800 bg-bg-surface/40 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="border-l-2 border-primary-500 py-4 pl-6 text-left sm:pl-8"
          >
            <h2 className="font-mono text-3xl font-bold text-neutral-100 md:text-4xl">
              Plan the Next Infrastructure Change
            </h2>
            <p className="mb-8 mt-5 max-w-3xl text-lg leading-relaxed text-neutral-300">
              Share the current stack, delivery constraint, or production issue. We can define a
              practical scope across Terraform, Kubernetes, CI/CD, monitoring, cloud security,
              or Linux operations.
            </p>
            <div className="flex flex-col gap-4 sm:flex-row">
              <Link
                to="/devops-consulting"
                className="inline-flex items-center justify-center rounded-md bg-primary-500 px-8 py-4 font-semibold text-bg-page transition-colors hover:bg-primary-400"
              >
                <BriefcaseBusiness className="mr-2 h-5 w-5" />
                Review Consulting Services
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-md border border-neutral-600 px-8 py-4 font-semibold text-neutral-200 transition-colors hover:border-primary-500 hover:text-primary-500"
              >
                Discuss a Project
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Detail Modals */}
      {(activePanel || activeCertificate) && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => {
            setActivePanel(null);
            setActiveCertificate(null);
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-5xl max-h-[90vh] overflow-y-auto bg-bg-elevated border border-primary-500/30 rounded-xl shadow-modal"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-5 border-b border-neutral-700 bg-bg-elevated">
              <div>
                <div className="font-mono text-accent-500 text-sm">$ open details</div>
                <h3 className="font-mono text-2xl font-bold text-primary-500">
                  {activeCertificate?.title ||
                    (activePanel === 'experience' ? 'Professional Experience' :
                    activePanel === 'cloud' ? 'Cloud, VPS & Hosting Stack' :
                    activePanel === 'highlights' ? 'Verified GitHub Projects' :
                    'Certifications')}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  setActivePanel(null);
                  setActiveCertificate(null);
                }}
                className="p-2 rounded-lg border border-neutral-700 text-neutral-300 hover:text-primary-500 hover:border-primary-500"
                aria-label="Close details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6">
              {activeCertificate && (
                <div className="grid lg:grid-cols-5 gap-6">
                  <div className="lg:col-span-3 bg-bg-surface border border-neutral-700 rounded-lg overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setZoomImage({ src: activeCertificate.image, alt: activeCertificate.title, caption: activeCertificate.title })}
                      className="w-full h-[420px] bg-black flex items-center justify-center p-4"
                    >
                      <img src={activeCertificate.image} alt={activeCertificate.title} className="max-w-full max-h-full object-contain" />
                    </button>
                  </div>
                  <div className="lg:col-span-2 space-y-4">
                    <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <div className="text-sm text-neutral-400">Provider</div>
                      <div className="text-neutral-100 font-semibold">{activeCertificate.provider}</div>
                    </div>
                    <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <div className="text-sm text-neutral-400">Credential ID</div>
                      <div className="text-primary-500 font-mono break-all">{activeCertificate.credentialId}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                        <div className="text-sm text-neutral-400">Issued</div>
                        <div className="text-neutral-100">{activeCertificate.issued}</div>
                      </div>
                      <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                        <div className="text-sm text-neutral-400">Expires</div>
                        <div className="text-neutral-100">{activeCertificate.expires}</div>
                      </div>
                    </div>
                    <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <div className="text-sm text-neutral-400">Current status</div>
                      <div className={
                        activeCertificate.status === 'Active'
                          ? 'text-primary-500 font-semibold'
                          : activeCertificate.status === 'Expired'
                            ? 'text-amber-400 font-semibold'
                            : 'text-neutral-200 font-semibold'
                      }>
                        {activeCertificate.status}
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {activeCertificate.skills.map((skill) => (
                        <span key={skill} className="px-3 py-1 bg-neutral-800 border border-neutral-700 rounded text-neutral-300 text-sm">{skill}</span>
                      ))}
                    </div>
                    {activeCertificate.verifyUrl !== '#' && (
                      <a href={activeCertificate.verifyUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-400 font-mono">
                        Verify credential <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {activePanel === 'experience' && (
                <div className="space-y-5">
                  {EXPERIENCE.map((item) => (
                    <div key={item.company} className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-3">
                        <div>
                          <h4 className="text-xl text-neutral-100 font-semibold">{item.role}</h4>
                          <div className="text-primary-500 font-mono">{item.company}</div>
                        </div>
                        <div className="text-sm text-neutral-400 font-mono">{item.period}</div>
                      </div>
                      <p className="text-neutral-300 mb-4">{item.summary}</p>
                      <div className="grid md:grid-cols-2 gap-3 mb-4">
                        {item.highlights.map((highlight) => (
                          <div key={highlight} className="flex gap-2 text-sm text-neutral-300">
                            <CheckCircle className="w-4 h-4 text-primary-500 flex-shrink-0 mt-0.5" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {item.stack.map((tool) => (
                          <span key={tool} className="px-2 py-1 bg-neutral-800 border border-neutral-700 rounded text-xs text-neutral-300">{tool}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activePanel === 'cloud' && (
                <div className="grid md:grid-cols-2 gap-5">
                  {CLOUD_CAPABILITIES.map((capability) => (
                    <div key={capability.name} className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <h4 className="font-mono text-xl text-primary-500 mb-3">{capability.name}</h4>
                      <p className="text-neutral-300 leading-relaxed">{capability.summary}</p>
                    </div>
                  ))}
                </div>
              )}

              {activePanel === 'highlights' && (
                <div className="grid md:grid-cols-2 gap-5">
                  {PROJECTS.map((project) => (
                    <div key={project.title} className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                      <h4 className="font-mono text-xl text-primary-500 mb-3">{project.title}</h4>
                      <p className="text-neutral-300 mb-4">{project.description}</p>
                      <div className="text-accent-500 text-sm font-mono mb-3">{project.outcome}</div>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="px-2 py-1 bg-neutral-800 border border-neutral-700 rounded text-xs text-neutral-300">{tech}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {activePanel === 'certifications' && (
                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {CERTIFICATIONS.map((certificate) => (
                    <button
                      key={certificate.title}
                      type="button"
                      onClick={() => setActiveCertificate(certificate)}
                      className="text-left bg-bg-surface border border-neutral-700 rounded-lg overflow-hidden hover:border-primary-500/60 transition-colors"
                    >
                      <div className="aspect-video bg-black overflow-hidden">
                        <img
                          src={certificate.thumbnail}
                          alt={certificate.title}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover object-center"
                        />
                      </div>
                      <div className="p-4">
                        <div className="text-accent-500 text-xs font-mono mb-1">{certificate.provider}</div>
                        <div className="text-neutral-100 font-semibold">{certificate.title}</div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
      {zoomImage && (
        <ImageLightbox
          src={zoomImage.src}
          alt={zoomImage.alt}
          caption={zoomImage.caption}
          onClose={() => setZoomImage(null)}
        />
      )}
    </div>
  );
};
