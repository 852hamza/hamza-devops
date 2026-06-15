import { useState } from 'react';
import { motion } from 'framer-motion';
import { TerminalHeader } from '../components/TerminalHeader';
import { CheckCircle, ExternalLink, Github, Filter, Image, X } from 'lucide-react';
import { ImageLightbox } from '../components/ImageLightbox';
import { CONTACT, PROJECTS_BY_CATEGORY } from '../data/portfolio';

export const Projects = () => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<(typeof PROJECTS_BY_CATEGORY.all)[number] | null>(null);
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const filters = [
    { id: 'all', label: 'All Highlights', count: PROJECTS_BY_CATEGORY.all.length },
    { id: 'devops', label: 'DevOps', count: PROJECTS_BY_CATEGORY.devops.length },
  ];

  const getProjects = () => {
    return PROJECTS_BY_CATEGORY[activeFilter as keyof typeof PROJECTS_BY_CATEGORY] || PROJECTS_BY_CATEGORY.all;
  };

  return (
    <div className="min-h-screen bg-bg-page">
      {/* Terminal Header */}
      <TerminalHeader
        command="cat delivery_highlights.log"
        description="Selected DevOps and cloud implementation highlights from professional experience"
      />

      {/* Filter Tabs */}
      <section className="py-12 bg-bg-surface/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setActiveFilter(filter.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-mono font-medium transition-all duration-200 ${
                  activeFilter === filter.id
                    ? 'bg-primary-500 text-bg-surface shadow-glow'
                    : 'bg-bg-elevated text-neutral-200 border border-neutral-700 hover:border-primary-500/50 hover:text-primary-500'
                }`}
              >
                <Filter size={16} />
                <span>{filter.label}</span>
                <span className={`text-xs px-2 py-1 rounded-full ${
                  activeFilter === filter.id ? 'bg-bg-surface text-primary-500' : 'bg-neutral-700 text-neutral-400'
                }`}>
                  {filter.count}
                </span>
              </button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            layout
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {getProjects().map((project, index) => (
              <motion.div
                key={project.title}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onClick={() => setSelectedProject(project)}
                className="bg-bg-surface border border-neutral-700 rounded-xl overflow-hidden group hover:border-primary-500/50 transition-all duration-300 shadow-card hover:shadow-card-hover cursor-pointer"
              >
                {/* Project Image */}
                <div className="relative aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    onError={(event) => {
                      event.currentTarget.src = 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bg-surface via-transparent to-transparent opacity-60" />
                  
                  {/* Project Type Badge */}
                  <div className="absolute top-4 right-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-mono font-medium ${
                      project.category === 'devops' 
                        ? 'bg-green-500/20 text-green-500 border border-green-500/30'
                        : 'bg-blue-500/20 text-blue-500 border border-blue-500/30'
                    }`}>
                      {project.category === 'devops' ? 'DevOps' : 'Full-Stack'}
                    </span>
                  </div>
                </div>

                {/* Project Content */}
                <div className="p-6 space-y-4">
                  {/* Title */}
                  <h3 className="font-mono text-xl font-bold text-primary-500 group-hover:text-primary-400 transition-colors">
                    {project.title}
                  </h3>

                  {/* Description */}
                  <p className="text-neutral-200 text-sm leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 bg-neutral-800 text-neutral-300 text-xs rounded border border-neutral-700 hover:border-primary-500/30 transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 bg-neutral-800 text-neutral-400 text-xs rounded border border-neutral-700">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {(project.githubLink || project.websiteLink) && (
                  <div className="flex items-center space-x-4 pt-4" onClick={(event) => event.stopPropagation()}>
                    {project.githubLink && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-neutral-400 hover:text-primary-500 transition-colors group/btn"
                      >
                        <Github size={16} className="group-hover/btn:scale-110 transition-transform" />
                        <span className="text-sm font-mono">Code</span>
                      </a>
                    )}

                    {project.websiteLink && (
                      <a
                        href={project.websiteLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 text-neutral-400 hover:text-primary-500 transition-colors group/btn"
                      >
                        <ExternalLink size={16} className="group-hover/btn:scale-110 transition-transform" />
                        <span className="text-sm font-mono">Live</span>
                      </a>
                    )}
                  </div>
                  )}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Empty State */}
          {getProjects().length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-24"
            >
              <div className="font-mono text-4xl text-neutral-600 mb-4">404</div>
              <div className="text-neutral-400">No projects found in this category.</div>
            </motion.div>
          )}
        </div>
      </section>

      {/* Terminal-style project summary */}
      <section className="py-24 bg-bg-elevated">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-bg-surface border border-neutral-700 rounded-xl p-8 font-mono"
          >
            <div className="space-y-4">
              <div className="text-accent-500">
                $ cat project_summary.txt
              </div>
              
              <div className="space-y-2 text-neutral-200">
                <div className="flex justify-between">
                  <span>Total Highlights:</span>
                  <span className="text-primary-500">{PROJECTS_BY_CATEGORY.all.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>DevOps / Cloud:</span>
                  <span className="text-primary-500">{PROJECTS_BY_CATEGORY.devops.length}</span>
                </div>
                <div className="flex justify-between">
                  <span>Technologies Used:</span>
                  <span className="text-primary-500">
                    {new Set(PROJECTS_BY_CATEGORY.all.flatMap(p => p.technologies)).size}+
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-neutral-700 text-sm text-neutral-400">
                <div className="flex items-center space-x-2">
                  <span className="text-accent-500">$</span>
                  <span>echo "Public repositories and deeper case studies will be added as portfolio projects are completed"</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-gradient-to-br from-bg-elevated to-bg-surface border border-primary-500/20 p-12 rounded-2xl shadow-glow"
          >
            <h2 className="font-mono text-3xl md:text-4xl font-bold text-primary-500 mb-6">
              Interested in Collaboration?
            </h2>
            <p className="text-xl text-neutral-200 mb-8 leading-relaxed">
              These highlights show the kind of cloud and DevOps work I handle in production environments.
              Public portfolio projects and detailed case studies will be added as they are completed.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={CONTACT.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-8 py-4 bg-primary-500 text-bg-surface font-semibold rounded-lg hover:bg-primary-700 transition-all duration-200 shadow-glow hover:shadow-card-hover"
              >
                <Github className="mr-2 h-5 w-5" />
                View All Projects
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center px-8 py-4 border-2 border-neutral-600 text-neutral-200 hover:border-primary-500 hover:text-primary-500 font-semibold rounded-lg transition-all duration-200"
              >
                <ExternalLink className="mr-2 h-5 w-5" />
                Start a Project
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {selectedProject && (
        <div
          className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-6xl max-h-[90vh] overflow-y-auto bg-bg-elevated border border-primary-500/30 rounded-xl shadow-modal"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-4 p-5 border-b border-neutral-700 bg-bg-elevated">
              <div>
                <div className="font-mono text-accent-500 text-sm">$ open highlight --details</div>
                <h3 className="font-mono text-2xl md:text-3xl font-bold text-primary-500">{selectedProject.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-lg border border-neutral-700 text-neutral-300 hover:text-primary-500 hover:border-primary-500"
                aria-label="Close project details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 space-y-8">
              <div className="grid lg:grid-cols-5 gap-6">
                <div className="lg:col-span-3 space-y-4">
                  <button
                    type="button"
                    onClick={() => setZoomImage({ src: selectedProject.screenshots?.[0] || selectedProject.image, alt: selectedProject.title, caption: selectedProject.title })}
                    className="w-full aspect-video rounded-lg overflow-hidden border border-neutral-700 bg-bg-surface"
                  >
                    <img src={selectedProject.screenshots?.[0] || selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                  </button>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {(selectedProject.screenshots || [selectedProject.image]).slice(0, 2).map((screenshot) => (
                      <button
                        key={screenshot}
                        type="button"
                        onClick={() => setZoomImage({ src: screenshot, alt: `${selectedProject.title} placeholder`, caption: selectedProject.title })}
                        className="aspect-video rounded-lg overflow-hidden border border-neutral-700 bg-bg-surface"
                      >
                        <img src={screenshot} alt={`${selectedProject.title} placeholder`} className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-neutral-400">
                    <Image className="w-4 h-4 text-accent-500" />
                    <span>Placeholder screenshots are included now; replace these with real project screenshots later.</span>
                  </div>
                </div>

                <div className="lg:col-span-2 space-y-4">
                  <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                    <div className="text-sm text-neutral-400 mb-1">Role</div>
                    <div className="text-neutral-100 font-semibold">{selectedProject.role}</div>
                  </div>
                  <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                    <div className="text-sm text-neutral-400 mb-1">Outcome</div>
                    <div className="text-primary-500 font-mono">{selectedProject.outcome}</div>
                  </div>
                  <div className="bg-bg-surface border border-neutral-700 rounded-lg p-5">
                    <div className="text-sm text-neutral-400 mb-3">Technology Stack</div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="px-2 py-1 bg-neutral-800 text-neutral-300 text-xs rounded border border-neutral-700">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="bg-bg-surface border border-neutral-700 rounded-lg p-6">
                  <h4 className="font-mono text-xl text-primary-500 mb-4">Overview</h4>
                  <p className="text-neutral-300 leading-relaxed">{selectedProject.description}</p>
                </div>
                <div className="bg-bg-surface border border-neutral-700 rounded-lg p-6">
                  <h4 className="font-mono text-xl text-primary-500 mb-4">Implementation Steps</h4>
                  <div className="space-y-3">
                    {selectedProject.steps?.map((step, index) => (
                      <div key={step} className="flex gap-3">
                        <div className="w-7 h-7 flex-shrink-0 rounded-full bg-primary-500 text-bg-surface font-bold text-sm flex items-center justify-center">
                          {index + 1}
                        </div>
                        <p className="text-neutral-300 text-sm leading-relaxed">{step}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="bg-primary-500/10 border border-primary-500/30 rounded-lg p-5">
                <div className="flex gap-3">
                  <CheckCircle className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                  <p className="text-neutral-200">
                    This modal is ready for your real architecture diagrams, dashboard screenshots, CI/CD screenshots, or terminal output captures when you finish each public portfolio project.
                  </p>
                </div>
              </div>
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
