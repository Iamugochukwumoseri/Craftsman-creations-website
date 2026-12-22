// Craftsman | sign builder: steps, live preview and price. Rates and options live in build-data.js.
const $ = s => document.querySelector(s);
const naira = n => new Intl.NumberFormat('en-NG', {style: 'currency', currency: 'NGN', maximumFractionDigits: 0}).format(n);
const STEPS = ['Sign', 'Design', 'Size', 'Extras', 'Review'];
const S = {step: 0, type: SIGN_TYPES[0], mat: 0, text: '', colour: COLOURS[0], w: 6, h: 2, extras: new Set(), install: true};

const radios = (el, name, items, checked, sub) => el.innerHTML = items.map((it, i) =>
  `<label class="opt"><input type="radio" name="${name}" value="${i}"${i === checked ? ' checked' : ''}><span><b>${it.name}</b><small>${sub(it)}</small></span></label>`).join('');

function drawOptions() {
  radios($('#types'), 'type', SIGN_TYPES, SIGN_TYPES.indexOf(S.type), t => t.blurb);
  radios($('#materials'), 'mat', MATERIALS, S.mat, m => m.blurb);
  $('#colours').innerHTML = COLOURS.map((c, i) =>
    `<label class="sw"><input type="radio" name="colour" value="${i}"${c === S.colour ? ' checked' : ''}><i style="background:${c.hex}"></i><span>${c.name}</span></label>`).join('');
  $('#presets').innerHTML = SIZE_PRESETS.map((p, i) => `<button type="button" class="chip" data-i="${i}">${p.name} ${p.w}&times;${p.h} ft</button>`).join('');
  const rows = [...S.type.addons.map(a => [a.id, a.label, (a.per === 'sqft' ? '+ ' + naira(a.price) + ' per sq ft' : '+ ' + naira(a.price))]), ['install', INSTALL.label, '+ ' + naira(INSTALL.price)]];
  $('#extras').innerHTML = rows.map(([id, label, sub]) =>
    `<label class="opt"><input type="checkbox" value="${id}"${(id === 'install' ? S.install : S.extras.has(id)) ? ' checked' : ''}><span><b>${label}</b><small>${PRICING.showPrice ? sub : ''}</small></span></label>`).join('');
}

const sizeOk = () => S.w > 0 && S.h > 0 && S.w <= PRICING.maxFeet && S.h <= PRICING.maxFeet;

function calc() {
  const t = S.type, m = MATERIALS[S.mat], area = S.w * S.h;
  const lines = [[`${t.name}, ${m.name}`, Math.max(t.perSqFt * m.mult * area, t.min)]];
  t.addons.filter(a => S.extras.has(a.id)).forEach(a => lines.push([a.label, a.per === 'sqft' ? a.price * area : a.price]));
  if (S.install) lines.push([INSTALL.label, INSTALL.price]);
  return {lines, total: Math.round(lines.reduce((s, l) => s + l[1], 0) / PRICING.round) * PRICING.round};
}

function preview() {
  const txt = S.text.trim() || 'Your name', ar = Math.min(Math.max(S.w / S.h, .6), 7) || 3;
  $('#sign').className = 'sign t-' + S.type.id;
  $('#sign').style.cssText = `--c:${S.colour.hex};--n:${Math.max(txt.length, 3)};aspect-ratio:${ar};width:${Math.min(88, 24 + ar * 12)}%`;
  $('#signText').textContent = txt;
}

function summary(c) {
  const extras = [...S.type.addons.filter(a => S.extras.has(a.id)).map(a => a.label), ...(S.install ? [INSTALL.label] : [])];
  return [['Sign', `${S.type.name}, ${MATERIALS[S.mat].name}`], ['Text', S.text.trim() || 'Not set yet'], ['Colour', S.colour.name],
    ['Size', `${S.w} ft wide by ${S.h} ft high`], ['Extras', extras.join(', ') || 'None'],
    ['Estimate', PRICING.showPrice && sizeOk() ? 'From ' + naira(c.total) : 'Confirmed after design']];
}

function render() {
  const c = calc(), ok = sizeOk();
  preview();
  $('#price').textContent = !PRICING.showPrice ? 'On request' : ok ? naira(c.total) : 'Contact us';
  $('#sizeHint').textContent = ok ? '' : S.w > 0 && S.h > 0 ? `For signs over ${PRICING.maxFeet} ft we quote individually. Message us on WhatsApp.` : 'Enter a width and height.';
  $('#stepper').innerHTML = STEPS.map((n, i) => `<li><button type="button" data-s="${i}" class="${i === S.step ? 'on' : i < S.step ? 'done' : ''}"${i === S.step ? ' aria-current="step"' : ''}>${n}</button></li>`).join('');
  document.querySelectorAll('.pane').forEach(p => p.hidden = +p.dataset.step !== S.step);
  $('#sum').innerHTML = summary(c).map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join('');
  $('#back').hidden = S.step === 0;
  $('#next').textContent = S.step === 4 ? 'Send on WhatsApp' : 'Next';
  $('#next').disabled = S.step === 2 && !ok;
  $('#demo').hidden = !PRICING.demo;
}

function send() {
  const msg = `Hello Craftsman, I would like a quote for a sign:\n` + summary(calc()).map(([k, v]) => `${k}: ${v}`).join('\n');
  if (WA_NUMBER) window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
  else { navigator.clipboard?.writeText(msg); window.open(WA, '_blank', 'noopener'); $('#sendNote').textContent = 'Summary copied. Paste it into the WhatsApp chat.'; }
}

const form = $('#builder');
form.addEventListener('change', e => {
  const {name, value, checked, type} = e.target;
  if (name === 'type') { S.type = SIGN_TYPES[value]; S.extras.clear(); drawOptions(); }
  else if (name === 'mat') S.mat = +value;
  else if (name === 'colour') S.colour = COLOURS[value];
  else if (type === 'checkbox') { if (value === 'install') S.install = checked; else checked ? S.extras.add(value) : S.extras.delete(value); }
  render();
});
form.addEventListener('input', e => {
  if (e.target.id === 'text') S.text = e.target.value;
  if (e.target.id === 'width') S.w = parseFloat(e.target.value) || 0;
  if (e.target.id === 'height') S.h = parseFloat(e.target.value) || 0;
  render();
});
form.addEventListener('click', e => {
  const p = e.target.closest('.chip'), s = e.target.closest('[data-s]');
  if (p) { const z = SIZE_PRESETS[p.dataset.i]; S.w = z.w; S.h = z.h; $('#width').value = z.w; $('#height').value = z.h; render(); }
  if (s) { S.step = +s.dataset.s; render(); }
});
$('#next').onclick = () => { if (S.step === 4) send(); else { S.step++; render(); } };
$('#back').onclick = () => { S.step--; render(); };
document.querySelectorAll('.dn button').forEach(b => b.onclick = () => {
  $('#stage').classList.toggle('night', b.dataset.v === 'night');
  document.querySelectorAll('.dn button').forEach(x => x.classList.toggle('on', x === b));
});

$('#width').value = S.w; $('#height').value = S.h;
drawOptions(); render();
