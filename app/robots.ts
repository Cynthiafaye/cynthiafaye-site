import type { MetadataRoute } from 'next';

// Search engines and AI assistants (ChatGPT, Claude, Perplexity, Gemini...) may read the public pages.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/admin', '/api/'] },
      { userAgent: ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'], allow: '/', disallow: ['/admin', '/api/'] },
    ],
    sitemap: 'https://www.cynthiafaye.com/sitemap.xml',
    host: 'https://www.cynthiafaye.com',
  };
}
