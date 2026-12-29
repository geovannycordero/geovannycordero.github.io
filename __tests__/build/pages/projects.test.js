const { renderProjectsPage } = require('../../../build/pages/projects');
const { getSideProjects } = require('../../../build/content/projects');

function parse() {
  return new DOMParser().parseFromString(renderProjectsPage(), 'text/html');
}

describe('renderProjectsPage', () => {
  it('renders one card per side project, each with its id anchor', () => {
    const doc = parse();
    getSideProjects().forEach(project => {
      expect(doc.getElementById(project.id)).toBeTruthy();
    });
  });

  it('sets canonical url', () => {
    const doc = parse();
    expect(doc.querySelector('link[rel="canonical"]').getAttribute('href')).toBe(
      'https://geovannycordero.com/projects/'
    );
  });

  it('counts client, work and personal projects in the summary bar', () => {
    const text = parse().body.textContent;
    const count = category => getSideProjects().filter(p => p.category === category).length;
    expect(text).toContain(`${count('Outsourcing')} Client`);
    expect(text).toContain(`${count('Work')} Work`);
    expect(text).toContain(`${count('Personal')} Personal`);
  });

  it('links back to case studies on the homepage', () => {
    const doc = parse();
    expect(doc.querySelector('a[href="/#work"]')).toBeTruthy();
  });
});
