// Craftsman | homepage behaviour: projects carousel, process steps, design slider, hero slideshow.
// Needs projects.js and main.js loaded first.

document.getElementById('grid').innerHTML = PROJECTS.map((p, i) =>
  `<figure class="card">${p.img
    ? `<img src="${p.img}" alt="${p.t}, ${p.l}" width="900" height="675" loading="${i < 4 ? 'eager' : 'lazy'}">`
    : `<div class="ph">Photo ${i + 1}</div>`}<figcaption><small>${p.t}</small>${p.l}</figcaption></figure>`).join('');

// Carousel: native scroll-snap, arrows and dots just scroll the track
const track = document.getElementById('grid'), dotsEl = document.getElementById('dots');
dotsEl.innerHTML = PROJECTS.map((_, i) => `<button aria-label="Go to project ${i + 1}"></button>`).join('');
const slides = [...track.children], dbtn = [...dotsEl.children];
const step = () => slides[0].offsetWidth + 16;
const sync = () => {
  const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const i = end ? slides.length - 1 : Math.round(track.scrollLeft / step());
  dbtn.forEach((d, j) => d.classList.toggle('on', j === i));
};
track.addEventListener('scroll', sync, {passive: true}); sync();
dbtn.forEach((d, i) => d.onclick = () => track.scrollTo({left: i * step()}));
document.getElementById('prev').onclick = () => track.scrollBy({left: -step()});
document.getElementById('next').onclick = () => track.scrollBy({left: step()});

// Light up the process steps as they enter view
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); }
}), {threshold: .15});
document.querySelectorAll('.rv,.step').forEach(el => io.observe(el));

// Design to installed slider
const cmp = document.getElementById('cmp');
cmp.querySelector('input').addEventListener('input', e => cmp.style.setProperty('--pos', e.target.value + '%'));

// Hero slideshow: 10 seconds per photo, pausable, off by default for reduced-motion users
const hs = [...document.querySelectorAll('.slide')], hd = document.getElementById('hdots');
hd.innerHTML = hs.map((_, i) => `<button aria-label="Show photo ${i + 1}"></button>`).join('');
const hb = [...hd.children], pb = document.getElementById('pause');
let hi = 0, ht = null, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
const show = i => { hi = (i + hs.length) % hs.length; hs.forEach((s, j) => s.classList.toggle('on', j === hi)); hb.forEach((d, j) => d.classList.toggle('on', j === hi)); };
const run = () => { clearInterval(ht); if (!paused) ht = setInterval(() => show(hi + 1), 10000); };
const label = () => { pb.innerHTML = paused ? '&#9654;' : '&#10074;&#10074;'; pb.setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); };
hb.forEach((d, i) => d.onclick = () => { show(i); run(); });
pb.onclick = () => { paused = !paused; label(); run(); };
document.addEventListener('visibilitychange', () => document.hidden ? clearInterval(ht) : run());
show(0); label(); run();

// Hero photo drifts slightly slower than the page
const heroBg = document.querySelector('.slides');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  addEventListener('scroll', () => { if (scrollY < 900) heroBg.style.transform = `translate3d(0, ${scrollY * .2}px, 0)`; }, {passive: true});
}
