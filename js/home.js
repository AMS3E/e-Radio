// ============================================================
// e-Radio App — Home Screen Renderer
// ============================================================

const HomeScreen = {
  render() {
    const liveProgram = APP_DATA.getCurrentLive();
    const trendingPrograms = APP_DATA.programs.slice(0, 5);
    const recentlyPlayed = APP_DATA.recentlyPlayed;

    return `
      <!-- Header -->
      <div class="header">
        <div class="header__logo">e<span>-</span>Radio</div>
        <div class="header__actions">
          <button class="header__icon-btn" id="home-search-btn" aria-label="Search">
            <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </button>
          <button class="header__avatar" id="profile-btn" aria-label="Profile">P</button>
        </div>
      </div>

      <!-- On Air Badge -->
      <div class="on-air-badge animate-in">
        <div class="on-air-badge__icon">
          <svg viewBox="0 0 24 24"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3z"/><path d="M17 11c0 2.76-2.24 5-5 5s-5-2.24-5-5" fill="none" stroke="currentColor" stroke-width="2"/><line x1="12" y1="19" x2="12" y2="23" stroke="currentColor" stroke-width="2"/></svg>
        </div>
        ON AIR NOW
      </div>

      <!-- Hero Card -->
      <div class="hero-card animate-in" id="hero-card" data-program-id="${liveProgram.id}">
        <img class="hero-card__image" src="${liveProgram.image}" alt="${liveProgram.title}" loading="eager">
        <div class="hero-card__overlay"></div>
        <div class="hero-card__content">
          <div class="hero-card__live-badge">
            <span class="pulse-dot"></span>
            LIVE
          </div>
          <h1 class="hero-card__title">${liveProgram.title}</h1>
          <p class="hero-card__host">with ${liveProgram.host}</p>
          <p class="hero-card__meta">${liveProgram.time} • ${liveProgram.category}</p>
          <p class="hero-card__description">${liveProgram.description}</p>
          <div class="hero-card__actions">
            <button class="listen-live-btn" id="listen-live-btn">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
              Listen Live
            </button>
            <div class="equalizer-bars">
              <span></span><span></span><span></span><span></span>
            </div>
          </div>
        </div>
      </div>

      <!-- Trending Programs -->
      <div class="section-header animate-in">
        <h2 class="section-header__title">Trending Programs</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      <div class="trending-scroll">
        ${trendingPrograms.map((p, i) => `
          <div class="trending-card animate-in" data-program-id="${p.id}" style="animation-delay: ${i * 0.06}s">
            <img class="trending-card__image" src="${p.image}" alt="${p.title}" loading="lazy">
            <p class="trending-card__title">${p.title}</p>
            <p class="trending-card__host">${p.host}</p>
          </div>
        `).join('')}
      </div>

      <!-- Recently Played -->
      <div class="section-header animate-in">
        <h2 class="section-header__title">Recently Played</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      ${recentlyPlayed.map(rp => {
        const program = APP_DATA.programs.find(p => p.id === rp.programId);
        if (!program) return '';
        return `
          <div class="recent-item animate-in" data-program-id="${program.id}">
            <img class="recent-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
            <div class="recent-item__info">
              <p class="recent-item__title">${program.title}</p>
              <p class="recent-item__meta">with ${program.host} • ${rp.playedAt}</p>
            </div>
            <button class="recent-item__play" aria-label="Play ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
            <button class="recent-item__more" aria-label="More options">•••</button>
          </div>
        `;
      }).join('')}

      <!-- Categories -->
      <div class="section-header animate-in">
        <h2 class="section-header__title">Categories</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      <div class="categories-scroll">
        ${APP_DATA.categories.slice(0, 5).map((cat, i) => `
          <div class="category-badge animate-in" data-category="${cat.id}" style="animation-delay: ${i * 0.06}s">
            <div class="category-badge__icon" style="background: ${cat.color}20; box-shadow: 0 0 12px ${cat.color}15;">
              ${cat.icon}
            </div>
            <span class="category-badge__name">${cat.name}</span>
          </div>
        `).join('')}
      </div>
    `;
  },

  attachEvents() {
    // Hero card click → open player
    const heroCard = document.getElementById('hero-card');
    if (heroCard) {
      heroCard.addEventListener('click', () => {
        const programId = heroCard.dataset.programId;
        App.openPlayer(programId);
      });
    }

    // Listen Live button
    const listenBtn = document.getElementById('listen-live-btn');
    if (listenBtn) {
      listenBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const heroCard = document.getElementById('hero-card');
        const programId = heroCard.dataset.programId;
        App.openPlayer(programId);
      });
    }

    // Trending cards → open player
    document.querySelectorAll('.trending-card').forEach(card => {
      card.addEventListener('click', () => {
        App.openPlayer(card.dataset.programId);
      });
    });

    // Recent items → open player
    document.querySelectorAll('.recent-item').forEach(item => {
      item.addEventListener('click', () => {
        App.openPlayer(item.dataset.programId);
      });
    });

    // Category badges → go to discover detail
    document.querySelectorAll('.category-badge').forEach(badge => {
      badge.addEventListener('click', () => {
        const catId = badge.dataset.category;
        const category = APP_DATA.getCategoryById(catId);
        if (category) {
          App.navigateTo('library', { type: 'category-detail', data: category });
        } else {
          App.navigateTo('library');
        }
      });
    });

    // See All buttons
    const seeAllButtons = document.querySelectorAll('.section-header__see-all');
    seeAllButtons.forEach((btn, idx) => {
      btn.addEventListener('click', () => {
        if (idx === 0) { // Trending Programs -> Go to Library with 'program' filter
          App.navigateTo('library');
          setTimeout(() => {
            const programPill = document.querySelector('.type-pill[data-type="program"]');
            if (programPill) programPill.click();
          }, 50);
        } else if (idx === 1) { // Recently Played -> Go to Saved tab
          App.navigateTo('saved');
        } else if (idx === 2) { // Categories -> Go to Library tab
          App.navigateTo('library');
        }
      });
    });
  }
};
