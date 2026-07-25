import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, X, ChevronRight, BookOpen } from 'lucide-react';

const HASHNODE_BLOG_URL = 'https://hashnode.com/@852hamza';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/about', label: 'About' },
    { path: '/skills', label: 'Skills' },
    { path: '/devops-consulting', label: 'Consulting' },
    { path: '/projects', label: 'Projects' },
    { href: HASHNODE_BLOG_URL, label: 'Blog', icon: BookOpen },
    { path: '/contact', label: 'Contact' },
  ];

  const isActive = (item: (typeof navItems)[number]) =>
    'path' in item &&
    (item.path === '/'
      ? location.pathname === '/'
      : location.pathname === item.path || location.pathname.startsWith(`${item.path}/`));

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-bg-page/80 backdrop-blur-md border-b border-neutral-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative flex items-center justify-center h-16">
            {/* Logo */}
            <Link to="/" className="absolute left-0 flex items-center space-x-2 group">
              <div className="text-primary-500 font-mono font-bold text-xl tracking-wide">
                <span className="text-accent-500">&gt;</span>
                <span className="group-hover:text-primary-500 transition-colors duration-200">
                  _
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden items-center gap-3 md:flex lg:gap-7">
              {navItems.map((item) => {
                const IconComponent = 'icon' in item ? item.icon : undefined;
                const active = isActive(item);
                const className = 'relative px-3 py-2 text-sm font-medium transition-all duration-200 group flex items-center gap-2';
                const content = (
                  <>
                    {IconComponent && (
                      <IconComponent 
                        size={16} 
                        className={`${
                          active
                            ? 'text-primary-500'
                            : 'text-neutral-200 group-hover:text-primary-500'
                        }`}
                      />
                    )}
                    <span
                      className={`font-mono ${
                        active
                          ? 'text-primary-500'
                          : 'text-neutral-200 group-hover:text-primary-500'
                      }`}
                    >
                      {item.label}
                    </span>
                    {active && (
                      <motion.div
                        layoutId="navbar-indicator"
                        className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500 shadow-glow"
                        initial={false}
                        transition={{ duration: 0.2 }}
                      />
                    )}
                  </>
                );

                if ('href' in item) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={className}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    className={className}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>

            {/* Mobile menu button */}
            <div className="absolute right-0 md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-md text-neutral-200 hover:text-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500 transition-colors"
                aria-label="Toggle menu"
                aria-expanded={isOpen}
                aria-controls="mobile-navigation"
              >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-bg-elevated border-t border-neutral-700"
          >
            <div className="px-4 py-2 space-y-1">
              {navItems.map((item) => {
                const IconComponent = 'icon' in item ? item.icon : undefined;
                const active = isActive(item);
                const className = `flex items-center justify-between px-3 py-3 rounded-md text-base font-medium transition-all duration-200 ${
                  active
                    ? 'text-primary-500 bg-bg-surface border-l-2 border-primary-500'
                    : 'text-neutral-200 hover:text-primary-500 hover:bg-bg-surface'
                }`;
                const content = (
                  <>
                    <div className="flex items-center gap-3">
                      {IconComponent && (
                        <IconComponent 
                          size={16} 
                          className={`${active ? 'text-primary-500' : ''}`}
                        />
                      )}
                      <span className="font-mono">$ {item.label.toLowerCase()}</span>
                    </div>
                    <ChevronRight
                      size={16}
                      className={`transition-transform ${active ? 'text-primary-500' : ''}`}
                    />
                  </>
                );

                if ('href' in item) {
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setIsOpen(false)}
                      className={className}
                    >
                      {content}
                    </a>
                  );
                }

                return (
                  <Link
                    key={item.label}
                    to={item.path}
                    onClick={() => setIsOpen(false)}
                    className={className}
                  >
                    {content}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </nav>
    </>
  );
};
