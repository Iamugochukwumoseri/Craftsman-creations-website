// Craftsman | shared behaviour for every page: WhatsApp links and the message bar.

// One place to change the WhatsApp link (a wa.me/<number>?text=... link can prefill the message)
const WA = 'https://wa.me/message/BZZIFUYXAVS3K1';
document.querySelectorAll('[data-wa]').forEach(a => { a.href = WA; a.target = '_blank'; a.rel = 'noopener'; });

// Message bar slides in after the first screen
const bar = document.getElementById('bar');
addEventListener('scroll', () => bar.classList.toggle('show', scrollY > 420), {passive: true});
