// ============================================================
// e-Radio App — Discover / Library Screen Renderer
// With sub-page navigation for categories, singers, moods
// ============================================================

const DiscoverScreen = {
  activeType: 'all',
  viewStack: ['main'], // navigation stack: 'main', 'category-detail', 'singer-detail', 'mood-detail'
  currentDetail: null,  // the data object for the current detail view

  render() {
    return `
      <!-- Discover Header -->
      <div class="header" id="discover-header">
        <div class="header__logo" style="font-size: 22px;">Library</div>
        <div class="header__actions">
          <button class="header__icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:var(--text-primary);fill:none;stroke-width:2;"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </button>
        </div>
      </div>

      <!-- Search Bar -->
      <div class="discover-search">
        <div class="search-bar" id="discover-search-bar">
          <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          <input type="text" placeholder="Search programs, podcasts, singers..." id="discover-search-input">
        </div>
      </div>

      <!-- Type Filter Pills -->
      <div class="type-filters" id="type-filters">
        ${APP_DATA.contentTypes.map(t => `
          <button class="type-pill ${t.id === this.activeType ? 'active' : ''}" data-type="${t.id}">
            ${t.name}
          </button>
        `).join('')}
      </div>

      <!-- Content Area -->
      <div id="discover-content">
        ${this.renderContent()}
      </div>
    `;
  },

  // ══════════════════════════════════════════════════════════
  // MAIN LIBRARY VIEW
  // ══════════════════════════════════════════════════════════
  renderContent() {
    if (this.activeType === 'ambient') {
      return this.renderAmbientSection();
    }

    return `
      <!-- Categories -->
      <div class="section-header">
        <h2 class="section-header__title">Categories</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      <div class="category-grid">
        ${APP_DATA.categories.map(cat => `
          <div class="category-card animate-in" data-category="${cat.id}" 
               style="border-color: ${cat.color}30; cursor: pointer;">
            <div class="category-card__icon">${cat.icon}</div>
            <p class="category-card__name">${cat.name}</p>
          </div>
        `).join('')}
      </div>

      <!-- Ambient Music -->
      <div class="section-header">
        <h2 class="section-header__title">Ambient Music</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      <div class="mood-scroll">
        ${APP_DATA.ambientMoods.map(mood => `
          <div class="mood-card animate-in" data-mood="${mood.id}" 
               style="background: ${mood.gradient}; cursor: pointer;">
            <span class="mood-card__icon">${mood.icon}</span>
            <span class="mood-card__name">${mood.name}</span>
          </div>
        `).join('')}
      </div>

      <!-- Discover by Singers -->
      <div class="section-header">
        <h2 class="section-header__title">Khmer Artists</h2>
        <button class="section-header__see-all">See All</button>
      </div>
      <div class="singer-grid">
        ${APP_DATA.singers.map(singer => `
          <div class="singer-card animate-in" data-singer="${singer.id}" style="cursor: pointer;">
            <div class="singer-card__avatar" 
                 style="background: linear-gradient(135deg, ${singer.color}, ${singer.color}88);">
              ${singer.name.charAt(0)}
            </div>
            <p class="singer-card__name">${singer.name}</p>
            <p class="singer-card__genre">${singer.genre}</p>
          </div>
        `).join('')}
      </div>

      <!-- Programs List (filtered by type) -->
      ${this.renderProgramsList()}
    `;
  },

  renderAmbientSection() {
    return `
      <div class="section-header">
        <h2 class="section-header__title">Choose Your Mood</h2>
      </div>
      <div class="category-grid" style="grid-template-columns: repeat(2, 1fr); gap: 12px;">
        ${APP_DATA.ambientMoods.map(mood => `
          <div class="mood-card animate-in" data-mood="${mood.id}" 
               style="background: ${mood.gradient}; width: 100%; height: 120px; border-radius: 16px; cursor: pointer;">
            <span class="mood-card__icon" style="font-size: 36px;">${mood.icon}</span>
            <span class="mood-card__name" style="font-size: 14px;">${mood.name}</span>
          </div>
        `).join('')}
      </div>
    `;
  },

  renderProgramsList() {
    let programs = APP_DATA.programs;

    if (this.activeType === 'podcast') {
      programs = programs.filter(p => p.type === 'podcast');
    } else if (this.activeType === 'program') {
      programs = programs.filter(p => p.type === 'program');
    } else if (this.activeType === 'live') {
      programs = programs.filter(p => p.isLive);
    }

    if (this.activeType !== 'all' && this.activeType !== 'ambient') {
      return `
        <div class="section-header">
          <h2 class="section-header__title">${this.activeType === 'podcast' ? 'Podcasts' : this.activeType === 'live' ? 'Live Now' : 'Programs'}</h2>
        </div>
        ${programs.map(program => `
          <div class="recent-item animate-in" data-program-id="${program.id}" style="cursor: pointer;">
            <img class="recent-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
            <div class="recent-item__info">
              <p class="recent-item__title">${program.title}</p>
              <p class="recent-item__meta">with ${program.host} • ${program.category}</p>
            </div>
            <button class="recent-item__play" aria-label="Play ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('')}
      `;
    }
    return '';
  },

  // ══════════════════════════════════════════════════════════
  // CATEGORY DETAIL PAGE
  // ══════════════════════════════════════════════════════════
  renderCategoryDetail(category) {
    const programs = APP_DATA.getProgramsByCategory(category.name);

    return `
      <!-- Category Detail Header -->
      <div class="detail-page animate-in">
        <div class="detail-page__hero" style="background: ${category.color}15; border-bottom: 1px solid ${category.color}30;">
          <button class="detail-page__back" id="detail-back" aria-label="Go back">
            <svg viewBox="0 0 24 24" style="width:22px;height:22px;stroke:var(--text-primary);fill:none;stroke-width:2;">
              <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div class="detail-page__hero-content">
            <div class="detail-page__hero-icon" style="background: ${category.color}25; font-size: 40px;">
              ${category.icon}
            </div>
            <h1 class="detail-page__hero-title">${category.name}</h1>
            <p class="detail-page__hero-meta">${programs.length} programs available</p>
          </div>
        </div>

        <!-- Programs in this category -->
        <div class="section-header">
          <h2 class="section-header__title">All Programs</h2>
        </div>
        ${programs.length > 0 ? programs.map((program, i) => `
          <div class="recent-item animate-in" data-program-id="${program.id}" style="cursor: pointer; animation-delay: ${i * 0.06}s;">
            <img class="recent-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
            <div class="recent-item__info">
              <p class="recent-item__title">${program.title}</p>
              <p class="recent-item__meta">with ${program.host} • ${program.time}</p>
            </div>
            <button class="recent-item__play" aria-label="Play ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('') : `
          <div class="saved-empty" style="min-height: 200px;">
            <div class="saved-empty__icon" style="font-size: 48px;">${category.icon}</div>
            <h2 class="saved-empty__title">Coming Soon</h2>
            <p class="saved-empty__text">New ${category.name.toLowerCase()} content is being added. Stay tuned!</p>
          </div>
        `}
      </div>
    `;
  },

  // ══════════════════════════════════════════════════════════
  // SINGER DETAIL PAGE
  // ══════════════════════════════════════════════════════════
  renderSingerDetail(singer) {
    return `
      <div class="detail-page animate-in">
        <!-- Singer Profile Header -->
        <div class="detail-page__hero singer-hero" style="background: linear-gradient(180deg, ${singer.color}20 0%, var(--bg-primary) 100%);">
          <button class="detail-page__back" id="detail-back" aria-label="Go back">
            <svg viewBox="0 0 24 24" style="width:22px;height:22px;stroke:var(--text-primary);fill:none;stroke-width:2;">
              <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div class="detail-page__hero-content" style="align-items: center;">
            <div class="singer-detail__avatar" style="background: linear-gradient(135deg, ${singer.color}, ${singer.color}88);">
              ${singer.name.charAt(0)}
            </div>
            <h1 class="detail-page__hero-title">${singer.name}</h1>
            <p class="singer-detail__kh-name">${singer.nameKh}</p>
            <div class="singer-detail__stats">
              <span class="singer-detail__stat">
                <strong>${singer.followers}</strong> followers
              </span>
              <span class="singer-detail__stat-divider">•</span>
              <span class="singer-detail__stat">${singer.genre}</span>
            </div>
            <div class="singer-detail__actions">
              <button class="player__action-btn player__action-btn--primary singer-detail__play-all" id="singer-play-all">
                <svg viewBox="0 0 24 24" style="width:16px;height:16px;"><path d="M8 5v14l11-7z"/></svg>
                Play All
              </button>
              <button class="player__action-btn player__action-btn--secondary">
                <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke-width:2;fill:none;">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                Follow
              </button>
            </div>
          </div>
        </div>

        <!-- Bio -->
        <p class="singer-detail__bio">${singer.bio || ''}</p>

        <!-- Songs -->
        <div class="section-header">
          <h2 class="section-header__title">Popular Songs</h2>
        </div>
        ${(singer.songs || []).map((song, i) => `
          <div class="song-item animate-in" data-singer="${singer.id}" data-song-index="${i}" style="cursor: pointer; animation-delay: ${i * 0.06}s;">
            <div class="song-item__number">${i + 1}</div>
            <div class="song-item__info">
              <p class="song-item__title">${song.title}</p>
              <p class="song-item__meta">${singer.name} • ${song.duration}</p>
            </div>
            <div class="song-item__plays">${song.plays}</div>
            <button class="song-item__play" aria-label="Play ${song.title}">
              <svg viewBox="0 0 24 24" style="width:18px;height:18px;fill:var(--text-primary);"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('')}

        <!-- Related Programs -->
        <div class="section-header" style="margin-top: 8px;">
          <h2 class="section-header__title">Featured In</h2>
        </div>
        ${APP_DATA.programs.slice(0, 3).map((program, i) => `
          <div class="recent-item animate-in" data-program-id="${program.id}" style="cursor: pointer; animation-delay: ${(i + 4) * 0.06}s;">
            <img class="recent-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
            <div class="recent-item__info">
              <p class="recent-item__title">${program.title}</p>
              <p class="recent-item__meta">with ${program.host} • ${program.time}</p>
            </div>
            <button class="recent-item__play" aria-label="Play ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('')}
      </div>
    `;
  },

  // ══════════════════════════════════════════════════════════
  // MOOD / AMBIENT DETAIL PAGE
  // ══════════════════════════════════════════════════════════
  renderMoodDetail(mood) {
    const tracks = APP_DATA.ambientTracks[mood.id] || [];

    return `
      <div class="detail-page animate-in">
        <!-- Mood Hero -->
        <div class="detail-page__hero mood-hero" style="background: ${mood.gradient};">
          <button class="detail-page__back" id="detail-back" aria-label="Go back">
            <svg viewBox="0 0 24 24" style="width:22px;height:22px;stroke:white;fill:none;stroke-width:2;">
              <path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/>
            </svg>
          </button>
          <div class="detail-page__hero-content" style="align-items: center;">
            <div class="mood-detail__icon">${mood.icon}</div>
            <h1 class="detail-page__hero-title" style="color: white; text-shadow: 0 2px 8px rgba(0,0,0,0.3);">${mood.name}</h1>
            <p class="detail-page__hero-meta" style="color: rgba(255,255,255,0.8);">${tracks.length} ambient tracks</p>
            <button class="player__action-btn" id="mood-play-all" style="background: rgba(255,255,255,0.25); color: white; backdrop-filter: blur(10px); margin-top: 8px;">
              <svg viewBox="0 0 24 24" style="width:16px;height:16px;fill:white;"><path d="M8 5v14l11-7z"/></svg>
              Play All
            </button>
          </div>
        </div>

        <!-- Ambient Tracks -->
        <div class="section-header">
          <h2 class="section-header__title">Tracks</h2>
        </div>
        ${tracks.map((track, i) => `
          <div class="ambient-track-item animate-in" data-mood="${mood.id}" data-track-index="${i}" style="cursor: pointer; animation-delay: ${i * 0.06}s;">
            <div class="ambient-track-item__icon" style="background: ${mood.gradient};">
              ${mood.icon}
            </div>
            <div class="ambient-track-item__info">
              <p class="ambient-track-item__title">${track.title}</p>
              <p class="ambient-track-item__meta">${track.artist} • ${track.duration}</p>
              <p class="ambient-track-item__desc">${track.description}</p>
            </div>
            <button class="ambient-track-item__play" aria-label="Play ${track.title}">
              <svg viewBox="0 0 24 24" style="width:20px;height:20px;fill:var(--text-primary);"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('')}

        <!-- Related Moods -->
        <div class="section-header" style="margin-top: 8px;">
          <h2 class="section-header__title">Related Moods</h2>
        </div>
        <div class="mood-scroll" style="padding-bottom: 20px;">
          ${APP_DATA.ambientMoods.filter(m => m.id !== mood.id).slice(0, 4).map(m => `
            <div class="mood-card animate-in" data-mood="${m.id}" style="background: ${m.gradient}; cursor: pointer;">
              <span class="mood-card__icon">${m.icon}</span>
              <span class="mood-card__name">${m.name}</span>
            </div>
          `).join('')}
        </div>
      </div>
    `;
  },

  // ══════════════════════════════════════════════════════════
  // NAVIGATION
  // ══════════════════════════════════════════════════════════
  navigateToDetail(type, data) {
    this.viewStack.push(type);
    this.currentDetail = data;

    const screen = document.getElementById('screen-library');
    if (!screen) return;

    let html = '';
    switch (type) {
      case 'category-detail':
        html = this.renderCategoryDetail(data);
        break;
      case 'singer-detail':
        html = this.renderSingerDetail(data);
        break;
      case 'mood-detail':
        html = this.renderMoodDetail(data);
        break;
    }

    screen.innerHTML = html;
    screen.scrollTop = 0;
    this.attachDetailEvents(type);
  },

  navigateBack() {
    this.viewStack.pop();
    this.currentDetail = null;

    const screen = document.getElementById('screen-library');
    if (!screen) return;

    screen.innerHTML = this.render();
    screen.scrollTop = 0;
    this.attachEvents();
  },

  // ══════════════════════════════════════════════════════════
  // EVENT HANDLERS
  // ══════════════════════════════════════════════════════════
  attachEvents() {
    // Type filter pills
    const typeFilters = document.getElementById('type-filters');
    if (typeFilters) {
      typeFilters.addEventListener('click', (e) => {
        const pill = e.target.closest('.type-pill');
        if (!pill) return;

        typeFilters.querySelectorAll('.type-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        this.activeType = pill.dataset.type;
        const content = document.getElementById('discover-content');
        if (content) {
          content.innerHTML = this.renderContent();
          this.attachContentEvents();
        }
      });
    }

    // Search input with live filtering
    const searchInput = document.getElementById('discover-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        if (query.length < 2) {
          // Reset to normal content
          const content = document.getElementById('discover-content');
          if (content) {
            content.innerHTML = this.renderContent();
            this.attachContentEvents();
          }
          return;
        }
        this.renderSearchResults(query);
      });
    }

    this.attachContentEvents();
  },

  renderSearchResults(query) {
    const matchedPrograms = APP_DATA.programs.filter(p =>
      p.title.toLowerCase().includes(query) ||
      p.host.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query)
    );
    const matchedSingers = APP_DATA.singers.filter(s =>
      s.name.toLowerCase().includes(query) ||
      s.nameKh.includes(query) ||
      s.genre.toLowerCase().includes(query)
    );

    const content = document.getElementById('discover-content');
    if (!content) return;

    content.innerHTML = `
      ${matchedPrograms.length > 0 ? `
        <div class="section-header">
          <h2 class="section-header__title">Programs</h2>
        </div>
        ${matchedPrograms.map(program => `
          <div class="recent-item animate-in" data-program-id="${program.id}" style="cursor: pointer;">
            <img class="recent-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
            <div class="recent-item__info">
              <p class="recent-item__title">${program.title}</p>
              <p class="recent-item__meta">with ${program.host} • ${program.category}</p>
            </div>
            <button class="recent-item__play" aria-label="Play ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
            </button>
          </div>
        `).join('')}
      ` : ''}

      ${matchedSingers.length > 0 ? `
        <div class="section-header">
          <h2 class="section-header__title">Artists</h2>
        </div>
        <div class="singer-grid">
          ${matchedSingers.map(singer => `
            <div class="singer-card animate-in" data-singer="${singer.id}" style="cursor: pointer;">
              <div class="singer-card__avatar" style="background: linear-gradient(135deg, ${singer.color}, ${singer.color}88);">
                ${singer.name.charAt(0)}
              </div>
              <p class="singer-card__name">${singer.name}</p>
              <p class="singer-card__genre">${singer.genre}</p>
            </div>
          `).join('')}
        </div>
      ` : ''}

      ${matchedPrograms.length === 0 && matchedSingers.length === 0 ? `
        <div class="saved-empty" style="min-height: 200px;">
          <div class="saved-empty__icon" style="font-size: 48px;">🔍</div>
          <h2 class="saved-empty__title">No results found</h2>
          <p class="saved-empty__text">Try a different search term</p>
        </div>
      ` : ''}
    `;

    this.attachContentEvents();
  },

  attachContentEvents() {
    // ── Program items → open player ──
    document.querySelectorAll('#discover-content .recent-item').forEach(item => {
      item.addEventListener('click', () => {
        App.openPlayer(item.dataset.programId);
      });
    });

    // ── Singer cards → open singer detail page ──
    document.querySelectorAll('.singer-card').forEach(card => {
      card.addEventListener('click', () => {
        const singerId = card.dataset.singer;
        const singer = APP_DATA.singers.find(s => s.id === singerId);
        if (singer) {
          this.navigateToDetail('singer-detail', singer);
        }
      });
    });

    // ── Category cards → open category detail page ──
    document.querySelectorAll('.category-card').forEach(card => {
      card.addEventListener('click', () => {
        const catId = card.dataset.category;
        const category = APP_DATA.getCategoryById(catId);
        if (category) {
          this.navigateToDetail('category-detail', category);
        }
      });
    });

    // ── Mood cards → open mood detail page ──
    document.querySelectorAll('.mood-card').forEach(card => {
      card.addEventListener('click', () => {
        const moodId = card.dataset.mood;
        const mood = APP_DATA.ambientMoods.find(m => m.id === moodId);
        if (mood) {
          this.navigateToDetail('mood-detail', mood);
        }
      });
    });
  },

  // ── Detail page events ──
  attachDetailEvents(type) {
    // Back button
    const backBtn = document.getElementById('detail-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        this.navigateBack();
      });
    }

    // Program items in detail pages → open player
    document.querySelectorAll('.detail-page .recent-item').forEach(item => {
      item.addEventListener('click', () => {
        App.openPlayer(item.dataset.programId);
      });
    });

    // Mood cards in related moods → open mood detail
    document.querySelectorAll('.detail-page .mood-card').forEach(card => {
      card.addEventListener('click', () => {
        const moodId = card.dataset.mood;
        const mood = APP_DATA.ambientMoods.find(m => m.id === moodId);
        if (mood) {
          this.viewStack.pop(); // replace current instead of stacking
          this.navigateToDetail('mood-detail', mood);
        }
      });
    });

    if (type === 'singer-detail') {
      // Song items → create a virtual program and open player
      document.querySelectorAll('.song-item').forEach(item => {
        item.addEventListener('click', () => {
          const singerId = item.dataset.singer;
          const songIndex = parseInt(item.dataset.songIndex);
          const singer = APP_DATA.singers.find(s => s.id === singerId);
          if (singer && singer.songs[songIndex]) {
            const song = singer.songs[songIndex];
            // Create a virtual program entry for the player
            const virtualProgram = {
              id: `${singerId}-song-${songIndex}`,
              title: song.title,
              host: singer.name,
              time: song.duration,
              category: singer.genre,
              type: 'music',
              color: singer.color,
              image: APP_DATA.programs[songIndex % APP_DATA.programs.length].image,
              description: `${song.title} by ${singer.name} (${singer.nameKh}). A beloved ${singer.genre.toLowerCase()} track with ${song.plays} plays.`,
              isLive: false,
              duration: song.duration
            };
            // Temporarily add to programs for player to find
            APP_DATA.programs.push(virtualProgram);
            App.openPlayer(virtualProgram.id);
          }
        });
      });

      // Play All button
      document.getElementById('singer-play-all')?.addEventListener('click', () => {
        // Play the first song
        const firstSong = document.querySelector('.song-item');
        if (firstSong) firstSong.click();
      });
    }

    if (type === 'mood-detail') {
      // Ambient track items → create a virtual program and open player
      document.querySelectorAll('.ambient-track-item').forEach(item => {
        item.addEventListener('click', () => {
          const moodId = item.dataset.mood;
          const trackIndex = parseInt(item.dataset.trackIndex);
          const mood = APP_DATA.ambientMoods.find(m => m.id === moodId);
          const tracks = APP_DATA.ambientTracks[moodId] || [];

          if (mood && tracks[trackIndex]) {
            const track = tracks[trackIndex];
            const virtualProgram = {
              id: `ambient-${moodId}-${trackIndex}`,
              title: track.title,
              host: track.artist,
              time: track.duration,
              category: `${mood.name} Ambient`,
              type: 'ambient',
              color: '#00e5ff',
              image: APP_DATA.programs[trackIndex % APP_DATA.programs.length].image,
              description: track.description,
              isLive: false,
              duration: track.duration
            };
            APP_DATA.programs.push(virtualProgram);
            App.openPlayer(virtualProgram.id);
          }
        });
      });

      // Play All button
      document.getElementById('mood-play-all')?.addEventListener('click', () => {
        const firstTrack = document.querySelector('.ambient-track-item');
        if (firstTrack) firstTrack.click();
      });
    }
  }
};
