import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { PROJECTS } from '../data/projects';

const SITE_URL = 'https://hamzadevops.com';
const DEFAULT_IMAGE = `${SITE_URL}/og-image.png`;
const SITE_NAME = 'M Hamza Shabbir DevOps Portfolio';
const PERSON_ID = `${SITE_URL}/#person`;

interface RouteMetadata {
  title: string;
  description: string;
  image?: string;
  imageAlt?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  structuredData?: Record<string, unknown>;
}

const staticMetadata: Record<string, RouteMetadata> = {
  '/': {
    title: 'M Hamza Shabbir | DevOps Consultant & Cloud Engineer',
    description:
      'DevOps consultant and cloud engineer with verified projects across AWS, Azure, GCP, Terraform, Kubernetes, CI/CD, Linux, monitoring, and cloud security.',
  },
  '/about': {
    title: 'About M Hamza Shabbir | DevOps Engineer',
    description:
      'Professional background, cloud engineering experience, certifications, and operating principles for M Hamza Shabbir, a DevOps engineer in Lahore, Pakistan.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      '@id': `${SITE_URL}/about#page`,
      name: 'About M Hamza Shabbir',
      url: `${SITE_URL}/about`,
      mainEntity: {
        '@id': PERSON_ID,
      },
    },
  },
  '/skills': {
    title: 'DevOps Skills | AWS, Azure, GCP, Kubernetes & Terraform',
    description:
      'Explore practical DevOps skills across cloud platforms, Kubernetes, Terraform, CI/CD, Linux, monitoring, databases, security, and infrastructure automation.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      '@id': `${SITE_URL}/skills#page`,
      name: 'DevOps and cloud engineering skills',
      url: `${SITE_URL}/skills`,
      about: [
        'DevOps',
        'AWS',
        'Microsoft Azure',
        'Google Cloud',
        'Terraform',
        'Kubernetes',
        'CI/CD',
      ],
      author: {
        '@id': PERSON_ID,
      },
    },
  },
  '/devops-consulting': {
    title: 'DevOps Consultant | AWS, Kubernetes & Terraform',
    description:
      'Remote DevOps consulting for AWS, Azure, GCP, Terraform, Kubernetes, CI/CD, cloud security, Linux, and production delivery from Lahore, Pakistan.',
    structuredData: {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          '@id': `${SITE_URL}/devops-consulting#service`,
          name: 'DevOps and Cloud Consulting',
          serviceType: 'DevOps and cloud infrastructure consulting',
          url: `${SITE_URL}/devops-consulting`,
          description:
            'DevOps consulting for cloud infrastructure, Infrastructure as Code, CI/CD, containers, Kubernetes, monitoring, cloud security, Linux, and production delivery.',
          provider: {
            '@id': PERSON_ID,
            '@type': 'Person',
            name: 'M Hamza Shabbir',
          },
          areaServed: [
            {
              '@type': 'Country',
              name: 'Pakistan',
            },
            {
              '@type': 'Place',
              name: 'Remote',
            },
          ],
          hasOfferCatalog: {
            '@type': 'OfferCatalog',
            name: 'DevOps consulting services',
            itemListElement: [
              'Cloud infrastructure and Infrastructure as Code',
              'CI/CD automation',
              'Docker and Kubernetes delivery',
              'Monitoring and reliability',
              'Cloud security hardening',
              'Linux, VPS, and web delivery',
            ].map((name) => ({
              '@type': 'Offer',
              itemOffered: {
                '@type': 'Service',
                name,
              },
            })),
          },
        },
        {
          '@type': 'BreadcrumbList',
          '@id': `${SITE_URL}/devops-consulting#breadcrumb`,
          itemListElement: [
            {
              '@type': 'ListItem',
              position: 1,
              name: 'Home',
              item: `${SITE_URL}/`,
            },
            {
              '@type': 'ListItem',
              position: 2,
              name: 'DevOps Consulting',
              item: `${SITE_URL}/devops-consulting`,
            },
          ],
        },
      ],
    },
  },
  '/projects': {
    title: `${PROJECTS.length} Verified DevOps GitHub Projects | M Hamza Shabbir`,
    description:
      `${PROJECTS.length} public DevOps, CI/CD, infrastructure, application, and database projects with GitHub source, real screenshots, run steps, repository audits, and production hardening notes.`,
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'Verified DevOps GitHub Projects',
      description:
        `${PROJECTS.length} public engineering repositories with screenshots, source evidence, run instructions, and technical review.`,
      url: `${SITE_URL}/projects`,
      author: {
        '@id': PERSON_ID,
      },
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: PROJECTS.map((project, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          url: `${SITE_URL}/projects/${project.slug}`,
          name: project.title,
        })),
      },
    },
  },
  '/contact': {
    title: 'Contact M Hamza Shabbir | DevOps & Cloud Engineering',
    description:
      'Contact M Hamza Shabbir for AWS, Azure, Google Cloud, Kubernetes, Terraform, CI/CD, Linux, monitoring, and infrastructure automation work.',
    structuredData: {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      '@id': `${SITE_URL}/contact#page`,
      name: 'Contact M Hamza Shabbir',
      url: `${SITE_URL}/contact`,
      about: {
        '@id': PERSON_ID,
      },
    },
  },
};

const upsertMeta = (selector: string, attributes: Record<string, string>) => {
  let element = document.head.querySelector<HTMLMetaElement>(selector);

  if (!element) {
    element = document.createElement('meta');
    document.head.appendChild(element);
  }

  Object.entries(attributes).forEach(([key, value]) => element?.setAttribute(key, value));
};

const getMetadata = (pathname: string): RouteMetadata => {
  const projectSlug = pathname.match(/^\/projects\/([^/]+)$/)?.[1];
  if (projectSlug) {
    const project = PROJECTS.find((item) => item.slug === projectSlug);
    if (project) {
      return {
        title: `${project.shortTitle} | GitHub Project Evidence`,
        description: project.description,
        image: project.image,
        imageAlt: project.imageAlt,
        structuredData: {
          '@context': 'https://schema.org',
          '@graph': [
            {
              '@type': 'SoftwareSourceCode',
              '@id': `${SITE_URL}/projects/${project.slug}#project`,
              name: project.title,
              description: project.description,
              url: `${SITE_URL}/projects/${project.slug}`,
              image: `${SITE_URL}${project.image}`,
              creator: {
                '@id': PERSON_ID,
                '@type': 'Person',
                name: 'M Hamza Shabbir',
              },
              codeRepository: project.githubLink,
              programmingLanguage: project.technologies,
              runtimePlatform: project.platform,
              about: project.technologies,
              isAccessibleForFree: true,
              sameAs: [project.githubLink, ...(project.websiteLink ? [project.websiteLink] : [])],
            },
            {
              '@type': 'BreadcrumbList',
              '@id': `${SITE_URL}/projects/${project.slug}#breadcrumb`,
              itemListElement: [
                {
                  '@type': 'ListItem',
                  position: 1,
                  name: 'Home',
                  item: `${SITE_URL}/`,
                },
                {
                  '@type': 'ListItem',
                  position: 2,
                  name: 'Projects',
                  item: `${SITE_URL}/projects`,
                },
                {
                  '@type': 'ListItem',
                  position: 3,
                  name: project.shortTitle,
                  item: `${SITE_URL}/projects/${project.slug}`,
                },
              ],
            },
          ],
        },
      };
    }
  }

  return (
    staticMetadata[pathname] ?? {
      title: 'Page Not Found | M Hamza Shabbir',
      description: 'The requested page could not be found.',
      noIndex: true,
    }
  );
};

export const Seo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    const normalizedPath =
      pathname === '/' ? pathname : pathname.replace(/\/+$/, '');
    const metadata = getMetadata(normalizedPath);
    const canonicalUrl =
      normalizedPath === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalizedPath}`;
    const metadataImage = metadata.image ?? DEFAULT_IMAGE;
    const image = metadataImage.startsWith('http') ? metadataImage : `${SITE_URL}${metadataImage}`;
    const imageAlt =
      metadata.imageAlt ?? 'M Hamza Shabbir DevOps and cloud engineering portfolio';

    document.title = metadata.title;

    upsertMeta('meta[name="description"]', {
      name: 'description',
      content: metadata.description,
    });
    upsertMeta('meta[name="robots"]', {
      name: 'robots',
      content: metadata.noIndex
        ? 'noindex, nofollow'
        : 'index, follow, max-image-preview:large',
    });
    upsertMeta('meta[property="og:type"]', {
      property: 'og:type',
      content: metadata.type ?? 'website',
    });
    upsertMeta('meta[property="og:site_name"]', {
      property: 'og:site_name',
      content: SITE_NAME,
    });
    upsertMeta('meta[property="og:title"]', {
      property: 'og:title',
      content: metadata.title,
    });
    upsertMeta('meta[property="og:description"]', {
      property: 'og:description',
      content: metadata.description,
    });
    upsertMeta('meta[property="og:url"]', {
      property: 'og:url',
      content: canonicalUrl,
    });
    upsertMeta('meta[property="og:image"]', {
      property: 'og:image',
      content: image,
    });
    upsertMeta('meta[property="og:image:alt"]', {
      property: 'og:image:alt',
      content: imageAlt,
    });
    upsertMeta('meta[name="twitter:card"]', {
      name: 'twitter:card',
      content: 'summary_large_image',
    });
    upsertMeta('meta[name="twitter:title"]', {
      name: 'twitter:title',
      content: metadata.title,
    });
    upsertMeta('meta[name="twitter:description"]', {
      name: 'twitter:description',
      content: metadata.description,
    });
    upsertMeta('meta[name="twitter:image"]', {
      name: 'twitter:image',
      content: image,
    });
    upsertMeta('meta[name="twitter:image:alt"]', {
      name: 'twitter:image:alt',
      content: imageAlt,
    });

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    const previousScript = document.getElementById('route-structured-data');
    previousScript?.remove();

    if (metadata.structuredData) {
      const script = document.createElement('script');
      script.id = 'route-structured-data';
      script.type = 'application/ld+json';
      script.text = JSON.stringify(metadata.structuredData);
      document.head.appendChild(script);
    }
  }, [pathname]);

  return null;
};
