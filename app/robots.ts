import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin/'],
      },
      {
        userAgent: [
          'Googlebot',
          'Google-Extended',
          'GoogleOther',
          'Bingbot',
          'msnbot',
          'GPTBot',
          'OAI-SearchBot',
          'ChatGPT-User',
          'PerplexityBot',
          'Perplexity-User',
          'ClaudeBot',
          'Claude-Web',
          'anthropic-ai',
          'Applebot',
          'Applebot-Extended',
          'YouBot',
          'DuckAssistBot',
          'Meta-ExternalAgent',
          'FacebookBot',
          'cohere-ai',
          'Amazonbot',
          'CCBot',
          'Diffbot',
          'Bytespider',
        ],
        allow: ['/', '/llms.txt', '/llms-full.txt'],
        disallow: ['/api/', '/admin/'],
      },
    ],
    sitemap: 'https://www.mbsproperties.co/sitemap.xml',
  };
}
