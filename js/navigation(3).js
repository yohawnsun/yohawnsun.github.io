/* SURMI 2030 navigation | shared by homepage and Insights.
   No changes required to style.css. Replace /js/navigation.js with this file. */
(() => {
  'use strict';
  const mount = document.getElementById('site-navigation');
  if (!mount) return;
  const icons = {
    home: '<path d="m3 11 9-7 9 7v9H3z"/><path d="M9 20v-7h6v7"/>',
    about: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-5 3-8 8-8s8 3 8 8"/>',
    experience: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M9 7V4h6v3M3 13h18"/>',
    lab: '<path d="M9 3h6M10 3v7l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M7 16h10"/>',
    insights: '<path d="M9 18h6M10 21h4M9 15c-2-1-4-3-4-6a7 7 0 0 1 14 0c0 3-2 5-4 6v2H9z"/>'
  };
  const svg = key => `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[key]}</svg>`;
  const links = [
    ['Home', '/', 'home'], ['About', '/#about', 'about'],
    ['Experience', '/#experience', 'experience'],
    ['Lab', '/lab/', 'lab'], ['Insights', '/insights/', 'insights']
  ];
  const menuItems = links.map(([label, url, icon]) =>
    `<a class="surmi2030-link${icon === 'lab' ? ' surmi2030-lab' : ''}" href="${url}"><span class="surmi2030-icon">${svg(icon)}</span><span class="surmi2030-name">${label}</span><span class="surmi2030-arrow" aria-hidden="true">↗</span></a>`
  ).join('');
  const markup = `<nav class="nav" aria-label="Main navigation"><div class="wrap nav-inner">
    <a class="brand" href="/" aria-label="SURMISE home"><span class="brand-text"><span class="brand-lockup"><span class="brand-word">SURMI</span><span class="brand-dot" aria-hidden="true"></span><span class="brand-tld">SE</span></span><span class="brand-name">Think big. Ship small. Learn fast.</span></span></a>
    <div class="nav-links" id="navLinks"><div class="surmi2030-heading">EXPLORE / SURMI.SE</div>${menuItems}<a class="surmi2030-contact" href="mailto:Pontus.johansson@gmail.com">Let's connect <span aria-hidden="true">↗</span></a><div class="nav-menu-brand" aria-hidden="true"><div class="nav-menu-lockup"><span>SURMI</span><span class="nav-menu-dot"></span><span>SE</span></div><div class="nav-menu-tagline">Think big. Ship small. Learn fast.</div></div></div>
    <a class="nav-email-mobile" href="mailto:Pontus.johansson@gmail.com" aria-label="Send email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 7 9-7"></path></svg></a>
    <button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button>
    </div></nav>`;
  const template = document.createElement('template');
  template.innerHTML = markup.trim();
  const nav = template.content.firstElementChild;
  mount.replaceWith(nav); // The nav stays the sticky element used by the original CSS.
  const style = document.createElement('style');
  style.textContent = `
    .surmi2030-heading{display:none}.surmi2030-icon,.surmi2030-arrow,.surmi2030-contact{display:none}
    .surmi2030-link{white-space:nowrap}
    @media(max-width:1155px){
      .nav-links.open{padding-top:max(88px,calc(env(safe-area-inset-top) + 68px));gap:0}
      .nav-links .surmi2030-heading{display:block;color:#7f9bad;font-size:10px;letter-spacing:.19em;font-weight:800;padding:5px 10px 14px;flex-shrink:0}
      .nav-links .surmi2030-link{min-height:0;padding:15px 10px;display:flex;align-items:center;gap:18px;border-bottom:1px solid #ffffff19}
      .surmi2030-icon{display:grid;place-items:center;width:27px;height:27px;flex:0 0 27px;color:#9fb3c1}
      .surmi2030-icon svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.6;stroke-linecap:round;stroke-linejoin:round}
      .surmi2030-name{font-size:clamp(22px,5.4vw,27px);letter-spacing:-.045em;flex:1}
      .surmi2030-arrow{display:block;color:#7f9bad;font-size:17px}
      .nav-links .surmi2030-lab,.surmi2030-lab .surmi2030-icon,.surmi2030-lab .surmi2030-arrow{color:#7ce1e5}
      .nav-links .surmi2030-contact{display:flex;min-height:0;margin:24px 10px 12px;padding:15px 18px;align-items:center;justify-content:space-between;border:0;border-radius:12px;background:#71d5df;color:#0b2631;font-size:16px;font-weight:800;flex-shrink:0}
      .nav-links .nav-menu-brand{margin-top:12px;padding-top:12px}
      .nav-links .surmi2030-link:focus-visible,.nav-links .surmi2030-contact:focus-visible{outline:2px solid #71d5df;outline-offset:3px}
    }
    @media(max-width:580px){.nav-links.open{padding-left:24px;padding-right:24px}.nav-links .surmi2030-link{padding:13px 8px}.nav-links .surmi2030-contact{margin-top:20px}}
    @media(max-height:670px) and (max-width:1155px){.nav-links .surmi2030-link{padding-top:10px;padding-bottom:10px}.nav-links .surmi2030-contact{margin-top:14px}.nav-links .nav-menu-brand{margin-top:4px}}
  `;
  document.head.appendChild(style);
  const toggle = nav.querySelector('#menuToggle');
  const panel = nav.querySelector('#navLinks');
  const close = () => {
    panel.classList.remove('open'); toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
  };
  toggle.addEventListener('click', () => {
    const open = panel.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
  panel.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const path = location.pathname;
  const current = path.startsWith('/insights/') ? '/insights/' : '/';
  panel.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href') === current) a.setAttribute('aria-current', 'page');
  });
})();
