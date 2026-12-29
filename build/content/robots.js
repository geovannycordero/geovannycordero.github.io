const { SITE_URL } = require('../layout');

function getRobots() {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}

function generateRobotsTxt() {
  const { rules, sitemap } = getRobots();
  return [
    `User-Agent: ${rules.userAgent}`,
    `Allow: ${rules.allow}`,
    `Sitemap: ${sitemap}`,
    '',
  ].join('\n');
}

module.exports = { getRobots, generateRobotsTxt };
