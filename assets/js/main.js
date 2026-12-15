// بيانات المباريات (عدّلها بحرية)
// watchUrl: رابط رسمي للمشاهدة أو صفحة القناة (لا تستخدم روابط بث غير قانونية)
const matchesData = {
  today: [
    {
      league: 'egypt',
      leagueName: 'الدوري المصري',
      status: 'upcoming',
      statusText: '18:00',
      home: { name: 'الاتحاد السكندري', logo: 'ات' },
      away: { name: 'القناة', logo: 'قن' },
      centerType: 'vs',
      watchText: 'شاهد البث',
      watchUrl: 'https://www.onsport.tv/',
      footer: 'ON Sport 1 - بعد 31 دقيقة',
    },
    {
      league: 'egypt',
      leagueName: 'الدوري المصري',
      status: 'upcoming',
      statusText: '18:00',
      home: { name: 'سيراميكا كليوباترا', logo: 'سر' },
      away: { name: 'وادي دجلة', logo: 'ود' },
      centerType: 'vs',
      watchText: 'شاهد البث',
      watchUrl: 'https://www.onsport.tv/',
      footer: 'ON Sport Max - بعد 31 دقيقة',
    },
    {
      league: 'egypt',
      leagueName: 'الدوري المصري',
      status: 'finished',
      statusText: 'انتهت',
      home: { name: 'ابو قير للاسمدة', logo: 'اب' },
      away: { name: 'الجونة', logo: 'جو' },
      centerType: 'score',
      score: ['0', '0'],
      watchText: 'الملخص',
      watchUrl: 'https://www.onsport.tv/',
      footer: 'ON Sport',
    },
    {
      league: 'spain',
      leagueName: 'كأس ملك إسبانيا - الدور 3',
      status: 'upcoming',
      statusText: '20:00',
      home: { name: 'برشلونة', logo: 'بر' },
      away: { name: 'ريال سرقسطة', logo: 'رس' },
      centerType: 'vs',
      watchText: 'شاهد البث',
      watchUrl: 'https://shahid.mbc.net/ar/sports',
      footer: 'Shahid VIP - بعد 2 س 31 د',
    },
    {
      league: 'spain',
      leagueName: 'كأس ملك إسبانيا - الدور 3',
      status: 'upcoming',
      statusText: '20:00',
      home: { name: 'إشبيلية', logo: 'إش' },
      away: { name: 'كارناتاكا', logo: 'كر' },
      centerType: 'vs',
      watchText: 'شاهد البث',
      watchUrl: 'https://shahid.mbc.net/ar/sports',
      footer: 'Shahid VIP - بعد 2 س 31 د',
    },
  ],
  yesterday: [],
  tomorrow: [],
};

function renderMatches(day = 'today') {
  const list = matchesData[day] || [];
  const egyptContainer = document.getElementById('egyptMatches');
  const spainContainer = document.getElementById('spainMatches');
  egyptContainer.innerHTML = '';
  spainContainer.innerHTML = '';

  list.forEach(match => {
    const card = document.createElement('div');
    card.className = 'match-card';

    const centerHtml = match.centerType === 'score'
      ? `<div class="score-badge"><span>${match.score[0]}</span><span>-</span><span>${match.score[1]}</span></div>`
      : `<div class="vs-badge">ضد</div>`;

    const statusClass = match.status === 'finished' ? 'finished' : 'upcoming';
    const watchHtml = match.watchUrl
      ? `<a href="${match.watchUrl}" target="_blank" rel="noopener" class="watch-btn">${match.watchText}</a>`
      : `<button class="watch-btn">${match.watchText}</button>`;

    card.innerHTML = `
      <div class="match-status-bar">
        <span class="match-status ${statusClass}">${match.statusText}</span>
      </div>
      <div class="match-body">
        <div class="team">
          <div class="team-logo">${match.home.logo}</div>
          <span class="team-name">${match.home.name}</span>
        </div>
        <div class="match-center">
          ${centerHtml}
          ${watchHtml}
        </div>
        <div class="team">
          <div class="team-logo">${match.away.logo}</div>
          <span class="team-name">${match.away.name}</span>
        </div>
      </div>
      <div class="match-footer">
        <span class="match-league-note">${match.leagueName}</span>
        <span>${match.footer}</span>
      </div>
    `;

    if (match.league === 'egypt') egyptContainer.appendChild(card);
    else if (match.league === 'spain') spainContainer.appendChild(card);
  });

  // تحديث عدّادات البطولات
  document.querySelectorAll('.league-group').forEach(group => {
    const key = group.dataset.league;
    const count = list.filter(m => m.league === key).length;
    const badge = group.querySelector('.league-count');
    if (badge) badge.textContent = count;
    group.style.display = count > 0 ? 'block' : 'none';
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderMatches('today');

  document.querySelectorAll('.date-tab').forEach(tab => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.date-tab').forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      renderMatches(tab.dataset.day);
    });
  });

  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.league-group').forEach(group => {
        group.style.display = (filter === 'all' || group.dataset.league === filter) ? 'block' : 'none';
      });
    });
  });
});