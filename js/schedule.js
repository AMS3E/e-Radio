// ============================================================
// e-Radio App — Schedule Screen Renderer
// ============================================================

const ScheduleScreen = {
  selectedDate: null,

  render() {
    const weekDays = APP_DATA.getWeekDays();
    const today = weekDays.find(d => d.isToday);
    this.selectedDate = today ? today.fullDate : new Date();

    const schedule = APP_DATA.getScheduleForDate(this.selectedDate);
    const dateStr = this.formatDate(this.selectedDate);

    return `
      <!-- Schedule Header -->
      <div class="schedule-header">
        <h1 class="schedule-header__title">Schedule</h1>
      </div>

      <div class="header__actions" style="display:flex;justify-content:flex-end;padding:0 20px;margin-top:-8px;margin-bottom:12px;">
        <button class="header__icon-btn" aria-label="Search">
          <svg viewBox="0 0 24 24" style="width:18px;height:18px;stroke:var(--text-primary);fill:none;stroke-width:2;"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></svg>
        </button>
      </div>

      <!-- Day Selector -->
      <div class="day-selector" id="day-selector">
        ${weekDays.map(day => `
          <button class="day-pill ${day.isToday ? 'active today' : ''}" 
                  data-date="${day.fullDate.toISOString()}"
                  aria-label="${day.name} ${day.date}">
            <span>${day.name}</span>
            <span>${day.date}</span>
          </button>
        `).join('')}
      </div>

      <!-- Date Display -->
      <div class="date-display">
        <svg class="date-display__icon" viewBox="0 0 24 24">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
          <line x1="16" y1="2" x2="16" y2="6"/>
          <line x1="8" y1="2" x2="8" y2="6"/>
          <line x1="3" y1="10" x2="21" y2="10"/>
        </svg>
        <span class="date-display__text" id="date-display-text">${dateStr}</span>
        <button class="date-display__today" id="today-btn">Today</button>
      </div>

      <!-- Timeline -->
      <div class="timeline" id="schedule-timeline">
        ${this.renderTimeline(schedule)}
      </div>
    `;
  },

  renderTimeline(schedule) {
    // Sort by start hour
    const sorted = [...schedule].sort((a, b) => a.startHour - b.startHour);

    return sorted.map(program => {
      const height = (program.endHour - program.startHour) * 60;
      const startTime = `${String(program.startHour).padStart(2, '0')}:00`;
      const endTime = `${String(program.endHour).padStart(2, '0')}:00`;

      return `
        <div class="timeline-item animate-in" data-program-id="${program.id}">
          <div class="timeline-item__time">${startTime}</div>
          <div class="timeline-item__line"></div>
          <div class="timeline-item__card" style="background: ${program.color}20; border-left: 3px solid ${program.color}; min-height: ${Math.max(height * 0.8, 60)}px;">
            ${program.isLive ? `
              <div class="timeline-item__live">
                <span class="pulse-dot"></span>
                LIVE
              </div>
            ` : ''}
            <p class="timeline-item__title" style="color: ${program.color}">${program.title}</p>
            <p class="timeline-item__host">with ${program.host}</p>
            <p class="timeline-item__time-range">${startTime} - ${endTime}</p>
            ${program.isLive ? `
              <div class="timeline-item__equalizer">
                <div class="equalizer-bars">
                  <span style="background: ${program.color}"></span>
                  <span style="background: ${program.color}"></span>
                  <span style="background: ${program.color}"></span>
                  <span style="background: ${program.color}"></span>
                </div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');
  },

  formatDate(date) {
    const options = { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  },

  attachEvents() {
    // Day pill selection
    const daySelector = document.getElementById('day-selector');
    if (daySelector) {
      daySelector.addEventListener('click', (e) => {
        const pill = e.target.closest('.day-pill');
        if (!pill) return;

        // Update active state
        daySelector.querySelectorAll('.day-pill').forEach(p => p.classList.remove('active'));
        pill.classList.add('active');

        // Update schedule
        this.selectedDate = new Date(pill.dataset.date);
        const dateText = document.getElementById('date-display-text');
        if (dateText) {
          dateText.textContent = this.formatDate(this.selectedDate);
        }

        const timeline = document.getElementById('schedule-timeline');
        if (timeline) {
          const schedule = APP_DATA.getScheduleForDate(this.selectedDate);
          timeline.innerHTML = this.renderTimeline(schedule);
          this.attachTimelineEvents();
        }
      });
    }

    // Today button
    const todayBtn = document.getElementById('today-btn');
    if (todayBtn) {
      todayBtn.addEventListener('click', () => {
        const daySelector = document.getElementById('day-selector');
        const todayPill = daySelector.querySelector('.today');
        if (todayPill) {
          todayPill.click();
        }
      });
    }

    this.attachTimelineEvents();
  },

  attachTimelineEvents() {
    // Timeline items → open player
    document.querySelectorAll('.timeline-item').forEach(item => {
      item.addEventListener('click', () => {
        App.openPlayer(item.dataset.programId);
      });
    });
  }
};
