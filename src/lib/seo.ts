import siteData from "../data/site.json";

// Site name and keywords loaded from site.json
export const SITE_NAME = siteData.siteName;
export const SITE_KEYWORDS = siteData.keywords;

export type PageMeta = {
  title: string;
  description: string;
  path: string;
  keywords: string;
};

/**
 * Build the per-page metadata fields (title, description, keywords, path).
 * `BaseLayout` renders them into <head> tags (canonical, Open Graph, Twitter).
 * Paths are relative so they resolve against whatever domain the site is
 * deployed on.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string;
}): PageMeta {
  return {
    title: opts.title,
    description: opts.description,
    path: opts.path,
    keywords: opts.keywords ?? SITE_KEYWORDS,
  };
}

