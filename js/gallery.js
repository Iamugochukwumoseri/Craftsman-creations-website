// Craftsman | gallery page: filter chips and photo viewer. Edit the GALLERY list in projects.js.
const galGrid = document.getElementById('gal'), chips = [...document.querySelectorAll('.chip')], viewer = document.getElementById('viewer');
const pic = g => g.img ? `<img src="${g.img}" alt="${g.t}, ${g.l}" width="900" height="675" loading="lazy">` : '<div class="ph">Photo</div>';

function draw(key) {
  const items = GALLERY.filter(g => key === 'all' || g.c === key);
  galGrid.innerHTML = items.map((g, i) =>
    `<figure class="card" tabindex="0" data-i="${GALLERY.indexOf(g)}" data-reveal style="--d:${i % 6}">${pic(g)}<figcaption><small>${g.t}</small>${g.l}</figcaption></figure>`).join('');
  galGrid.querySelectorAll('[data-reveal]').forEach(el => revealIO.observe(el));
}
chips.forEach(c => c.onclick = () => { chips.forEach(x => x.classList.toggle('on', x === c)); draw(c.dataset.k); });
galGrid.addEventListener('click', e => {
  const c = e.target.closest('.card'); if (!c) return;
  const g = GALLERY[c.dataset.i];
  viewer.querySelector('.media').innerHTML = pic(g);
  viewer.querySelector('p').textContent = `${g.t}, ${g.l}`;
  viewer.showModal();
});
galGrid.addEventListener('keydown', e => { if (e.key === 'Enter') e.target.click(); });
viewer.addEventListener('click', e => { if (e.target === viewer || e.target.closest('.x')) viewer.close(); });
draw('all');
