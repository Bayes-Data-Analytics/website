// Dutch is the language written directly into index.html (the default, and
// the single source of truth for Dutch copy). This file only holds the
// English translation and the logic to swap between them. When you edit
// Dutch copy in index.html, mirror the change in the `en` dictionary below
// so the English version stays in sync.
(function () {
  const STORAGE_KEY = 'bda-lang';

  const textEls = Array.from(document.querySelectorAll('[data-i18n]'));
  const ariaEls = Array.from(document.querySelectorAll('[data-i18n-aria]'));
  const metaDescription = document.querySelector('meta[name="description"]');

  const nl = { text: {}, aria: {}, title: document.title, description: metaDescription ? metaDescription.getAttribute('content') : '' };
  textEls.forEach((el) => { nl.text[el.getAttribute('data-i18n')] = el.textContent.trim(); });
  ariaEls.forEach((el) => { nl.aria[el.getAttribute('data-i18n-aria')] = el.getAttribute('aria-label'); });

  const en = {
    title: 'Bayes Data Analytics',
    description: 'Bayes Data Analytics — data analytics and research.',
    aria: {
      'lang.switch': 'Language',
      'nav.toggle': 'Toggle navigation'
    },
    text: {
      'nav.about': 'About',
      'nav.founders': 'Founders',
      'nav.projects': 'Projects',
      'nav.contact': 'Contact',
      'hero.title': 'Data analytics, done rigorously.',
      'hero.lede': 'We help organisations turn data into decisions — combining statistical rigour with practical, hands-on delivery.',
      'hero.cta': 'Get in touch',
      'about.eyebrow': 'About us',
      'about.title': 'Who we are',
      'about.p1': 'Bayes Data Analytics is an independent data analytics practice. We work with organisations that want to make better decisions with the data they already have — through analysis, modelling and clear reporting, rather than one-off dashboards nobody opens again.',
      'about.p2': 'We favour rigorous methods, transparent assumptions and results people can actually act on.',
      'founders.eyebrow': 'Founders',
      'founders.title': 'Who we are behind it',
      'founder1.name': 'Founder name',
      'founder1.role': 'Co-founder',
      'founder1.bio': 'Short bio — background, specialisation, what they focus on at Bayes Data Analytics.',
      'founder2.name': 'Founder name',
      'founder2.role': 'Co-founder',
      'founder2.bio': 'Short bio — background, specialisation, what they focus on at Bayes Data Analytics.',
      'projects.eyebrow': 'Projects',
      'projects.title': "What we're working on",
      'project1.title': 'Project name',
      'project1.tag1': 'Tag',
      'project1.tag2': 'Tag',
      'project1.desc': 'Short description of the project or engagement, and the outcome or goal.',
      'project2.title': 'Project name',
      'project2.tag1': 'Tag',
      'project2.desc': 'Short description of the project or engagement, and the outcome or goal.',
      'project3.title': 'Project name',
      'project3.tag1': 'Tag',
      'project3.desc': 'Short description of the project or engagement, and the outcome or goal.',
      'contact.title': 'Get in touch',
      'contact.subtitle': "We're happy to hear from you.",
      'footer.rights': 'All rights reserved.'
    }
  };

  const dictionaries = { nl, en };

  function apply(lang) {
    const dict = dictionaries[lang] || nl;

    textEls.forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict.text[key] != null) el.textContent = dict.text[key];
    });
    ariaEls.forEach((el) => {
      const key = el.getAttribute('data-i18n-aria');
      if (dict.aria[key] != null) el.setAttribute('aria-label', dict.aria[key]);
    });

    document.title = dict.title;
    if (metaDescription) metaDescription.setAttribute('content', dict.description);
    document.documentElement.lang = lang;

    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.getAttribute('data-lang') === lang);
    });

    localStorage.setItem(STORAGE_KEY, lang);
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.getAttribute('data-lang')));
  });

  const saved = localStorage.getItem(STORAGE_KEY);
  apply(saved === 'en' ? 'en' : 'nl');
})();
