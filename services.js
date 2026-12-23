// Groom&Go services page — all 18 services, real prices (AED, VAT incl.)
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

const SERVICES = {
  cat: ['Cat', [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume', 'assets/s00.jpg'],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume', 'assets/s03.webp'],
    ['Basic groom', 180, 45, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s02.jpg'],
    ['Full groom', 230, 60, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/s00.jpg']
  ]],
  small: ['Small dog', [
    ['Shower & blowdry', 150, 60, 'Wash, blowdry, brushing, perfume', 'assets/s04.jpg'],
    ['Haircut / shave', 150, 60, 'Cut or shave, brushing, perfume', 'assets/s05.jpg'],
    ['Basic groom', 185, 60, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s06.jpg'],
    ['Full groom', 250, 75, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/s07.jpg']
  ]],
  medium: ['Medium dog', [
    ['Shower & blowdry', 170, 60, 'Wash, blowdry, brushing, perfume', 'assets/s08.jpg'],
    ['Haircut / shave', 170, 60, 'Cut or shave, brushing, perfume', 'assets/s09.webp'],
    ['Basic groom', 215, 75, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s10.jpg'],
    ['Full groom', 270, 75, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/s11.jpg']
  ]],
  large: ['Large dog', [
    ['Shower & blowdry', 190, 75, 'Wash, blowdry, brushing, perfume', 'assets/s12.jpg'],
    ['Haircut / shave', 190, 75, 'Cut or shave, brushing, perfume', 'assets/s14.jpg'],
    ['Basic groom', 249, 90, 'Wash & blowdry, nail clip & file, ear & eye clean, brushing, perfume', 'assets/s14.jpg'],
    ['Full groom', 350, 95, 'Basic + haircut, teeth brushing, anal glands expressing', 'assets/services-hero.webp']
  ]],
  bird: ['Bird', [
    ['Bird full groom', 150, 45, 'Wing & feather trim, gentle wash & dry, beak filing, nail clip & file', 'assets/s16.jpg']
  ]],
  rabbit: ['Rabbit', [
    ['Rabbit basic', 150, 45, 'Gentle wash or dry shampoo, brushing, ear & eye clean, nails, perfume', 'assets/s17.jpg']
  ]]
};
const COLORS = ['lilac', 'peach', 'mint', 'yellow'];

function render(type) {
  const [label, list] = SERVICES[type];
  $('#svcGrid').innerHTML = list.map((s, i) => `
    <article class="svc-service ${COLORS[i % 4]}">
      <div class="svc-photo"><img src="${s[4]}" alt="${label} ${s[0]}" loading="lazy">
        <span class="svc-time chip">${s[2]} min</span></div>
      <div class="svc-body">
        <small>${label}</small>
        <h3>${s[0]}</h3>
        <p>${s[3]}</p>
        <div class="svc-foot"><b>AED ${s[1]}</b><a class="reserve" href="booking.html">Book →</a></div>
      </div>
    </article>`).join('');
  if (window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.from('#svcGrid .svc-service', { y: 56, opacity: 0, rotate: i => i % 2 ? 2.5 : -2.5,
      duration: .75, ease: 'power3.out', stagger: .09, clearProps: 'transform' });
  }
}
$$('.size[data-svc]').forEach(b => b.addEventListener('click', () => {
  $$('.size[data-svc]').forEach(x => { x.classList.toggle('active', x === b); x.setAttribute('aria-selected', x === b); });
  render(b.dataset.svc);
}));
render('medium');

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
