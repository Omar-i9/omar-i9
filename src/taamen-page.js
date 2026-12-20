const key = 'omarr-language';
const descriptions = {
  ar: 'اكتشف TAAMEN 2.1، مساحة عمل رقمية لكرة القدم تجمع إدارة المباريات والتخطيط التكتيكي والأرشيف والملاعب والأدوات الذكية.',
  en: 'Discover TAAMEN 2.1, a digital football workspace for match management, tactical planning, archives, stadium discovery, and intelligent tools.'
};
let lang = 'ar';

try {
  const saved = localStorage.getItem(key);
  if (saved === 'ar' || saved === 'en') lang = saved;
} catch { /* Language preference is optional. */ }

function applyLanguage(next) {
  lang = next === 'en' ? 'en' : 'ar';
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.textContent = element.dataset[lang];
  });

  const button = document.getElementById('detailLanguageToggle');
  button?.setAttribute('aria-label', lang === 'ar' ? 'Switch language to English' : 'تبديل اللغة إلى العربية');
  button?.setAttribute('aria-pressed', String(lang === 'en'));

  const description = document.querySelector('meta[name="description"]');
  const socialDescription = document.querySelector('meta[property="og:description"]');
  const socialTitle = document.querySelector('meta[property="og:title"]');
  const twitterTitle = document.querySelector('meta[name="twitter:title"]');
  const twitterDescription = document.querySelector('meta[name="twitter:description"]');
  if (description) description.content = descriptions[lang];
  if (socialDescription) socialDescription.content = descriptions[lang];
  const localizedTitle = lang === 'ar' ? 'TAAMEN 2.1 — مساحة عمل كروية' : 'TAAMEN 2.1 — Football Workspace';
  if (socialTitle) socialTitle.content = localizedTitle;
  if (twitterTitle) twitterTitle.content = localizedTitle;
  if (twitterDescription) twitterDescription.content = descriptions[lang];

  try { localStorage.setItem(key, lang); } catch { /* Ignore unavailable storage. */ }
  document.title = lang === 'ar'
    ? 'TAAMEN 2.1 — مساحة عمل كروية | Omarr'
    : 'TAAMEN 2.1 — Football Workspace | Omarr';
}

applyLanguage(lang);
document.getElementById('detailLanguageToggle')?.addEventListener('click', () => {
  applyLanguage(lang === 'ar' ? 'en' : 'ar');
});
