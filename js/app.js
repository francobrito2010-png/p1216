/* A Taberna do Mar · demo de Franco Brito */
(() => {
  'use strict';
  const BOOK = 'https://widget.thefork.com/pt-PT/e575358c-c146-4eec-8c10-33f77fd06b66/homepage/28b0850c-1297-4343-8354-6991f4397ba0';
  const DIR = 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent('A Taberna do Mar, Calçada da Graça 20B, 1100-266 Lisboa');
  const MAP = 'https://www.google.com/maps?q=' + encodeURIComponent('A Taberna do Mar, Calçada da Graça 20B, Lisboa') + '&z=16&output=embed';
  // 0 = domingo. Terça a sábado, 19h–23h (a confirmar com a casa).
  const OPEN_DAYS = [2, 3, 4, 5, 6], OPEN = 19, CLOSE = 23;

  const UI = {
    pt: {
      skip: 'Saltar para o conteúdo', nav_story: 'História', nav_menu: 'Carta', nav_gallery: 'Galeria', nav_reviews: 'Opiniões', nav_visit: 'Visitar',
      book: 'Reservar mesa', book_fork: 'Reservar no TheFork', see_menu: 'Ver a carta', call: 'Ligar', call_num: 'Ligar 21 093 9360',
      directions: 'Como chegar', directions_short: 'Chegar', per_person: 'por pessoa', swipe: 'deslize para ver mais →',
      hours: 'Horário', hours_short: 'Terça a sábado, 19h00–23h00. Domingo e segunda, fechado.', closed: 'Fechado',
      days: ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'],
      open_now: 'Aberto agora, até às 23h00', opens_today: 'Hoje abrimos às 19h00', closed_now: 'Fechado agora. Terça a sábado, das 19h às 23h',
      book_note: 'A reserva abre o calendário oficial da casa no TheFork.',
      load_map: 'Ver no mapa', map_note: 'Ao carregar o mapa, o Google pode usar cookies.',
      open_map: 'Abrir no Google Maps', foot_find: 'Morada', foot_talk: 'Fale connosco',
      credit: 'Demo · Design e desenvolvimento Franco Brito',
      reviews_src: 'via', copied: 'Demo de Franco Brito para A Taberna do Mar.',
      alt_hero: 'Peixe a ser queimado ao maçarico', alt_door: 'Fachada de A Taberna do Mar na Calçada da Graça', alt_kitchen: 'Os dois sócios na cozinha', alt_filipe: 'O chef ao balcão da taberna', alt_nigiri: 'Fila de niguiris de sardinha assada', alt_team: 'Equipa de sala à porta da taberna', alt_front: 'Fachada e esplanada de A Taberna do Mar', alt_photo: 'Fotografia de A Taberna do Mar'
    },
    en: {
      skip: 'Skip to content', nav_story: 'Story', nav_menu: 'Menu', nav_gallery: 'Gallery', nav_reviews: 'Reviews', nav_visit: 'Visit',
      book: 'Book a table', book_fork: 'Book on TheFork', see_menu: 'See the menu', call: 'Call', call_num: 'Call +351 21 093 9360',
      directions: 'Get directions', directions_short: 'Directions', per_person: 'per person', swipe: 'swipe for more →',
      hours: 'Opening hours', hours_short: 'Tuesday to Saturday, 7–11 pm. Closed Sunday and Monday.', closed: 'Closed',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      open_now: 'Open now, until 11 pm', opens_today: 'We open today at 7 pm', closed_now: 'Closed now. Tuesday to Saturday, 7–11 pm',
      book_note: 'Booking opens the house’s official calendar on TheFork.',
      load_map: 'Show map', map_note: 'Loading the map lets Google set cookies.',
      open_map: 'Open in Google Maps', foot_find: 'Address', foot_talk: 'Say hello',
      credit: 'Demo · Design and development by Franco Brito',
      reviews_src: 'via', copied: 'Demo by Franco Brito for A Taberna do Mar.',
      alt_hero: 'Fish being torched', alt_door: 'Front of A Taberna do Mar on Calçada da Graça', alt_kitchen: 'The two partners in the kitchen', alt_filipe: 'The chef at the tavern counter', alt_nigiri: 'A row of grilled sardine nigiri', alt_team: 'Front-of-house team at the door', alt_front: 'Front and terrace of A Taberna do Mar', alt_photo: 'Photo from A Taberna do Mar'
    }
  };

  // Preços: atabernadomar.pt/menu (16/12/2026). Cru & Curado: carta no destaque "MENU" do Instagram da casa (2026), sem preços.
  const MENU = [
    { pt: 'Petiscos', en: 'Small plates', img: 'muxama', items: [
      ['Ostra, ananás, miso, coentros (2 uni.)', 'Oyster, pineapple, miso, coriander (2 pcs)', '7€'],
      ['Tremoço, beterraba, hortelã', 'Lupini beans, beetroot, mint', '8€'],
      ['“Gyoza”, bacalhau, barriga de porco, couve (2 uni.)', 'Cod and pork belly “gyoza”, cabbage (2 pcs)', '8€'],
      ['Torricado', 'Torricado, Portuguese charred toast', '8€'],
      ['Tomate, atum picante dos Açores, algas', 'Tomato, spicy Azorean tuna, seaweed', '10€'],
      ['“Dumpling” de língua de vaca, alga e cogumelos (2 uni.)', 'Ox tongue “dumpling”, seaweed, mushrooms (2 pcs)', '8€'],
      ['“A nossa muxama”, atum seco curado em azeite', '“Our muxama”, home-dried tuna cured in olive oil', '10€']] },
    { pt: 'Cru & Curado', en: 'Raw & Cured', img: 'niguiris', unpriced: true, items: [
      ['Niguiri de sardinha assada (2 uni.)', 'Grilled sardine nigiri (2 pcs)', '', true],
      ['Sashimi de peixe do dia fumado (6 uni.)', 'Fish of the day smoked sashimi (6 pcs)', ''],
      ['Ceviche de peixe do dia, citrinos, mizuna', 'Fish of the day ceviche, citrus, mizuna', ''],
      ['Gunkan de peixe do dia, berbigão à Bulhão (2 uni.)', 'Fish of the day gunkan, cockles Bulhão style (2 pcs)', ''],
      ['Gunkan cabeça de carabineiro, pickle de abóbora (2 uni.)', 'Scarlet prawn head gunkan, pickled squash (2 pcs)', ''],
      ['Bonito, laranja, batata frita', 'Bonito tartare, orange, chips', ''],
      ['Seleção de peixes curados, salada de algas', 'Selection of dry-aged fish, seaweed salad', '']] },
    { pt: 'Feito ao lume', en: 'From the fire', img: 'macarico', items: [
      ['“A nossa cabidela”, caras de bacalhau / língua de vaca', '“Our cabidela”, cod cheeks / ox tongue', '14€'],
      ['Sopa de peixe, croutons, coentros', 'Fish soup, croutons, coriander', '8€'],
      ['Xerém cremoso, choco, berbigão e algas', 'Creamy Algarve cornmeal, cuttlefish, cockles, seaweed', '14€'],
      ['Prego de atum, manteiga de soja tostada', 'Tuna “prego” sandwich, toasted soy butter', '15€'],
      ['Arroz no forno de robalo maturado', 'Oven rice with aged sea bass', '16€']] },
    { pt: 'Doces', en: 'Desserts', img: 'mesa', items: [
      ['Leite creme de funcho do mar', 'Sea fennel crème brûlée', '6€'],
      ['“The pijaminha”', '“The pijaminha”', '12€'],
      ['Brownie de alfarroba e miso, sorvete de tangerina, amêndoa', 'Carob and miso brownie, tangerine sorbet, almond', '7€'],
      ['Pudim de pão, amoras, gelado de nata, gema curada', 'Bread pudding, blackberries, cream ice cream, cured yolk', '6€'],
      ['Abade de Santo António', 'Abade de Santo António', '6€']] }
  ];
  const NOTES = {
    pt: { priced: 'Preços da carta oficial da casa em dezembro de 2026. O peixe muda consoante o que o mar nos dá. Informe-nos de qualquer alergia.', unpriced: 'Pratos da carta da casa em 2026. Preço à mesa: o peixe muda consoante o que o mar nos dá.', sig: 'da casa' },
    en: { priced: 'Prices from the official menu, December 2026. The fish changes with what the sea gives us. Please tell us about any allergies.', unpriced: 'Dishes from the house menu, 2026. Ask for today’s price: the fish changes with what the sea gives us.', sig: 'signature' }
  };

  const PHOTOS = [['sala', 'tall'], ['gunkan', ''], ['bulhao', ''], ['barra', 'tall'], ['torricado', ''], ['ostras', ''], ['fachada', 'wide'], ['prato', ''], ['peixe', ''], ['vinhos', 'tall'], ['salada', ''], ['chupitos', ''], ['porta', 'tall'], ['doce', ''], ['cabeca', '']];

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
  let tab = 0;
  const T = () => ({ ...TEXTOS[lang], ...UI[lang] });

  function renderMenu() {
    const cat = MENU[tab], n = NOTES[lang];
    $('#tabs').replaceChildren(...MENU.map((c, i) => {
      const b = el('button', { type: 'button', textContent: c[lang], role: 'tab' });
      b.setAttribute('aria-selected', i === tab);
      b.onclick = () => { tab = i; renderMenu(); };
      return b;
    }));
    $('#carta-title').textContent = cat[lang];
    $('#carta-img').src = `img/${cat.img}.webp`;
    $('#dishes').replaceChildren(...cat.items.map(([pt, en, price, sig]) => {
      const name = el('b', { textContent: lang === 'pt' ? pt : en });
      if (sig) name.append(el('i', { className: 'tag', textContent: n.sig }));
      const li = el('li', {}, name);
      if (price) li.append(el('span', { textContent: price }));
      li.append(el('small', { textContent: lang === 'pt' ? en : pt, lang: lang === 'pt' ? 'en' : 'pt' }));
      return li;
    }));
    $('#carta-note').textContent = cat.unpriced ? n.unpriced : n.priced;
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
    renderMenu(); renderHours();
  }

  document.documentElement.classList.add('js');
  $$('[data-book]').forEach(a => { a.href = BOOK; a.target = '_blank'; a.rel = 'noopener'; });
  $$('[data-directions]').forEach(a => { a.href = DIR; });
  $$('[data-lang]').forEach(b => b.onclick = () => setLang(b.dataset.lang));

  $('#quotes').replaceChildren(...QUOTES.map(([q, who, src]) =>
    el('figure', { className: 'quote' }, el('blockquote', { textContent: `“${q}”` }), el('footer', {}, el('b', { textContent: who }), document.createTextNode(src)))));

  let cur = 0;
  const light = $('#light'), show = i => { cur = (i + PHOTOS.length) % PHOTOS.length; $('#light-img').src = `img/${PHOTOS[cur][0]}.webp`; };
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
  light.onkeydown = e => { if (e.key === 'ArrowLeft') show(cur - 1); if (e.key === 'ArrowRight') show(cur + 1); };
  let x0 = null;
  light.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  light.addEventListener('touchend', e => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1)); x0 = null; }, { passive: true });

  const nav = $('#nav'), burger = $('#burger');
  const toggle = v => { nav.classList.toggle('open', v); burger.setAttribute('aria-expanded', v); };
  burger.onclick = () => toggle(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) toggle(false); };
  document.addEventListener('keydown', e => { if (e.key === 'Escape') toggle(false); });

  $('#load-map').onclick = () => {
    $('#map').replaceChildren(el('iframe', { src: MAP, title: 'Google Maps', loading: 'lazy', referrerPolicy: 'no-referrer-when-downgrade' }));
  };

  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
  $$('.reveal').forEach(n => io.observe(n));

  // Barreiras razoáveis de anticópia (só na demo).
  document.addEventListener('contextmenu', e => { if (e.target.closest('img, figure')) e.preventDefault(); });
  document.addEventListener('dragstart', e => { if (e.target.closest('img')) e.preventDefault(); });
  document.addEventListener('copy', e => { e.clipboardData.setData('text/plain', T().copied); e.preventDefault(); });

  setLang(lang);
  setInterval(renderHours, 60000);
})();
