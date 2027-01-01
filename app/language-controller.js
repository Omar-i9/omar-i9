(function (window) {
  'use strict';
  const app = window.Omarr = window.Omarr || {};
  app.app = app.app || {};

  function createLanguageController() {
    const translations = app.data.translations || { ar: {}, en: {} };
    let currentLang = 'ar';
    let isSwitching = false;

    try {
      const storedLanguage = window.localStorage.getItem('omarr_lang');
      if (storedLanguage === 'ar' || storedLanguage === 'en') currentLang = storedLanguage;
    } catch (error) {
      // Storage may be unavailable in private or restricted browsing contexts.
    }

    function getDict() {
      return translations[currentLang] || translations.ar || {};
    }

    function updateStaticText(language) {
      const dictionary = translations[language] || translations.ar || {};
      document.querySelectorAll('[data-i18n]').forEach((element) => {
        const key = element.dataset.i18n;
        if (dictionary[key]) element.textContent = dictionary[key];
      });
      document.querySelectorAll('#gamingGrid .glass-card').forEach((button) => {
        button.title = dictionary.copyHint || '';
      });
    }

    function switchLanguageSmoothly(nextLanguage) {
      if (isSwitching || nextLanguage === currentLang || !translations[nextLanguage]) return;
      isSwitching = true;
      const items = Array.from(document.querySelectorAll('.morph-item'));
      items.forEach((element, index) => {
        element.style.transitionDelay = `${Math.min((index % 12) * 14, 140)}ms`;
        element.classList.add('is-lang-out');
      });

      window.setTimeout(() => {
        currentLang = nextLanguage;
        document.documentElement.lang = nextLanguage;
        document.documentElement.dir = nextLanguage === 'ar' ? 'rtl' : 'ltr';
        updateStaticText(nextLanguage);
        app.components.projectsGrid.updateProjectsLanguageInPlace(nextLanguage, getDict());
        try {
          window.localStorage.setItem('omarr_lang', nextLanguage);
        } catch (error) {
          // The current session language still works without local storage.
        }

        window.requestAnimationFrame(() => {
          items.forEach((element, index) => {
            element.style.transitionDelay = `${Math.min((index % 12) * 28, 280)}ms`;
            element.classList.remove('is-lang-out');
          });
          window.setTimeout(() => {
            items.forEach((element) => { element.style.transitionDelay = ''; });
            isSwitching = false;
          }, 520);
        });
      }, 240);
    }

    function init() {
      document.documentElement.lang = currentLang;
      document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
      updateStaticText(currentLang);
      document.getElementById('languageToggle')?.addEventListener('click', () => {
        switchLanguageSmoothly(currentLang === 'ar' ? 'en' : 'ar');
      });
    }

    return { init, getDict, getLanguage: () => currentLang, switchLanguageSmoothly };
  }

  app.app.createLanguageController = createLanguageController;
})(window);
