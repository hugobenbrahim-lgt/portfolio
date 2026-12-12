(() => {
  const translations = window.portfolioTranslations;
  if (!translations) return;

  const storageKey = 'portfolio-language';
  const controls = [...document.querySelectorAll('[data-site-language], [data-language]')];
  const versions = [...document.querySelectorAll('.reader-version')];
  const description = document.querySelector('meta[name="description"]');

  function setLanguage(language, remember = true) {
    if (!['fr', 'en'].includes(language)) return;
    document.documentElement.lang = language;

    document.querySelectorAll('[data-i18n]').forEach(element => {
      const text = translations[element.dataset.i18n]?.[language];
      if (text !== undefined) element.innerHTML = text;
    });
    document.querySelectorAll('[data-aria-fr]').forEach(element => {
      element.setAttribute('aria-label', language === 'en' ? element.dataset.ariaEn : element.dataset.ariaFr);
    });
    document.querySelectorAll('[data-alt-fr]').forEach(element => {
      element.alt = language === 'en' ? element.dataset.altEn : element.dataset.altFr;
    });
    document.querySelectorAll('time[datetime]').forEach(element => {
      const date = new Date(`${element.getAttribute('datetime')}T12:00:00Z`);
      if (!Number.isNaN(date.getTime())) {
        element.textContent = new Intl.DateTimeFormat(language === 'en' ? 'en-GB' : 'fr-FR', {
          day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC'
        }).format(date);
      }
    });
    document.querySelectorAll('[data-reading-minutes]').forEach(element => {
      element.textContent = `${element.dataset.readingMinutes} ${language === 'en' ? 'min read' : 'min de lecture'}`;
    });
    document.querySelectorAll('.header, .skip-link, .reader-byline, .reader-source, .reader-next, .reader-language-bar, .reader-translation-note, .site-footer').forEach(element => {
      element.lang = language;
    });

    versions.forEach(version => { version.hidden = version.lang !== language; });
    controls.forEach(button => {
      button.setAttribute('aria-pressed', String((button.dataset.siteLanguage || button.dataset.language) === language));
    });

    const article = versions.find(version => !version.hidden);
    if (article) {
      const title = article.querySelector('h1').textContent;
      document.title = `${title} — Hugo BEN BRAHIM`;
      if (description) description.content = language === 'en'
        ? `${title} — an article by Hugo BEN BRAHIM, Lead DesignOps.`
        : `${title} — un article de Hugo BEN BRAHIM, Lead DesignOps.`;
    } else if (document.body.dataset.page === 'about') {
      document.title = `${language === 'en' ? 'About' : 'À propos'} — Hugo BEN BRAHIM`;
      if (description) description.content = language === 'en'
        ? 'Meet Hugo BEN BRAHIM, Lead DesignOps at CANAL+ and PhD student in information and communication sciences.'
        : 'Découvrez le parcours de Hugo BEN BRAHIM, Lead DesignOps chez CANAL+ et doctorant en sciences de l’information et de la communication.';
    } else {
      document.title = `Hugo BEN BRAHIM — Lead DesignOps & ${language === 'en' ? 'research' : 'recherche'}`;
      if (description) description.content = language === 'en'
        ? 'Hugo BEN BRAHIM — Lead DesignOps and PhD student in information and communication sciences.'
        : 'Hugo BEN BRAHIM — Lead DesignOps et doctorant en sciences de l’information et de la communication.';
    }

    if (remember) {
      try { localStorage.setItem(storageKey, language); } catch { /* The switch also works when storage is unavailable. */ }
    }
  }

  let initialLanguage = 'fr';
  try { initialLanguage = localStorage.getItem(storageKey) === 'en' ? 'en' : 'fr'; } catch { /* Keep French as the default. */ }
  setLanguage(initialLanguage, false);

  controls.forEach(button => {
    button.addEventListener('click', () => setLanguage(button.dataset.siteLanguage || button.dataset.language));
  });
  document.querySelectorAll('.site-language-switch, .language-switch').forEach(group => { group.hidden = false; });
})();
