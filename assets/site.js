// Google Analytics 4
window.dataLayer = window.dataLayer || [];
function gtag() { dataLayer.push(arguments); }
gtag('js', new Date());
gtag('config', 'G-W5BR6PVMQY');

// Count calls, WhatsApp chats and emails started from the site
document.addEventListener('click', (e) => {
  const a = e.target.closest('a[href]');
  if (!a) return;
  const h = a.getAttribute('href');
  const type = h.startsWith('tel:') ? 'phone_click'
    : h.startsWith('mailto:') ? 'email_click'
    : /wa\.link|wa\.me|whatsapp/.test(h) ? 'whatsapp_click' : null;
  if (type) gtag('event', type, { page_path: location.pathname });
});

// Header
const nav = document.getElementById('nav');
addEventListener('scroll', () => nav.classList.toggle('scrolled', scrollY > 30), { passive: true });

// Mobile menu
const menuBtn = document.getElementById('mobileMenuBtn');
const mobileNav = document.getElementById('mobileNav');
function setMenu(open) {
  menuBtn.classList.toggle('open', open);
  mobileNav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}
menuBtn.addEventListener('click', () => setMenu(!mobileNav.classList.contains('open')));
mobileNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
// The menu is hidden by CSS above 720px, so release the scroll lock with it
matchMedia('(min-width: 721px)').addEventListener('change', (e) => { if (e.matches) setMenu(false); });

// Reveal on scroll, only for blocks that start below the first screen
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.remove('pre'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -40px 0px' });
  document.querySelectorAll('.reveal').forEach((el) => {
    if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('pre'); io.observe(el); }
  });
}

// Quote form: opens WhatsApp with the answers filled in. The visitor presses send there.
const form = document.getElementById('quote-form');
if (form) {
  // /contact/?service=Pergola preselects the service
  const wanted = new URLSearchParams(location.search).get('service');
  if (wanted && [...form.service.options].some((o) => o.value === wanted)) form.service.value = wanted;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const answer = (name) => form.elements[name].value.trim();
    const lines = [
      'Hello, I would like a quote.',
      '',
      `Name: ${answer('name')}`,
      `Phone: ${answer('phone')}`,
      `Service: ${answer('service')}`,
    ];
    if (answer('text')) lines.push(`Details: ${answer('text')}`);
    const url = 'https://wa.me/971544458323?text=' + encodeURIComponent(lines.join('\n'));

    gtag('event', 'generate_lead', { method: 'whatsapp_form', service: answer('service') });

    const link = document.createElement('a');
    link.href = url;
    link.textContent = 'Open WhatsApp';
    document.getElementById('q-status').replaceChildren('Opening WhatsApp. If nothing happens, use this link: ', link, '.');
    location.assign(url);
  });
}
