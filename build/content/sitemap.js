const { getAllPosts } = require('./blog');
const { SITE_URL } = require('../layout');

function getSitemapEntries() {
  const posts = getAllPosts();

  // Trailing slashes throughout — they must match each page's own
  // <link rel="canonical">, or crawlers get redirecting <loc>s.
  const blogPosts = posts.map(post => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: new Date(post.updated || post.date),
  }));

  // Google only trusts <lastmod> when it is accurate, so pages with no real
  // content date omit it rather than reporting the build time.
  return [
    { url: `${SITE_URL}/` },
    {
      url: `${SITE_URL}/blog/`,
      lastModified: new Date(Math.max(...blogPosts.map(p => p.lastModified))),
    },
    { url: `${SITE_URL}/projects/` },
    ...blogPosts,
  ];
}

function generateSitemapXml() {
  const urlTags = getSitemapEntries()
    .map(({ url, lastModified }) => {
      const lastmod = lastModified
        ? `
    <lastmod>${lastModified.toISOString()}</lastmod>`
        : '';
      return `
  <url>
    <loc>${url}</loc>${lastmod}
  </url>`;
    })
    .join('');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urlTags}
</urlset>`;
}

module.exports = { getSitemapEntries, generateSitemapXml };
