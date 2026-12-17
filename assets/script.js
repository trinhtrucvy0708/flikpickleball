// Mobile menu
const nav = document.querySelector('.nav');
const toggle = document.querySelector('.nav__toggle');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('is-open');
  toggle.setAttribute('aria-expanded', open);
});
document.querySelectorAll('.nav__links a').forEach(a =>
  a.addEventListener('click', () => { nav.classList.remove('is-open'); toggle.setAttribute('aria-expanded', false); })
);

// Social schedule tabs
const tabs = document.querySelectorAll('.tab');
tabs.forEach(tab => tab.addEventListener('click', () => {
  tabs.forEach(t => { t.classList.toggle('is-active', t === tab); t.setAttribute('aria-selected', t === tab); });
  document.querySelectorAll('.schedule').forEach(p => { p.hidden = p.dataset.panel !== tab.dataset.tab; });
}));

// Lightbox
const lb = document.querySelector('.lightbox');
const lbImg = lb.querySelector('img');
document.querySelectorAll('[data-lightbox]').forEach(el => el.addEventListener('click', () => {
  lbImg.src = el.dataset.lightbox;
  lbImg.alt = el.querySelector('img')?.alt || '';
  lb.hidden = false;
  document.body.style.overflow = 'hidden';
}));
const closeLb = () => { lb.hidden = true; lbImg.src = ''; document.body.style.overflow = ''; };
lb.addEventListener('click', e => { if (e.target !== lbImg) closeLb(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

// Reveal on scroll
const io = new IntersectionObserver(entries => entries.forEach(en => {
  if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
}), { threshold: 0.12 });
document.querySelectorAll('.section__head, .price-card, .program, .schedule, .split__text, .split__media, .contact, .courtmap')
  .forEach(el => { el.classList.add('reveal'); io.observe(el); });
