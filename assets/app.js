(function () {
  const S = window.SITE, base = document.body.dataset.base || '';
  const $ = (s, r = document) => r.querySelector(s);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // ссылки из настроек
  document.querySelectorAll('[data-link]').forEach((a) => { a.href = S[a.dataset.link]; a.target = '_blank'; a.rel = 'noopener'; });

  // счётчик до голосования
  const q = $('#quest');
  if (q) {
    const pct = Math.min(100, (S.followers / S.goal) * 100);
    $('.bar i', q).style.width = pct + '%';
    $('.num', q).innerHTML = `${S.followers}<span> / ${S.goal} подписчиков</span>`;
  }

  // стенд
  const board = $('#board'), tabs = $('#tabs');
  if (board) {
    const st = { vote: 'Ждёт голосования', dev: 'Делаю', done: 'Сделано' };
    const rar = { common: 'Обычная', rare: 'Редкая', epic: 'Эпическая', legendary: 'Легендарная' };
    const card = (i) => `
      <a class="qcard st-${i.status}" href="${i.external ? i.url : base + i.url}"${i.external ? ' target="_blank" rel="noopener"' : ''}>
        <div class="art${i.imgWide ? ' wide' : ''}"><span class="stat-chip">${st[i.status]}</span><img src="${base + i.img}" alt=""></div>
        <div class="body">
          <h3>${esc(i.title)}</h3>
          <div class="tl">${esc(i.tagline)}</div>
          <p class="ds">${esc(i.desc)}</p>
          <div class="tags">${i.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
          <div class="foot"><span>Идея от ${esc(i.author)}, ${i.date}</span><span class="go">${i.external ? 'Открыть ↗' : 'Подробнее →'}</span></div>
        </div>
      </a>`;
    const slot = '<div class="qcard locked"><div class="lock">?</div><b>Свободный слот</b><span>ждёт новую идею</span></div>';
    const ideas = window.IDEAS.filter((i) => i.status !== 'done');
    const list = [['all', 'Все'], ['vote', 'На голосовании'], ['dev', 'Делаю']];
    const draw = (f) => {
      const items = ideas.filter((i) => f === 'all' || i.status === f);
      const cols = innerWidth > 1100 ? 3 : innerWidth > 700 ? 2 : 1;
      const pad = items.length ? (cols - items.length % cols) % cols : 1;
      board.innerHTML = items.map(card).join('') + slot.repeat(f === 'all' || f === 'vote' || !items.length ? pad : 0);
      tabs.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === f));
    };
    tabs.innerHTML = list.map(([f, t]) => `<button data-f="${f}">${t}<em>${f === 'all' ? ideas.length : ideas.filter((i) => i.status === f).length}</em></button>`).join('');
    tabs.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) draw(b.dataset.f); });
    draw('all');
  }

  // Клякса
  const blob = $('.blob'), say = $('.say'), cnt = $('.clicks');
  if (blob) {
    const lines = [
      'Кидай идею, я передам прогеру',
      'Ещё раз ткнёшь, и я позову босса',
      'Я сделана из чернил и амбиций',
      'Не тыкай, я не кнопка. Ладно, кнопка',
      'Прогер спит, я дежурю',
      'Наберём 50 подписчиков, и голосуем',
      'Каждый клик это минус одна капля. Шучу',
      'Идея про бота для кота уже была? Нет? Кидай',
    ];
    let n = +(localStorage.getItem('klyaksa') || 0), k = 0;
    const show = () => { if (cnt) cnt.textContent = n ? `Ты потыкал Кляксу ${n} раз` : 'Ткни в Кляксу'; };
    show();
    blob.addEventListener('click', (e) => {
      n++; localStorage.setItem('klyaksa', n); show();
      blob.classList.remove('jump'); void blob.offsetWidth; blob.classList.add('jump');
      k = (k + 1 + Math.floor(Math.random() * (lines.length - 1))) % lines.length;
      say.textContent = lines[k]; say.classList.remove('pop'); void say.offsetWidth; say.classList.add('pop');
      const stage = blob.parentElement, r = stage.getBoundingClientRect();
      for (let i = 0; i < 6; i++) {
        const c = document.createElement('i'); c.className = 'coin'; stage.appendChild(c);
        const x = e.clientX - r.left - 13, y = e.clientY - r.top - 13, dx = (Math.random() - .5) * 260, dy = -120 - Math.random() * 140;
        c.animate([{ transform: `translate(${x}px,${y}px)` }, { transform: `translate(${x + dx * .6}px,${y + dy}px)`, offset: .45 }, { transform: `translate(${x + dx}px,${y + 120}px)`, opacity: 0 }], { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.6,.4,1)' }).onfinish = () => c.remove();
      }
    });
  }

  // лайтбокс
  const lb = $('.lightbox');
  if (lb) {
    document.querySelectorAll('.gallery button').forEach((b) => b.addEventListener('click', () => { $('img', lb).src = $('img', b).src; lb.classList.add('on'); }));
    lb.addEventListener('click', () => lb.classList.remove('on'));
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') lb.classList.remove('on'); });
  }
})();
