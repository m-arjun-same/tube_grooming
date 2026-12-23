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

/* spa menu tabs — real client packages */
const PETS = [
  { no: 'CAT', img: 'assets/s03.webp', name: 'Cat', breed: 'Full groom', coat: 'Wash, blowdry, haircut / shave', cut: 'Nails, ears, eyes, teeth, perfume', notes: 'Calm, dog-free van. Kittens under 6 months: shower only.', pack: 'AED 230', every: '60 min · VAT incl.', sticker: 'Purrs<br>through it!', done: ['Wash', 'Cut', 'Nails', 'Ears', 'Teeth'] },
  { no: 'DOG', img: 'assets/s12.jpg', name: 'Dog', breed: 'Full groom', coat: 'Wash, blowdry, haircut / shave', cut: 'Nails, ears, eyes, teeth, perfume', notes: 'Small AED 250 · Medium AED 270 · Large AED 350.', pack: 'from AED 250', every: '75–95 min · VAT incl.', sticker: 'Fluffy<br>out!', done: ['Wash', 'Cut', 'Nails', 'Ears', 'Teeth'] },
  { no: 'BIRD', img: 'assets/s16.jpg', name: 'Bird', breed: 'Full groom', coat: 'Wing & feather trim, gentle wash & dry', cut: 'Beak filing, nail clip & file', notes: 'Soft hands, quiet van, one bird at a time.', pack: 'AED 150', every: '45 min · VAT incl.', sticker: 'Gentle<br>hands!', done: ['Trim', 'Wash', 'Beak', 'Nails'] },
  { no: 'RABBIT', img: 'assets/s17.jpg', name: 'Rabbit', breed: 'Basic groom', coat: 'Gentle wash or dry shampoo, brushing', cut: 'Ear & eye clean, nails, perfume', notes: 'Slow and calm — no bath stress.', pack: 'AED 150', every: '45 min · VAT incl.', sticker: 'So<br>calm!', done: ['Wash', 'Brush', 'Nails', 'Ears'] }
];
function showPet(i) {
  const p = PETS[i];
  $('#gcNo').textContent = p.no; $('#gcImg').src = p.img;
  $('#gcName').textContent = p.name; $('#gcBreed').textContent = p.breed;
  $('#gcCoat').textContent = p.coat; $('#gcCut').textContent = p.cut;
  $('#gcNotes').textContent = p.notes; $('#gcPack').textContent = p.pack;
  $('#gcEvery').textContent = p.every; $('#gcSticker').innerHTML = p.sticker;
  $('#gcDone').innerHTML = p.done.map(d => `<button type="button" data-t="${d}">✓ ${d}</button>`).join('');
  const INFO = { Wash:'Warm wash in the van tub, shampoo matched to the coat.', Cut:'Haircut or shave, styled to your notes.',
    Nails:'Nail clip and file, smooth finish.', Ears:'Ear and eye clean, gentle wipes.', Teeth:'Teeth brushing for fresh breath.',
    Trim:'Wing and feather trim, careful and calm.', Beak:'Beak filing, gentle hands.', Brush:'Brush-out for soft, tangle-free coat.' };
  const BOOK = { Wash:0, Cut:1, Nails:2, Ears:2, Teeth:3, Trim:3, Beak:3, Brush:2 };
  const TIMG = { Wash:'assets/s08.jpg', Cut:'assets/s09.webp', Nails:'assets/s03.webp', Ears:'assets/s11.jpg', Teeth:'assets/s04.jpg', Trim:'assets/s16.jpg', Beak:'assets/s16.jpg', Brush:'assets/s11.jpg' };
  const TSTICK = { Wash:'Warm<br>wash!', Cut:'Fresh<br>cut!', Nails:'Smooth<br>paws!', Ears:'Clean<br>ears!', Teeth:'Fresh<br>breath!', Trim:'Neat<br>feathers!', Beak:'Gentle<br>beak!', Brush:'Soft<br>coat!' };
  $$('#gcDone button').forEach(b => b.addEventListener('click', () => {
    $$('#gcDone button').forEach(x => x.classList.toggle('active', x === b));
    $('#gcInfo').textContent = b.dataset.t + ' — ' + (INFO[b.dataset.t] || 'Included in this groom.');
    $('#gcBook').href = 'booking.html?service=' + (BOOK[b.dataset.t] ?? 3);
    $('#gcBook').textContent = 'Book with ' + b.dataset.t + ' →';
    const img = $('#gcImg'), card = $('#groomCard');
    img.style.opacity = '0';
    setTimeout(() => { img.src = TIMG[b.dataset.t] || p.img; img.onload = () => img.style.opacity = '1'; setTimeout(() => img.style.opacity = '1', 350); }, 180);
    $('#gcSticker').innerHTML = TSTICK[b.dataset.t] || p.sticker;
    card.classList.remove('card-flip'); void card.offsetWidth; card.classList.add('card-flip');
  }));
}
function pickPet(i) {
  $$('.regular').forEach(b => b.classList.toggle('active', +b.dataset.pet === i));
  $$('.ct').forEach(b => b.classList.toggle('active', +b.dataset.pet === i));
  showPet(i);
  const pets = ['cat', 'medium', 'bird', 'rabbit'];
  $('#gcBook').href = 'booking.html?pet=' + pets[i] + '&service=3';
  $('#gcBook').textContent = 'Book ' + PETS[i].name + ' groom →';
  $('#gcInfo').textContent = PETS[i].name + ' ' + PETS[i].breed + ' — ' + PETS[i].pack + ', ' + PETS[i].every + '. Tap a treatment below.';
}
$$('.regular').forEach(btn => btn.addEventListener('click', () => pickPet(+btn.dataset.pet)));
$$('.ct').forEach(btn => btn.addEventListener('click', () => pickPet(+btn.dataset.pet)));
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

// hero 3D asset tilt toward cursor
const heroSec=document.querySelector('.hero-fluffy'),heroDog=document.querySelector('.fluffy-dog');
if(heroSec&&heroDog&&matchMedia('(hover:hover)').matches){
 heroSec.addEventListener('mousemove',e=>{
  const r=heroSec.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  heroDog.style.transform=`translateY(-10px) perspective(900px) rotateY(${x*7}deg) rotateX(${-y*5}deg) scale(1.015)`;});
 heroSec.addEventListener('mouseleave',()=>heroDog.style.transform='');
}


// success stories slider (auto + arrows + avatars)
(() => {
  const track = $('#storyTrack'), avBox = $('#storyAvatars');
  const cards = $$('.story-card');
  if (!track || !cards.length) return;
  const labels = ['M', 'A', '%', '9', '✓'];
  let i = 0, timer = null;
  const avatars = cards.map((_, n) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = labels[n] || '•';
    b.setAttribute('aria-label', 'Show story ' + (n + 1));
    b.addEventListener('click', () => { show(n); restart(); });
    avBox.appendChild(b); return b;
  });
  function show(n) {
    i = (n + cards.length) % cards.length;
    cards.forEach((c, k) => c.classList.toggle('active', k === i));
    avatars.forEach((a, k) => a.classList.toggle('active', k === i));
    const card = cards[0], gap = 22;
    track.style.transform = `translateX(${(cards.length / 2 - i - 0.5) * (card.offsetWidth + gap)}px)`;
  }
  function restart() { clearInterval(timer); timer = setInterval(() => show(i + 1), 3200); }
  $('#storyPrev').addEventListener('click', () => { show(i - 1); restart(); });
  $('#storyNext').addEventListener('click', () => { show(i + 1); restart(); });
  cards.forEach((c, n) => c.addEventListener('click', () => { show(n); restart(); }));
  track.addEventListener('mouseenter', () => clearInterval(timer));
  track.addEventListener('mouseleave', restart);
  addEventListener('resize', () => show(i));
  show(0); restart();
})();
