// Groom&Go motion — Lenis smooth scroll + GSAP/ScrollTrigger, reference-style effects.
// Fail-safe: if a CDN fails, page stays fully visible and native-scrolls.
(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* page-enter wipe */
  const wipe = document.querySelector('.page-wipe');
  if (wipe && window.gsap && !reduced) {
    gsap.to(wipe, { scaleY: 0, transformOrigin: 'top', duration: .7, ease: 'power4.inOut', delay: .05,
      onComplete: () => wipe.remove() });
  } else if (wipe) wipe.remove();

  /* page-exit wipe on internal links */
  if (window.gsap && !reduced) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!/^(index|booking|services)\.html/.test(href) || a.target === '_blank') return;
      if (href.split('#')[0] === location.pathname.split('/').pop()) return;
      e.preventDefault();
      const w = document.createElement('div');
      w.className = 'page-wipe exit';
      w.innerHTML = '<span>groom&amp;go</span>';
      document.body.appendChild(w);
      gsap.fromTo(w, { scaleY: 0, transformOrigin: 'bottom' },
        { scaleY: 1, duration: .55, ease: 'power4.inOut', onComplete: () => location.href = href });
    });
  }

  if (!window.gsap || reduced) {
    document.querySelectorAll('.reveal').forEach(el => el.classList.add('in'));
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  document.documentElement.classList.add('gsap-on');

  /* Lenis smooth scroll (wheel only — touch stays native, no lag on phones) */
  if (window.Lenis) {
    const lenis = new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.getAttribute('href').length < 2) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); lenis.scrollTo(target, { offset: -76, duration: 1.2 }); }
    });
  }

  const E = 'power3.out';
  const batch = (sel, vars, triggerSel) => {
    document.querySelectorAll(sel).forEach(el => {
      gsap.from(el, { ...vars, scrollTrigger: { trigger: triggerSel ? el.closest(triggerSel) || el : el, start: 'top 86%' } });
    });
  };

  /* generic reveals — only blocks not already animated below (double from() tweens cancel out) */
  document.querySelectorAll('.reveal').forEach(el => el.classList.remove('reveal'));
  batch('.card-copy, .fresh-head, .shelf, .fridge, .rules-side, .visit-copy, .visit-map, .van-copy, .note, .shelf-foot',
    { y: 44, opacity: 0, duration: .9, ease: E });

  /* hero entrance */
  const tl = gsap.timeline({ defaults: { ease: E } });
  if (!document.querySelector('.ht-line')) {
    tl.from('.nav', { y: -70, opacity: 0, duration: .6 })
      .from('.book-hand', { opacity: 0, scale: .6, rotate: -12, duration: .55, ease: 'back.out(2)' }, '-=.3')
      .from('.book-title', { y: 70, opacity: 0, rotate: 1.5, duration: .9 }, '-=.35')
      .from('.book-hero .hero-sub', { y: 28, opacity: 0, duration: .7 }, '-=.5')
      .from('.book-chips .chip', { y: 24, opacity: 0, duration: .6, stagger: .07 }, '-=.45');
  } else {
  tl.from('.nav', { y: -70, opacity: 0, duration: .6 }, 0)
    .from('.ht-line', { y: 90, opacity: 0, rotate: 2, duration: .85, stagger: .12 }, .08)
    .from('.ht-face', { scale: 0, rotate: -30, duration: .7, ease: 'back.out(1.8)', stagger: .12 }, .38)
    .from('.hand-note', { opacity: 0, scale: .6, rotate: -14, duration: .55, ease: 'back.out(2)', stagger: .13 }, .62)
    .from('.hero-sub', { y: 30, opacity: 0, duration: .7 }, .72)
    .from('.hero-cta', { y: 26, opacity: 0, duration: .65 }, .86)
    .from('.hcard', { y: 120, opacity: 0, duration: .85, stagger: .09 }, .98)
    .from('.hcard-pet', { y: 60, opacity: 0, duration: .7, stagger: .09 }, 1.18);
  }

  /* bubbles drift + parallax */
  document.querySelectorAll('.bubble').forEach((b, i) => {
    gsap.to(b, { y: -16 - (i % 4) * 7, x: (i % 2 ? 8 : -8), duration: 2.6 + (i % 5) * .5,
      ease: 'sine.inOut', yoyo: true, repeat: -1 });
  });
  /* paws parallax scrub */
  document.querySelectorAll('.paw:not(.giant-paw)').forEach(p => {
    gsap.to(p, { y: -70, rotate: '+=10', ease: 'none',
      scrollTrigger: { trigger: p.parentElement, start: 'top bottom', end: 'bottom top', scrub: 1 } });
  });

  /* headings + subs */
  batch('.h2:not(.paper-title)', { y: 60, opacity: 0, rotate: 1, duration: .95, ease: E });
  batch('.sub', { y: 30, opacity: 0, duration: .85, ease: E });

  /* price rail draws, tags swing in like hanging cards */
  if (document.querySelector('.rail')) {
    gsap.from('.rail', { scaleX: 0, transformOrigin: 'left', duration: 1.1, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.rail', start: 'top 85%' } });
    gsap.from('.size', { y: 44, opacity: 0, scale: .8, duration: .7, ease: 'back.out(1.6)', stagger: .1,
      scrollTrigger: { trigger: '.size-picker', start: 'top 85%' } });
    document.querySelectorAll('.tag').forEach((t, i) => {
      gsap.from(t, { rotation: i % 2 ? 14 : -14, y: -30, opacity: 0, transformOrigin: '50% -64px',
        duration: 1.15, ease: 'elastic.out(1,.55)', delay: i * .07,
        scrollTrigger: { trigger: '.tags', start: 'top 82%' } });
    });
  }

  /* groom card + sticker */
  if (document.querySelector('.groom-card')) {
    gsap.from('.groom-card-wrap', { x: 90, opacity: 0, rotate: 3, duration: 1.05, ease: E,
      scrollTrigger: { trigger: '.card-grid', start: 'top 78%' } });
    gsap.from('.sticker', { scale: 0, rotate: -40, duration: .8, ease: 'back.out(2.2)', delay: .35,
      scrollTrigger: { trigger: '.card-grid', start: 'top 78%' } });
    gsap.from('.regular', { y: 40, opacity: 0, duration: .65, ease: 'back.out(1.6)', stagger: .09,
      scrollTrigger: { trigger: '.regulars', start: 'top 90%' } });
  }

  /* timeline progress scrub + steps */
  if (document.querySelector('.tl-bar')) {
    gsap.from('.tl-bar', { scaleX: 0, transformOrigin: 'left', ease: 'none',
      scrollTrigger: { trigger: '.timeline', start: 'top 80%', end: 'top 35%', scrub: 1 } });
    gsap.from('.tl-steps li', { y: 50, opacity: 0, duration: .8, ease: E, stagger: .13,
      scrollTrigger: { trigger: '.tl-steps', start: 'top 88%' } });
  }

  /* rules paper + polaroid */
  if (document.querySelector('.paper')) {
    gsap.from('.paper', { y: 90, opacity: 0, rotate: -4, duration: 1.05, ease: E,
      scrollTrigger: { trigger: '.rules-grid', start: 'top 80%' } });
    gsap.from('.rules li', { x: -40, opacity: 0, duration: .65, ease: E, stagger: .1,
      scrollTrigger: { trigger: '.rules', start: 'top 85%' } });
    gsap.to('.polaroid', { y: -46, rotate: 0, ease: 'none',
      scrollTrigger: { trigger: '.rules-grid', start: 'top bottom', end: 'bottom top', scrub: 1 } });
  }

  /* van section */
  if (document.querySelector('.van')) {
    gsap.from('.van-photo > img:first-child', { clipPath: 'inset(0 0 0 100%)', duration: 1.25, ease: 'power3.inOut',
      scrollTrigger: { trigger: '.van', start: 'top 72%' } });
    gsap.from('.van-circle', { scale: 0, rotate: -30, duration: .85, ease: 'back.out(1.8)', delay: .4,
      scrollTrigger: { trigger: '.van', start: 'top 72%' } });
    gsap.from('.strip-cell', { y: 60, opacity: 0, duration: .8, ease: E, stagger: .13,
      scrollTrigger: { trigger: '.van-strip', start: 'top 90%' } });
  }

  /* fresh carousel cards, shelf, fridge notes */
  batch('.fresh-card', { x: 90, opacity: 0, rotate: 3, duration: .85, ease: E }, '.fresh-row');
  batch('.product', { y: 70, opacity: 0, duration: .8, ease: E }, '.shelf');
  document.querySelectorAll('.note-card, .fridge-photo').forEach((n, i) => {
    gsap.from(n, { y: 70, opacity: 0, rotation: i % 2 ? 7 : -7, duration: .85, ease: 'back.out(1.4)', delay: (i % 3) * .1,
      scrollTrigger: { trigger: '.fridge', start: 'top 80%' } });
  });

  /* visit tag swing + hours drop */
  if (document.querySelector('.visit-tag')) {
    gsap.from('.visit-tag', { rotation: -12, y: -40, opacity: 0, transformOrigin: '50% -30px',
      duration: 1.2, ease: 'elastic.out(1,.5)',
      scrollTrigger: { trigger: '.visit-grid', start: 'top 78%' } });
    gsap.from('.hours-card', { y: -90, opacity: 0, rotate: 7, duration: 1, ease: 'bounce.out', delay: .25,
      scrollTrigger: { trigger: '.visit-grid', start: 'top 78%' } });
  }

  /* footer giant scrub + pets rise */
  if (document.querySelector('.footer-giant')) {
    gsap.from('.footer-giant span', { xPercent: 14, ease: 'none',
      scrollTrigger: { trigger: '.footer', start: 'top bottom', end: 'bottom bottom', scrub: 1 } });
    gsap.from('.footer-pet', { y: 130, duration: 1, ease: E, stagger: .15,
      scrollTrigger: { trigger: '.footer', start: 'top 82%' } });
  }

  /* booking / services steps + cards */
  batch('.step, .svc-card, .faq-item', { y: 60, opacity: 0, duration: .85, ease: E });
  batch('.pet-type, .package, .day, .slot', { y: 26, opacity: 0, scale: .94, duration: .55, ease: 'back.out(1.5)' });
  if (document.querySelector('.summary')) {
    gsap.from('.summary', { x: 80, opacity: 0, rotate: 4, duration: 1, ease: E, delay: .25 });
  }

  /* hero pets gentle parallax on mouse (desktop only) */
  if (matchMedia('(pointer:fine)').matches && document.querySelector('.hero')) {
    const hero = document.querySelector('.hero');
    hero.addEventListener('mousemove', e => {
      const dx = (e.clientX / innerWidth - .5), dy = (e.clientY / innerHeight - .5);
      gsap.to('.hcard-pet', { x: dx * -14, duration: .7, ease: 'power2.out', overwrite: 'auto' });
      gsap.to('.ht-face', { x: dx * 10, y: dy * 8, duration: .7, ease: 'power2.out', overwrite: 'auto' });
    });
  }

  /* fluffy hero entrance + parallax */
  if (document.querySelector('.hero-fluffy')) {
    const ht = gsap.timeline({ defaults: { ease: E } });
    ht.from('.hero-fluffy h1', { y: 80, opacity: 0, rotate: 1.5, duration: .95 }, .1)
      .from('.hero-fluffy .hero-sub', { y: 34, opacity: 0, duration: .75 }, .35)
      .from('.fluffy-book, .fluffy-stat', { y: 30, opacity: 0, scale: .92, duration: .65, stagger: .12, ease: 'back.out(1.7)' }, .5)
      .from('.fluffy-dog', { y: 130, opacity: 0, scale: .94, duration: 1.15 }, .3)
      .from('.fluffy-card', { x: 90, opacity: 0, rotate: 4, duration: .9 }, .65)
      .from('.fluffy-word', { yPercent: 55, opacity: 0, duration: 1.05 }, .55)
      .from('.fluffy-label, .fluffy-corner', { opacity: 0, y: 18, duration: .6, stagger: .1 }, .9);
    gsap.to('.fluffy-word', { xPercent: -4, ease: 'none',
      scrollTrigger: { trigger: '.hero-fluffy', start: 'top top', end: 'bottom top', scrub: 1 } });
    gsap.to('.fluffy-card', { y: -46, ease: 'none',
      scrollTrigger: { trigger: '.hero-fluffy', start: 'top top', end: 'bottom top', scrub: 1 } });
  }

  /* before/after, stories, areas, faq */
  batch('.ba-wrap', { scale: .94, opacity: 0, duration: 1, ease: E });
  if (document.querySelector('.stories')) {
    gsap.from('.stories', { y: 90, opacity: 0, scale: .97, duration: 1.05, ease: E,
      scrollTrigger: { trigger: '.stories', start: 'top 82%' } });
    gsap.from('.stories-avatars button', { scale: 0, opacity: 0, duration: .6, ease: 'back.out(2)', stagger: .08,
      scrollTrigger: { trigger: '.stories', start: 'top 70%' } });
  }
  batch('.area-chip, .faq-item', { y: 24, opacity: 0, duration: .55, ease: 'back.out(1.5)' });
  batch('.cal-day', { scale: .7, opacity: 0, duration: .4, ease: 'back.out(1.8)' });

  /* buttons press feedback */
  document.querySelectorAll('.btn').forEach(b => {
    b.addEventListener('mouseenter', () => gsap.to(b, { scale: 1.04, duration: .25, ease: 'power2.out' }));
    b.addEventListener('mouseleave', () => gsap.to(b, { scale: 1, duration: .3, ease: 'power2.out' }));
  });
})();
