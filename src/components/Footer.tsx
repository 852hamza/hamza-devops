import { motion } from 'framer-motion';
import { ArrowUpRight, BriefcaseBusiness, Github, Linkedin, Mail, MapPin, Server, Star, Terminal, Twitter } from 'lucide-react';
import { CLOUD_CAPABILITIES, CONTACT, FIVERR_PROFILE } from '../data/portfolio';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    {
      name: 'GitHub',
      url: CONTACT.social.github,
      icon: Github,
    },
    {
      name: 'LinkedIn',
      url: CONTACT.social.linkedin,
      icon: Linkedin,
    },
    {
      name: 'Fiverr',
      url: CONTACT.social.fiverr,
      icon: BriefcaseBusiness,
    },
    {
      name: 'Twitter',
      url: CONTACT.social.twitter,
      icon: Twitter,
    },
    {
      name: 'Email',
      url: `mailto:${CONTACT.email}`,
      icon: Mail,
    },
  ].filter((link) => link.url && link.url !== 'mailto:');

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-primary-500/20 bg-bg-page">
      <div className="absolute inset-0 opacity-10">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'linear-gradient(rgba(0,255,65,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(0,255,65,0.18) 1px, transparent 1px)',
            backgroundSize: '44px 44px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="font-mono text-accent-500 text-sm mb-3">
              $ cat footer_profile.json
            </div>
            <h2 className="font-mono text-3xl font-bold text-primary-500 mb-4">
              M Hamza Shabbir
            </h2>
            <p className="text-neutral-300 leading-relaxed max-w-xl">
              AWS, Azure, and Google Cloud certified DevOps Engineer helping clients build reliable cloud infrastructure,
              Kubernetes platforms, CI/CD pipelines, VPS/cPanel hosting, monitoring, and secure deployments.
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              {socialLinks.map((link, index) => {
                const IconComponent = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-neutral-700 bg-bg-surface px-4 py-2 text-sm text-neutral-300 hover:border-primary-500 hover:text-primary-500 transition-colors"
                    whileHover={{ y: -2 }}
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.06 }}
                  >
                    <IconComponent size={16} />
                    {link.name}
                  </motion.a>
                );
              })}
            </div>

            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-neutral-400">
              <div className="flex items-center gap-2">
                <Mail size={16} className="text-primary-500" />
                <a href={`mailto:${CONTACT.email}`} className="hover:text-primary-500 transition-colors">{CONTACT.email}</a>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-primary-500" />
                <span>{CONTACT.address}</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 rounded-xl border border-neutral-700 bg-bg-elevated/80 p-6 shadow-card">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <div className="font-mono text-accent-500 text-sm">Fiverr profile</div>
                <h3 className="text-xl font-semibold text-neutral-100">{FIVERR_PROFILE.title}</h3>
              </div>
              <a
                href={FIVERR_PROFILE.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-lg border border-primary-500/40 p-2 text-primary-500 hover:bg-primary-500 hover:text-bg-surface transition-colors"
                aria-label="Open Fiverr profile"
              >
                <ArrowUpRight size={18} />
              </a>
            </div>

            <div className="grid grid-cols-3 gap-3 mb-5">
              <div className="rounded-lg border border-neutral-700 bg-bg-surface p-3">
                <div className="flex items-center gap-1 text-primary-500 font-mono text-lg">
                  <Star size={15} className="fill-current" />
                  {FIVERR_PROFILE.rating}
                </div>
                <div className="text-xs text-neutral-500">{FIVERR_PROFILE.reviews} reviews</div>
              </div>
              <div className="rounded-lg border border-neutral-700 bg-bg-surface p-3">
                <div className="text-primary-500 font-mono text-lg">{FIVERR_PROFILE.completedOrders}</div>
                <div className="text-xs text-neutral-500">orders done</div>
              </div>
              <div className="rounded-lg border border-neutral-700 bg-bg-surface p-3">
                <div className="text-primary-500 font-mono text-lg">{FIVERR_PROFILE.earningsToDate}</div>
                <div className="text-xs text-neutral-500">earned</div>
              </div>
            </div>

            <div className="space-y-2">
              {FIVERR_PROFILE.gigs.map((gig) => (
                <div key={gig} className="flex gap-2 text-sm text-neutral-300">
                  <Server size={15} className="text-primary-500 flex-shrink-0 mt-0.5" />
                  <span>{gig}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 rounded-xl border border-neutral-700 bg-bg-elevated/80 p-6 shadow-card">
            <div className="font-mono text-accent-500 text-sm mb-3">Service stack</div>
            <div className="space-y-3">
              {CLOUD_CAPABILITIES.slice(0, 5).map((capability) => (
                <div key={capability.name} className="rounded-lg border border-neutral-700 bg-bg-surface p-3">
                  <div className="font-mono text-primary-500 text-sm mb-1">{capability.name}</div>
                  <p className="text-xs text-neutral-400 leading-relaxed">{capability.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 border-t border-neutral-800 pt-6 text-xs text-neutral-500 md:flex-row md:items-center md:justify-between">
          <div className="font-mono">
            <span className="text-accent-500">$</span> &copy; {currentYear} M Hamza Shabbir - DevOps & Cloud Engineer
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono">
            <Terminal size={14} className="text-primary-500" />
            {['React', 'TypeScript', 'Tailwind', 'Framer Motion', 'Vite'].map((tool) => (
              <span key={tool} className="rounded bg-neutral-900 px-2 py-1 text-primary-500">{tool}</span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
