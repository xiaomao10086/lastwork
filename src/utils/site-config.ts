import siteConfig from '../../site.config.json';

export interface SEOConfig {
  defaultKeywords: string;
  twitterHandle: string;
  locale: string;
}

export interface SiteConfig {
  siteName: string;
  siteType: string;
  seo: SEOConfig;
  owner: {
    name: string;
    headline: string;
    description: string;
    avatar: string;
    email: string;
    github: string;
    youtube: string;
    bilibili: string;
    x: string;
  };
  navigation: Array<{
    label: string;
    path: string;
  }>;
  homeSections: string[];
  mvp: {
    enabledFeatures: string[];
    deferredFeatures: string[];
  };
}

export const config = siteConfig as SiteConfig;

export function getOwnerInfo() {
  return config.owner;
}

export function getNavigation() {
  return config.navigation;
}

export function getSEOConfig(): SEOConfig {
  return config.seo;
}

export function isPathActive(currentPath: string, navPath: string): boolean {
  if (navPath === '/') {
    return currentPath === '/';
  }
  return currentPath.startsWith(navPath);
}
