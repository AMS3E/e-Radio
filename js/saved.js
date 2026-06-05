// ============================================================
// e-Radio App — Saved Screen Renderer
// ============================================================

const SavedScreen = {
  render() {
    const savedItems = APP_DATA.savedItems;

    return `
      <!-- Saved Header -->
      <div class="header">
        <div class="header__logo" style="font-size: 22px;">Saved</div>
        <div class="header__actions">
          <button class="header__icon-btn" aria-label="Search">
            <svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:var(--text-primary);fill:none;stroke-width:2;"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
          </button>
        </div>
      </div>

      <!-- Saved Content -->
      <div id="saved-content">
        ${savedItems.length === 0 ? this.renderEmpty() : this.renderList(savedItems)}
      </div>
    `;
  },

  renderEmpty() {
    return `
      <div class="saved-empty animate-in">
        <div class="saved-empty__icon">🔖</div>
        <h2 class="saved-empty__title">No Saved Programs</h2>
        <p class="saved-empty__text">
          Bookmark your favorite programs and podcasts to listen to them anytime, even offline.
        </p>
      </div>

      <!-- Suggested Programs to Save -->
      <div class="section-header">
        <h2 class="section-header__title">Suggested For You</h2>
      </div>
      ${APP_DATA.programs.slice(0, 4).map(program => `
        <div class="saved-item animate-in" data-program-id="${program.id}">
          <img class="saved-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
          <div class="saved-item__info">
            <p class="saved-item__title">${program.title}</p>
            <p class="saved-item__host">with ${program.host}</p>
            <p class="saved-item__meta">${program.time} • ${program.category}</p>
          </div>
          <div class="saved-item__actions">
            <button class="saved-item__btn save-btn" data-program-id="${program.id}" aria-label="Save ${program.title}">
              <svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>
            </button>
          </div>
        </div>
      `).join('')}
    `;
  },

  renderList(savedItems) {
    return savedItems.map(item => {
      const program = APP_DATA.programs.find(p => p.id === item.programId);
      if (!program) return '';

      return `
        <div class="saved-item animate-in" data-program-id="${program.id}">
          <img class="saved-item__image" src="${program.image}" alt="${program.title}" loading="lazy">
          <div class="saved-item__info">
            <p class="saved-item__title">${program.title}</p>
            <p class="saved-item__host">with ${program.host}</p>
            <p class="saved-item__meta">${program.time} • ${program.category}</p>
          </div>
          <div class="saved-item__actions">
            <button class="saved-item__btn" aria-label="Play">
              <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="var(--text-primary)"/></svg>
            </button>
            <button class="saved-item__btn saved-item__btn--remove remove-btn" data-program-id="${program.id}" aria-label="Remove">
              <svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>
          </div>
        </div>
      `;
    }).join('');
  },

  attachEvents() {
    // Save buttons
    document.querySelectorAll('.save-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const programId = btn.dataset.programId;
        this.saveProgram(programId);
        btn.innerHTML = `<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" fill="var(--accent)" stroke="var(--accent)"/></svg>`;
      });
    });

    // Remove buttons
    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        const programId = btn.dataset.programId;
        this.removeProgram(programId);
        // Re-render the saved content
        const content = document.getElementById('saved-content');
        if (content) {
          content.innerHTML = APP_DATA.savedItems.length === 0 ? this.renderEmpty() : this.renderList(APP_DATA.savedItems);
          this.attachEvents();
        }
      });
    });

    // Item click → open player
    document.querySelectorAll('.saved-item').forEach(item => {
      item.addEventListener('click', () => {
        App.openPlayer(item.dataset.programId);
      });
    });
  },

  saveProgram(programId) {
    if (!APP_DATA.savedItems.find(s => s.programId === programId)) {
      APP_DATA.savedItems.push({ programId, savedAt: new Date().toISOString() });
    }
  },

  removeProgram(programId) {
    APP_DATA.savedItems = APP_DATA.savedItems.filter(s => s.programId !== programId);
  }
};
