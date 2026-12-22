// Craftsman | shared behaviour for every page: WhatsApp links, header, menu, message bar, scroll animation.

// One place to change the WhatsApp link (a wa.me/<number>?text=... link can prefill the message)
const WA = 'https://wa.me/message/BZZIFUYXAVS3K1';
document.querySelectorAll('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });

// Header turns solid after the first scroll; progress line and message bar follow the scroll
const hdr = document.getElementById('hdr'), prog = document.getElementById('progress'), bar = document.getElementById('bar');
const onScroll = () => {
  hdr?.classList.toggle('scrolled', scrollY > 40);
  bar?.classList.toggle('show', scrollY > 420);
  if (prog) prog.style.transform = `scaleX(${scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight)})`;
};
addEventListener('scroll', onScroll, {passive: true}); onScroll();

// Mobile menu
const menuBtn = document.getElementById('menuBtn');
const setMenu = open => { document.body.classList.toggle('menu-open', open); menuBtn?.setAttribute('aria-expanded', open); };
menuBtn?.addEventListener('click', () => setMenu(!document.body.classList.contains('menu-open')));
document.querySelectorAll('#nav a').forEach(a => a.addEventListener('click', () => setMenu(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Scroll animation: [data-split] headings reveal word by word, [data-reveal] elements ease in when seen
document.querySelectorAll('[data-split]').forEach(el => {
  el.innerHTML = el.textContent.trim().split(/\s+/).map((w, i) => `<span class="w"><span style="--i:${i}">${w}</span></span>`).join(' ');
});
const revealIO = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); revealIO.unobserve(e.target); }
}), {threshold: .15, rootMargin: '0px 0px -6% 0px'});
document.querySelectorAll('[data-reveal],[data-split]').forEach(el => revealIO.observe(el));
