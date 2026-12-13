export default function sitemap() {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || 'https://cotswoldthermal-demo.co.uk';
  const routes = [
    '',
    '/systems',
    '/projects',
    '/team',
    '/grants',
    '/contact',
    '/company-information',
    '/privacy',
    '/accessibility',
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date('2026-12-13'),
    changeFrequency: route === '' ? 'weekly' : 'monthly',
    priority: route === '' ? 1.0 : route === '/team' || route === '/systems' ? 0.9 : 0.7,
  }));
}
