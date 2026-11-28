'use strict';


const SITE = {
  name: 'Your Name',          // Used in the wordmark, hero and footer
  intro: '',                  // Short personal introduction for the hero
  profileImage: '',           // e.g. 'assets/images/me.jpg' (leave '' for none)
  profileImageAlt: '',        // Describe the image if you add one
  githubUrl: '',              // e.g. 'https://github.com/your-username'
  showEducation: true,        // true / false to show or hide Education
  about: {
    introduction: '',
    background: '',
    interests: [],            // e.g. ['Item one', 'Item two']
    technicalInterests: [],
    enjoyWorkingOn: [],
    currentlyLearning: [],
  },
};

// Confirmed details only. Add nothing here that isn't true.
const EDUCATION = {
  institution: 'East Durham College',
  course: 'T-Level Data Analytics',
  status: 'Currently studying',
};

/* PROJECTS - add one object per project. Template (copy, uncomment, fill in):
  {
    title: '',
    description: '',
    category: '',             // Development | Data & Analytics | Gaming | Creative | Education | Other
    status: '',               // e.g. 'Completed', 'In progress'
    tech: [],                 // tools / technologies used
    thumbnail: '',            // 'assets/images/file.png' or an https:// URL
    thumbnailAlt: '',         // describe the image
    github: '',               // https:// repository link
    demo: '',                 // https:// live demo link
    details: '',              // optional extra information
  },
*/
const PROJECTS = [];

/* SKILLS - one object per category. Template:
  { category: 'Programming', items: ['...', '...'] },
*/
const SKILLS = [];

/* CURRENTLY WORKING ON - template:
  {
    name: '', description: '', status: '', category: '',
    image: '', imageAlt: '', link: '',
  },
*/
const CURRENTLY_WORKING_ON = [];

/* ===================================================================== */

const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Helpers (all dynamic text uses textContent) ---------- */

function make(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
}

// Only allow https links. Returns '' if the URL is missing or unsafe.
function safeLink(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  try {
    const url = new URL(value.trim());
    return url.protocol === 'https:' ? url.href : '';
  } catch (e) {
    return '';
  }
}

// Allow https URLs or relative paths inside assets/ (no "..", no other schemes).
function safeImage(value) {
  if (typeof value !== 'string' || !value.trim()) return '';
  const v = value.trim();
  if (/^https:\/\//i.test(v)) return safeLink(v);
  if (/^assets\/[\w\-./ ]+$/.test(v) && !v.includes('..')) return v;
  return '';
}

function externalLink(label, href) {
  const a = make('a', '', label);
  a.href = href;
  a.target = '_blank';
  a.rel = 'noopener noreferrer';
  return a;
}

function setText(id, value) {
  const node = document.getElementById(id);
  if (node) node.textContent = value;
  return node;
}

function nonEmptyList(arr) {
  return Array.isArray(arr) ? arr.filter((x) => typeof x === 'string' && x.trim()) : [];
}

function tagList(items) {
  const wrap = make('div', 'tag-list');
  items.forEach((item) => wrap.appendChild(make('span', 'tag', item)));
  return wrap;
}

/* ---------- Renderers ---------- */

function renderSiteBasics() {
  setText('wordmark', SITE.name);
  setText('footer-wordmark', SITE.name);
  setText('hero-name', SITE.name);
  setText('footer-name', SITE.name);
  setText('year', String(new Date().getFullYear()));
  if (SITE.name) document.title = SITE.name + ' | Portfolio';

  const intro = document.getElementById('hero-intro');
  if (SITE.intro && SITE.intro.trim()) {
    intro.textContent = SITE.intro;
    intro.hidden = false;
  }

  const img = safeImage(SITE.profileImage);
  if (img) {
    const media = document.getElementById('hero-media');
    const visual = document.getElementById('hero-visual');
    const photo = make('img', 'profile-image');
    photo.src = img;
    photo.alt = SITE.profileImageAlt || '';
    photo.decoding = 'async';
    media.replaceChild(photo, visual);
  }

  const gh = safeLink(SITE.githubUrl);
  if (gh) {
    const li = document.getElementById('footer-github');
    li.appendChild(externalLink('GitHub', gh));
    li.hidden = false;
  }
}

function renderAbout() {
  const body = document.getElementById('about-body');
  const a = SITE.about || {};
  const blocks = [
    ['Introduction', a.introduction],
    ['Background', a.background],
    ['Interests', a.interests],
    ['Technical interests', a.technicalInterests],
    ['What I enjoy working on', a.enjoyWorkingOn],
    ['Currently learning', a.currentlyLearning],
  ];
  let count = 0;
  blocks.forEach(([title, value]) => {
    const isList = Array.isArray(value);
    const content = isList ? nonEmptyList(value) : (value || '').trim();
    if (!content || (isList && !content.length)) return;
    const block = make('div', 'about-block');
    block.appendChild(make('h3', '', title));
    block.appendChild(isList ? tagList(content) : make('p', '', content));
    body.appendChild(block);
    count += 1;
  });
  if (!count) body.hidden = true;

  if (SITE.showEducation) {
    setText('edu-institution', EDUCATION.institution);
    setText('edu-course', EDUCATION.course);
    setText('edu-status', EDUCATION.status);
    document.getElementById('education').hidden = false;
  }
}

function renderProjects() {
  const grid = document.getElementById('project-grid');
  const empty = document.getElementById('projects-empty');
  const filters = document.getElementById('project-filters');

  if (!PROJECTS.length) { empty.hidden = false; return; }

  PROJECTS.forEach((p) => {
    const card = make('article', 'card');
    card.dataset.category = p.category || '';
    card.setAttribute('data-reveal', '');

    const thumb = safeImage(p.thumbnail);
    if (thumb) {
      const img = make('img', 'card-img');
      img.src = thumb;
      img.alt = p.thumbnailAlt || '';
      img.loading = 'lazy';
      img.decoding = 'async';
      card.appendChild(img);
    }

    const body = make('div', 'card-body');
    const meta = make('div', 'card-meta');
    if (p.category) meta.appendChild(make('span', '', p.category));
    if (p.status) meta.appendChild(make('span', 'pill', p.status));
    if (meta.childNodes.length) body.appendChild(meta);

    body.appendChild(make('h3', '', p.title || ''));
    if (p.description) body.appendChild(make('p', '', p.description));
    if (p.details) body.appendChild(make('p', '', p.details));
    const tech = nonEmptyList(p.tech);
    if (tech.length) body.appendChild(tagList(tech));

    const links = make('div', 'card-links');
    const gh = safeLink(p.github);
    const demo = safeLink(p.demo);
    if (gh) links.appendChild(externalLink('GitHub', gh));
    if (demo) links.appendChild(externalLink('Live demo', demo));
    if (links.childNodes.length) body.appendChild(links);

    card.appendChild(body);
    grid.appendChild(card);
  });

  // Filters only appear when there are at least two categories in use.
  const categories = [...new Set(PROJECTS.map((p) => p.category).filter(Boolean))];
  if (categories.length < 2) return;

  const makeFilter = (label, value) => {
    const btn = make('button', 'filter-btn', label);
    btn.type = 'button';
    btn.dataset.filter = value;
    btn.setAttribute('aria-pressed', value === 'all' ? 'true' : 'false');
    return btn;
  };
  filters.appendChild(makeFilter('All', 'all'));
  categories.forEach((c) => filters.appendChild(makeFilter(c, c)));
  filters.hidden = false;

  filters.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-btn');
    if (!btn) return;
    filters.querySelectorAll('.filter-btn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    grid.querySelectorAll('.card').forEach((card) => {
      card.hidden = !(btn.dataset.filter === 'all' || card.dataset.category === btn.dataset.filter);
    });
  });
}

function renderSkills() {
  const grid = document.getElementById('skills-grid');
  const empty = document.getElementById('skills-empty');
  let count = 0;
  SKILLS.forEach((group) => {
    const items = nonEmptyList(group.items);
    if (!group.category || !items.length) return;
    const box = make('div', 'skill-group');
    box.setAttribute('data-reveal', '');
    box.appendChild(make('h3', '', group.category));
    box.appendChild(tagList(items));
    grid.appendChild(box);
    count += 1;
  });
  if (!count) empty.hidden = false;
}

function renderWorking() {
  const grid = document.getElementById('working-grid');
  const empty = document.getElementById('working-empty');
  if (!CURRENTLY_WORKING_ON.length) { empty.hidden = false; return; }

  CURRENTLY_WORKING_ON.forEach((w) => {
    const card = make('article', 'card');
    card.setAttribute('data-reveal', '');
    const img = safeImage(w.image);
    if (img) {
      const el = make('img', 'card-img');
      el.src = img;
      el.alt = w.imageAlt || '';
      el.loading = 'lazy';
      card.appendChild(el);
    }
    const body = make('div', 'card-body');
    const meta = make('div', 'card-meta');
    if (w.category) meta.appendChild(make('span', '', w.category));
    if (w.status) meta.appendChild(make('span', 'pill', w.status));
    if (meta.childNodes.length) body.appendChild(meta);
    body.appendChild(make('h3', '', w.name || ''));
    if (w.description) body.appendChild(make('p', '', w.description));
    const link = safeLink(w.link);
    if (link) {
      const links = make('div', 'card-links');
      links.appendChild(externalLink('View project', link));
      body.appendChild(links);
    }
    card.appendChild(body);
    grid.appendChild(card);
  });
}

/* ---------- Interactions ---------- */

function setupNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('site-nav');
  const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // Active section highlighting
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => a.removeAttribute('aria-current'));
        const active = byId.get(entry.target.id);
        if (active) active.setAttribute('aria-current', 'page');
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    byId.forEach((_, id) => { const s = document.getElementById(id); if (s) observer.observe(s); });
  }
}

function setupBackToTop() {
  const btn = document.getElementById('to-top');
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      btn.hidden = window.scrollY < 600;
      ticking = false;
    });
  }, { passive: true });
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

function setupReveal() {
  const items = document.querySelectorAll('[data-reveal]');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}

/* ---------- Start ---------- */

document.documentElement.classList.add('js');
renderSiteBasics();
renderAbout();
renderProjects();
renderSkills();
renderWorking();
setupNav();
setupBackToTop();
setupReveal();