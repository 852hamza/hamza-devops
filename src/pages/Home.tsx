import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Award, Briefcase, BriefcaseBusiness, CheckCircle, Cloud, Download, ExternalLink, Github, Code2, Server, Star, X } from 'lucide-react';
import { Grid3DBackground } from '../components/Grid3D';
import { ImageLightbox } from '../components/ImageLightbox';
import { Typewriter } from '../components/Typewriter';
import { CERTIFICATIONS, CLOUD_CAPABILITIES, CONTACT, EXPERIENCE, FIVERR_PROFILE, HERO_CONTENT, SKILLS, PROJECTS } from '../data/portfolio';

export const Home = () => {
  const [activePanel, setActivePanel] = useState<'experience' | 'cloud' | 'highlights' | 'certifications' | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<typeof CERTIFICATIONS[number] | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const stats = [
    { label: 'Years Experience', value: '4+', panel: 'experience' as const, icon: Briefcase },
    { label: 'Cloud Platforms', value: '5+', panel: 'cloud' as const, icon: Cloud },
    { label: 'Delivery Highlights', value: `${PROJECTS.length}`, panel: 'highlights' as const, icon: Server },
    { label: 'Certifications', value: `${CERTIFICATIONS.length}`, panel: 'certifications' as const, icon: Award },
  ];

  const featuredSkills = SKILLS.slice(0, 6);

  return (
    <div className="min-h-screen bg-bg-page relative overflow-hidden">
      {/* 3D Grid Background */}
      <Grid3DBackground />
      
      {/* Main Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            {/* Terminal prompt */}
            <div className="font-mono text-2xl md:text-3xl lg:text-4xl font-bold tracking-wide">
              <span className="text-accent-500 mr-3">$</span>
              <span className="text-primary-500">whoami</span>
            </div>

            {/* Typewriter heading */}
            <div className="font-mono text-4xl md:text-6xl lg:text-8xl font-bold tracking-tight text-primary-500">
              <Typewriter text="M Hamza Shabbir" delay={80} />
              <span className="terminal-cursor ml-2" />
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.8 }}
              className="font-mono text-lg md:text-2xl text-accent-500"
            >
              DevOps Engineer - AWS, Azure & Google Cloud Certified
            </motion.div>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 2 }}
              className="text-xl md:text-2xl text-neutral-200 max-w-4xl mx-auto leading-relaxed"
            >
              {HERO_CONTENT}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 2.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8"
            >
              <Link
                to="/projects"
                className="group inline-flex items-center px-8 py-4 border-2 border-primary-500 text-primary-500 hover:bg-primary-500 hover:text-bg-surface transition-all duration-200 font-semibold tracking-wide rounded-lg shadow-glow hover:shadow-card-hover"
              >
                <Code2 className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                View Projects
              </Link>
              <a
                href="/hamza_resume.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center px-8 py-4 border-2 border-neutral-600 bg-neutral-800 text-neutral-200 hover:border-primary-500 hover:text-primary-500 transition-all duration-200 font-semibold tracking-wide rounded-lg"
              >
                <Download className="mr-2 h-5 w-5 group-hover:scale-110 transition-transform" />
                Resume
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 relative z-10 bg-bg-surface/50 backdrop-blur-sm">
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
                  <div className="font-mono text-xl text-primary-500">{FIVERR_PROFILE.earningsToDate}</div>
                  <div className="text-xs text-neutral-500">earned</div>
                </div>
              </div>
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
              Verified Certifications
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto">
              AWS, Microsoft Azure, Google Cloud, GitHub, and DevSecOps credentials. Click any certificate to preview it.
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
                    src={certificate.image}
                    alt={certificate.title}
                    className="w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <div className="font-mono text-xs text-accent-500 mb-2">{certificate.provider}</div>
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
      <section className="py-24 relative z-10 bg-gradient-to-b from-transparent to-bg-elevated/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-bg-elevated border border-primary-500/20 p-12 rounded-2xl shadow-glow"
          >
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-6">
              Ready to Deploy Your Vision?
            </h2>
            <p className="text-xl text-neutral-200 mb-8 leading-relaxed">
              Let's build reliable infrastructure together. From Terraform automation to Kubernetes deployments, 
              CI/CD pipelines, monitoring, and cloud security, I can help move your systems toward production confidence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-bg-surface font-semibold rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-glow hover:shadow-card-hover"
              >
                Start a Project
              </Link>
              <a
                href={CONTACT.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neutral-600 text-neutral-200 hover:border-primary-500 hover:text-primary-500 font-semibold rounded-lg transition-all duration-200"
              >
                <Github className="mr-2 h-5 w-5" />
                View Code
              </a>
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
                    activePanel === 'highlights' ? 'Delivery Highlights' :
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
                        <img src={certificate.image} alt={certificate.title} className="w-full h-full object-cover object-center" />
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
