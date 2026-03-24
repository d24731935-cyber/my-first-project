const body = document.body;
const loginForm = document.getElementById('loginForm');
const usernameInput = document.getElementById('username');
const interestSelect = document.getElementById('interest');
const nightModeInput = document.getElementById('nightMode');
const welcomeCard = document.getElementById('welcomeCard');
const welcomeTitle = document.getElementById('welcomeTitle');
const welcomeText = document.getElementById('welcomeText');
const storyText = document.getElementById('storyText');
const quoteText = document.getElementById('quoteText');
const discoverBtn = document.getElementById('discoverBtn');
const playMusicBtn = document.getElementById('playMusicBtn');
const scrollToLogin = document.getElementById('scrollToLogin');

const narratives = {
  gastronomy: {
    themeClass: 'theme-gastronomy',
    story:
      '今晚从一份鹅肝灵感 bánh mì 开始，再配一杯越南滴滤咖啡与法式焦糖布丁，感受热烈与细腻并存的城市味道。',
    quote: '“La cuisine relie les mémoires.” / “Ẩm thực kết nối ký ức.”',
    welcome:
      '你已解锁「法越风味对话」路线，可直接浏览主视觉、风味故事与晚间氛围设定。'
  },
  design: {
    themeClass: 'theme-design',
    story:
      '想象一座沿街法式建筑被注入越南藤编与香料色调，晨光穿过百叶窗，把巴黎工坊的秩序感带到热带生活中。',
    quote: '“Le design raconte les lieux.” / “Thiết kế kể lại tinh thần của nơi chốn.”',
    welcome:
      '你已进入「殖民建筑与当代设计」路线，适合用作展览主页、酒店专题页或文化空间品牌站。'
  },
  music: {
    themeClass: 'theme-music',
    story:
      '夜色降临后，香颂与电子节拍相遇，越南传统乐器的拨弦声让整个页面像一场漂浮在湄公河上的现场演出。',
    quote: '“La nuit chante en plusieurs langues.” / “Đêm cất tiếng hát bằng nhiều ngôn ngữ.”',
    welcome:
      '你已进入「音乐、电影与现场表演」路线，页面将呈现更偏夜间秀场的沉浸色彩。'
  }
};

function activateTheme(theme) {
  const selected = narratives[theme] || narratives.gastronomy;

  body.classList.remove('theme-gastronomy', 'theme-design', 'theme-music');
  body.classList.add(selected.themeClass);
  storyText.textContent = selected.story;
  quoteText.textContent = selected.quote;

  document.querySelectorAll('.theme-pill').forEach((pill) => {
    pill.classList.toggle('active', pill.dataset.themeTarget === theme);
  });

  document.querySelectorAll('.feature-card').forEach((card) => {
    card.classList.toggle('active', card.dataset.theme === theme);
  });
}

document.querySelectorAll('.theme-pill, .feature-card .mini-button').forEach((element) => {
  element.addEventListener('click', (event) => {
    const theme =
      event.currentTarget.dataset.themeTarget || event.currentTarget.closest('.feature-card')?.dataset.theme;
    if (theme) activateTheme(theme);
  });
});

loginForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const username = usernameInput.value.trim() || 'Voyageur';
  const interest = interestSelect.value;

  activateTheme(interest);

  body.classList.toggle('night-glow', nightModeInput.checked);

  welcomeTitle.textContent = `Bonsoir, ${username}！`;
  welcomeText.textContent = narratives[interest].welcome;
  welcomeCard.classList.remove('hidden');
  welcomeCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

discoverBtn.addEventListener('click', () => {
  document.getElementById('cultureSection').scrollIntoView({ behavior: 'smooth' });
});

scrollToLogin.addEventListener('click', () => {
  document.getElementById('loginPanel').scrollIntoView({ behavior: 'smooth' });
});

playMusicBtn.addEventListener('click', () => {
  activateTheme('music');
  quoteText.textContent = '“Paris rêve, Saigon danse.” / “Paris mơ màng, Sài Gòn khiêu vũ.”';
});

activateTheme('gastronomy');
