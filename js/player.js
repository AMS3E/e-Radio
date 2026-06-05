// ============================================================
// e-Radio App — Player Screen Renderer
// ============================================================

const PlayerScreen = {
  currentProgram: null,
  isPlaying: true,
  progressPercent: 35,
  progressInterval: null,

  render(program) {
    this.currentProgram = program;

    // Find upcoming programs
    const programIdx = APP_DATA.programs.findIndex(p => p.id === program.id);
    const upcoming = APP_DATA.programs.filter((p, i) => i > programIdx).slice(0, 3);

    return `
      <!-- Player Header -->
      <div class="player__header">
        <button class="player__back" id="player-back" aria-label="Go back">
          <svg viewBox="0 0 24 24"><path d="M19 12H5"/><path d="M12 19l-7-7 7-7"/></svg>
        </button>
        <button class="player__more" aria-label="More options">•••</button>
      </div>

      <!-- Artwork -->
      <div class="player__artwork">
        <img src="${program.image}" alt="${program.title}">
        ${program.isLive ? `
          <div class="hero-card__live-badge">
            <span class="pulse-dot"></span>
            LIVE
          </div>
        ` : ''}
      </div>

      <!-- Program Info -->
      <div class="player__info">
        <h1 class="player__title">${program.title}</h1>
        <p class="player__host">with ${program.host}</p>
        <p class="player__meta">
          ${program.time}<span>•</span>${program.category}
        </p>
      </div>

      <!-- Description -->
      <p class="player__description">${program.description}</p>

      <!-- Action Buttons -->
      <div class="player__action-row">
        <button class="player__action-btn player__action-btn--primary" id="player-listen-btn">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px;"><path d="M8 5v14l11-7z"/></svg>
          Listen Live
        </button>
        <button class="player__action-btn player__action-btn--secondary" id="player-download-btn">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke-width:2;fill:none;">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
            <polyline points="7 10 12 15 17 10"/>
            <line x1="12" y1="15" x2="12" y2="3"/>
          </svg>
          Download
        </button>
        <button class="player__action-btn player__action-btn--secondary" id="player-reminder-btn">
          <svg viewBox="0 0 24 24" style="width:16px;height:16px;stroke-width:2;fill:none;">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
            <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
          </svg>
          Reminder
        </button>
      </div>

      <!-- Progress Bar -->
      <div class="player__progress">
        <div class="progress-bar" id="progress-bar">
          <div class="progress-bar__fill" id="progress-fill" style="width: ${this.progressPercent}%">
            <div class="progress-bar__thumb"></div>
          </div>
        </div>
      </div>
      <div class="player__time">
        <span id="player-current-time">32:15</span>
        <span id="player-total-time">${program.duration || '1:00:00'}</span>
      </div>

      <!-- Controls -->
      <div class="player__controls">
        <button class="control-btn control-btn--skip" id="skip-back-btn" aria-label="Rewind 15 seconds">
          <svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:var(--text-primary);">
            <path d="M12.5 8V4L6.5 8.5L12.5 13V9C15.81 9 18.5 11.69 18.5 15C18.5 18.31 15.81 21 12.5 21C9.19 21 6.5 18.31 6.5 15H4.5C4.5 19.42 8.08 23 12.5 23C16.92 23 20.5 19.42 20.5 15C20.5 10.58 16.92 7 12.5 7V8Z"/>
          </svg>
          <span style="position:absolute;font-size:8px;font-weight:800;margin-top:2px;">15</span>
        </button>

        <button class="control-btn" id="prev-btn" aria-label="Previous">
          <svg viewBox="0 0 24 24" style="width:28px;height:28px;fill:var(--text-primary);">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z"/>
          </svg>
        </button>

        <button class="control-btn control-btn--play" id="play-pause-btn" aria-label="Play/Pause">
          <svg viewBox="0 0 24 24" id="play-pause-icon">
            ${this.isPlaying
              ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
              : '<path d="M8 5v14l11-7z"/>'
            }
          </svg>
        </button>

        <button class="control-btn" id="next-btn" aria-label="Next">
          <svg viewBox="0 0 24 24" style="width:28px;height:28px;fill:var(--text-primary);">
            <path d="M6 18l8.5-6L6 6v12zM16 6v12h2V6h-2z"/>
          </svg>
        </button>

        <button class="control-btn control-btn--skip" id="skip-forward-btn" aria-label="Forward 15 seconds">
          <svg viewBox="0 0 24 24" style="width:24px;height:24px;fill:var(--text-primary);">
            <path d="M11.5 8V4L17.5 8.5L11.5 13V9C8.19 9 5.5 11.69 5.5 15C5.5 18.31 8.19 21 11.5 21C14.81 21 17.5 18.31 17.5 15H19.5C19.5 19.42 15.92 23 11.5 23C7.08 23 3.5 19.42 3.5 15C3.5 10.58 7.08 7 11.5 7V8Z"/>
          </svg>
          <span style="position:absolute;font-size:8px;font-weight:800;margin-top:2px;">15</span>
        </button>
      </div>

      <!-- Up Next -->
      ${upcoming.length > 0 ? `
        <div class="up-next">
          <div class="up-next__header">
            <h3 class="up-next__title">Up Next / Upcoming Episodes</h3>
            <button class="up-next__see-all">See All</button>
          </div>
          ${upcoming.map(p => `
            <div class="up-next__item" data-program-id="${p.id}">
              <img class="up-next__item-image" src="${p.image}" alt="${p.title}" loading="lazy">
              <div class="up-next__item-info">
                <p class="up-next__item-title">${p.title} with ${p.host}</p>
                <p class="up-next__item-meta">Today ${p.time}</p>
              </div>
              <button class="up-next__item-bell" aria-label="Set reminder for ${p.title}">
                <svg viewBox="0 0 24 24">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/>
                  <path d="M13.73 21a2 2 0 0 1-3.46 0"/>
                </svg>
              </button>
            </div>
          `).join('')}
        </div>
      ` : ''}
    `;
  },

  attachEvents() {
    // Back button
    const backBtn = document.getElementById('player-back');
    if (backBtn) {
      backBtn.addEventListener('click', () => {
        App.closePlayer();
      });
    }

    // Play/Pause
    const playPauseBtn = document.getElementById('play-pause-btn');
    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        this.isPlaying = !this.isPlaying;
        const icon = document.getElementById('play-pause-icon');
        if (icon) {
          icon.innerHTML = this.isPlaying
            ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
            : '<path d="M8 5v14l11-7z"/>';
        }

        // Update mini player
        App.updateMiniPlayer();

        if (this.isPlaying) {
          this.startProgress();
        } else {
          this.stopProgress();
        }
      });
    }

    // Progress bar click to seek
    const progressBar = document.getElementById('progress-bar');
    if (progressBar) {
      progressBar.addEventListener('click', (e) => {
        const rect = progressBar.getBoundingClientRect();
        const percent = ((e.clientX - rect.left) / rect.width) * 100;
        this.progressPercent = Math.max(0, Math.min(100, percent));
        const fill = document.getElementById('progress-fill');
        if (fill) {
          fill.style.width = `${this.progressPercent}%`;
        }
      });
    }

    // Skip buttons
    document.getElementById('skip-back-btn')?.addEventListener('click', () => {
      this.progressPercent = Math.max(0, this.progressPercent - 5);
      this.updateProgressUI();
    });

    document.getElementById('skip-forward-btn')?.addEventListener('click', () => {
      this.progressPercent = Math.min(100, this.progressPercent + 5);
      this.updateProgressUI();
    });

    // Save button (in player action row)
    document.getElementById('player-reminder-btn')?.addEventListener('click', () => {
      if (this.currentProgram) {
        SavedScreen.saveProgram(this.currentProgram.id);
      }
    });

    // Up next items
    document.querySelectorAll('.up-next__item').forEach(item => {
      item.addEventListener('click', () => {
        const programId = item.dataset.programId;
        const program = APP_DATA.programs.find(p => p.id === programId);
        if (program) {
          const playerEl = document.getElementById('player-screen');
          playerEl.innerHTML = this.render(program);
          this.attachEvents();
          App.showMiniPlayer(program);
        }
      });
    });

    // Start progress simulation if playing
    if (this.isPlaying) {
      this.startProgress();
    }
  },

  startProgress() {
    this.stopProgress();
    this.progressInterval = setInterval(() => {
      this.progressPercent += 0.1;
      if (this.progressPercent >= 100) {
        this.progressPercent = 0;
      }
      this.updateProgressUI();
    }, 500);
  },

  stopProgress() {
    if (this.progressInterval) {
      clearInterval(this.progressInterval);
      this.progressInterval = null;
    }
  },

  updateProgressUI() {
    const fill = document.getElementById('progress-fill');
    if (fill) {
      fill.style.width = `${this.progressPercent}%`;
    }
    // Update time display
    const totalSeconds = 3600; // 1 hour in seconds
    const currentSeconds = Math.floor((this.progressPercent / 100) * totalSeconds);
    const minutes = Math.floor(currentSeconds / 60);
    const seconds = currentSeconds % 60;
    const timeEl = document.getElementById('player-current-time');
    if (timeEl) {
      timeEl.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    }
  }
};
