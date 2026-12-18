/* Tongo Hill Cottages — interactions. Website by Lendez Studio */
(() => {
  const WA = '639275849570';
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- header state + floating buttons ---------- */
  const header = $('.site-header');
  const fab = $('.fab');
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-scrolled', y > 40);
    fab.classList.toggle('is-visible', y > window.innerHeight * 0.6);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- menu ---------- */
  const toggle = $('.menu-toggle');
  const menu = $('#menu');
  const setMenu = (open) => {
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) $('.menu-panel', menu).focus({ preventScroll: true });
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  $('.menu-backdrop').addEventListener('click', () => setMenu(false));
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && document.body.classList.contains('menu-open')) { setMenu(false); toggle.focus(); } });

  /* ---------- hero video control ---------- */
  const heroVideo = $('.hero-video');
  const heroBtn = $('.hero-play');
  if (reduce) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); heroBtn.setAttribute('aria-pressed', 'true'); heroBtn.setAttribute('aria-label', 'Play background video'); }
  heroBtn.addEventListener('click', () => {
    const paused = heroBtn.getAttribute('aria-pressed') === 'true';
    if (paused) heroVideo.play(); else heroVideo.pause();
    heroBtn.setAttribute('aria-pressed', String(!paused));
    heroBtn.setAttribute('aria-label', paused ? 'Pause background video' : 'Play background video');
  });

  /* ---------- reveal on scroll ---------- */
  const revealIO = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-visible'); revealIO.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
  $$('.reveal, .loc-map').forEach((el) => revealIO.observe(el));

  /* ---------- lazy videos: load + play only while visible ---------- */
  const vidIO = new IntersectionObserver((entries) => {
    entries.forEach(({ target: v, isIntersecting }) => {
      if (isIntersecting) {
        const s = $('source[data-src]', v);
        if (s) { s.src = s.dataset.src; s.removeAttribute('data-src'); v.load(); }
        if (!reduce) v.play().catch(() => {});
      } else if (!v.paused) v.pause();
    });
  }, { rootMargin: '120px 0px', threshold: 0.2 });
  $$('[data-lazy-video]').forEach((v) => vidIO.observe(v));

  /* ---------- carousel ---------- */
  $$('[data-carousel]').forEach((car) => {
    const track = $('.car-track', car);
    const prev = $('.car-prev', car);
    const next = $('.car-next', car);
    const step = () => (track.firstElementChild?.getBoundingClientRect().width || 400);
    const update = () => {
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth > track.scrollWidth - 8;
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));
    track.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  });

  /* ---------- cottage dialog ---------- */
  const COTTAGES = {
    aframe: {
      title: 'Romantic A-Frame',
      units: 'Ravenala & Sampaguita · Sleeps 2',
      desc: 'Our newest and most romantic bungalows, built entirely from natural bamboo. A luxurious king bed sits under the high A-frame roof, and outside there\'s a serene outdoor bathtub and an open-air shower in the tropical greenery. Breakfast is served on your private patio.',
      feats: ['King-size bed with mosquito net', 'Outdoor bathtub & open-air bamboo shower', 'Private patio with seating', 'Desk, mini-bar, fan & free Wi-Fi', 'Free breakfast daily'],
      imgs: [['aframe-1', 'Bamboo A-frame bungalow in the garden'], ['aframe-bed', 'King bed under a mosquito net'], ['aframe-tub', 'Outdoor bathtub in the open-air bathroom']],
    },
    hammock: {
      title: 'Hammock Bungalow',
      units: 'Gumamela · Kawayan · Talisay · Sleeps 2',
      desc: 'A cosy handcrafted bamboo bungalow with a queen bed, your own partly open-air shower and a private terrace with a hammock. It\'s simple, natural and perfect for couples who want peace and privacy in tropical surroundings.',
      feats: ['Queen-size bed', 'Private terrace with hammock', 'Partly open-air bamboo shower', 'Fan-cooled, mini-bar & free Wi-Fi', 'Breakfast served to your terrace'],
      imgs: [['hammock-1', 'Thatched bungalow with hammock terrace'], ['hammock-bed', 'Bed with mosquito net inside the bungalow'], ['hammock-bath', 'Open-air bamboo bathroom with plants']],
    },
    adelfa: {
      title: 'Garden A-Frame',
      units: 'Adelfa · Sleeps 2',
      desc: 'A charming and roomy bamboo A-frame with a queen bed, a cosy veranda with a sofa and a proper work desk inside, ideal for digital nomads or longer stays. There\'s an outdoor shower and space to unwind in total privacy.',
      feats: ['Queen-size bed', 'Work desk & reliable Wi-Fi', 'Veranda with sofa, garden view', 'Outdoor shower', 'Free breakfast daily'],
      imgs: [['adelfa-1', 'Adelfa A-frame cottage'], ['adelfa-desk', 'Desk and window inside Adelfa'], ['adelfa-2', 'Adelfa cottage among the trees']],
    },
    house: {
      title: 'Bamboo House Hideaway',
      units: 'Dako Balay · Sleeps 4',
      desc: 'A spacious two-storey bamboo house for couples, small families or long stays. There\'s a twin bedroom upstairs and a sofa living area downstairs that opens onto a large private garden facing Osmeña Peak. It has a fully equipped kitchen, a dining area, a TV and an indoor hot and cold shower. Two friendly dogs live on the veranda and are part of the experience.',
      feats: ['Up to 4 guests', 'Fully equipped kitchen & dining area', 'TV & indoor hot/cold shower', 'Large private garden with peak views', 'Breakfast delivered daily'],
      imgs: [['house-1', 'Living area of the bamboo house'], ['house-kitchen', 'Fully equipped kitchen'], ['house-dog', 'Guest with one of the resident dogs']],
    },
  };
  const dlg = $('.cottage-dialog');
  const mainImg = $('.cd-main', dlg);
  const thumbs = $('.cd-thumbs', dlg);
  let lastFocus = null;

  const showImg = (name, alt, btn) => {
    mainImg.src = `assets/img/${name}.webp`;
    mainImg.alt = alt;
    $$('button', thumbs).forEach((b) => b.setAttribute('aria-current', String(b === btn)));
  };
  const openCottage = (key) => {
    const c = COTTAGES[key];
    if (!c) return;
    $('.cd-title', dlg).textContent = c.title;
    $('.cd-units', dlg).textContent = c.units;
    $('.cd-desc', dlg).textContent = c.desc;
    $('.cd-feats', dlg).innerHTML = '';
    c.feats.forEach((f) => { const li = document.createElement('li'); li.textContent = f; $('.cd-feats', dlg).append(li); });
    thumbs.innerHTML = '';
    c.imgs.forEach(([name, alt], i) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Show photo ${i + 1}: ${alt}`);
      b.innerHTML = `<img src="assets/img/${name}-sm.webp" alt="">`;
      b.addEventListener('click', () => showImg(name, alt, b));
      thumbs.append(b);
      if (i === 0) showImg(name, alt, b);
    });
    $('.cd-wa', dlg).href = `https://wa.me/${WA}?text=${encodeURIComponent(`Hi Tongo Hill! I'm interested in the ${c.title}. Is it available on my dates?`)}`;
    lastFocus = document.activeElement;
    dlg.showModal();
  };
  $$('[data-cottage]').forEach((el) => el.addEventListener('click', () => openCottage(el.dataset.cottage)));
  $('.cd-close', dlg).addEventListener('click', () => dlg.close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('close', () => lastFocus?.focus());

  /* ---------- enquiry → WhatsApp ---------- */
  const form = $('.enquiry');
  const err = $('.form-error', form);
  const fmt = (d) => (d ? new Date(d + 'T00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }) : '');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(form));
    if (!d.name.trim()) { err.hidden = false; form.name.focus(); return; }
    err.hidden = true;
    const lines = [
      `Hi Tongo Hill! I'm ${d.name.trim()}.`,
      d.arrive || d.depart ? `Dates: ${fmt(d.arrive) || '?'} – ${fmt(d.depart) || '?'}` : 'Dates: flexible',
      `Guests: ${d.guests}`,
      `Cottage: ${d.cottage}`,
      d.message.trim() ? `\n${d.message.trim()}` : '',
    ].filter(Boolean);
    window.open(`https://wa.me/${WA}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener');
  });
  // departure can't be before arrival
  form.arrive.addEventListener('change', () => { form.depart.min = form.arrive.value; });
  form.arrive.min = new Date().toISOString().slice(0, 10);

  /* ---------- year ---------- */
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });

})();
