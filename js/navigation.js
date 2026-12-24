/* Shared SURMISE menu. Replaces a placeholder with the ORIGINAL nav element,
   preserving the existing style_v12.css sticky and full-screen menu behavior. */
(() => {
  'use strict';
  const mount = document.getElementById('site-navigation');
  if (!mount) return;
  const markup = `<nav class="nav"><div class="wrap nav-inner"><a class="brand" href="/" aria-label="SURMISE home"><span class="brand-text"><span class="brand-lockup"><span class="brand-word">SURMI</span><span class="brand-dot" aria-hidden="true"></span><span class="brand-tld">SE</span></span><span class="brand-name">Think big. Ship small. Learn fast.</span></span></a><div class="nav-links" id="navLinks"><a class="nav-email-desktop" href="mailto:Pontus.johansson@gmail.com"><span class="nav-menu-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 7 9-7"></path></svg></span><span>E-post</span></a><a href="/">Home</a><a href="/#about">About</a><a href="/#value">Value</a><a href="/#experience">Experience</a><a href="/#capabilities">Capabilities</a><a href="/lab/">Lab</a><a href="/#thinking">Thinking</a><a href="/insights/">Insights</a><a href="/#contact">Contact</a><div class="nav-menu-brand" aria-hidden="true"><div class="nav-menu-lockup"><span>SURMI</span><span class="nav-menu-dot"></span><span>SE</span></div><div class="nav-menu-tagline">Think big. Ship small. Learn fast.</div></div></div><a class="nav-email-mobile" href="mailto:Pontus.johansson@gmail.com" aria-label="Send email"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"></rect><path d="m3 7 9 7 9-7"></path></svg></a><button class="menu-toggle" id="menuToggle" type="button" aria-label="Open navigation menu" aria-expanded="false" aria-controls="navLinks"><span></span><span></span><span></span></button></div></nav>`;
  const template = document.createElement('template');
  template.innerHTML = markup.trim();
  const menu = template.content.firstElementChild;
  mount.replaceWith(menu);
  const toggle = menu.querySelector('#menuToggle');
  const links = menu.querySelector('#navLinks');
  if (!toggle || !links) return;
  const close = () => {
    links.classList.remove('open');
    toggle.classList.remove('active');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
  };
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.classList.toggle('active', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', close));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  const current = location.pathname.startsWith('/insights/') ? '/insights/' : '/';
  links.querySelectorAll('a').forEach(a => {
    if (a.getAttribute('href') === current && (current !== '/' || a.textContent.trim() === 'Home')) a.setAttribute('aria-current', 'page');
  });
})();
