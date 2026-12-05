document.addEventListener('DOMContentLoaded', () => {
  const homeLinks = document.querySelector('.home-links');
  const homeFooter = document.querySelector('.home-footer');

  if (homeLinks && homeFooter) {
    const alignFooterWithSocialLinks = () => {
      const linksRect = homeLinks.getBoundingClientRect();
      const linksCenter = linksRect.left + linksRect.width / 2;
      const verticalCenter = linksRect.bottom + (window.innerHeight - linksRect.bottom) / 2;
      homeFooter.style.setProperty('--home-footer-x', `${linksCenter}px`);
      homeFooter.style.setProperty('--home-footer-y', `${verticalCenter}px`);
    };

    alignFooterWithSocialLinks();
    window.addEventListener('resize', alignFooterWithSocialLinks);
    window.addEventListener('scroll', alignFooterWithSocialLinks, { passive: true });
  }

  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');

  if (!toggle || !links) return;
  const header = toggle.closest('.site-header');

  const setNavigationOpen = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    toggle.textContent = open ? '×' : '☰';
    header?.classList.toggle('menu-open', open);
    document.body.classList.toggle('nav-open', open && window.matchMedia('(max-width: 720px)').matches);
  };

  const projectsLink = links.querySelector('a[href$="projects.html"]');
  if (projectsLink) {
    const projectPages = [
      ['Heat Transfer & Equipment Design', 'heat-transfer.html'],
      ['Human-Following Smart Cart', 'smart-cart.html'],
      ['ROS Rider', 'ros-rider.html'],
      ['Excavator EC650', 'excavator-ec650.html'],
      ['Heat Exchanger (TEMA AEL)', 'heat-exchanger-cad.html'],
      ['ROS 2 Digital Twin', 'ros2-digital-twin.html']
    ];
    const projectMenu = document.createElement('div');
    const projectBase = projectsLink.getAttribute('href').replace(/projects\.html$/, '');

    projectMenu.className = 'nav-projects-menu';
    projectMenu.setAttribute('role', 'group');
    projectMenu.setAttribute('aria-label', 'Project pages');

    projectPages.forEach(([title, page]) => {
      const link = document.createElement('a');
      link.href = `${projectBase}projects/${page}`;
      link.textContent = title;
      if (new URL(link.href, window.location.href).pathname === window.location.pathname) {
        link.setAttribute('aria-current', 'page');
      }
      projectMenu.append(link);
    });

    const projectItem = document.createElement('div');
    projectItem.className = 'nav-projects';
    projectsLink.parentNode.insertBefore(projectItem, projectsLink);
    projectItem.append(projectsLink, projectMenu);

    projectsLink.setAttribute('aria-expanded', 'false');
    projectsLink.setAttribute('aria-haspopup', 'true');
    projectsLink.addEventListener('click', (event) => {
      if (window.matchMedia('(max-width: 720px)').matches) {
        event.preventDefault();
        const open = projectItem.classList.toggle('open');
        projectsLink.setAttribute('aria-expanded', String(open));
      }
    });
  }

  toggle.addEventListener('click', () => {
    setNavigationOpen(!links.classList.contains('open'));
  });

  document.addEventListener('click', (event) => {
    if (!header?.classList.contains('menu-open')) return;
    if (toggle.contains(event.target) || links.contains(event.target)) return;
    setNavigationOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && links.classList.contains('open')) {
      setNavigationOpen(false);
      toggle.focus();
    }
  });
});
