const root = document.documentElement;
const languageButton = document.querySelector('#language');
let language = 'en';
const translate = (key) => translations[language][key] ?? '';

const applyLanguage = (value) => {
  language = value === 'ko' ? 'ko' : 'en';
  root.lang = language;
  languageButton.lang = language === 'en' ? 'ko' : 'en';
  languageButton.textContent = language === 'en' ? '한국어' : 'English';
  document.querySelectorAll('[data-i18n]').forEach((element) => {
    element.textContent = translate(element.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-label], [data-i18n-alt]').forEach((element) => {
    if (element.dataset.i18nLabel) {
      element.setAttribute('aria-label', translate(element.dataset.i18nLabel));
    } else {
      element.alt = translate(element.dataset.i18nAlt);
    }
  });
};

const themeButton = document.querySelector('#theme');
const menuButton = document.querySelector('#menu');
const menu = document.querySelector('#nav-links');
const header = document.querySelector('#site-header');
const topButton = document.querySelector('#back-to-top');
const tablet = matchMedia('(min-width: 768px)');

const applyTheme = (theme) => {
  root.dataset.theme = theme;
  themeButton.setAttribute('aria-pressed', String(theme === 'dark'));
};

const systemTheme = matchMedia('(prefers-color-scheme: dark)');
let chosenTheme;
try { chosenTheme = localStorage.getItem('portfolio-theme'); } catch { /* Storage unavailable. */ }
syncTheme();
systemTheme.addEventListener('change', syncTheme);

themeButton.addEventListener('click', () => {
  chosenTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(chosenTheme);
  try {
    localStorage.setItem('portfolio-theme', chosenTheme);
  } catch {
    // The current theme still works when browser storage is unavailable.
  }
});

const closeMenu = () => {
  menu.classList.remove('active');
  menuButton.setAttribute('aria-expanded', 'false');
};

menuButton.addEventListener('click', () => {
  const open = menu.classList.toggle('active');
  menuButton.setAttribute('aria-expanded', String(open));
});
menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
tablet.addEventListener('change', closeMenu);
header.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.classList.contains('active')) {
    closeMenu();
    menuButton.focus();
  }
});

const updateScrollControls = () => {
  header.classList.toggle('scrolled', window.scrollY >= 60);
  topButton.hidden = window.scrollY < 300;
};
window.addEventListener('scroll', updateScrollControls, { passive: true });
topButton.addEventListener('click', () => window.scrollTo({ top: 0 }));
updateScrollControls();

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting) {
        target.classList.remove('reveal-pending');
        observer.unobserve(target);
      }
    });
  }, { threshold: 0.2 });
  document.querySelectorAll('[data-reveal]').forEach((section) => {
    section.classList.add('reveal-pending');
    observer.observe(section);
  });
}

const form = document.querySelector('#contact-form');
const fields = [...form.querySelectorAll('input, textarea')];
const formStatus = document.querySelector('#form-status');

const validate = (field) => {
  let error = '';
  if (!field.value.trim()) {
    error = 'required';
  } else if (field.type === 'email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value.trim())) {
    error = 'invalidEmail';
  }
  const errorMessage = document.querySelector(`#${field.id}-error`);
  errorMessage.dataset.i18n = error;
  errorMessage.textContent = translate(error);
  field.setAttribute('aria-invalid', String(Boolean(error)));
  return !error;
};

fields.forEach((field) => {
  field.addEventListener('input', () => {
    formStatus.dataset.i18n = '';
    formStatus.textContent = '';
    validate(field);
  });
});
form.addEventListener('submit', (event) => {
  event.preventDefault();
  const invalidFields = fields.filter((field) => !validate(field));
  if (invalidFields.length) {
    formStatus.dataset.i18n = '';
    formStatus.textContent = '';
    invalidFields[0].focus();
    return;
  }
  formStatus.dataset.i18n = 'formSuccess';
  formStatus.textContent = translate('formSuccess');
});

const endpoint = 'https://api.github.com/users/PuffyCripsy/repos';
const projectGrid = document.querySelector('#project-grid');
const projectStatus = document.querySelector('#project-status');
const retryButton = document.querySelector('#retry');
let projectState = 'loading';
let projectRepositories = [];

const escapeHtml = (value) => {
  const span = document.createElement('span');
  span.textContent = String(value ?? '');
  return span.innerHTML.replaceAll('"', '&quot;');
};

const projectCard = ({ name, description, language: repositoryLanguage, stargazers_count: stars, html_url: url }) => {
  const summary = projectDescriptions.get(name)?.[language] || description || translate('noDescription');
  const link = new URL(url, 'https://github.com');
  const href = link.origin === 'https://github.com' ? link.href : 'https://github.com/PuffyCripsy';
  return `
    <article class="project-card">
      <h3><a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">${escapeHtml(name)} ↗</a></h3>
      <p>${escapeHtml(summary)}</p>
      <small>${escapeHtml(repositoryLanguage || translate('noLanguage'))} · ★ ${escapeHtml(stars ?? 0)}</small>
    </article>`;
};

const renderProjects = (state, repositories = []) => {
  projectState = state;
  projectRepositories = repositories;
  projectStatus.textContent = translate(state);
  projectGrid.setAttribute('aria-busy', String(state === 'loading'));
  retryButton.hidden = state !== 'error';
  drawCards(repositories);
};

const fetchProjects = async () => {
  renderProjects('loading');
  try {
    const response = await fetch(endpoint, { signal: AbortSignal.timeout(12000) });
    if (!response.ok) throw new Error(`GitHub HTTP ${response.status}`);
    const repositories = await response.json();
    if (!Array.isArray(repositories)) throw new Error('Unexpected repository response');
    renderProjects(repositories.length ? 'success' : 'empty', repositories);
  } catch {
    renderProjects('error');
  }
};

try {
  applyLanguage(localStorage.getItem('portfolio-language'));
} catch {
  applyLanguage('en');
}

typeIntro();
const filters = document.createElement('div');
filters.className = 'repo-filters';
filters.setAttribute('role', 'group');
projectStatus.before(filters);
let selected = '';

languageButton.addEventListener('click', () => {
  applyLanguage(language === 'en' ? 'ko' : 'en');
  typeIntro();
  renderProjects(projectState, projectRepositories);
  try {
    localStorage.setItem('portfolio-language', language);
  } catch {
    // Language switching still works while storage is unavailable.
  }
});

retryButton.addEventListener('click', fetchProjects);
fetchProjects();

function syncTheme() {
  applyTheme(chosenTheme || (systemTheme.matches ? 'dark' : 'light'));
}

// Keep the full line in the layout and expose the sentence once to screen readers.
function typeIntro() {
  const intro = document.querySelector('[data-i18n="heroIntro"]');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const sentence = intro.textContent;
  const accessible = document.createElement('span');
  accessible.className = 'intro-accessible';
  accessible.textContent = sentence;
  const visual = document.createElement('span');
  visual.setAttribute('aria-hidden', 'true');
  for (const letter of sentence) {
    const character = document.createElement('span');
    character.textContent = letter;
    visual.append(character);
  }
  intro.replaceChildren(accessible, visual);
  if (visual.animate) {
    const delay = 1500 / visual.childElementCount;
    [...visual.children].forEach((character, index) => {
      character.animate([{ opacity: 0 }, { opacity: 1 }], {
        duration: 1, delay: index * delay, fill: 'backwards'
      });
    });
  }
}

function drawCards(repositories) {
  const languages = [...new Set(repositories.map(repo => repo.language))];
  if (!languages.includes(selected)) selected = '';
  filters.hidden = !repositories.length;
  filters.setAttribute('aria-label', language === 'ko' ? '프로그래밍 언어별 프로젝트' : 'Filter projects by language');
  filters.replaceChildren();
  const show = () => {
    const visible = selected === '' ? repositories : repositories.filter(repo => repo.language === selected);
    projectGrid.innerHTML = visible.map(projectCard).join('');
    if (repositories.length) {
      projectStatus.textContent = language === 'ko' ? `프로젝트 ${visible.length}개` :
        `${visible.length} project${visible.length === 1 ? '' : 's'}`;
    }
  };
  for (const key of ['', ...languages]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = key === '' ? (language === 'ko' ? '전체' : 'All') : key || translate('noLanguage');
    button.setAttribute('aria-pressed', String(selected === key));
    button.addEventListener('click', () => {
      selected = key;
      for (const item of filters.children) item.setAttribute('aria-pressed', String(item === button));
      show();
    });
    filters.append(button);
  }
  show();
}
