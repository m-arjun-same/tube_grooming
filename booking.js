// Groom&Go booking — one page, everything the client needs, no OTP, no account.
// Ponytail: plain JS, price table is the only data.
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* menu */
const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

/* real Groom&Go packages per pet type — price AED (VAT incl.), minutes */
const PACKAGES = {
  cat: [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume'],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume'],
    ['Basic groom', 180, 45, 'Wash & blowdry, nails, ear & eye clean, brushing, perfume'],
    ['Full groom', 230, 60, 'Basic + haircut, teeth brushing, anal glands']
  ],
  small: [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume'],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume'],
    ['Basic groom', 185, 60, 'Wash & blowdry, nails, ear & eye clean, brushing, perfume'],
    ['Full groom', 250, 75, 'Basic + haircut, teeth brushing, anal glands']
  ],
  medium: [
    ['Shower & blowdry', 170, 60, 'Wash, blowdry, brushing, perfume'],
    ['Haircut / shave', 170, 60, 'Cut or shave, brushing, perfume'],
    ['Basic groom', 215, 75, 'Wash & blowdry, nails, ear & eye clean, brushing, perfume'],
    ['Full groom', 270, 75, 'Basic + haircut, teeth brushing, anal glands']
  ],
  large: [
    ['Shower & blowdry', 190, 75, 'Wash, blowdry, brushing, perfume'],
    ['Haircut / shave', 190, 75, 'Cut or shave, brushing, perfume'],
    ['Basic groom', 249, 90, 'Wash & blowdry, nails, ear & eye clean, brushing, perfume'],
    ['Full groom', 350, 95, 'Basic + haircut, teeth brushing, anal glands']
  ],
  bird: [
    ['Bird full groom', 150, 45, 'Wing & feather trim, gentle wash & dry, beak filing, nail clip & file']
  ],
  rabbit: [
    ['Rabbit basic', 150, 45, 'Gentle wash or dry shampoo, brushing, ear & eye clean, nails, perfume']
  ]
};
const TYPE_LABEL = { cat: 'Cat', small: 'Small dog', medium: 'Medium dog', large: 'Large dog', bird: 'Bird', rabbit: 'Rabbit' };
const TAG_COLORS = ['lilac', 'peach', 'mint', 'yellow'];

const state = { type: 'medium', pkg: 3, day: null, slot: null, temperament: 'Calm', payment: 'In person' };
/* prefill from services card: booking.html?service=0..3&pet=cat|small|medium|large|bird|rabbit */
const qs = new URLSearchParams(location.search);
if (PACKAGES[qs.get('pet')]) state.type = qs.get('pet');
const svcParam = parseInt(qs.get('service'), 10);
if (svcParam >= 0 && svcParam < PACKAGES[state.type].length) state.pkg = svcParam;
$$('#petTypes .pet-type').forEach(x => x.classList.toggle('active', x.dataset.type === state.type));

/* packages */
function renderPackages() {
  const list = PACKAGES[state.type];
  if (state.pkg >= list.length) state.pkg = list.length - 1;
  $('#packages').innerHTML = list.map((p, i) => `
    <button type="button" class="package ${TAG_COLORS[i % 4]} ${i === state.pkg ? 'active' : ''}" data-pkg="${i}" role="radio" aria-checked="${i === state.pkg}">
      <span class="pkg-top"><strong>${p[0]}</strong><i class="pkg-check">✓</i></span>
      <span class="pkg-desc">${p[3]}</span>
      <span class="pkg-foot"><b>AED ${p[1]}</b><span class="chip">${p[2]} min</span></span>
    </button>`).join('');
  $$('#packages .package').forEach(b => b.addEventListener('click', () => {
    state.pkg = +b.dataset.pkg; renderPackages(); updateSummary();
  }));
}

/* pet type */
$$('#petTypes .pet-type').forEach(b => b.addEventListener('click', () => {
  $$('#petTypes .pet-type').forEach(x => x.classList.toggle('active', x === b));
  state.type = b.dataset.type;
  state.pkg = Math.min(state.pkg, PACKAGES[state.type].length - 1);
  renderPackages(); updateSummary();
}));

/* pick chips (single-select groups) */
function pickGroup(id, key) {
  $$(`#${id} .pick`).forEach(b => b.addEventListener('click', () => {
    $$(`#${id} .pick`).forEach(x => x.classList.toggle('active', x === b));
    state[key] = b.textContent.trim();
  }));
}
pickGroup('temperament', 'temperament');
pickGroup('payment', 'payment');

/* calendar: this month + next, past days disabled */
const fullFmt = new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
const monthFmt = new Intl.DateTimeFormat('en-GB', { month: 'long', year: 'numeric' });
let calOffset = 0;
function renderCalendar() {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const base = new Date(today.getFullYear(), today.getMonth() + calOffset, 1);
  const firstDow = (base.getDay() + 6) % 7; // Monday first
  const count = new Date(base.getFullYear(), base.getMonth() + 1, 0).getDate();
  let cells = '<span class="cal-dow">Mo</span><span class="cal-dow">Tu</span><span class="cal-dow">We</span><span class="cal-dow">Th</span><span class="cal-dow">Fr</span><span class="cal-dow">Sa</span><span class="cal-dow">Su</span>';
  for (let i = 0; i < firstDow; i++) cells += '<span></span>';
  for (let d = 1; d <= count; d++) {
    const date = new Date(base.getFullYear(), base.getMonth(), d);
    const past = date < today;
    const sel = state.day && date.toDateString() === state.day.toDateString();
    const isToday = date.toDateString() === today.toDateString();
    cells += `<button type="button" class="cal-day${sel ? ' active' : ''}${isToday ? ' today' : ''}" data-date="${date.toISOString()}" ${past ? 'disabled' : ''} role="radio" aria-checked="${sel}">${d}</button>`;
  }
  $('#days').innerHTML = `
    <div class="cal-head">
      <button type="button" class="cal-nav" id="calPrev" ${calOffset === 0 ? 'disabled' : ''} aria-label="Previous month">‹</button>
      <strong>${monthFmt.format(base)}</strong>
      <button type="button" class="cal-nav" id="calNext" ${calOffset === 1 ? 'disabled' : ''} aria-label="Next month">›</button>
    </div>
    <div class="cal-grid">${cells}</div>`;
  const prev = $('#calPrev'), next = $('#calNext');
  if (prev) prev.addEventListener('click', () => { calOffset--; renderCalendar(); });
  if (next) next.addEventListener('click', () => { calOffset++; renderCalendar(); });
  $$('#days .cal-day:not([disabled])').forEach(b => b.addEventListener('click', () => {
    state.day = new Date(b.dataset.date);
    renderCalendar(); renderSlots(); updateSummary();
  }));
}
renderCalendar();

/* slots within 9 AM – 9 PM; today's past slots disabled */
const SLOTS = ['9:00 AM', '10:30 AM', '12:00 PM', '1:30 PM', '3:00 PM', '4:30 PM', '6:00 PM', '7:30 PM'];
function slotHour(s) {
  const [t, ap] = s.split(' '); let [h, m] = t.split(':').map(Number);
  if (ap === 'PM' && h !== 12) h += 12;
  return h + m / 60;
}
function renderSlots() {
  const isToday = state.day && state.day.toDateString() === new Date().toDateString();
  const nowH = new Date().getHours() + new Date().getMinutes() / 60 + 1; // 1 hr lead
  $('#slots').innerHTML = SLOTS.map(s => {
    const off = isToday && slotHour(s) <= nowH;
    return `<button type="button" class="slot ${state.slot === s ? 'active' : ''}" data-slot="${s}" ${off ? 'disabled' : ''} role="radio" aria-checked="${state.slot === s}">${s}</button>`;
  }).join('');
  if (isToday && state.slot && slotHour(state.slot) <= nowH) state.slot = null;
  $$('#slots .slot:not([disabled])').forEach(b => b.addEventListener('click', () => {
    state.slot = b.dataset.slot; renderSlots(); updateSummary();
  }));
}
renderSlots();

/* summary + totals */
function totals() {
  const p = PACKAGES[state.type][state.pkg];
  const discount = $('#firstGroom').checked ? Math.round(p[1] * 0.15) : 0;
  return { pkg: p, discount, total: p[1] - discount };
}
function updateSummary() {
  const { pkg, discount, total } = totals();
  const petName = $('#petName').value.trim();
  $('#sumPet').textContent = (petName ? petName + ' · ' : '') + TYPE_LABEL[state.type];
  $('#sumPackage').textContent = pkg[0];
  $('#sumWhen').textContent = state.day && state.slot
    ? `${fullFmt.format(state.day)} · ${state.slot}`
    : state.day ? `${fullFmt.format(state.day)} · pick a time` : 'Pick a day & time';
  const area = $('#area').value;
  $('#sumWhere').textContent = area ? `${area}, Dubai` : 'Your doorstep, Dubai';
  $('#sumDuration').textContent = pkg[2] + ' min';
  $('#sumBase').textContent = 'AED ' + pkg[1];
  $('#sumDiscountRow').hidden = !discount;
  $('#sumDiscount').textContent = '−AED ' + discount;
  $('#sumTotal').textContent = 'AED ' + total;
  $('#barPackage').textContent = pkg[0] + ' · ' + pkg[2] + ' min';
  $('#barTotal').textContent = 'AED ' + total;
}
['petName', 'area'].forEach(id => $('#' + id).addEventListener('input', updateSummary));
$('#firstGroom').addEventListener('change', updateSummary);
renderPackages(); updateSummary();

/* validation — only what's truly needed, pointed out gently */
function validate() {
  const missing = [];
  if (!$('#petName').value.trim()) missing.push(['petName', "your pet's name"]);
  if (!state.day || !state.slot) missing.push(['step-time', 'a day & time']);
  if (!$('#ownerName').value.trim()) missing.push(['ownerName', 'your name']);
  if ($('#ownerPhone').value.replace(/\D/g, '').length < 7) missing.push(['ownerPhone', 'a WhatsApp number']);
  if (!$('#area').value) missing.push(['area', 'your area']);
  if (!$('#address').value.trim()) missing.push(['address', 'building / villa / street']);
  $$('.invalid').forEach(el => el.classList.remove('invalid'));
  const err = $('#sumError');
  if (!missing.length) { err.hidden = true; return true; }
  missing.forEach(([id]) => { const el = document.getElementById(id); if (el) el.classList.add('invalid'); });
  err.textContent = 'Almost there — we just need ' + missing.map(m => m[1]).join(', ') + '.';
  err.hidden = false;
  const first = document.getElementById(missing[0][0]);
  first.scrollIntoView({ behavior: 'smooth', block: 'center' });
  if (first.tagName === 'INPUT' || first.tagName === 'SELECT') setTimeout(() => first.focus(), 500);
  return false;
}

/* booking message — everything the client needs, in one WhatsApp text */
function bookingText() {
  const { pkg, discount, total } = totals();
  const v = id => $('#' + id).value.trim();
  const lines = [
    'Hello Groom&Go! I would like to book a groom.',
    '',
    `Pet: ${v('petName')} (${TYPE_LABEL[state.type]}${v('petBreed') ? ', ' + v('petBreed') : ''}${v('petAge') ? ', ' + v('petAge') : ''}${v('petWeight') ? ', ' + v('petWeight') : ''})`,
    `Temperament: ${state.temperament}`,
    v('petNotes') ? `Notes: ${v('petNotes')}` : null,
    `Package: ${pkg[0]} — AED ${pkg[1]} (${pkg[2]} min, VAT included)`,
    discount ? `First groom offer: −15% (−AED ${discount})` : null,
    `Total to pay: AED ${total}`,
    `When: ${fullFmt.format(state.day)} at ${state.slot}`,
    `Name: ${v('ownerName')}`,
    `WhatsApp: ${v('ownerPhone')}`,
    `Address: ${v('address')}, ${$('#area').value}, Dubai`,
    v('accessNotes') ? `Parking/access: ${v('accessNotes')}` : null,
    `Payment: ${state.payment}`,
    '',
    'Please confirm my slot. Thank you!'
  ];
  return lines.filter(Boolean).join('\n');
}

function confirmBooking() {
  if (!validate()) return;
  const url = 'https://wa.me/971552450910?text=' + encodeURIComponent(bookingText());
  window.open(url, '_blank', 'noopener');
  $('#sumDone').hidden = false;
}
$('#confirmBtn').addEventListener('click', confirmBooking);
$('#barBtn').addEventListener('click', () => {
  if (window.innerWidth <= 900 && !$('#summary').getBoundingClientRect().top < window.innerHeight) {
    $('#summary').scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  confirmBooking();
});
$('#emailBtn').addEventListener('click', e => {
  if (!validate()) { e.preventDefault(); return; }
  e.currentTarget.href = 'mailto:Info@groomandgo.ae?subject=' +
    encodeURIComponent('Groom booking — ' + $('#petName').value.trim()) +
    '&body=' + encodeURIComponent(bookingText());
});
$('#copyBtn').addEventListener('click', async e => {
  if (!validate()) return;
  try {
    await navigator.clipboard.writeText(bookingText());
    e.currentTarget.textContent = 'Copied ✓';
    setTimeout(() => e.currentTarget.textContent = 'Copy booking details', 2000);
  } catch { e.currentTarget.textContent = 'Copy failed — use WhatsApp'; }
});

$('#year').textContent = new Date().getFullYear();
