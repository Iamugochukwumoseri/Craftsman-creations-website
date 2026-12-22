// Craftsman | sign builder data. This is the file to edit.
// ALL PRICES BELOW ARE DEMO NUMBERS. Replace every rate with the client's real prices, then set PRICING.demo = false.

const PRICING = {
  demo: true,        // shows a "Demo prices" banner until you set this to false
  showPrice: true,   // false hides prices and shows "price confirmed after design"
  maxFeet: 30,       // larger signs are quoted individually
  round: 1000        // estimates are rounded to the nearest 1,000
};

// Once the WhatsApp number is confirmed, put it here (digits only, e.g. '2349064241183')
// so the builder can open WhatsApp with the summary already typed. Empty: the summary is copied instead.
const WA_NUMBER = '';

// Rename these to the materials the client really uses. mult multiplies the base rate.
const MATERIALS = [
  {name: 'Standard', blurb: 'Our standard build', mult: 1},
  {name: 'Premium', blurb: 'Heavier, higher-grade finish', mult: 1.35}
];

// perSqFt: rate per square foot. min: lowest price for this sign type. addons: optional extras.
const SIGN_TYPES = [
  {id: 'acrylic', name: 'Acrylic sign', blurb: 'Clean panel with cut lettering', perSqFt: 12000, min: 25000,
   addons: [{id: 'back', label: 'Backlighting', per: 'sqft', price: 3000}]},
  {id: 'led', name: 'LED sign', blurb: 'Lit letters that glow after dark', perSqFt: 25000, min: 60000, addons: []},
  {id: 'neon', name: 'Neon sign', blurb: 'Bright, eye-catching tube look', perSqFt: 30000, min: 50000, addons: []},
  {id: 'wall', name: 'Wall lettering', blurb: 'Letters fixed straight onto the wall', perSqFt: 5000, min: 15000, addons: []},
  {id: '3d', name: '3D letters', blurb: 'Raised letters with depth', perSqFt: 18000, min: 40000,
   addons: [{id: 'back', label: 'Backlighting', per: 'sqft', price: 3000}]}
];

const COLOURS = [
  {name: 'White', hex: '#ffffff'}, {name: 'Green', hex: '#2bbf80'}, {name: 'Gold', hex: '#ffc83d'},
  {name: 'Red', hex: '#ff4d4d'}, {name: 'Blue', hex: '#4da3ff'}, {name: 'Pink', hex: '#ff6fb5'}
];

const INSTALL = {label: 'Installation by our team', price: 15000};

const SIZE_PRESETS = [{name: 'Small', w: 3, h: 1}, {name: 'Medium', w: 6, h: 2}, {name: 'Large', w: 10, h: 3}];
