'use strict';


const SITE = {
  name: 'Ethan',          // Used in the wordmark, hero and footer
  intro: '',                  // Short personal introduction for the hero
  profileImage: '',           // e.g. 'assets/images/me.jpg' (leave '' for none)
  profileImageAlt: '',        // Describe the image if you add one
  githubUrl: 'https://github.com/SluGurMan',              // e.g. 'https://github.com/your-username'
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
const PROJECTS = [

  {
    title: 'test',
    description: 'test',
    category: 'test',             // Development | Data & Analytics | Gaming | Creative | Education | Other
    status: 'test',               // e.g. 'Completed', 'In progress'
    tech: ['test'],                 // tools / technologies used
    thumbnail: 'https://cdn.discordapp.com/attachments/968957775097000006/1576346398016675890/58v9297.png?ex=6b0c967c&is=6b0b44fc&hm=148917f0e220807473e5e02853a5354c9ab0498ef78ef1d96e70d4646ac1102c&',            // 'assets/images/file.png' or an https:// URL
    thumbnailAlt: 'test',         // describe the image
    github: 'https://github.com/SluGurMan/slugurman.github.io',               // https:// repository link
    demo: '',                 // https:// live demo link
    details: 'test',              // optional extra information
  },
];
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
  if (SITE.name) {
    const page = window.location.pathname.split('/').pop() || 'index.html';
    const pageTitles = {
      'index.html': 'Portfolio',
      'about.html': 'About',
      'projects.html': 'Projects',
      'skills.html': 'Skills',
      'working.html': 'Currently Working On',
    };
    document.title = SITE.name + ' | ' + (pageTitles[page] || 'Portfolio');
  }

  const intro = document.getElementById('hero-intro');
  if (intro && SITE.intro && SITE.intro.trim()) {
    intro.textContent = SITE.intro;
    intro.hidden = false;
  }

  const img = safeImage(SITE.profileImage);
  if (img) {
    const media = document.getElementById('hero-media');
    const visual = document.getElementById('hero-visual');
    if (media && visual) {
      const photo = make('img', 'profile-image');
      photo.src = img;
      photo.alt = SITE.profileImageAlt || '';
      photo.decoding = 'async';
      media.replaceChild(photo, visual);
    }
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
  if (!body) return;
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
  if (!grid || !empty || !filters) return;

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
  if (!grid || !empty) return;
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
  if (!grid || !empty) return;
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
  if (!toggle || !nav) return;
  const closeMenu = () => { nav.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); };

  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(open));
  });
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  // Active section highlighting
  const links = [...nav.querySelectorAll('a[href]')];
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  links.forEach((link) => {
    if (link.getAttribute('href') === currentPage) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });
  const sectionLinks = links.filter((link) => link.getAttribute('href').startsWith('#'));
  const byId = new Map(sectionLinks.map((a) => [a.getAttribute('href').slice(1), a]));
  if (byId.size && 'IntersectionObserver' in window) {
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
  const header = document.querySelector('.site-header');
  if (!btn || !header) return;
  let ticking = false;
  const update = () => {
    btn.hidden = window.scrollY < 600;
    header.classList.toggle('scrolled', window.scrollY > 10);
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  }, { passive: true });
  update();
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  });
}

function setupReveal() {
  document.querySelectorAll('.hero-copy > *, .hero-media, .footer-inner > *').forEach((el) => el.setAttribute('data-reveal', ''));
  const items = document.querySelectorAll('[data-reveal]');

  items.forEach((el) => {
    const group = [...el.parentElement.children].filter((c) => c.hasAttribute('data-reveal'));
    el.style.setProperty('--d', Math.min(group.indexOf(el), 6) * 90 + 'ms');
  });

  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => entry.target.classList.toggle('is-visible', entry.isIntersecting));
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  items.forEach((el) => observer.observe(el));
}

function setupTyping() {
  const h1 = document.getElementById('hero-title');
  if (!h1 || prefersReducedMotion) return;

  const full = h1.textContent.trim();
  const phrases = [full, 'Building', 'Exploring', 'Creating'];
  const text = document.createTextNode(full);
  const caret = make('span', 'caret');
  const live = make('span', 'type-live');
  const sizer = make('span', 'type-sizer', full);

  h1.setAttribute('aria-label', full);
  h1.textContent = '';
  sizer.setAttribute('aria-hidden', 'true');
  live.setAttribute('aria-hidden', 'true');
  live.append(text, caret);
  h1.append(sizer, live);

  let index = 0;
  let length = full.length;
  let deleting = false;

  function step() {
    const phrase = phrases[index];
    let delay = 75;

    if (!deleting && length === phrase.length) {
      deleting = true;
      caret.classList.remove('is-typing');
      setTimeout(step, index === 0 ? 2600 : 1400);
      return;
    }

    caret.classList.add('is-typing');
    if (deleting) {
      length -= 1;
      delay = 40;
      if (length === 0) {
        deleting = false;
        index = (index + 1) % phrases.length;
        delay = 400;
      }
    } else {
      length += 1;
    }
    text.nodeValue = phrase.slice(0, length);
    setTimeout(step, delay);
  }

  step();
}

function setupHeroVisual() {
  const line = document.querySelector('.v-line');
  if (line) line.setAttribute('pathLength', '1');
  document.querySelectorAll('.v-bar').forEach((bar, i) => bar.style.setProperty('--i', String(i)));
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
setupTyping();
setupHeroVisual();
setupReveal();