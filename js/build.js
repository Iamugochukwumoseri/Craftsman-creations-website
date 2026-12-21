// Craftsman | build-your-sign estimate and prefilled WhatsApp quote.

const WA_QUOTE = 'https://wa.me/2349064241183';

const materialsEl = document.getElementById('materials');
const form = document.getElementById('builder');
const widthInput = document.getElementById('width');
const heightInput = document.getElementById('height');
const priceEl = document.getElementById('price');
const detailEl = document.getElementById('detail');
const send = document.getElementById('send');

const naira = n => '₦' + Math.round(n).toLocaleString('en-NG');

const sizeOf = input => {
  const value = input.value.trim();
  if (!value) return null;
  const n = Number(value);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n;
};

const feet = n => {
  const rounded = Math.round(n * 10) / 10;
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
};

function selectedMaterial() {
  const id = form.elements.material.value;
  return MATERIALS.find(m => m.id === id);
}

function quote() {
  const material = selectedMaterial();
  const width = sizeOf(widthInput);
  const height = sizeOf(heightInput);
  if (!material || width == null || height == null) return null;
  const area = width * height;
  const calculated = material.rate * area;
  const total = Math.max(material.minimum, calculated);
  return { material, width, height, area, calculated, total };
}

function renderMaterials() {
  materialsEl.innerHTML = MATERIALS.map((m, i) => `
    <label class="mat">
      <input type="radio" name="material" value="${m.id}"${i === 0 ? ' checked' : ''}>
      <span>
        <b>${m.name}</b>
        <small>${m.blurb}</small>
        <em>${naira(m.rate)} / sq ft · from ${naira(m.minimum)}</em>
      </span>
    </label>
  `).join('');
}

function render() {
  const q = quote();
  if (!q) {
    priceEl.textContent = '—';
    detailEl.textContent = 'Enter a width and height to see a price.';
    send.href = '#size';
    send.setAttribute('aria-disabled', 'true');
    return;
  }

  const usedMinimum = q.calculated < q.material.minimum;
  priceEl.textContent = naira(q.total);
  detailEl.textContent = usedMinimum
    ? `${feet(q.width)} × ${feet(q.height)} ft is ${feet(q.area)} sq ft. The ${naira(q.material.minimum)} minimum applies.`
    : `${feet(q.width)} × ${feet(q.height)} ft is ${feet(q.area)} sq ft at ${naira(q.material.rate)} each.`;

  const text = [
    "Hello, I'd like a quote for a sign.",
    `Material: ${q.material.name}`,
    `Size: ${feet(q.width)} ft × ${feet(q.height)} ft (${feet(q.area)} sq ft)`,
    `Estimate: ${naira(q.total)}`,
    '',
    'This is a starting estimate. Please confirm the final price.'
  ].join('\n');

  send.href = WA_QUOTE + '?text=' + encodeURIComponent(text);
  send.removeAttribute('aria-disabled');
}

renderMaterials();
form.addEventListener('input', render);
form.addEventListener('change', render);
send.addEventListener('click', e => {
  if (!quote()) e.preventDefault();
});
render();
