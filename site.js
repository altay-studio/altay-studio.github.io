(() => {
  const root = document.documentElement;
  const languageKey = 'altay-studio-language';
  const applyLanguage = (language) => {
    root.lang = language;
    document.querySelectorAll('[data-tr][data-en]').forEach((element) => {
      element.textContent = element.dataset[language];
    });
    document.querySelectorAll('.lang-tr').forEach((element) => { element.style.display = language === 'tr' ? 'block' : 'none'; });
    document.querySelectorAll('.lang-en').forEach((element) => { element.style.display = language === 'en' ? 'block' : 'none'; });
    document.querySelectorAll('.language-toggle').forEach((button) => {
      button.textContent = language === 'tr' ? 'EN' : 'TR';
      button.setAttribute('aria-label', language === 'tr' ? 'Switch to English' : 'Türkçeye geç');
    });
    try { localStorage.setItem(languageKey, language); } catch (_) { /* Private browsing may disable storage. */ }
  };
  let language = 'tr';
  try { language = localStorage.getItem(languageKey) || 'tr'; } catch (_) { /* Keep Turkish as default. */ }
  applyLanguage(language);
  document.querySelectorAll('.language-toggle').forEach((button) => button.addEventListener('click', () => applyLanguage(root.lang === 'tr' ? 'en' : 'tr')));
  const menuButton = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (menuButton && nav) menuButton.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  });
  document.querySelectorAll('.year').forEach((element) => { element.textContent = new Date().getFullYear(); });
})();
