// ============================================================
// e-Radio App — Main Controller & Router
// ============================================================

const App = {
  currentTab: 'home',
  currentProgram: null,
  isPlayerOpen: false,

  // ── Initialize ──────────────────────────────────────────
  init() {
    this.renderStatusBar();
    this.renderScreens();
    this.renderBottomNav();
    this.renderMiniPlayer();
    this.renderPlayerScreen();
    this.navigateTo('home');
    this.startClock();
  },

  // ── Status Bar ──────────────────────────────────────────
  renderStatusBar() {
    // Integrated into each screen or omitted for simplicity
  },

  // ── Render Screen Containers ────────────────────────────
  renderScreens() {
    const app = document.getElementById('app');

    // Create screen containers
    const screens = ['home', 'schedule', 'library', 'saved'];
    screens.forEach(id => {
      const screen = document.createElement('div');
      screen.id = `screen-${id}`;
      screen.className = 'screen';
      app.appendChild(screen);
    });
  },

  // ── Bottom Navigation ───────────────────────────────────
  renderBottomNav() {
    const app = document.getElementById('app');
    const nav = document.createElement('nav');
    nav.className = 'bottom-nav';
    nav.id = 'bottom-nav';
    nav.setAttribute('role', 'tablist');

    const tabs = [
      {
        id: 'home',
        label: 'Home',
        icon: `<svg viewBox="0 0 24 24"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`
      },
      {
        id: 'schedule',
        label: 'Schedule',
        icon: `<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`
      },
      {
        id: 'library',
        label: 'Library',
        icon: `<svg viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`
      },
      {
        id: 'saved',
        label: 'Saved',
        icon: `<svg viewBox="0 0 24 24"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`
      }
    ];

    nav.innerHTML = tabs.map(tab => `
      <button class="nav-item ${tab.id === 'home' ? 'active' : ''}" 
              data-tab="${tab.id}" 
              role="tab"
              aria-selected="${tab.id === 'home'}"
              aria-label="${tab.label}"
              id="nav-${tab.id}">
        ${tab.icon}
        <span>${tab.label}</span>
      </button>
    `).join('');

    app.appendChild(nav);

    // Attach tab click events
    nav.addEventListener('click', (e) => {
      const tabBtn = e.target.closest('.nav-item');
      if (!tabBtn) return;
      this.navigateTo(tabBtn.dataset.tab);
    });
  },

  // ── Mini Player ─────────────────────────────────────────
  renderMiniPlayer() {
    const app = document.getElementById('app');
    const mini = document.createElement('div');
    mini.className = 'mini-player';
    mini.id = 'mini-player';
    mini.innerHTML = `
      <img class="mini-player__image" id="mini-player-image" src="" alt="">
      <div class="mini-player__info">
        <p class="mini-player__title" id="mini-player-title"></p>
        <p class="mini-player__host" id="mini-player-host"></p>
      </div>
      <button class="mini-player__play" id="mini-player-play" aria-label="Play/Pause">
        <svg viewBox="0 0 24 24" id="mini-play-icon">
          <rect x="6" y="4" width="4" height="16"/>
          <rect x="14" y="4" width="4" height="16"/>
        </svg>
      </button>
      <div class="mini-player__progress" id="mini-player-progress"></div>
    `;
    app.appendChild(mini);

    // Click mini player to open full player
    mini.addEventListener('click', (e) => {
      if (e.target.closest('#mini-player-play')) return; // Don't open player on play button click
      if (this.currentProgram) {
        this.openPlayer(this.currentProgram.id);
      }
    });

    // Mini player play/pause
    document.getElementById('mini-player-play')?.addEventListener('click', (e) => {
      e.stopPropagation();
      PlayerScreen.isPlaying = !PlayerScreen.isPlaying;
      this.updateMiniPlayer();
      if (PlayerScreen.isPlaying) {
        PlayerScreen.startProgress();
      } else {
        PlayerScreen.stopProgress();
      }
    });
  },

  showMiniPlayer(program) {
    this.currentProgram = program;
    const mini = document.getElementById('mini-player');
    const img = document.getElementById('mini-player-image');
    const title = document.getElementById('mini-player-title');
    const host = document.getElementById('mini-player-host');

    if (img) img.src = program.image;
    if (img) img.alt = program.title;
    if (title) title.textContent = program.title;
    if (host) host.textContent = `with ${program.host}`;

    mini.classList.add('visible');

    // Adjust screen padding for mini player
    document.querySelectorAll('.screen').forEach(s => {
      s.style.bottom = `${64 + 56}px`; // nav height + mini player height
    });
  },

  updateMiniPlayer() {
    const icon = document.getElementById('mini-play-icon');
    if (icon) {
      icon.innerHTML = PlayerScreen.isPlaying
        ? '<rect x="6" y="4" width="4" height="16"/><rect x="14" y="4" width="4" height="16"/>'
        : '<path d="M8 5v14l11-7z"/>';
    }
  },

  // ── Player Screen ──────────────────────────────────────
  renderPlayerScreen() {
    const app = document.getElementById('app');
    const player = document.createElement('div');
    player.className = 'player-screen';
    player.id = 'player-screen';
    app.appendChild(player);
  },

  openPlayer(programId) {
    const program = APP_DATA.programs.find(p => p.id === programId);
    if (!program) return;

    this.currentProgram = program;
    this.isPlayerOpen = true;

    const playerEl = document.getElementById('player-screen');
    playerEl.innerHTML = PlayerScreen.render(program);
    playerEl.classList.add('open');

    PlayerScreen.attachEvents();
    this.showMiniPlayer(program);
  },

  closePlayer() {
    this.isPlayerOpen = false;
    const playerEl = document.getElementById('player-screen');
    playerEl.classList.remove('open');
    PlayerScreen.stopProgress();
  },

  // ── Navigation ──────────────────────────────────────────
  navigateTo(tabId, extraData = null) {
    this.currentTab = tabId;

    // Update nav items
    document.querySelectorAll('.nav-item').forEach(item => {
      const isActive = item.dataset.tab === tabId;
      item.classList.toggle('active', isActive);
      item.setAttribute('aria-selected', isActive);
    });

    // Update screens
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });

    const targetScreen = document.getElementById(`screen-${tabId}`);
    if (targetScreen) {
      // Render content for the tab
      this.renderTabContent(tabId, targetScreen, extraData);
      targetScreen.classList.add('active');
    }
  },

  renderTabContent(tabId, container, extraData) {
    switch (tabId) {
      case 'home':
        container.innerHTML = HomeScreen.render();
        HomeScreen.attachEvents();
        break;
      case 'schedule':
        container.innerHTML = ScheduleScreen.render();
        ScheduleScreen.attachEvents();
        break;
      case 'library':
        if (extraData) {
          DiscoverScreen.viewStack = ['main'];
          container.innerHTML = DiscoverScreen.render();
          DiscoverScreen.attachEvents();
          DiscoverScreen.navigateToDetail(extraData.type, extraData.data);
        } else {
          DiscoverScreen.viewStack = ['main'];
          DiscoverScreen.currentDetail = null;
          container.innerHTML = DiscoverScreen.render();
          DiscoverScreen.attachEvents();
        }
        break;
      case 'saved':
        container.innerHTML = SavedScreen.render();
        SavedScreen.attachEvents();
        break;
    }
  },

  // ── Clock ───────────────────────────────────────────────
  startClock() {
    const updateTime = () => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      });
      const clockEl = document.getElementById('status-time');
      if (clockEl) clockEl.textContent = timeStr;
    };
    updateTime();
    setInterval(updateTime, 30000);
  }
};

// ── Boot ────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  App.init();
});
