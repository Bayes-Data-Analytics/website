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
      'about.p1': 'Bayes Data Analytics is a young startup founded by two engineers with entrepreneurial experience, combining their knowledge of data analytics and AI, dashboarding, governance and project management across IT, healthcare and the sustainable energy sector.',
      'about.p2': 'We favour rigorous methods, transparent assumptions and results people can actually act on.',
      'founders.eyebrow': 'Founders',
      'founders.title': 'Who we are behind it',
      'founder1.name': 'Felix van Waveren',
      'founder1.role': 'MSc Biomechanical Design · Co-founder',
      'founder1.bio': "Technically trained, with experience in IT project management in healthcare and developing sustainable technology in the maritime sector. Always seeking the user's insight, so solutions are designed from their perspective.",
      'founder2.name': 'Jesse de Klerk',
      'founder2.role': 'MSc Systems & Control · Co-founder',
      'founder2.bio': "In his thesis, he developed a dynamic model of the Dutch housing market to calculate the effect of policy. He currently works at a public investor, managing loans to startups.",
      'projects.eyebrow': 'Projects',
      'projects.title': "What we're working on",
      'project1.title': 'Predictive resource planner',
      'project1.tag1': 'Machine learning',
      'project1.tag2': 'Agritech',
      'project1.desc': "We're building a predictive resource planner for a market garden in North Holland. The tool uses machine learning to forecast the resource needs of future harvests, based on historical and real-time data.",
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
