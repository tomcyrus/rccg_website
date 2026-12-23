import { PageTab } from '../types';
import { CHURCH_CONFIG } from '../config/church';

export interface PageSeoConfig {
  title: string;
  description: string;
  keywords: string;
  canonicalPath: string;
  breadcrumbName: string;
  robots?: string;
}

const DEFAULT_ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
const OG_IMAGE_URL = `${CHURCH_CONFIG.siteUrl}/og-image.jpg`;

export const SEO_PAGE_CONFIGS: Record<PageTab, PageSeoConfig> = {
  home: {
    title: 'RCCG Kingdom First Assembly | Church in Roselle, NJ',
    description: CHURCH_CONFIG.description,
    keywords: 'RCCG, Kingdom First Assembly, Roselle NJ Church, The Redeemed Christian Church of God, Sunday Worship, Bible Study Roselle, Christian Church Union County',
    canonicalPath: '/',
    breadcrumbName: 'Home',
  },
  about: {
    title: 'About Us | RCCG Kingdom First Assembly Roselle NJ',
    description: 'Learn about our mission, vision, biblical doctrine, and pastoral leadership at RCCG Kingdom First Assembly in Roselle, NJ. Christ above all and Kingdom first.',
    keywords: 'About RCCG Roselle, Kingdom First Assembly Mission, Christian Beliefs, RCCG Church History, Roselle NJ Ministry, Pastor RCCG',
    canonicalPath: '/about',
    breadcrumbName: 'About Us',
  },
  videos: {
    title: 'YouTube Video Gallery & Sermons | RCCG Kingdom First Assembly',
    description: 'Watch anointed Sunday celebration sermons, Digging Deep Bible studies, and Holy Ghost services from RCCG Kingdom First Assembly via YouTube.',
    keywords: 'RCCG YouTube Sermons, Video Gallery RCCG, Church Livestream Roselle NJ, Digging Deep Bible Study, Christian Worship Videos, Pastor Adeboye Sermons',
    canonicalPath: '/sermons',
    breadcrumbName: 'Video Gallery',
  },
  events: {
    title: 'Church Events & Calendar | RCCG Kingdom First Assembly',
    description: 'View worship services, Bible studies, community outreach, and special gatherings at RCCG Kingdom First Assembly in Roselle, New Jersey.',
    keywords: 'RCCG Events Roselle NJ, Church Calendar, Bible Study Roselle, Sunday Worship, Community Outreach Roselle',
    canonicalPath: '/events',
    breadcrumbName: 'Events & Calendar',
  },
  ebooks: {
    title: 'E-Books & Spiritual Library | RCCG Kingdom First Assembly',
    description: 'Access curated Christian e-books, Open Heavens daily devotionals, prayer warfare guides, and discipleship study manuals from RCCG Kingdom First Assembly.',
    keywords: 'RCCG Ebooks, Open Heavens Devotional, Christian Books PDF, Bible Study Manuals, Kingdom First Assembly Library, Pastor Adeboye Books',
    canonicalPath: '/ebooks',
    breadcrumbName: 'E-Books Collection',
  },
  gallery: {
    title: 'Church Life & Photo Gallery | RCCG Kingdom First Assembly',
    description: 'Explore photo highlights of worship services, community food drives, prayer gatherings, and family fellowship at RCCG Kingdom First Assembly in Roselle, NJ.',
    keywords: 'RCCG Kingdom First Gallery, Church Photos Roselle NJ, Worship Service Images, Christian Fellowship NJ, Church Outreach Photos',
    canonicalPath: '/gallery',
    breadcrumbName: 'Church Life & Gallery',
  },
  connect: {
    title: 'Visit & Connect | RCCG Kingdom First Assembly Roselle NJ',
    description: 'Plan your visit to RCCG Kingdom First Assembly and explore prayer, Bible study, fellowship, and serving opportunities in Roselle, New Jersey.',
    keywords: 'Plan a Visit RCCG, Church Address Roselle NJ, Service Times Roselle, Prayer Request RCCG, Church Fellowship Roselle NJ',
    canonicalPath: '/connect',
    breadcrumbName: 'Visit & Connect',
  },
  contact: {
    title: 'Contact Us | RCCG Kingdom First Assembly Roselle NJ',
    description: 'Contact RCCG Kingdom First Assembly in Roselle, New Jersey. Send the church ministry team a message, call, email, or get directions.',
    keywords: 'Contact RCCG Roselle NJ, Kingdom First Assembly Phone, RCCG KFA Email, Church Address Roselle NJ',
    canonicalPath: '/contact',
    breadcrumbName: 'Contact',
  },
  admin: {
    title: 'Church Administration Console | RCCG Kingdom First Assembly',
    description: 'Ministerial operations console for managing church services, calendar events, YouTube video streams, e-books, prayers, and guest desks.',
    keywords: 'RCCG Admin, Church Operations, Roselle NJ Ministry Management',
    canonicalPath: '/admin',
    breadcrumbName: 'Admin Console',
    robots: 'noindex, nofollow',
  },
};

/**
 * Updates dynamic meta tags, canonical link, and structured breadcrumb data
 * using the preferred canonical domain (https://www.rccgkfa.org).
 */
export function updatePageSeo(tab: PageTab) {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const config = SEO_PAGE_CONFIGS[tab] || SEO_PAGE_CONFIGS.home;
  const baseUrl = CHURCH_CONFIG.siteUrl;
  const canonicalUrl = `${baseUrl}${config.canonicalPath}`;

  // 1. Update Document Title
  document.title = config.title;

  // 2. Helper to set or create meta tags
  const setMetaTag = (attribute: 'name' | 'property', attrValue: string, contentValue: string) => {
    let element = document.querySelector(`meta[${attribute}="${attrValue}"]`);
    if (!element) {
      element = document.createElement('meta');
      element.setAttribute(attribute, attrValue);
      document.head.appendChild(element);
    }
    element.setAttribute('content', contentValue);
  };

  // Standard Meta Tags
  setMetaTag('name', 'description', config.description);
  setMetaTag('name', 'keywords', config.keywords);
  setMetaTag('name', 'robots', config.robots ?? DEFAULT_ROBOTS);

  // Open Graph
  setMetaTag('property', 'og:title', config.title);
  setMetaTag('property', 'og:description', config.description);
  setMetaTag('property', 'og:url', canonicalUrl);
  setMetaTag('property', 'og:image', OG_IMAGE_URL);

  // Twitter
  setMetaTag('name', 'twitter:title', config.title);
  setMetaTag('name', 'twitter:description', config.description);
  setMetaTag('name', 'twitter:url', canonicalUrl);
  setMetaTag('name', 'twitter:image', OG_IMAGE_URL);

  // Canonical Link
  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  // Dynamic BreadcrumbList JSON-LD
  let breadcrumbScript = document.getElementById('seo-dynamic-breadcrumbs') as HTMLScriptElement | null;
  if (tab === 'admin') {
    breadcrumbScript?.remove();
    return;
  }

  if (!breadcrumbScript) {
    breadcrumbScript = document.createElement('script');
    breadcrumbScript.id = 'seo-dynamic-breadcrumbs';
    breadcrumbScript.type = 'application/ld+json';
    document.head.appendChild(breadcrumbScript);
  }

  const breadcrumbsData = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Home',
        item: `${baseUrl}/`,
      },
      ...(tab !== 'home'
        ? [
            {
              '@type': 'ListItem',
              position: 2,
              name: config.breadcrumbName,
              item: canonicalUrl,
            },
          ]
        : []),
    ],
  };

  breadcrumbScript.textContent = JSON.stringify(breadcrumbsData);
}
