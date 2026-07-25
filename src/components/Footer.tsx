import { motion } from 'framer-motion';
import { BriefcaseBusiness, Github, Linkedin, Mail, MapPin, Send, Terminal, Twitter } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CONTACT } from '../data/portfolio';

const HASHNODE_BLOG_URL = 'https://hashnode.com/@852hamza';

export const Footer = () => {
  const socialLinks = [
    { name: 'LinkedIn', url: CONTACT.social.linkedin, icon: Linkedin },
    { name: 'GitHub', url: CONTACT.social.github, icon: Github },
    { name: 'Fiverr', url: CONTACT.social.fiverr, icon: BriefcaseBusiness },
    { name: 'Twitter', url: CONTACT.social.twitter, icon: Twitter },
    { name: 'Email', url: `mailto:${CONTACT.email}`, icon: Mail },
  ].filter((link) => link.url && link.url !== 'mailto:');

  const footerLinks = [
    { label: 'DevOps Consulting', to: '/devops-consulting' },
    { label: 'Projects', to: '/projects' },
    { label: 'Skills', to: '/skills' },
    { label: 'About', to: '/about' },
    { label: 'Blog', href: HASHNODE_BLOG_URL },
    { label: 'Contact', to: '/contact' },
  ];

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-neutral-800 bg-bg-surface/70 px-4 py-12 sm:px-6 lg:px-8">
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,255,65,0.16) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.16) 1px, transparent 1px)',
            backgroundSize: '52px 52px',
            transform: 'perspective(500px) rotateX(62deg) scale(1.5)',
            transformOrigin: 'center bottom',
          }}
        />
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <div className="mb-6 inline-flex items-center gap-3">
              <div className="font-mono text-3xl font-bold text-primary-500">MHS</div>
              <Terminal size={24} className="text-accent-500" />
            </div>
            <p className="max-w-md text-2xl font-semibold leading-tight text-neutral-200">
              Cloud infrastructure for production-ready teams.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-neutral-500">
              AWS, Azure, Google Cloud, Docker, Kubernetes, Terraform, VPS, cPanel, CI/CD automation, monitoring, and cloud security.
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              {socialLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.name}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-neutral-800 text-neutral-400 hover:border-primary-500/50 hover:text-primary-500 transition-colors"
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <IconComponent size={18} />
                  </motion.a>
                );
              })}
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-[1fr_1fr] lg:justify-self-end lg:min-w-[440px]">
            <nav className="flex flex-col gap-4 text-sm font-semibold text-neutral-400 lg:items-start">
              {footerLinks.map((link) => {
                if ('href' in link) {
                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-primary-500 transition-colors"
                    >
                      {link.label}
                    </a>
                  );
                }

                return (
                  <Link key={link.label} to={link.to} className="hover:text-primary-500 transition-colors">
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex flex-col gap-5 sm:items-end">
              <div className="flex items-start gap-2 text-sm text-neutral-400">
                <MapPin size={16} className="mt-0.5 text-primary-500" />
                <span>Lahore, Pakistan</span>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center rounded-lg border border-primary-500 bg-primary-500 px-5 py-3 font-semibold text-bg-surface shadow-glow hover:bg-primary-700 transition-colors"
              >
                <Send className="mr-2 h-4 w-4" />
                Discuss a project
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-neutral-800 pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <span>&copy; {new Date().getFullYear()} M Hamza Shabbir</span>
          <span>DevOps &amp; Cloud Engineer | Lahore, Pakistan</span>
        </div>
      </div>
    </footer>
  );
};
