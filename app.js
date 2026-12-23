// Groom&Go — own-code build. Ponytail: one JS file, no libraries.
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* reveal on scroll (native scroll, fail-safe: content shows even if IO is absent) */
const revealEls = window.gsap ? [] : $$('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach(el => io.observe(el));
  setTimeout(() => revealEls.forEach(el => el.classList.add('in')), 4000);
} else revealEls.forEach(el => el.classList.add('in'));

/* mobile menu */
const burger = $('#burger'), menu = $('#menu');
burger.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});
$$('#menu a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

/* price tags by pet size — real Groom&Go prices, VAT included */
const PRICES = {
  cat:    { label: 'for a cat',         shower: [150, '60 min'], cut: [150, '60 min'], basic: [180, '45 min'], full: [230, '60 min'] },
  small:  { label: 'for a small dog',   shower: [150, '60 min'], cut: [150, '60 min'], basic: [185, '60 min'], full: [250, '75 min'] },
  medium: { label: 'for a medium dog',  shower: [170, '60 min'], cut: [170, '60 min'], basic: [215, '75 min'], full: [270, '75 min'] },
  large:  { label: 'for a large dog',   shower: [190, '75 min'], cut: [190, '75 min'], basic: [249, '90 min'], full: [350, '95 min'] }
};
$$('.size').forEach(btn => btn.addEventListener('click', () => {
  $$('.size').forEach(b => { b.classList.toggle('active', b === btn); b.setAttribute('aria-selected', b === btn); });
  const p = PRICES[btn.dataset.size];
  $$('[data-price]').forEach(el => {
    el.textContent = 'AED ' + p[el.dataset.price][0];
    el.classList.remove('flip'); void el.offsetWidth; el.classList.add('flip');
  });
  $$('[data-time]').forEach(el => el.textContent = p[el.dataset.time][1]);
  $$('[data-for]').forEach(el => el.textContent = p.label);
}));

/* groom card regulars (illustrative cards) */
const PETS = [
  { no: 'NO. 0107', img: 'assets/s03.webp', name: 'Milo', breed: 'Persian cat', coat: 'Long & thick. Mats behind the ears', cut: 'Comb-out & bath · tidy paws', notes: 'Calm in the van. Loves the brush.', pack: 'Cat Full', every: '6 wks', sticker: 'Purrs<br>through it!', done: ['Comb-out', 'Bath', 'Nails', 'Ears', 'Perfume'] },
  { no: 'NO. 0214', img: 'assets/s07.jpg', name: 'Coco', breed: 'Yorkie', coat: 'Silky. Tangles on the legs', cut: 'Puppy cut · round face', notes: 'Wiggly for nails. Cheese helps.', pack: 'Small Full', every: '5 wks', sticker: 'Cheese<br>works!', done: ['Two washes', 'Blow-out', 'Cut', 'Nails', 'Ears'] },
  { no: 'NO. 0331', img: 'assets/s12.jpg', name: 'Simba', breed: 'Golden', coat: 'Double. Blows it twice a year', cut: 'Deshed only · tidy feet', notes: 'Great in the tub. Hates ear wipes.', pack: 'Large Basic', every: '8 wks', sticker: 'Fills a<br>bin bag!', done: ['Two washes', 'Deshed', 'Blow-out', 'Nails', 'Pads'] },
  { no: 'NO. 0402', img: 'assets/s17.jpg', name: 'Lulu', breed: 'Rabbit', coat: 'Soft & dense. Sheds in spring', cut: 'Gentle brush-out · no bath stress', notes: 'Quiet hands only. Loves parsley.', pack: 'Rabbit Basic', every: '6 wks', sticker: 'So<br>calm!', done: ['Dry shampoo', 'Brush', 'Nails', 'Ears', 'Perfume'] }
];
function showPet(i) {
  const p = PETS[i];
  $('#gcNo').textContent = p.no; $('#gcImg').src = p.img;
  $('#gcName').textContent = p.name; $('#gcBreed').textContent = p.breed;
  $('#gcCoat').textContent = p.coat; $('#gcCut').textContent = p.cut;
  $('#gcNotes').textContent = p.notes; $('#gcPack').textContent = p.pack;
  $('#gcEvery').textContent = p.every; $('#gcSticker').innerHTML = p.sticker;
  $('#gcDone').innerHTML = p.done.map(d => `<i>✓ ${d}</i>`).join('');
}
$$('.regular').forEach(btn => btn.addEventListener('click', () => {
  $$('.regular').forEach(b => b.classList.toggle('active', b === btn));
  showPet(+btn.dataset.pet);
}));
showPet(0);

/* fresh grooms carousel */
const row = $('#freshRow'), bar = $('#freshBar');
const step = () => Math.min(row.clientWidth * 0.8, 700);
$('#freshNext').addEventListener('click', () => row.scrollBy({ left: step(), behavior: 'smooth' }));
$('#freshPrev').addEventListener('click', () => row.scrollBy({ left: -step(), behavior: 'smooth' }));
row.addEventListener('scroll', () => {
  const max = row.scrollWidth - row.clientWidth;
  bar.style.width = (22 + (max > 0 ? (row.scrollLeft / max) * 78 : 0)) + '%';
}, { passive: true });

$('#year').textContent = new Date().getFullYear();

// before/after slider
const ba=document.getElementById('baSlider');
if(ba){const r=ba.querySelector('input'),b=ba.querySelector('.ba-before'),hd=ba.querySelector('.ba-handle'),im=b.querySelector('img');
 const set=()=>{b.style.width=r.value+'%';hd.style.left=r.value+'%';im.style.width=ba.clientWidth+'px';};
 r.addEventListener('input',set);addEventListener('resize',set);set();}
// faq
document.querySelectorAll('.faq-item button').forEach(btn=>btn.addEventListener('click',()=>{
 const it=btn.parentElement,was=it.classList.contains('open');
 document.querySelectorAll('.faq-item').forEach(x=>x.classList.remove('open'));
 if(!was)it.classList.add('open');}));
