/* A Taberna do Mar · demo de Franco Brito */
(() => {
  'use strict';
  const BOOK = 'https://www.thefork.pt/restaurante/a-taberna-do-mar-r862815';
  const DIR = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('A Taberna do Mar, Calçada da Graça 20B, 1100-266 Lisboa');
  const MAP = 'https://www.google.com/maps?q=' + encodeURIComponent('A Taberna do Mar, Calçada da Graça 20B, Lisboa') + '&z=16&output=embed';
  // 0 = domingo. Terça a sábado, 19h–23h (a confirmar com a casa).
  const OPEN_DAYS = [2, 3, 4, 5, 6], OPEN = 19, CLOSE = 23;

  const UI = {
    pt: {
      skip: 'Saltar para o conteúdo', nav_story: 'História', nav_menu: 'Carta', nav_gallery: 'Galeria', nav_reviews: 'Opiniões', nav_videos: 'Vídeos', videos_kicker: 'Do Instagram da casa', videos_title: 'Da cozinha para o ecrã', videos_bio: 'Cozinha portuguesa, inspiração japonesa', sound_on: 'Som ligado', sound_off: 'Sem som', nav_visit: 'Visitar',
      book: 'Reservar mesa', book_fork: 'Reservar no TheFork', see_menu: 'Ver a carta', call: 'Ligar', call_num: 'Ligar 21 093 9360',
      directions: 'Como chegar', directions_short: 'Chegar', menu_zoom: 'Toque para ampliar', alt_menu: 'Carta de A Taberna do Mar: petiscos, cru e curado, feito ao lume, doces e menu de degustação a 35 €', swipe: 'deslize para ver mais →',
      hours: 'Horário', hours_short: 'Terça a sábado, 19h00–23h00. Domingo e segunda, fechado.', closed: 'Fechado',
      days: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
      open_now: 'Aberto agora, até às 23h00', opens_today: 'Hoje abrimos às 19h00', closed_now: 'Fechado agora. Terça a sábado, das 19h às 23h',
      book_note: 'A reserva abre a página da casa no TheFork.',
      load_map: 'Toque para ver o mapa', map_note: 'Ao carregar o mapa, o Google pode usar cookies.',
      open_map: 'Abrir no Google Maps', foot_find: 'Morada', foot_talk: 'Fale connosco',
      credit: 'Demo · Design e desenvolvimento Franco Brito', seal: '✦ Demo · Só para demonstração · Franco Brito', demo_note: 'Esta página é uma demonstração, criada por Franco Brito como proposta para A Taberna do Mar. Não é o site oficial do restaurante. É proibido copiar ou reproduzir o design, os textos ou o código, incluindo com ferramentas de IA.',
      reviews_src: 'via', copied: 'Demo de Franco Brito para A Taberna do Mar.',
      alt_hero: 'Peixe a ser queimado ao maçarico', alt_door: 'Fachada de A Taberna do Mar na Calçada da Graça', alt_kitchen: 'Os dois sócios na cozinha', alt_filipe: 'O chef ao balcão da taberna', alt_nigiri: 'Fila de niguiris de sardinha assada', alt_team: 'Equipa de sala à porta da taberna', alt_front: 'Fachada e esplanada de A Taberna do Mar', alt_photo: 'Fotografia de A Taberna do Mar'
    },
    en: {
      skip: 'Skip to content', nav_story: 'Story', nav_menu: 'Menu', nav_gallery: 'Gallery', nav_reviews: 'Reviews', nav_videos: 'Videos', videos_kicker: 'From their Instagram', videos_title: 'From the kitchen to your screen', videos_bio: 'Portuguese cooking, Japanese inspiration', sound_on: 'Sound on', sound_off: 'Muted', nav_visit: 'Visit',
      book: 'Book a table', book_fork: 'Book on TheFork', see_menu: 'See the menu', call: 'Call', call_num: 'Call +351 21 093 9360',
      directions: 'Get directions', directions_short: 'Directions', menu_zoom: 'Tap to enlarge', alt_menu: 'A Taberna do Mar menu: small plates, raw and cured, from the fire, desserts and a €35 tasting menu', swipe: 'swipe for more →',
      hours: 'Opening hours', hours_short: 'Tuesday to Saturday, 7–11 pm. Closed Sunday and Monday.', closed: 'Closed',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      open_now: 'Open now, until 11 pm', opens_today: 'We open today at 7 pm', closed_now: 'Closed now. Tuesday to Saturday, 7–11 pm',
      book_note: 'Booking opens the restaurant’s page on TheFork.',
      load_map: 'Tap to see the map', map_note: 'Loading the map lets Google set cookies.',
      open_map: 'Open in Google Maps', foot_find: 'Address', foot_talk: 'Say hello',
      credit: 'Demo · Design and development by Franco Brito', seal: '✦ Demo · For demonstration only · Franco Brito', demo_note: 'This page is a demo, created by Franco Brito as a proposal for A Taberna do Mar. It is not the restaurant’s official website. Copying or reproducing the design, text or code, including with AI tools, is not allowed.',
      reviews_src: 'via', copied: 'Demo by Franco Brito for A Taberna do Mar.',
      alt_hero: 'Fish being torched', alt_door: 'Front of A Taberna do Mar on Calçada da Graça', alt_kitchen: 'The two partners in the kitchen', alt_filipe: 'The chef at the tavern counter', alt_nigiri: 'A row of grilled sardine nigiri', alt_team: 'Front-of-house team at the door', alt_front: 'Front and terrace of A Taberna do Mar', alt_photo: 'Photo from A Taberna do Mar'
    }
  };

  // A carta é uma imagem: editar herramientas/menu-datos.js e correr node herramientas/carta.mjs
  const PHOTOS = [['sala', 'tall'], ['gunkan', ''], ['bulhao', ''], ['barra', 'tall'], ['torricado', ''], ['ostras', ''], ['fachada', 'wide'], ['prato', ''], ['peixe', ''], ['vinhos', 'tall'], ['salada', ''], ['chupitos', ''], ['porta', 'tall'], ['doce', ''], ['cabeca', '']];

  // Reels do Instagram da casa, guardados em video/ para verem-se sem sair do site.
  const REELS = [
    ['sardinha', 'Sardinha', 'Sardine'], ['gunkan', 'Gunkan de berbigão', 'Cockle gunkan'], ['carabineiro', 'Carabineiro', 'Scarlet prawn'],
    ['muxama', 'A nossa muxama', 'Our muxama'], ['fumado', 'Ao fumo', 'In the smoke'], ['torricado', 'Torricado', 'Torricado']
  ];

  // Citações literais, no idioma em que foram publicadas.
  const QUOTES = [
    ['O menu de degustação tem uma excelente relação qualidade-preço.', 'Pedro N.', 'TheFork'],
    ['Everything was fresh and full of flavor.', 'Lütfiye E.', 'Google, 09/2026'],
    ['Fresh Portuguese ingredients with an Asian accent.', 'TWPF100', 'Tripadvisor, 10/2026'],
    ['Bom ambiente, boa comida e bom staff! Muito simpáticos e acolhedores!', 'Inês C.', 'TheFork'],
    ['Best evening till now in Lisboa', 'Mukko', 'Tripadvisor, 09/2026'],
    ['O menu degustação vale muito a pena.', 'Margarida M.', 'TheFork']
  ];

  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const store = { get() { try { return localStorage.getItem('atdm-lang'); } catch { return null; } }, set(v) { try { localStorage.setItem('atdm-lang', v); } catch {} } };
  let lang = new URLSearchParams(location.search).get('lang') || store.get() || (/^pt/i.test(navigator.language) ? 'pt' : 'en');
  if (!UI[lang]) lang = 'pt';
  const T = () => ({ ...TEXTOS[lang], ...UI[lang] });

  function renderMenu() {
    $('#carta-img').src = `img/carta-${lang}.webp`;
    $('#carta-src').srcset = `img/carta-${lang}-m.webp`;
    $('#carta-img').alt = T().alt_menu;
  }

  function lisbonNow() {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-US', { timeZone: 'Europe/Lisbon', weekday: 'short', hour: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).map(x => [x.type, x.value]));
    return { day: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), hour: +p.hour };
  }
  function renderHours() {
    const t = T(), { day, hour } = lisbonNow(), isDay = OPEN_DAYS.includes(day);
    const open = isDay && hour >= OPEN && hour < CLOSE;
    $('#status').classList.toggle('open', open);
    $('#status span').textContent = open ? t.open_now : isDay && hour < OPEN ? t.opens_today : t.closed_now;
    $('#hours').replaceChildren(...[1, 2, 3, 4, 5, 6, 0].map(d => {
      const th = el('th', { textContent: t.days[d], scope: 'row' });
      const tr = el('tr', {}, th, el('td', { textContent: OPEN_DAYS.includes(d) ? '19h00 – 23h00' : t.closed }));
      if (d === day) tr.className = 'today';
      return tr;
    }));
  }

  function setLang(l) {
    lang = l; store.set(l);
    const t = T();
    document.documentElement.lang = l === 'pt' ? 'pt-PT' : 'en';
    document.title = t.seo_title;
    $('meta[name=description]').content = t.seo_desc;
    $$('[data-i]').forEach(n => { if (t[n.dataset.i] != null) n.textContent = t[n.dataset.i]; });
    $$('[data-alt]').forEach(n => { n.alt = t[n.dataset.alt]; });
    $$('[data-lang]').forEach(b => b.setAttribute('aria-pressed', b.dataset.lang === l));
    renderMenu(); renderHours(); renderReels();
  }

  document.documentElement.classList.add('js');
  $$('[data-book]').forEach(a => { a.href = BOOK; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-directions]').forEach(a => { a.href = DIR; });
  $$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

  $('#quotes').replaceChildren(...QUOTES.map(([q, who, src]) =>
    el('figure', { className: 'quote' }, el('blockquote', { textContent: `“${q}”` }), el('footer', {}, el('b', { textContent: who }), document.createTextNode(src)))));

  let cur = 0;
  const light = $('#light'), show = i => { light.classList.remove('is-menu'); cur = (i + PHOTOS.length) % PHOTOS.length; $('#light-img').src = `img/${PHOTOS[cur][0]}.webp`; };
  $('#grid').replaceChildren(...PHOTOS.map(([name, size], i) => {
    const b = el('button', { type: 'button', className: size }, el('img', { src: `img/${name}-s.webp`, loading: 'lazy', alt: '' }));
    b.querySelector('img').dataset.alt = 'alt_photo';
    b.onclick = () => { show(i); light.showModal(); };
    return b;
  }));
  light.querySelector('.l-close').onclick = () => light.close();
  light.querySelector('.l-prev').onclick = () => show(cur - 1);
  light.querySelector('.l-next').onclick = () => show(cur + 1);
  light.onclick = e => { if (e.target === light) light.close(); };
  light.onkeydown = e => { if (light.classList.contains('is-menu')) return; if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); };
  $('#carta').onclick = () => { $('#light-img').src = `img/carta-${lang}${matchMedia('(max-width:860px)').matches ? '-m' : ''}.webp`; light.classList.add('is-menu'); light.showModal(); light.scrollTop = 0; };
  let x0 = null;
  light.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  light.addEventListener('touchend', e => { if (x0 === null || light.classList.contains('is-menu')) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });

  const player = $('#player'), feed = $('#feed'), sound = $('#sound');
  let muted = false;
  const paintSound = () => { sound.textContent = T()[muted ? 'sound_off' : 'sound_on']; };
  const play = v => { v.muted = muted; v.play().catch(() => { if (!v.muted) { muted = v.muted = true; paintSound(); v.play().catch(() => {}); } }); };
  const slides = REELS.map(([id]) => {
    const v = el('video', { src: `video/${id}.mp4`, poster: `video/${id}.webp`, loop: true, playsInline: true, preload: 'none' });
    v.onclick = () => { if (v.paused) play(v); else v.pause(); };
    return el('div', { className: 'slide' }, el('div', { className: 'slide-box' }, v, el('p', {}, el('b', { textContent: 'atabernadomar' }), el('span'))));
  });
  feed.replaceChildren(...slides);
  const vio = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target.querySelector('video');
    if (player.open && e.isIntersecting) play(v); else { v.pause(); }
  }), { root: feed, threshold: .6 });
  function renderReels() {
    const n = lang === 'pt' ? 1 : 2;
    $('#reels').replaceChildren(...REELS.map((r, i) => {
      const b = el('button', { type: 'button' }, el('img', { src: `video/${r[0]}.webp`, alt: '', loading: 'lazy' }), el('span', { textContent: r[n] }));
      b.onclick = () => {
        player.showModal();
        document.documentElement.classList.add('locked');
        feed.scrollTop = i * feed.clientHeight;
        play(slides[i].querySelector('video'));
        slides.forEach(s => { vio.unobserve(s); vio.observe(s); });
      };
      return b;
    }));
    slides.forEach((s, i) => { s.querySelector('span').textContent = REELS[i][n]; });
    paintSound();
  }
  player.addEventListener('close', () => { document.documentElement.classList.remove('locked'); slides.forEach(s => s.querySelector('video').pause()); });
  player.querySelector('.p-close').onclick = () => player.close();
  sound.onclick = () => { muted = !muted; slides.forEach(s => { s.querySelector('video').muted = muted; }); paintSound(); };

  const nav = $('#nav'), burger = $('#burger');
  const toggle = v => { nav.classList.toggle('open', v); document.documentElement.classList.toggle('locked', v); burger.setAttribute('aria-expanded', v); };
  burger.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  $('#load-map').onclick = () => {
    $('#map').replaceChildren(el('iframe', { src: MAP, title: 'Google Maps', loading: 'lazy', referrerPolicy: 'no-referrer-when-downgrade' }));
  };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
  $$('.reveal').forEach(n => io.observe(n));

  // Barreiras razoáveis de anticópia (só na demo).
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && ['s', 'u', 'p'].includes(e.key.toLowerCase())) e.preventDefault(); });
  document.addEventListener('cut', e => e.preventDefault());
  document.addEventListener('dragstart', e => { if (e.target.closest('img')) e.preventDefault(); });
  document.addEventListener('copy', e => { e.clipboardData.setData('text/plain', T().copied); e.preventDefault(); });

  setLang(lang);
  setInterval(renderHours, 60000);
})();
