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

// Intro video: 3D tilt-in on scroll + click to play
const reelFrame = document.querySelector('.reel__frame');
if (reelFrame) {
  const upd = () => {
    const r = reelFrame.getBoundingClientRect(), vh = innerHeight;
    const p = Math.min(1, Math.max(0, (vh - r.top) / (vh * 0.6)));
    reelFrame.style.setProperty('--p', p.toFixed(3));
  };
  addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();
  const poster = reelFrame.querySelector('.reel__poster');
  poster.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = 'https://www.facebook.com/plugins/video.php?href=' + encodeURIComponent(poster.dataset.reel) + '&show_text=false&autoplay=true&width=1280';
    f.title = poster.dataset.title;
    f.allow = 'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share';
    f.allowFullscreen = true;
    poster.replaceWith(f);
  });
}

// 3D court map: load inline on desktop, open full screen on phones
const tourPoster = document.querySelector('.tour__poster');
if (tourPoster) tourPoster.addEventListener('click', e => {
  if (matchMedia('(max-width:760px)').matches) return;
  e.preventDefault();
  const f = document.createElement('iframe');
  f.src = tourPoster.dataset.src;
  f.title = tourPoster.dataset.title;
  f.allow = 'fullscreen';
  tourPoster.replaceWith(f);
});
