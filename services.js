// Groom&Go services — poster stage. All 18 services, real prices (AED, VAT incl.)
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// [name, price, minutes, includes, photo, toolIndex]
const SERVICES = {
  cat: ['Cat', [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume', 'assets/s00.jpg', 0],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume', 'assets/s03.webp', 1],
    ['Basic groom', 180, 45, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s02.jpg', 2],
    ['Full groom', 230, 60, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/s00.jpg', 3]
  ]],
  small: ['Small dog', [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume', 'assets/s04.jpg', 0],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume', 'assets/s05.jpg', 1],
    ['Basic groom', 185, 60, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s06.jpg', 2],
    ['Full groom', 250, 75, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/s07.jpg', 3]
  ]],
  medium: ['Medium dog', [
    ['Shower & blowdry', 170, 60, 'Wash, blowdry, brushing, perfume', 'assets/s08.jpg', 0],
    ['Haircut / shave', 170, 60, 'Cut or shave, brushing, perfume', 'assets/s09.webp', 1],
    ['Basic groom', 215, 75, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s10.jpg', 2],
    ['Full groom', 270, 75, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/services-hero.webp', 3]
  ]],
  large: ['Large dog', [
    ['Shower & blowdry', 190, 75, 'Wash, blowdry, brushing, perfume', 'assets/s12.jpg', 0],
    ['Haircut / shave', 190, 75, 'Cut or shave, brushing, perfume', 'assets/s14.jpg', 1],
    ['Basic groom', 249, 90, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s14.jpg', 2],
    ['Full groom', 350, 95, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/services-hero.webp', 3]
  ]],
  bird: ['Bird', [
    ['Bird full groom', 150, 45, 'Wing & feather trim, gentle wash & dry, beak filing, nail clip & file', 'assets/s16.jpg', 3]
  ]],
  rabbit: ['Rabbit', [
    ['Rabbit basic', 150, 45, 'Gentle wash or dry shampoo, brushing, ear & eye clean, nails, perfume', 'assets/s17.jpg', 2]
  ]]
};

let pet = 'medium', idx = 3;

function titleHTML(name) {
  const parts = name.split(' ');
  const last = parts.pop();
  return (parts.length ? parts.join(' ') + ' ' : '') + '<em>' + last + '</em>';
}

function show(animate = true) {
  const [label, list] = SERVICES[pet];
  idx = Math.min(idx, list.length - 1);
  const s = list[idx];
  $('#svcName').innerHTML = titleHTML(s[0]);
  $('#svcInc').textContent = label + ' — ' + s[3] + '.';
  $('#svcTime').textContent = s[2] + ' min';
  const img = $('#posterPet');
  if (!img.src.endsWith(s[4])) img.src = s[4];
  img.alt = label + ' ' + s[0];
  // tools
  const avail = new Set(list.map(x => x[5]));
  $$('.tool').forEach(t => {
    const ti = +t.dataset.tool;
    t.disabled = !avail.has(ti);
    t.classList.toggle('active', ti === s[5]);
  });
  // price count
  const priceEl = $('#svcPrice'), from = parseInt(priceEl.textContent) || 0;
  if (window.gsap && animate && !reduced && from !== s[1]) {
    const o = { v: from };
    gsap.to(o, { v: s[1], duration: .6, ease: 'power2.out', onUpdate: () => priceEl.textContent = Math.round(o.v) });
    gsap.fromTo('.poster-center h1, .svc-inc', { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: .55, ease: 'power3.out', stagger: .07 });
    gsap.fromTo(img, { scale: 1.06, opacity: .55 }, { scale: 1, opacity: 1, duration: .8, ease: 'power3.out' });
  } else priceEl.textContent = s[1];
  renderMenu();
}

function renderMenu() {
  const [label, list] = SERVICES[pet];
  $('#menuTitle').innerHTML = titleHTML(label + ' menu');
  $('#menuList').innerHTML = list.map((s, i) => `
    <button class="menu-row${i === idx ? ' active' : ''}" data-i="${i}">
      <span class="no">0${i + 1}</span><span class="nm">${s[0]}</span>
      <span class="dots"></span><span class="tm">${s[2]} min</span>
      <span class="pr"><small>AED</small> ${s[1]}</span>
    </button>`).join('');
  $$('.menu-row').forEach(r => r.addEventListener('click', () => {
    idx = +r.dataset.i; show();
    $('#poster').scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }));
}

$$('.tool').forEach(t => t.addEventListener('click', () => {
  const list = SERVICES[pet][1];
  const i = list.findIndex(s => s[5] === +t.dataset.tool);
  if (i >= 0) { idx = i; show(); }
}));
$$('.paw-btn').forEach(b => b.addEventListener('click', () => {
  pet = b.dataset.pet;
  $$('.paw-btn').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
  show();
}));

/* swipe / keys switch service */
let tx = null;
const poster = $('#poster');
poster.addEventListener('touchstart', e => tx = e.touches[0].clientX, { passive: true });
poster.addEventListener('touchend', e => {
  if (tx === null) return;
  const dx = e.changedTouches[0].clientX - tx; tx = null;
  const n = SERVICES[pet][1].length;
  if (Math.abs(dx) > 55 && n > 1) { idx = (idx + (dx < 0 ? 1 : -1) + n) % n; show(); }
}, { passive: true });
addEventListener('keydown', e => {
  const n = SERVICES[pet][1].length;
  if (n < 2) return;
  if (e.key === 'ArrowRight') { idx = (idx + 1) % n; show(); }
  if (e.key === 'ArrowLeft') { idx = (idx - 1 + n) % n; show(); }
});

/* entrance */
if (window.gsap && !reduced) {
  gsap.from('.poster-center > *', { y: 44, opacity: 0, duration: .9, ease: 'power3.out', stagger: .09, delay: .15 });
  gsap.from('.tool', { opacity: 0, scale: .6, duration: .8, ease: 'back.out(1.7)', stagger: .1, delay: .45, clearProps: 'scale' });
  gsap.from('.poster-pet', { y: 90, opacity: 0, duration: 1.1, ease: 'power3.out', delay: .3 });
  gsap.from('.paw-row', { y: 40, opacity: 0, duration: .8, ease: 'power3.out', delay: .7 });
}

/* FAQ accordion */
$$('.faq-item').forEach(item => {
  const q = $('.faq-q', item), a = $('.faq-a', item);
  q.addEventListener('click', () => {
    const open = item.classList.toggle('open');
    q.querySelector('span').textContent = open ? '−' : '+';
    if (window.gsap) gsap.to(a, { height: open ? 'auto' : 0, opacity: open ? 1 : 0, duration: .45, ease: 'power3.out' });
    else { a.style.height = open ? 'auto' : 0; a.style.opacity = open ? 1 : 0; }
  });
});

show(false);
$('#year').textContent = new Date().getFullYear();
