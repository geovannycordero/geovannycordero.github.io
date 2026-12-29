const { getAllPosts } = require('../../../build/content/blog');
const { getSitemapEntries, generateSitemapXml } = require('../../../build/content/sitemap');

describe('sitemap', () => {
  it('includes home, blog index, and projects', () => {
    const entries = getSitemapEntries();
    const urls = entries.map(e => e.url);
    expect(urls).toEqual(
      expect.arrayContaining([
        'https://geovannycordero.com/',
        'https://geovannycordero.com/blog/',
        'https://geovannycordero.com/projects/',
      ])
    );
  });

  // Pages set trailing-slash canonicals, so <loc>s without one would be
  // redirects that contradict the canonical tag.
  it('emits trailing-slash URLs to match the pages own canonicals', () => {
    getSitemapEntries().forEach(e => expect(e.url.endsWith('/')).toBe(true));
  });

  it('emits one entry per blog post with a valid lastModified date', () => {
    const entries = getSitemapEntries();
    const postEntries = entries.filter(e => e.url.includes('/blog/') && e.url !== 'https://geovannycordero.com/blog/');
    expect(postEntries.length).toBeGreaterThan(0);
    postEntries.forEach(e => expect(e.lastModified).toBeInstanceOf(Date));
  });

  it('never reports the build time as a modification date', () => {
    const byUrl = Object.fromEntries(getSitemapEntries().map(e => [e.url, e.lastModified]));
    expect(byUrl['https://geovannycordero.com/']).toBeUndefined();
    expect(byUrl['https://geovannycordero.com/projects/']).toBeUndefined();

    const newest = Math.max(...getAllPosts().map(p => new Date(p.updated || p.date)));
    expect(byUrl['https://geovannycordero.com/blog/'].getTime()).toBe(newest);
  });

  it('renders valid <urlset> XML with one <url> per entry', () => {
    const xml = generateSitemapXml();
    const urlCount = (xml.match(/<url>/g) || []).length;
    expect(urlCount).toBe(getSitemapEntries().length);
    expect(xml).toContain('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">');
  });
});
