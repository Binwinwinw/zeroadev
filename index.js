    // ==========================================================================
    // Application State & Navigation
    // ==========================================================================
    const App = {
      currentPage: 'home',
      pages: ['home', 'analogies', 'parcours', 'resources', 'exercices', 'progression', 'parcours-detail-debutant', 'parcours-detail-reconversion'],

      init() {
        this.bindNavigation();
        this.bindMobileMenu();
        this.bindNewsletterForms();
        this.bindResetProgress();
        this.restorePageState();
        this.renderAll();
        this.animateOnScroll();
      },

      bindNavigation() {
        document.querySelectorAll('[data-page]').forEach(link => {
          link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            this.showPage(page);
          });
        });
      },

      bindMobileMenu() {
        const btn = document.querySelector('.nav-mobile-btn');
        const menu = document.getElementById('mobile-menu');
        if (btn && menu) {
          btn.addEventListener('click', () => {
            const open = menu.classList.toggle('open');
            btn.setAttribute('aria-expanded', open);
          });
          menu.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
              menu.classList.remove('open');
              btn.setAttribute('aria-expanded', 'false');
            });
          });
        }
        document.addEventListener('click', (e) => {
          const btn = document.querySelector('.nav-mobile-btn');
          const menu = document.getElementById('mobile-menu');
          if (menu && menu.classList.contains('open') && !menu.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
            menu.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
          }
        });
      },

      bindResetProgress() {
        const btn = document.getElementById('reset-progress');
        if (!btn) return;
        btn.addEventListener('click', () => {
          if (!confirm('Cette action supprimera toutes vos cases cochées, badges débloqués et statistiques. Continuer ?')) return;
          window.AppData.resetProgression();
          this.renderProgression();
        });
      },

      bindNewsletterForms() {
        // Hero newsletter form
        const heroForm = document.getElementById('newsletter-hero-form');
        if (heroForm) {
          heroForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = heroForm.querySelector('input[type="email"]').value;
            localStorage.setItem('newsletter_email', email);
            alert('Merci ! Vous recevrez la prochaine analogie mardi prochain.');
            heroForm.reset();
          });
        }

        // Footer newsletter link
        const footerLink = document.getElementById('footer-newsletter-link');
        if (footerLink) {
          footerLink.addEventListener('click', (e) => {
            e.preventDefault();
            this.showPage('home');
            // Scroll to hero newsletter form
            setTimeout(() => {
              const form = document.getElementById('newsletter-hero-form');
              if (form) form.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }, 100);
          });
        }
      },

      restorePageState() {
        const saved = localStorage.getItem('current_page');
        if (saved && this.pages.includes(saved)) {
          this.showPage(saved, false);
        }
      },

      showPage(pageId, save = true) {
        if (!this.pages.includes(pageId)) return;

        document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
        const page = document.getElementById(pageId);
        if (page) page.classList.add('active');

        document.querySelectorAll('[data-page]').forEach(link => {
          link.classList.toggle('active', link.dataset.page === pageId);
        });

        this.currentPage = pageId;
        if (save) localStorage.setItem('current_page', pageId);

        window.scrollTo(0, 0);
        this.initializePage(pageId);
      },

      initializePage(pageId) {
        switch (pageId) {
          case 'analogies': this.renderAnalogies(); break;
          case 'resources': this.renderResources(); break;
          case 'progression': this.renderProgression(); break;
          case 'exercices': this.renderExercises(); break;
          case 'parcours': this.renderTimelines(); break;
          case 'parcours-detail-debutant': this.renderParcoursDetailDebutant(); break;
          case 'parcours-detail-reconversion': this.renderParcoursDetailReconversion(); break;
        }
      },

      // ==========================================================================
      // Rendering
      // ==========================================================================
      renderAll() {
        this.renderAnalogies();
        this.renderResources();
        this.renderExercises();
        this.renderTimelines();
        this.renderProgression();
        this.renderParcoursDetailDebutant();
        this.renderParcoursDetailReconversion();
      },

      // --- Analogies ---
      renderAnalogies() {
        const container = document.getElementById('analogies-container');
        if (!container || !window.AppData?.analogies) return;

        const analogies = Object.entries(window.AppData.analogies).map(([key, a]) => ({
          key, ...a, niveau: a.niveauDifficulte
        }));

        container.innerHTML = analogies.map((a, i) => `
          <article class="analogy-card delay-${i * 80}" data-niveau="${a.niveau}" data-concept="${a.key}" role="listitem">
            <header class="analogy-header">
              <div class="analogy-icon" aria-hidden="true">
                ${this.getAnalogyIcon(a.key)}
              </div>
              <div>
                <h3 class="analogy-title">${a.titre}</h3>
                <p class="analogy-desc">${a.description}</p>
              </div>
              <div class="analogy-difficulty" aria-label="Difficulté: ${a.niveau}/3">
                ${[1,2,3].map(n => `<span class="difficulty-dot ${n <= a.niveau ? 'active' : ''}" aria-hidden="true"></span>`).join('')}
              </div>
            </header>
            <div class="analogy-body">
              <p>${a.analogie}</p>
            </div>
            <div class="code-block">
              <div class="code-header">
                <div class="editor-dots">
                  <span class="editor-dot red"></span>
                  <span class="editor-dot yellow"></span>
                  <span class="editor-dot green"></span>
                </div>
                <span class="editor-title">${a.key}-analogy.html</span>
              </div>
              <div class="code-content"><code>${this.escapeHtml(a.exemple)}</code></div>
            </div>
            <div class="analogy-tip">
              <div class="analogy-tip-icon" aria-hidden="true">
                <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>
              </div>
              <div>
                <strong>Astuce</strong>
                ${this.getAnalogyTip(a.key)}
              </div>
            </div>
          </article>
        `).join('');

        this.bindAnalogyFilters();
      },

      getAnalogyIcon(key) {
        const icons = {
          html: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>',
          css: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>',
          javascript: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>',
          variables: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>',
          fonctions: '<svg class="icon-lg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2z"/><path d="M12 6v6l4 2"/></svg>'
        };
        return icons[key] || icons.html;
      },

      getAnalogyTip(key) {
        const tips = {
          html: 'Chaque balise HTML a un rôle précis, comme chaque pièce de votre maison. Une fois que vous comprenez ça, construire des pages web devient aussi naturel qu\'aménager votre intérieur !',
          css: 'Comme en décoration, il vaut mieux avoir un thème cohérent ! Choisissez une palette de couleurs et des polices qui vont bien ensemble.',
          javascript: 'JavaScript rend tout interactif ! C\'est la différence entre une maison témoin et une vraie maison où on peut vivre.',
          variables: 'Comme pour vos vraies boîtes, donnez des noms clairs à vos variables ! "age" plutôt que "a", "nomUtilisateur" plutôt que "nu".',
          fonctions: 'Une bonne fonction, c\'est comme une bonne recette : claire, réutilisable, et qui fait une seule chose, mais bien !'
        };
        return tips[key] || 'Conseil : pratiquez régulièrement pour ancrer les concepts.';
      },

      escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
      },

      bindAnalogyFilters() {
        const filterBtns = document.querySelectorAll('#analogies .filter-btn[data-filter]');
        const searchInput = document.getElementById('search-analogies');
        const cards = document.querySelectorAll('.analogy-card');

        filterBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            filterBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            this.filterAnalogies(btn.dataset.filter, searchInput?.value || '');
          });
        });

        if (searchInput) {
          searchInput.addEventListener('input', () => {
            const activeFilter = document.querySelector('#analogies .filter-btn.active')?.dataset.filter || 'all';
            this.filterAnalogies(activeFilter, searchInput.value);
          });
        }
      },

      filterAnalogies(niveau, searchTerm) {
        const cards = document.querySelectorAll('.analogy-card');
        const term = searchTerm.toLowerCase().trim();

        cards.forEach(card => {
          const cardNiveau = card.dataset.niveau;
          const title = card.querySelector('.analogy-title')?.textContent.toLowerCase() || '';
          const desc = card.querySelector('.analogy-desc')?.textContent.toLowerCase() || '';
          const concept = card.dataset.concept || '';

          const matchesFilter = niveau === 'all' || niveau === cardNiveau;
          const matchesSearch = !term || title.includes(term) || desc.includes(term) || concept.includes(term);

          if (matchesFilter && matchesSearch) {
            card.style.display = 'block';
            card.style.animation = 'fadeIn 0.3s ease forwards';
          } else {
            card.style.display = 'none';
          }
        });
      },

      // --- Resources ---
      renderResources() {
        const container = document.getElementById('resources-container');
        if (!container || !window.AppData?.ressources) return;

        const { moocs, documentation, youtube, outils } = window.AppData.ressources;

        const sections = [
          { id: 'mooc', type: 'mooc', title: 'MOOCs & Formations', icon: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/>', items: moocs, getBadge: r => r.niveau, getTopics: r => r.technologies, getLink: r => r.url },
          { id: 'doc', type: 'doc', title: 'Documentation & Références', icon: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M10 2.5v15"/><path d="M14 2.5v15"/>', items: documentation, getBadge: () => 'référence', getTopics: r => r.technologies, getLink: r => r.url },
          { id: 'tool', type: 'tool', title: 'Outils de Développement', icon: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/>', items: outils, getBadge: () => 'outil', getTopics: () => [], getLink: r => r.url },
          { id: 'community', type: 'community', title: 'Communautés & Aide', icon: '<svg class="icon-md" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>', items: youtube, getBadge: r => 'communauté', getTopics: r => r.specialites || [], getLink: r => r.url }
        ];

        container.innerHTML = sections.map(section => `
          <section class="mb-16" data-type="${section.type}" role="region" aria-labelledby="${section.id}-title">
            <h3 id="${section.id}-title" class="text-2xl md:text-3xl mb-8 flex items-center gap-3">${section.icon} ${section.title}</h3>
            <div class="grid grid-2 lg:grid-cols-3" role="list">
              ${section.items.map((item, i) => `
                <article class="resource-card delay-${i * 60}" data-niveau="${this.getNiveauClass(item.niveau)}" role="listitem">
                  <header class="resource-header">
                    <div class="resource-logo" aria-hidden="true">${section.icon}</div>
                    <div>
                      <h4 class="resource-title">${item.nom}</h4>
                      <a href="${item.url}" target="_blank" rel="noopener" class="resource-url">${this.extractDomain(item.url)}</a>
                    </div>
                  </header>
                  <div class="resource-meta">
                    <span class="badge ${this.getBadgeClass(section.getBadge(item))}">${this.formatBadge(section.getBadge(item))}</span>
                    ${section.getTopics(item).slice(0, 3).map(t => `<span class="resource-topic">${t}</span>`).join('')}
                  </div>
                  <p class="resource-desc">${item.description}</p>
                  <a href="${section.getLink(item)}" target="_blank" rel="noopener" class="resource-link btn btn-ghost btn-sm">Voir la ressource <svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg></a>
                </article>
              `).join('')}
            </div>
          </section>
        `).join('');

        this.bindResourceFilters();
      },

      getNiveauClass(niveau) {
        if (!niveau) return 'debutant';
        const n = niveau.toLowerCase();
        if (n.includes('inter') || n.includes('moyen')) return 'intermediaire';
        if (n.includes('avanc') || n.includes('expert')) return 'avance';
        return 'debutant';
      },

      getBadgeClass(badge) {
        const b = badge.toLowerCase();
        if (b.includes('débutant') || b.includes('debutant')) return 'badge-success';
        if (b.includes('inter')) return 'badge-warning';
        if (b.includes('avanc') || b.includes('expert')) return 'badge-error';
        return 'badge-primary';
      },

      formatBadge(badge) {
        return badge.charAt(0).toUpperCase() + badge.slice(1);
      },

      extractDomain(url) {
        try { return new URL(url).hostname.replace('www.', ''); } catch { return url; }
      },

      bindResourceFilters() {
        const typeBtns = document.querySelectorAll('[data-resource-filter]');
        const levelBtns = document.querySelectorAll('[data-level-filter]');
        const searchInput = document.getElementById('search-resources');
        const sections = document.querySelectorAll('[data-type]');
        const cards = document.querySelectorAll('.resource-card');

        typeBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            typeBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            this.filterResources(btn.dataset.resourceFilter, levelBtns, cards, searchInput?.value || '');
          });
        });

        levelBtns.forEach(btn => {
          btn.addEventListener('click', () => {
            levelBtns.forEach(b => { b.classList.remove('active'); b.setAttribute('aria-pressed', 'false'); });
            btn.classList.add('active');
            btn.setAttribute('aria-pressed', 'true');
            this.filterResources(typeBtns, btn.dataset.levelFilter, cards, searchInput?.value || '');
          });
        });

        if (searchInput) {
          searchInput.addEventListener('input', () => {
            const typeFilter = document.querySelector('[data-resource-filter].active')?.dataset.resourceFilter || 'all';
            const levelFilter = document.querySelector('[data-level-filter].active')?.dataset.levelFilter || 'all';
            this.filterResources(typeFilter, levelFilter, cards, searchInput.value);
          });
        }
      },

      filterResources(typeFilter, levelFilter, cards, searchTerm) {
        const term = searchTerm.toLowerCase().trim();

        // typeFilter can be string or NodeList
        const type = typeof typeFilter === 'string' ? typeFilter : 'all';
        const level = typeof levelFilter === 'string' ? levelFilter : 'all';

        cards.forEach(card => {
          const cardType = card.closest('[data-type]')?.dataset.type;
          const cardLevel = card.dataset.niveau;
          const title = card.querySelector('.resource-title')?.textContent.toLowerCase() || '';
          const desc = card.querySelector('.resource-desc')?.textContent.toLowerCase() || '';

          const matchesType = type === 'all' || type === cardType;
          const matchesLevel = level === 'all' || level === cardLevel;
          const matchesSearch = !term || title.includes(term) || desc.includes(term);

          card.style.display = (matchesType && matchesLevel && matchesSearch) ? 'flex' : 'none';
        });

        // Hide/show sections
        document.querySelectorAll('[data-type]').forEach(section => {
          const sectionType = section.dataset.type;
          const visibleCards = section.querySelectorAll('.resource-card[style*="flex"], .resource-card:not([style*="none"])');
          section.style.display = (type === 'all' || type === sectionType) && visibleCards.length > 0 ? 'block' : 'none';
        });
      },

      // --- Exercises ---
      renderExercises() {
        const container = document.getElementById('exercices-container');
        if (!container) return;

        const exercises = [
          {
            number: 1,
            title: 'Carte de profil HTML/CSS',
            desc: 'Créez une carte de profil responsive avec photo, nom, description et liens sociaux.',
            level: 'Débutant',
            files: [
              { name: 'index.html', lang: 'html', content: `<div class="profile-card">
  <img src="photo.jpg" alt="Photo de profil">
  <h2>Votre Nom</h2>
  <p>Développeur en formation</p>
  <div class="social-links">
    <a href="#"><svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/></svg></a>
    <a href="#"><svg class="icon-sm" viewBox="0 0 24 24" fill="currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 9.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg></a>
  </div>
</div>` },
              { name: 'styles.css', lang: 'css', content: `.profile-card {
  max-width: 320px;
  padding: 2rem;
  text-align: center;
  background: white;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0,0,0,0.1);
}
.profile-card img {
  width: 100px;
  height: 100px;
  border-radius: 50%;
  object-fit: cover;
  margin-bottom: 1rem;
}
.social-links a {
  display: inline-flex;
  margin: 0 0.5rem;
  color: #333;
  transition: color 0.2s;
}
.social-links a:hover { color: #2563eb; }` }
            ],
            solution: 'Voir la solution complète dans les ressources'
          },
          {
            number: 2,
            title: 'Compteur Interactif JavaScript',
            desc: 'Implémentez un compteur avec incrémenter, décrémenter et réinitialiser.',
            level: 'Débutant',
            files: [
              { name: 'script.js', lang: 'javascript', content: `// Variables
let count = 0;
const display = document.getElementById('count');
const incBtn = document.getElementById('increment');
const decBtn = document.getElementById('decrement');
const resetBtn = document.getElementById('reset');

// Mise à jour affichage
function updateDisplay() {
  display.textContent = count;
  display.style.color = count > 0 ? '#059669' : count < 0 ? '#dc2626' : '#374151';
}

// Événements
incBtn.addEventListener('click', () => { count++; updateDisplay(); });
decBtn.addEventListener('click', () => { count--; updateDisplay(); });
resetBtn.addEventListener('click', () => { count = 0; updateDisplay(); });

// Init
updateDisplay();` }
            ],
            solution: 'Solution dans les ressources'
          },
          {
            number: 3,
            title: 'Liste de Tâches (Todo List)',
            desc: 'Créez une todo list avec ajout, suppression, marquage terminé et persistance localStorage.',
            level: 'Intermédiaire',
            files: [
              { name: 'todo.js', lang: 'javascript', content: `class TodoApp {
  constructor() {
    this.todos = JSON.parse(localStorage.getItem('todos')) || [];
    this.form = document.getElementById('todo-form');
    this.input = document.getElementById('todo-input');
    this.list = document.getElementById('todo-list');
    this.bindEvents();
    this.render();
  }
  bindEvents() {
    this.form.addEventListener('submit', e => {
      e.preventDefault();
      if (this.input.value.trim()) this.add(this.input.value.trim());
    });
  }
  add(text) {
    this.todos.push({ id: Date.now(), text, done: false });
    this.save(); this.render();
  }
  toggle(id) {
    const todo = this.todos.find(t => t.id === id);
    if (todo) { todo.done = !todo.done; this.save(); this.render(); }
  }
  delete(id) {
    this.todos = this.todos.filter(t => t.id !== id);
    this.save(); this.render();
  }
  save() { localStorage.setItem('todos', JSON.stringify(this.todos)); }
  render() {
    this.list.innerHTML = this.todos.map(t => \`
      <li class="todo-item \${t.done ? 'done' : ''}">
        <input type="checkbox" \${t.done ? 'checked' : ''} onchange="app.toggle(\${t.id})">
        <span>\${t.text}</span>
        <button onclick="app.delete(\${t.id})">×</button>
      </li>
    \`).join('');
  }
}
const app = new TodoApp();` }
            ],
            solution: 'Solution complète dans les ressources'
          }
        ];

        container.innerHTML = exercises.map((ex, i) => `
          <article class="exercise-card delay-${i * 100}" role="listitem">
            <header class="exercise-header">
              <span class="exercise-number">${ex.number}</span>
              <div>
                <h3 class="exercise-title">${ex.title}</h3>
                <p class="exercise-desc">${ex.desc}</p>
                <span class="badge badge-primary mt-sm">${ex.level}</span>
              </div>
            </header>
            <div class="exercise-code">
              ${ex.files.map(f => `
                <div class="code-block">
                  <div class="code-header">
                    <div class="editor-dots">
                      <span class="editor-dot red"></span>
                      <span class="editor-dot yellow"></span>
                      <span class="editor-dot green"></span>
                    </div>
                    <span class="editor-title">${f.name}</span>
                  </div>
                  <div class="code-content"><code>${this.escapeHtml(f.content)}</code></div>
                </div>
              `).join('')}
            </div>
            <div class="exercise-actions">
              <button class="btn btn-secondary btn-sm" onclick="alert('Solution: ${ex.solution}')">Voir la solution</button>
              <a href="#resources" class="btn btn-ghost btn-sm" data-page="resources">Plus d'exercices</a>
            </div>
          </article>
        `).join('');
      },

      // --- Timelines (Parcours) ---
      renderTimelines() {
        if (!window.AppData?.parcours) return;

        // Débutant
        const debutant = window.AppData.parcours.debutant;
        const debutantContainer = document.getElementById('timeline-debutant');
        if (debutantContainer && debutant) {
          debutantContainer.innerHTML = debutant.etapes.map((etape, i) => `
            <div class="timeline-step ${i === 0 ? 'completed' : i === 1 ? 'current' : ''} delay-${i * 100}">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="timeline-content">
                <h4 class="timeline-title">${etape.nom}</h4>
                <div class="timeline-meta">${etape.duree} · ${etape.competences.join(', ')}</div>
                <p class="timeline-desc">Ressources : ${etape.ressources.join(', ')}</p>
              </div>
            </div>
          `).join('');
        }

        // Reconversion
        const reconversion = window.AppData.parcours.reconversion;
        const reconversionContainer = document.getElementById('timeline-reconversion');
        if (reconversionContainer && reconversion) {
          reconversionContainer.innerHTML = reconversion.etapes.map((etape, i) => `
            <div class="timeline-step ${i === 0 ? 'completed' : i === 1 ? 'current' : ''} delay-${i * 100}">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="timeline-content">
                <h4 class="timeline-title">${etape.nom}</h4>
                <div class="timeline-meta">${etape.duree} · ${etape.competences.join(', ')}</div>
                <p class="timeline-desc">Ressources : ${etape.ressources.join(', ')}</p>
              </div>
            </div>
          `).join('');
        }
      },

      // --- Parcours détail ---
      renderParcoursDetailDebutant() {
        this.renderParcoursDetail('debutant', 'parcours-detail-debutant');
      },

      renderParcoursDetailReconversion() {
        this.renderParcoursDetail('reconversion', 'parcours-detail-reconversion');
      },

      renderParcoursDetail(parcoursId, sectionId) {
        const container = document.getElementById(`${sectionId}-timeline`);
        const desc = document.getElementById(`${sectionId}-desc`);
        const pathData = window.AppData?.parcours?.[parcoursId];
        if (!container || !pathData) return;

        if (desc) desc.textContent = pathData.description;

        const meta = document.getElementById(`${sectionId}-meta`);
        if (meta) {
          const competences = [...new Set(pathData.etapes.flatMap(e => e.competences || []))];
          meta.textContent = `Durée estimée : ${pathData.dureeEstimee} · Compétences visées : ${competences.join(', ')}`;
        }

        const data = this.loadProgression();
        const completedSteps = Object.keys(data.checkboxes || {}).filter(k => k.startsWith(parcoursId + '-') && data.checkboxes[k]).length;

        container.innerHTML = pathData.etapes.map((etape, i) => {
          const stepId = `${parcoursId}-${i}`;
          const isCompleted = data.checkboxes?.[stepId] === true;
          const isCurrent = !isCompleted && i === completedSteps;

          return `
            <div class="timeline-step ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="timeline-content">
                <h4 class="timeline-title">${etape.nom}</h4>
                <div class="timeline-meta">${etape.duree} · ${etape.competences.join(', ')}</div>
                <p class="timeline-desc">Ressources : ${etape.ressources.join(', ')}</p>
              </div>
            </div>
          `;
        }).join('');
      },

      mettreAJourLabel(id, checked) {
        const label = document.querySelector('label[for="' + id + '"]');
        if (!label) return;
        label.classList.remove('text-gray-300', 'line-through', 'text-green-400');
        if (checked) {
          label.classList.add('line-through', 'text-green-400');
        } else {
          label.classList.add('text-gray-300');
        }
      },

      // --- Progression ---
      renderProgression() {
        this.renderStats();
        this.renderBadges();
        this.renderGoals();
        this.renderActivity();
        this.updatePathDisplay();
      },

      renderStats() {
        const data = this.loadProgression();
        const heures = Object.keys(data.checkboxes || {}).filter(k => data.checkboxes[k]).length * 2;
        const projets = Math.floor(heures / 20);
        const badges = Object.keys(data.badges || {}).filter(k => data.badges[k]?.unlocked).length;
        const niveau = Math.max(1, Math.floor(heures / 10) + 1);

        document.getElementById('stat-heures').textContent = `${heures}h`;
        document.getElementById('stat-projets').textContent = projets;
        document.getElementById('stat-badges').textContent = badges;
        document.getElementById('stat-niveau').textContent = niveau;
      },

      renderBadges() {
        const container = document.getElementById('badges-container');
        if (!container || !window.AppData?.badges) return;

        const data = this.loadProgression();

        container.innerHTML = Object.entries(window.AppData.badges).map(([id, badge]) => {
          const unlocked = data.badges?.[id]?.unlocked === true;
          return `
            <article class="badge-card ${unlocked ? 'earned' : 'locked'}" data-badge="${id}" role="listitem">
              <span class="badge-icon" aria-hidden="true">${badge.icone}</span>
              <h4 class="badge-title">${badge.nom}</h4>
              <p class="badge-desc">${badge.description}</p>
              <p class="badge-status">${unlocked ? `Débloqué le ${this.formatDate(data.badges[id].unlockedAt)}` : 'À débloquer'}</p>
            </article>
          `;
        }).join('');
      },

      renderGoals() {
        const container = document.getElementById('goals-list');
        if (!container) return;

        const data = this.loadProgression();
        const goals = [
          { id: 'debutant-fetch-api', label: 'Comprendre le Fetch API' },
          { id: 'debutant-mini-projet-api', label: 'Créer un mini-projet avec API' },
          { id: 'debutant-promises', label: 'Apprendre les Promises' }
        ];

        container.innerHTML = goals.map(g => `
          <label class="checkbox-group" for="${g.id}">
            <input type="checkbox" class="checkbox-input" id="${g.id}" ${data.checkboxes?.[g.id] ? 'checked' : ''}>
            <span class="checkbox-label">${g.label}</span>
          </label>
        `).join('');

        // Bind checkboxes
        goals.forEach(g => {
          const cb = document.getElementById(g.id);
          if (cb) {
            this.mettreAJourLabel(g.id, Boolean(data.checkboxes?.[g.id]));
            cb.addEventListener('change', () => {
              this.toggleCheckbox(g.id, cb.checked);
              this.mettreAJourLabel(g.id, cb.checked);
              this.renderStats();
              this.renderBadges();
              this.renderActivity();
              this.updatePathDisplay();
            });
          }
        });
      },

      renderActivity() {
        const container = document.getElementById('activity-feed');
        if (!container) return;

        const data = this.loadProgression();
        const activities = [];

        // Générer activités depuis badges
        if (data.badges) {
          Object.entries(data.badges).forEach(([id, badge]) => {
            if (badge.unlocked) {
              activities.push({
                text: `Badge obtenu: ${window.AppData.badges[id]?.nom || id}`,
                time: badge.unlockedAt,
                type: 'purple'
              });
            }
          });
        }

        // Checkboxes récentes
        if (data.checkboxes) {
          Object.entries(data.checkboxes).filter(([,v]) => v).forEach(([id]) => {
            activities.push({
              text: `Complété: ${id.replace('debutant-', '').replace(/-/g, ' ')}`,
              time: data.lastVisit,
              type: 'green'
            });
          });
        }

        // Trier par date
        activities.sort((a, b) => new Date(b.time) - new Date(a.time));

        if (activities.length === 0) {
          container.innerHTML = '<p class="text-sm text-muted">Aucune activité pour l\'instant. Commencez un exercice !</p>';
          return;
        }

        container.innerHTML = activities.slice(0, 8).map(a => `
          <div class="activity-item">
            <span class="activity-dot ${a.type}" aria-hidden="true"></span>
            <span class="activity-text">${a.text}</span>
            <time class="activity-time" datetime="${a.time}">${this.timeAgo(a.time)}</time>
          </div>
        `).join('');
      },

      updatePathDisplay() {
        const data = this.loadProgression();
        // Déterminer parcours actuel basé sur progression
        const debutantProgress = this.calculatePathProgress('debutant');
        const reconversionProgress = this.calculatePathProgress('reconversion');

        const currentPath = debutantProgress >= reconversionProgress ? 'debutant' : 'reconversion';
        const pathData = window.AppData.parcours[currentPath];

        document.getElementById('current-path-name').textContent = pathData?.titre || '—';

        const progress = this.calculatePathProgress(currentPath);
        document.getElementById('global-progress-pct').textContent = `${progress}%`;
        document.getElementById('global-progress-bar').style.width = `${progress}%`;

        // Timeline détaillée
        this.renderPathTimeline(currentPath, progress);
      },

      renderPathTimeline(pathId, overallProgress) {
        const container = document.getElementById('path-timeline');
        const pathData = window.AppData.parcours[pathId];
        if (!container || !pathData) return;

        const data = this.loadProgression();
        const completedSteps = Object.keys(data.checkboxes || {}).filter(k => k.startsWith(pathId + '-') && data.checkboxes[k]).length;

        container.innerHTML = pathData.etapes.map((etape, i) => {
          const stepId = `${pathId}-${i}`;
          const isCompleted = data.checkboxes?.[stepId] === true;
          const isCurrent = !isCompleted && i === completedSteps;

          return `
            <div class="timeline-step ${isCompleted ? 'completed' : isCurrent ? 'current' : ''}">
              <div class="timeline-marker" aria-hidden="true"></div>
              <div class="timeline-content">
                <h4 class="timeline-title">${etape.nom}</h4>
                <div class="timeline-meta">${etape.duree} · ${etape.competences.join(', ')}</div>
                <p class="timeline-desc">Ressources : ${etape.ressources.join(', ')}</p>
              </div>
            </div>
          `;
        }).join('');
      },

      calculatePathProgress(pathId) {
        if (!window.AppData?.parcours[pathId]) return 0;
        const data = this.loadProgression();
        const total = window.AppData.parcours[pathId].etapes.length;
        const completed = Object.entries(data.checkboxes || {}).filter(([k, v]) => v && k.startsWith(pathId + '-')).length;
        return total > 0 ? Math.round((completed / total) * 100) : 0;
      },

      // --- Progression Data ---
      loadProgression() {
        try {
          const raw = localStorage.getItem('surlchemin.progression');
          return raw ? JSON.parse(raw) : { checkboxes: {}, badges: {}, lastVisit: null };
        } catch { return { checkboxes: {}, badges: {}, lastVisit: null }; }
      },

      toggleCheckbox(id, checked) {
        const data = this.loadProgression();
        data.checkboxes[id] = checked;
        data.lastVisit = new Date().toISOString();
        try {
          localStorage.setItem('surlchemin.progression', JSON.stringify(data));
        } catch { /* stockage indisponible ou quota dépassé */ }
      },

      formatDate(iso) {
        try {
          return new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'long', year: 'numeric' });
        } catch { return '—'; }
      },

      timeAgo(iso) {
        try {
          const diff = Date.now() - new Date(iso).getTime();
          const mins = Math.floor(diff / 60000);
          const hours = Math.floor(diff / 3600000);
          const days = Math.floor(diff / 86400000);
          if (mins < 1) return 'À l\'instant';
          if (mins < 60) return `Il y a ${mins} min`;
          if (hours < 24) return `Il y a ${hours} h`;
          if (days < 7) return `Il y a ${days} j`;
          return new Date(iso).toLocaleDateString('fr-FR');
        } catch { return '—'; }
      },

      // --- Scroll Animations ---
      animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              entry.target.style.animation = 'fadeIn 0.5s ease forwards';
            }
          });
        }, { rootMargin: '0px 0px -50px 0px', threshold: 0.1 });

        document.querySelectorAll('section, article, .card').forEach(el => observer.observe(el));
      }
    };

    // Initialize
    document.addEventListener('DOMContentLoaded', () => App.init());

    // Expose for debugging
    window.App = App;
  