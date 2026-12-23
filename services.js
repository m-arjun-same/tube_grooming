// Groom&Go services — cinematic treatment cards. Real prices (AED, VAT incl.)
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// prices: [cat, small, medium, large] · times same order
const TREATMENTS = [
  { name: 'Shower & blowdry', tag: 'The everyday reset', photo: 'assets/s08.jpg',
    includes: ['Warm wash, shampoo for the coat', 'Blowdry & brush-out', 'Perfume finish'],
    prices: [150, 150, 170, 190], times: [60, 60, 60, 75] },
  { name: 'Haircut / shave', tag: 'Keeps the cut fresh', photo: 'assets/s09.webp',
    includes: ['Cut or shave to your notes', 'Brushing', 'Perfume finish'],
    prices: [150, 150, 170, 190], times: [60, 60, 60, 75] },
  { name: 'Basic groom', tag: 'Everything but the cut', photo: 'assets/s11.jpg',
    includes: ['Wash & blowdry', 'Nail clip & file', 'Ear & eye clean', 'Brushing & perfume'],
    prices: [180, 185, 215, 249], times: [45, 60, 75, 90],
    note: 'Not for kittens under 6 months.' },
  { name: 'Full groom', tag: 'The whole spa day', photo: 'assets/services-hero.webp',
    includes: ['Everything in Basic groom', 'Haircut / shave', 'Teeth brushing', 'Anal glands expressing'],
    prices: [230, 250, 270, 350], times: [60, 75, 75, 95],
    note: 'Not for kittens under 6 months.' },
  { name: 'Teeth brushing', tag: 'Fresh breath finish', photo: 'assets/s07.jpg', extra: true,
    includes: ['Gentle teeth brushing', 'Fresh breath', 'Part of the Full groom'],
    rows: [['In Full groom', 'Included'], ['As add-on', 'Ask us']], book: 'booking.html?service=3' },
  { name: 'Nail clip & file', tag: 'Neat, smooth paws', photo: 'assets/s06.jpg', extra: true,
    includes: ['Nail clipping', 'Smooth filing', 'In Basic & Full grooms'],
    rows: [['In Basic groom', 'Included'], ['In Full groom', 'Included'], ['As add-on', 'Ask us']], book: 'booking.html?service=2' },
  { name: 'Ear & eye clean', tag: 'Gentle daily care', photo: 'assets/s04.jpg', extra: true,
    includes: ['Ear cleaning', 'Eye area clean', 'In Basic & Full grooms'],
    rows: [['In Basic groom', 'Included'], ['In Full groom', 'Included'], ['As add-on', 'Ask us']], book: 'booking.html?service=2' },
  { name: 'Anal glands', tag: 'Expressing, done right', photo: 'assets/s12.jpg', extra: true,
    includes: ['Anal glands expressing', 'By trained groomers', 'Part of the Full groom'],
    rows: [['In Full groom', 'Included'], ['As add-on', 'Ask us']], book: 'booking.html?service=3' },
  { name: 'Bird full groom', tag: 'Wings, beak & feathers', photo: 'assets/s16.jpg', extra: true,
    includes: ['Wing & feather trim', 'Gentle wash & dry', 'Beak filing', 'Nail clip & file'],
    rows: [['Bird · 45 min', 'AED 150']], book: 'booking.html?pet=bird' },
  { name: 'Rabbit basic', tag: 'Soft, gentle, calm', photo: 'assets/s17.jpg', extra: true,
    includes: ['Gentle wash or dry shampoo', 'Brushing', 'Ear & eye clean', 'Nails & perfume'],
    rows: [['Rabbit · 45 min', 'AED 150']], book: 'booking.html?pet=rabbit' }
];;
const PETS = ['Cat', 'Small dog', 'Medium dog', 'Large dog'];

$('#deck').innerHTML = TREATMENTS.map((t, i) => `
<article class="card" data-i="${i}" tabindex="0" role="button" aria-pressed="false" aria-label="${t.name} card, tap to flip for prices">
  <div class="card-inner">
    <div class="face front">
      <span class="ghost">0${i + 1}</span>
      <span class="flip-hint" aria-hidden="true">↻</span>
      <h2 class="card-name">${t.name.replace(' & ', '<br>&amp; ').replace(' / ', '<br>/ ')}</h2>
      <img class="card-photo" src="${t.photo}" alt="${t.name}" loading="${i ? 'lazy' : 'eager'}">
      <div class="card-spec"><b>${t.tag}</b>
        ${t.extra ? `<span class="from">${t.rows[0][1] === 'Included' ? 'Extra' : t.rows[0][1]}</span><br>${t.rows[0][0]}`
                  : `<span class="from">AED ${Math.min(...t.prices)}+</span><br>${Math.min(...t.times)}–${Math.max(...t.times)} min · VAT included`}</div>
      <a class="front-book" href="${t.book || 'booking.html?service=' + i}">Book →</a>
    </div>
    <div class="face back">
      <span class="no">0${i + 1} · TREATMENT</span>
      <h3>${t.name}</h3>
      <p class="tag">${t.tag} — in our van at your door.</p>
      <h4>What's included</h4>
      <ul>${t.includes.map(x => `<li>${x}</li>`).join('')}</ul>
      <h4>${t.extra ? 'How to get it' : 'Prices'}</h4>
      <div class="price-rows">
        ${t.extra ? t.rows.map(r => `<div><span>${r[0]}</span><b>${r[1]}</b></div>`).join('')
                  : PETS.map((p, j) => `<div><span>${p} <small>· ${t.times[j]} min</small></span><b><small>AED</small> ${t.prices[j]}</b></div>`).join('')}
      </div>
      ${t.note ? `<p class="note">${t.note}</p>` : ''}
      <a class="book" href="${t.book || 'booking.html?service=' + i}">Book this groom →</a>
      <p class="note">First groom 15% off · tap card to flip back</p>
    </div>
  </div>
</article>`).join('');

const deck = $('#deck');
function flip(card) {
  const was = card.classList.contains('flipped');
  $$('.card').forEach(c => { c.classList.remove('flipped'); c.setAttribute('aria-pressed', 'false'); });
  if (!was) { card.classList.add('flipped'); card.setAttribute('aria-pressed', 'true'); }
  deck.classList.toggle('has-flip', !was);
  if (window.gsap && !reduced && !was)
    gsap.fromTo(card, { y: 0 }, { y: -14, duration: .45, yoyo: true, repeat: 1, ease: 'power2.out', clearProps: 'y' });
}
$$('.card').forEach(card => {
  card.addEventListener('click', e => { if (!e.target.closest('a')) flip(card); });
  card.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(card); }
  });
});

/* entrance */
if (window.gsap && !reduced) {
  gsap.from('.deck-title, .deck-sub', { y: 50, opacity: 0, duration: .9, ease: 'power3.out', stagger: .12 });
  gsap.from('.card', { y: 60, duration: .8, ease: 'power3.out', stagger: .1, delay: .2, clearProps: 'transform' });
}

/* carousel */
const deckEl = $('#deck');
const step = () => deckEl.querySelector('.card').offsetWidth + 22;
$('#deckPrev').addEventListener('click', () => deckEl.scrollBy({ left: -step(), behavior: reduced ? 'auto' : 'smooth' }));
$('#deckNext').addEventListener('click', () => deckEl.scrollBy({ left: step(), behavior: reduced ? 'auto' : 'smooth' }));
function deckFx() {
  const max = deckEl.scrollWidth - deckEl.clientWidth;
  $('#deckBar').style.width = (max > 0 ? 12 + 88 * deckEl.scrollLeft / max : 100) + '%';
  const mid = deckEl.scrollLeft + deckEl.clientWidth / 2;
  $$('.card').forEach(c => {
    const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
    c.classList.toggle('center', d < c.offsetWidth * .6);
  });
}
deckEl.addEventListener('scroll', () => requestAnimationFrame(deckFx), { passive: true });
addEventListener('resize', deckFx); deckFx();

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

$('#year').textContent = new Date().getFullYear();
