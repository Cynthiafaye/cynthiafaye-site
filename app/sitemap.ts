import type { MetadataRoute } from 'next';

const BASE = 'https://www.cynthiafaye.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${BASE}/`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    { url: `${BASE}/booking`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/psychic-parties`, lastModified: now, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${BASE}/candyfortunes`, lastModified: now, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${BASE}/llms.txt`, lastModified: now, changeFrequency: 'monthly', priority: 0.3 },
  ];
}
