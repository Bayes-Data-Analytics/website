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
      'hero.title': 'Data analytics that goes beyond a dashboard.',
      'hero.lede': 'We help teams work with their own data, through an innovative, attentive and practical approach.',
      'hero.cta': 'Get in touch',
      'about.eyebrow': 'About us',
      'about.title': 'Who we are',
      'about.p1': 'Bayes Data Analytics is a young startup founded by two engineers with an entrepreneurial streak. We bring together experience in data analytics and AI, dashboarding, governance and project management — built up in IT, healthcare and the sustainable energy sector — to help organisations make better, data-informed decisions.',
      'about.p2': "Our approach is innovative, attentive and practical. We stand out because we understand that the value of data analytics lies in helping a team actually act on it — not in delivering just another dashboard.",
      'founders.eyebrow': 'Founders',
      'founders.title': 'Who we are behind it',
      'founder1.name': 'Felix van Waveren',
      'founder1.degree': 'MSc Biomechanical Design',
      'founder1.role': 'Co-founder',
      'founder1.bio': "Felix pairs a technical background with experience managing IT projects in healthcare and developing sustainable technology for the maritime sector. He always starts from the user's perspective: a solution only works if it fits the people who'll use it.",
      'founder2.name': 'Jesse de Klerk',
      'founder2.degree': 'MSc Systems & Control',
      'founder2.role': 'Co-founder',
      'founder2.bio': "During his thesis, Jesse built a dynamic model of the Dutch housing market to calculate the impact of policy choices. He now works at a public investor, supporting the management of loans to startups.",
      'projects.eyebrow': 'Projects',
      'projects.title': "What we're working on",
      'project1.title': 'Predictive resource planner',
      'project1.tag1': 'Machine learning',
      'project1.tag2': 'Agritech',
      'project1.desc': "For a market garden in North Holland, we're building a predictive resource planner: a tool that uses machine learning to forecast how much future harvests will need, based on historical and real-time data.",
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
