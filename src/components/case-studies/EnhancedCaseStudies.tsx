import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  Calendar, 
  Clock, 
  TrendingUp, 
  Target, 
  Users, 
  Code, 
  Database, 
  Cloud,
  Shield,
  Zap,
  CheckCircle,
  AlertCircle,
  ArrowRight,
  BarChart3,
  Settings,
  GitBranch,
  Container,
  Globe,
  Server,
  Lock,
  Cpu,
  Network,
  Monitor
} from 'lucide-react';
import { ImageLightbox } from '../ImageLightbox';
import { 
  AnimatedBackground, 
  TechBadge, 
  StatsCard, 
  ProgressBar, 
  TimelineItem, 
  InteractiveButton,
  categoryColors,
  statusColors,
  difficultyColors
} from '../visual/VisualComponents';

interface CaseStudy {
  id: number;
  title: string;
  subtitle: string;
  category: keyof typeof categoryColors;
  featured: boolean;
  timeline: {
    start: string;
    end: string;
    duration: string;
  };
  challenge: string;
  solution: string[];
  impact: string[];
  technologies: string[];
  impactMetrics: {
    deploymentTime?: { before: string; after: string; improvement: string };
    cost?: { before: string; after: string; reduction: string };
    performance?: { improvement: string };
    availability?: { uptime: string; improvement: string };
    scalability?: { capacity: string; improvement: string };
  };
  architecture?: {
    components: string[];
    pattern: string;
  };
  screenshots?: string[];
}

const caseStudies: CaseStudy[] = [
  // {
  //   id: 1,
  //   title: "Multi-Cloud Infrastructure Automation",
  //   subtitle: "Terraform, Jenkins, Azure DevOps and secure cloud delivery",
  //   category: "DevOps",
  //   featured: true,
  //   timeline: {
  //     start: "Mar 2024",
  //     end: "Present",
  //     duration: "Ongoing"
  //   },
  //   challenge: "Cloud environments across AWS, Azure, and GCP needed repeatable infrastructure provisioning, safer releases, and less manual operational work.",
  //   solution: [
  //     "Created reusable Terraform patterns for cloud resources and environment configuration",
  //     "Connected infrastructure workflows to Jenkins and Azure DevOps pipelines",
  //     "Added reviewable plan/apply stages to make infrastructure changes predictable",
  //     "Integrated monitoring with CloudWatch and Azure Monitor for operational visibility",
  //     "Hardened access using IAM, KMS, SSL/TLS, security groups, and firewall controls"
  //   ],
  //   impact: [
  //     "Improved deployment speed by 40%",
  //     "Reduced manual infrastructure changes",
  //     "Improved consistency across AWS, Azure, and GCP environments",
  //     "Made cloud changes easier to audit and troubleshoot",
  //     "Created a stronger base for cost optimization and security reviews"
  //   ],
  //   technologies: ["AWS", "Azure", "GCP", "Terraform", "Jenkins", "Azure DevOps", "CloudWatch", "Azure Monitor"],
  //   impactMetrics: {
  //     deploymentTime: { before: "Manual", after: "Pipeline", improvement: "40%" },
  //     performance: { improvement: "40%" },
  //     availability: { uptime: "Production-focused", improvement: "Improved" }
  //   },
  //   architecture: {
  //     components: ["Terraform Modules", "Jenkins", "Azure DevOps", "AWS", "Azure", "GCP", "Monitoring"],
  //     pattern: "Multi-cloud Infrastructure as Code"
  //   },
  //   screenshots: [
  //     "https://images.unsplash.com/photo-1667372393119-3d4c48d07fc9?auto=format&fit=crop&w=1200&q=80",
  //     "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80"
  //   ]
  // },
  // {
  //   id: 2,
  //   title: "Kubernetes Microservices Platform",
  //   subtitle: "AKS, GKE, EKS, ECS and container release operations",
  //   category: "DevOps",
  //   featured: false,
  //   timeline: {
  //     start: "Jan 2023",
  //     end: "Present",
  //     duration: "Cross-role"
  //   },
  //   challenge: "Microservices needed reliable container builds, registry management, Kubernetes deployment, health checks, and repeatable release behavior across multiple cloud platforms.",
  //   solution: [
  //     "Built Docker image workflows and pushed artifacts to cloud container registries",
  //     "Deployed workloads across AKS, GKE, EKS, and ECS depending on the platform",
  //     "Configured manifests, rollout behavior, probes, and deployment verification",
  //     "Connected deployment steps to Azure DevOps, GitHub Actions, and other CI/CD tools",
  //     "Troubleshot cloud networking and container runtime issues for production workloads"
  //   ],
  //   impact: [
  //     "Reduced deployment time by 30% on GKE-focused release workflows",
  //     "Improved microservices scalability and reliability",
  //     "Created clearer rollback and rollout visibility",
  //     "Improved cloud networking troubleshooting for Docker workloads",
  //     "Standardized container delivery across multiple platforms"
  //   ],
  //   technologies: ["Docker", "Kubernetes", "AKS", "GKE", "EKS", "ECS", "Azure Container Registry", "GitHub Actions"],
  //   impactMetrics: {
  //     deploymentTime: { before: "Manual release", after: "Pipeline release", improvement: "30%" },
  //     scalability: { capacity: "Multi-cloud", improvement: "Improved" },
  //     availability: { uptime: "Production-focused", improvement: "Improved" }
  //   },
  //   architecture: {
  //     components: ["Docker Images", "Container Registry", "Kubernetes Cluster", "Ingress/Load Balancer", "CI/CD Pipeline", "Monitoring"],
  //     pattern: "Containerized Microservices"
  //   },
  //   screenshots: [
  //     "https://images.unsplash.com/photo-1667372335937-d03be6fb699e?auto=format&fit=crop&w=1200&q=80",
  //     "https://images.unsplash.com/photo-1518432031352-d6fc5c10da5a?auto=format&fit=crop&w=1200&q=80"
  //   ]
  // },
  // {
  //   id: 3,
  //   title: "VPS, cPanel and Cloud Security Operations",
  //   subtitle: "Hosting, SSL, DNS, monitoring, hardening and troubleshooting",
  //   category: "Cloud Infrastructure",
  //   featured: true,
  //   timeline: {
  //     start: "Jul 2022",
  //     end: "Present",
  //     duration: "Operational"
  //   },
  //   challenge: "Client-facing hosting and cloud workloads need reliable DNS, SSL, VPS configuration, access control, monitoring, and fast troubleshooting without overcomplicating the environment.",
  //   solution: [
  //     "Configured VPS, cPanel, DNS, SSL/TLS, Nginx and Linux server basics",
  //     "Configured AWS EC2, VPC, CloudWatch and security groups for secure workloads",
  //     "Used CloudWatch, Azure Monitor, Prometheus and ELK Stack for visibility",
  //     "Improved access posture with IAM, KMS, firewall rules and SSL/TLS certificates",
  //     "Documented troubleshooting steps for Docker, networking and hosting issues"
  //   ],
  //   impact: [
  //     "Reduced release time by 20% in early CI/CD workflows",
  //     "Improved security and monitoring for AWS infrastructure",
  //     "Improved hosting reliability for VPS and cPanel environments",
  //     "Created clearer operational handover for client systems",
  //     "Improved incident response through monitoring and alerting"
  //   ],
  //   technologies: ["cPanel", "VPS", "DigitalOcean", "Nginx", "SSL/TLS", "CloudWatch", "Azure Monitor", "ELK Stack"],
  //   impactMetrics: {
  //     deploymentTime: { before: "Manual release", after: "Automated", improvement: "20%" },
  //     performance: { improvement: "Improved" },
  //     availability: { uptime: "Client-ready", improvement: "Improved" }
  //   },
  //   architecture: {
  //     components: ["VPS", "cPanel", "DNS", "SSL", "Nginx", "Firewall", "Monitoring", "Backups"],
  //     pattern: "Secure Hosting Operations"
  //   },
  //   screenshots: [
  //     "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=1200&q=80",
  //     "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&w=1200&q=80"
  //   ]
  // }
];

const EnhancedCaseStudies: React.FC = () => {
  const [selectedStudy, setSelectedStudy] = useState<number | null>(caseStudies[0]?.id || null);
  const [activeTab, setActiveTab] = useState<'overview' | 'solution' | 'results'>('overview');
  const [zoomImage, setZoomImage] = useState<{ src: string; alt: string; caption?: string } | null>(null);

  const selectedStudyData = caseStudies.find(study => study.id === selectedStudy);

  const categories = ['All', 'DevOps', 'Cloud Infrastructure'];
  const [selectedCategory, setSelectedCategory] = useState('All');
  
  const filteredStudies = selectedCategory === 'All' 
    ? caseStudies 
    : caseStudies.filter(study => study.category === selectedCategory);

  const getIconForMetric = (metric: string) => {
    switch (metric) {
      case 'deploymentTime': return <Zap className="w-5 h-5" />;
      case 'cost': return <TrendingUp className="w-5 h-5" />;
      case 'performance': return <BarChart3 className="w-5 h-5" />;
      case 'availability': return <Target className="w-5 h-5" />;
      case 'scalability': return <TrendingUp className="w-5 h-5" />;
      default: return <BarChart3 className="w-5 h-5" />;
    }
  };

  return (
    <AnimatedBackground>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-green-400 to-green-300 bg-clip-text text-transparent">
            CASE_STUDIES.EXE
          </h1>
          <p className="text-green-200 text-lg max-w-3xl mx-auto">
            Real-world DevOps and cloud work across AWS, Azure, GCP, Kubernetes, CI/CD, monitoring, security, VPS, and cPanel operations
          </p>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12"
        >
          <StatsCard
            title="Delivery Areas"
            value="3"
            icon={<FileText className="w-6 h-6" />}
            color="completed"
          />
          <StatsCard
            title="Deployment Speed"
            value="40%"
            change="Improvement from automation"
            icon={<TrendingUp className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
          <StatsCard
            title="Cloud Coverage"
            value="5+"
            change="AWS, Azure, GCP, VPS, cPanel"
            icon={<Target className="w-6 h-6" />}
            color="completed"
            trend="up"
          />
        </motion.div>

        {/* Study Selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div className="flex flex-wrap gap-2 mb-6">
            {categories.map((category) => (
              <motion.button
                key={category}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-green-400 text-black'
                    : 'bg-gray-800 text-green-400 border border-gray-600 hover:border-green-400'
                }`}
              >
                {category}
              </motion.button>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-4">
            {filteredStudies.map((study) => (
              <motion.div
                key={study.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelectedStudy(study.id)}
                className={`cursor-pointer p-4 rounded-lg border transition-all duration-300 ${
                  selectedStudy === study.id
                    ? 'bg-green-400/10 border-green-400'
                    : 'bg-gray-900/50 border-gray-700 hover:border-green-400/50'
                } ${study.featured ? 'ring-2 ring-yellow-400/50' : ''}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <TechBadge name={study.category} category={study.category} size="sm" />
                  {study.featured && (
                    <span className="text-xs text-yellow-400 font-medium">⭐ Featured</span>
                  )}
                </div>
                
                <h3 className="text-white font-bold mb-1 text-sm line-clamp-2">
                  {study.title}
                </h3>
                
                <p className="text-gray-400 text-xs mb-3 line-clamp-2">
                  {study.subtitle}
                </p>
                
                <div className="flex items-center gap-2 text-xs text-gray-500">
                  <Calendar className="w-3 h-3" />
                  <span>{study.timeline.duration}</span>
                  <span>•</span>
                  <span>{study.timeline.start} - {study.timeline.end}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Selected Study Details */}
        <AnimatePresence mode="wait">
          {selectedStudyData && (
            <motion.div
              key={selectedStudyData.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="bg-gray-900/50 border border-gray-700 rounded-lg overflow-hidden"
            >
              {/* Study Header */}
              <div className="p-6 border-b border-gray-700">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      <TechBadge name={selectedStudyData.category} category={selectedStudyData.category} />
                      {selectedStudyData.featured && (
                        <span className="text-xs text-yellow-400 font-medium">⭐ Featured Project</span>
                      )}
                    </div>
                    <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">
                      {selectedStudyData.title}
                    </h2>
                    <p className="text-green-400 text-lg">
                      {selectedStudyData.subtitle}
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <div className="text-center">
                      <Calendar className="w-5 h-5 mx-auto mb-1 text-green-400" />
                      <p className="font-medium">{selectedStudyData.timeline.start}</p>
                      <p className="text-xs">Start Date</p>
                    </div>
                    <div className="text-center">
                      <Clock className="w-5 h-5 mx-auto mb-1 text-green-400" />
                      <p className="font-medium">{selectedStudyData.timeline.duration}</p>
                      <p className="text-xs">Duration</p>
                    </div>
                    <div className="text-center">
                      <CheckCircle className="w-5 h-5 mx-auto mb-1 text-green-400" />
                      <p className="font-medium">{selectedStudyData.timeline.end}</p>
                      <p className="text-xs">Completion</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tab Navigation */}
              <div className="flex border-b border-gray-700">
                {[
                  { id: 'overview', label: 'Overview', icon: <FileText className="w-4 h-4" /> },
                  { id: 'solution', label: 'Solution', icon: <Code className="w-4 h-4" /> },
                  { id: 'results', label: 'Results', icon: <BarChart3 className="w-4 h-4" /> }
                ].map((tab) => (
                  <motion.button
                    key={tab.id}
                    whileHover={{ y: -2 }}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-all duration-300 ${
                      activeTab === tab.id
                        ? 'text-green-400 border-b-2 border-green-400'
                        : 'text-gray-400 hover:text-green-400'
                    }`}
                  >
                    {tab.icon}
                    {tab.label}
                  </motion.button>
                ))}
              </div>

              {/* Tab Content */}
              <div className="p-6">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeTab}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                  >
                    {activeTab === 'overview' && (
                      <div className="space-y-6">
                        <div>
                          <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                            <AlertCircle className="w-5 h-5" />
                            Challenge
                          </h3>
                          <p className="text-gray-300 leading-relaxed">
                            {selectedStudyData.challenge}
                          </p>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                          <div>
                            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                              <Settings className="w-5 h-5" />
                              Technologies Used
                            </h3>
                            <div className="flex flex-wrap gap-2">
                              {selectedStudyData.technologies.map((tech) => (
                                <TechBadge key={tech} name={tech} category={selectedStudyData.category} size="sm" />
                              ))}
                            </div>
                          </div>

                          <div>
                            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                              <GitBranch className="w-5 h-5" />
                              Architecture Pattern
                            </h3>
                            <p className="text-gray-300 mb-2 font-medium">
                              {selectedStudyData.architecture?.pattern}
                            </p>
                            <div className="flex flex-wrap gap-2">
                              {selectedStudyData.architecture?.components.map((component) => (
                                <span key={component} className="px-2 py-1 bg-gray-800 text-green-400 text-xs rounded">
                                  {component}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeTab === 'solution' && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                          <Code className="w-5 h-5" />
                          Solution Approach
                        </h3>
                        <div className="space-y-4">
                          {selectedStudyData.solution.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex gap-4 p-4 bg-gray-800/50 rounded-lg"
                            >
                              <div className="flex-shrink-0 w-8 h-8 bg-green-400 text-black rounded-full flex items-center justify-center font-bold text-sm">
                                {index + 1}
                              </div>
                              <p className="text-gray-300 leading-relaxed flex-1">
                                {item}
                              </p>
                            </motion.div>
                          ))}
                        </div>

                        {selectedStudyData.screenshots && (
                          <div className="mt-8">
                            <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                              <Monitor className="w-5 h-5" />
                              Solution Screenshots
                            </h3>
                            <div className="grid md:grid-cols-2 gap-4">
                              {selectedStudyData.screenshots.map((screenshot) => (
                                <button
                                  key={screenshot}
                                  type="button"
                                  onClick={() => setZoomImage({ src: screenshot, alt: `${selectedStudyData.title} solution placeholder`, caption: selectedStudyData.title })}
                                  className="text-left overflow-hidden rounded-lg border border-gray-700 bg-gray-950"
                                >
                                  <img src={screenshot} alt={`${selectedStudyData.title} solution placeholder`} className="w-full aspect-video object-cover" />
                                  <div className="px-3 py-2 text-xs text-gray-400 border-t border-gray-700">
                                    Placeholder screenshot - replace with your real dashboard, terminal, pipeline, or architecture image later.
                                  </div>
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {activeTab === 'results' && (
                      <div className="space-y-6">
                        <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                          <BarChart3 className="w-5 h-5" />
                          Impact & Results
                        </h3>

                        {/* Impact Metrics */}
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
                          {Object.entries(selectedStudyData.impactMetrics).map(([key, metrics]) => (
                            <div key={key} className="bg-gray-800/50 rounded-lg p-4">
                              <div className="flex items-center gap-2 mb-3">
                                {getIconForMetric(key)}
                                <h4 className="font-bold text-white capitalize">
                                  {key.replace(/([A-Z])/g, ' $1').trim()}
                                </h4>
                              </div>
                              
                              {key === 'deploymentTime' && metrics && (metrics as any).before && (metrics as any).after && (metrics as any).improvement && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Before</span>
                                    <span className="text-red-400">{(metrics as any).before}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">After</span>
                                    <span className="text-green-400">{(metrics as any).after}</span>
                                  </div>
                                  <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-400">Improvement</span>
                                    <span className="text-green-400">-{(metrics as any).improvement}</span>
                                  </div>
                                </div>
                              )}

                              {key === 'cost' && metrics && (metrics as any).before && (metrics as any).after && (metrics as any).reduction && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Before</span>
                                    <span className="text-red-400">{(metrics as any).before}</span>
                                  </div>
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">After</span>
                                    <span className="text-green-400">{(metrics as any).after}</span>
                                  </div>
                                  <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-400">Reduction</span>
                                    <span className="text-green-400">-{(metrics as any).reduction}</span>
                                  </div>
                                </div>
                              )}

                              {key === 'availability' && metrics && 'uptime' in metrics && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Uptime</span>
                                    <span className="text-green-400">{(metrics as any).uptime}</span>
                                  </div>
                                  <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-400">Improvement</span>
                                    <span className="text-green-400">+{(metrics as any).improvement}</span>
                                  </div>
                                </div>
                              )}

                              {key === 'scalability' && metrics && 'capacity' in metrics && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm">
                                    <span className="text-gray-400">Capacity</span>
                                    <span className="text-green-400">{(metrics as any).capacity}</span>
                                  </div>
                                  <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-400">Improvement</span>
                                    <span className="text-green-400">+{(metrics as any).improvement}</span>
                                  </div>
                                </div>
                              )}

                              {key === 'performance' && metrics && 'improvement' in metrics && (
                                <div className="space-y-2">
                                  <div className="flex justify-between text-sm font-bold">
                                    <span className="text-gray-400">Performance Gain</span>
                                    <span className="text-green-400">+{(metrics as any).improvement}</span>
                                  </div>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Impact List */}
                        <div className="space-y-3">
                          {selectedStudyData.impact.map((item, index) => (
                            <motion.div
                              key={index}
                              initial={{ opacity: 0, x: -20 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: index * 0.1 }}
                              className="flex items-start gap-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg"
                            >
                              <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                              <p className="text-gray-300 leading-relaxed">{item}</p>
                            </motion.div>
                          ))}
                        </div>
                      </div>
                    )}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-16 bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-400/30 rounded-lg p-8 text-center"
        >
          <h2 className="text-2xl font-bold text-green-400 mb-4">
            INTERESTED_IN_A_SIMILAR_PROJECT?
          </h2>
          <p className="text-green-200 mb-6 max-w-2xl mx-auto">
            Let's discuss how we can transform your infrastructure and achieve similar results for your organization.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <InteractiveButton variant="primary" icon={<ArrowRight className="w-4 h-4" />}>
              Start Your Project
            </InteractiveButton>
            
            <InteractiveButton variant="outline" icon={<FileText className="w-4 h-4" />}>
              Download Case Study PDF
            </InteractiveButton>
          </div>
        </motion.section>
        {zoomImage && (
          <ImageLightbox
            src={zoomImage.src}
            alt={zoomImage.alt}
            caption={zoomImage.caption}
            onClose={() => setZoomImage(null)}
          />
        )}
      </div>
    </AnimatedBackground>
  );
};

export default EnhancedCaseStudies;
