// ── Tab switching（これだけ使う） ──
const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.section');

tabs.forEach(btn => {
  btn.addEventListener('click', () => {
    const target = btn.dataset.tab;

    // 全部リセット
    tabs.forEach(b => b.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));

    // クリックしたものだけ表示
    btn.classList.add('active');
    document.getElementById(target).classList.add('active');
  });
});

// ── Article data ──
const catColors = {
  'Amor':         { text: '#e8547a', bg: 'rgba(232,84,122,.14)',  border: 'rgba(232,84,122,.3)'  },
  'Alma':         { text: '#c084fc', bg: 'rgba(192,132,252,.14)', border: 'rgba(192,132,252,.3)' },
  'Tropical Life':{ text: '#34d399', bg: 'rgba(52,211,153,.14)',  border: 'rgba(52,211,153,.3)'  },
  'Español':      { text: '#fbbf24', bg: 'rgba(251,191,36,.14)',  border: 'rgba(251,191,36,.3)'  },
  'Carrera':      { text: '#60a5fa', bg: 'rgba(96,165,250,.14)',  border: 'rgba(96,165,250,.3)'  },
};

const articles = [
  { num:'01', title:'エクアドル女性から学ぶ「愛し方」の哲学',              cat:'Amor' },
  { num:'02', title:'Karol Gが私に教えてくれた自由の意味',                 cat:'Alma' },
  { num:'03', title:'ラテン女性が毎朝やっている「気分を上げる習慣」',       cat:'Tropical Life' },
  { num:'04', title:'スペイン語で覚える「愛の言葉」10選',                   cat:'Español' },
  { num:'05', title:'エクアドルの市場で見た、豊かさの本当の意味',           cat:'Tropical Life' },
  { num:'06', title:'ラテンマインドで仕事する——情熱をキャリアに変える方法', cat:'Carrera' },
  { num:'07', title:'「No」と言える女性になるために',                       cat:'Alma' },
  { num:'08', title:'恋愛で傷ついた後の、ラテン式立ち直り方',               cat:'Amor' },
  { num:'09', title:'Salsa・Cumbia——音楽が人生を変える理由',                cat:'Español' },
  { num:'10', title:'日本人がラテン文化に惹かれる本当の理由',               cat:'Alma' },
];

const list = document.getElementById('article-list');

if (list) {
  list.style.display = 'flex';
  list.style.flexDirection = 'column';
  list.style.gap = '12px';

  articles.forEach(a => {
    const c = catColors[a.cat];
    const el = document.createElement('div');
    el.className = 'article-card';

    el.innerHTML = `
      <span class="article-num">${a.num}</span>
      <span class="article-title">${a.title}</span>
      <span class="article-cat"
        style="color:${c.text};background:${c.bg};border:1px solid ${c.border};">
        ${a.cat}
      </span>
    `;

    list.appendChild(el);
  });
}
