/* Prova: "O mar hoje" · © Franco Brito */
(() => {
  const FISH = [['Robalo', 'Sea bass'], ['Sardinha', 'Sardine'], ['Carabineiro', 'Scarlet prawn'], ['Bonito', 'Bonito'], ['Choco', 'Cuttlefish'], ['Berbigão', 'Cockles'], ['Dourada', 'Sea bream'], ['Ostras', 'Oysters']];
  const L = {
    pt: { kicker: 'O mar hoje', title: 'Hoje o mar deu', note: 'Quando acaba, acabou.', at: 'escrito hoje às', edit: 'Experimentar como se fosse o dono', sheet: 'O que chegou hoje?', help: 'Toque no peixe. É isto que o dono faz no telemóvel, todas as tardes.', ok: 'Escrever no quadro', empty: 'o mar ainda não disse nada…', ex: 'Peixes de exemplo' },
    en: { kicker: 'The sea today', title: 'Today the sea gave us', note: 'When it’s gone, it’s gone.', at: 'written today at', edit: 'Try it as the owner', sheet: 'What came in today?', help: 'Tap the fish. This is all the owner does on their phone, every afternoon.', ok: 'Write it on the board', empty: 'the sea hasn’t said anything yet…', ex: 'Example fish' }
  };
  let on = new Set([0, 1, 2]), time = '17:42';
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Caveat:wght@500;600&display=swap';
  const css = document.createElement('style');
  css.textContent = `
  .mar{padding:72px 20px 8px;display:grid;justify-items:center;scroll-margin-top:60px}
  .mar-board{width:min(560px,100%);background:radial-gradient(120% 90% at 30% 10%,#203358,#101b33);color:#f4eddd;border-radius:3px;padding:34px 26px 26px;text-align:center;box-shadow:0 0 0 7px #f4eddd,0 0 0 8px rgba(20,33,61,.22),0 26px 50px -26px rgba(20,33,61,.7)}
  .mar-board .k{font:500 .66rem Karla,sans-serif;letter-spacing:.3em;text-transform:uppercase;opacity:.65;margin:0}
  .mar-board h2{font:600 2.7rem/1 Caveat,cursive;color:#f4eddd;margin:12px 0 6px}
  .mar-rule{width:120px;height:1px;background:rgba(244,237,221,.35);margin:14px auto 18px}
  .mar-list{list-style:none;margin:0;padding:0;display:grid;gap:8px}
  .mar-list li{font:500 2.15rem/1.05 Caveat,cursive;clip-path:inset(-10% 100% -10% 0);animation:mar-w .85s ease forwards}
  .mar-list li:nth-child(odd){transform:rotate(-1.2deg)}.mar-list li:nth-child(even){transform:rotate(1deg)}
  @keyframes mar-w{to{clip-path:inset(-10% 0 -10% 0)}}
  .mar-note{font:italic 500 1.1rem 'Cormorant Garamond',serif;opacity:.85;margin:22px 0 4px}
  .mar-time{font:400 .66rem Karla,sans-serif;letter-spacing:.12em;opacity:.5;margin:0}
  .mar-edit{margin-top:28px;background:none;border:1px dashed #9b3a2e;color:#9b3a2e;border-radius:999px;padding:11px 18px;font:500 .78rem Karla,sans-serif;cursor:pointer}
  .mar-dlg{border:0;border-radius:18px;padding:24px 20px;width:min(360px,calc(100% - 28px));background:#fff;color:#14213d;font-family:Karla,sans-serif}
  .mar-dlg::backdrop{background:rgba(10,16,32,.6)}
  .mar-dlg h3{margin:0 0 6px;font:600 1.6rem 'Cormorant Garamond',serif}
  .mar-dlg p{margin:0 0 16px;font-size:.82rem;line-height:1.5;opacity:.7}
  .mar-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  .mar-chips button{min-height:46px;border-radius:10px;border:1px solid rgba(20,33,61,.18);background:#fff;color:#14213d;font:500 .9rem Karla,sans-serif;cursor:pointer}
  .mar-chips button[aria-pressed=true]{background:#14213d;color:#f4eddd;border-color:#14213d}
  .mar-ok{width:100%;min-height:50px;margin-top:14px;border:0;border-radius:10px;background:#9b3a2e;color:#fff;font:700 .9rem Karla,sans-serif;cursor:pointer}
  @media (prefers-reduced-motion:reduce){.mar-list li{animation:none;clip-path:none}}`;
  document.head.append(link, css);
  const sec = document.createElement('section');
  sec.className = 'mar waves';
  sec.innerHTML = '<div class="mar-board"><p class="k"></p><h2></h2><div class="mar-rule"></div><ul class="mar-list"></ul><p class="mar-note"></p><p class="mar-time"></p></div><button type="button" class="mar-edit"></button><dialog class="mar-dlg"><h3></h3><p></p><div class="mar-chips"></div><button type="button" class="mar-ok"></button></dialog>';
  document.querySelector('#menu').before(sec);
  const q = s => sec.querySelector(s), dlg = q('dialog');
  const idx = () => document.documentElement.lang === 'en' ? 1 : 0;
  function draw() {
    const i = idx(), t = L[i ? 'en' : 'pt'];
    q('.k').textContent = t.kicker;
    q('h2').textContent = t.title;
    q('.mar-note').textContent = t.note;
    q('.mar-time').textContent = `${t.at} ${time} · ${t.ex}`;
    q('.mar-edit').textContent = t.edit;
    q('.mar-dlg h3').textContent = t.sheet;
    q('.mar-dlg p').textContent = t.help;
    q('.mar-ok').textContent = t.ok;
    const names = on.size ? [...on].map(n => FISH[n][i]) : [t.empty];
    q('.mar-list').replaceChildren(...names.map((n, k) => {
      const li = document.createElement('li');
      li.textContent = n; li.style.animationDelay = (k * .55) + 's';
      return li;
    }));
    q('.mar-chips').replaceChildren(...FISH.map((f, n) => {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = f[i]; b.setAttribute('aria-pressed', on.has(n));
      b.onclick = () => { on.has(n) ? on.delete(n) : on.add(n); b.setAttribute('aria-pressed', on.has(n)); };
      return b;
    }));
  }
  q('.mar-edit').onclick = () => dlg.showModal();
  q('.mar-ok').onclick = () => {
    time = new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
    dlg.close();
  };
  dlg.addEventListener('close', draw);
  draw();
  new MutationObserver(draw).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  const go = () => sec.scrollIntoView();
  setTimeout(() => { const r = document.documentElement.style; r.scrollBehavior = 'auto'; go(); setTimeout(() => { go(); r.scrollBehavior = ''; }, 900); }, 500);
})();
