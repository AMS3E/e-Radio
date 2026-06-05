// ============================================================
// e-Radio App — Data Layer
// All mock data for programs, schedule, categories, singers
// ============================================================

const APP_DATA = {
  // ── Programs ──────────────────────────────────────────────
  programs: [
    {
      id: 'morning-news',
      title: 'Morning News',
      host: 'Sarah Mitchell',
      time: '06:00 - 09:00',
      startHour: 6,
      endHour: 9,
      category: 'News & Talk',
      type: 'program',
      color: '#ff6b6b',
      image: 'assets/morning_news.png',
      description: 'Your essential morning update with the latest headlines, in-depth analysis, and expert opinions to start your day informed.',
      isLive: true,
      duration: '1:00:00'
    },
    {
      id: 'talk-hour',
      title: 'Talk Hour',
      host: 'David Lin',
      time: '08:00 - 10:00',
      startHour: 8,
      endHour: 10,
      category: 'News & Talk',
      type: 'podcast',
      color: '#4ecdc4',
      image: 'assets/talk_hour.png',
      description: 'Engaging conversations with thought leaders, innovators, and change-makers from around the world.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'music-mix',
      title: 'Music Mix',
      host: 'Top Hits All Day',
      time: '10:00 - 12:00',
      startHour: 10,
      endHour: 12,
      category: 'Music',
      type: 'program',
      color: '#e040fb',
      image: 'assets/music_mix.png',
      description: 'Non-stop chart-topping hits from Cambodia and around the world. The hottest tracks curated just for you.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'business-insight',
      title: 'Business Insight',
      host: 'Olivia Green',
      time: '12:00 - 14:00',
      startHour: 12,
      endHour: 14,
      category: 'Business',
      type: 'podcast',
      color: '#66bb6a',
      image: 'assets/business_insight.png',
      description: 'Market analysis, startup stories, and expert financial advice for the modern professional.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'afternoon-vibes',
      title: 'Afternoon Vibes',
      host: 'Jason Lee',
      time: '14:00 - 16:00',
      startHour: 14,
      endHour: 16,
      category: 'Lifestyle',
      type: 'program',
      color: '#ffa726',
      image: 'assets/afternoon_vibes.png',
      description: 'Chill beats, lifestyle tips, and feel-good conversations to carry you through the afternoon.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'evening-drive',
      title: 'Evening Drive',
      host: 'Mark Harris',
      time: '16:00 - 18:00',
      startHour: 16,
      endHour: 18,
      category: 'Music',
      type: 'program',
      color: '#ab47bc',
      image: 'assets/evening_drive.png',
      description: 'The perfect soundtrack for your drive home. Smooth transitions from day to night with the best music.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'sports-zone',
      title: 'The Sports Zone',
      host: 'Mike Stone',
      time: '18:00 - 20:00',
      startHour: 18,
      endHour: 20,
      category: 'Sports',
      type: 'program',
      color: '#ef5350',
      image: 'assets/sports_zone.png',
      description: 'Live scores, match analysis, and interviews with athletes. Your home for all things sports.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'night-lounge',
      title: 'Night Lounge',
      host: 'Smooth Sounds',
      time: '20:00 - 22:00',
      startHour: 20,
      endHour: 22,
      category: 'Music',
      type: 'program',
      color: '#5c6bc0',
      image: 'assets/night_lounge.png',
      description: 'Unwind with smooth jazz, lo-fi beats, and ambient soundscapes. The perfect end to your day.',
      isLive: false,
      duration: '2:00:00'
    },
    {
      id: 'weekend-stories',
      title: 'Weekend Stories',
      host: 'Emma Roberts',
      time: 'Sat 08:00 - 09:00',
      startHour: 8,
      endHour: 9,
      category: 'Lifestyle',
      type: 'podcast',
      color: '#8d6e63',
      image: 'assets/weekend_stories.png',
      description: 'Heartfelt stories, personal journeys, and inspiring tales from people who dare to dream.',
      isLive: false,
      duration: '1:00:00'
    },
    {
      id: 'health-you',
      title: 'Health & You',
      host: 'Dr. Alex',
      time: 'Fri 10:00 - 11:00',
      startHour: 10,
      endHour: 11,
      category: 'Lifestyle',
      type: 'podcast',
      color: '#26a69a',
      image: 'assets/health_you.png',
      description: 'Expert health advice, wellness tips, and the latest medical breakthroughs explained simply.',
      isLive: false,
      duration: '1:00:00'
    }
  ],

  // ── Categories ────────────────────────────────────────────
  categories: [
    { id: 'news', name: 'News & Talk', icon: '📰', color: '#ff6b6b' },
    { id: 'music', name: 'Music', icon: '🎵', color: '#e040fb' },
    { id: 'business', name: 'Business', icon: '💼', color: '#66bb6a' },
    { id: 'lifestyle', name: 'Lifestyle', icon: '🌿', color: '#4ecdc4' },
    { id: 'sports', name: 'Sports', icon: '⚽', color: '#ef5350' },
    { id: 'education', name: 'Education', icon: '📚', color: '#42a5f5' },
    { id: 'economy', name: 'Economy', icon: '📊', color: '#ffa726' },
    { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#ab47bc' },
    { id: 'politic', name: 'Politics', icon: '🏛️', color: '#78909c' }
  ],

  // ── Content Types ─────────────────────────────────────────
  contentTypes: [
    { id: 'all', name: 'All' },
    { id: 'podcast', name: 'Podcast' },
    { id: 'program', name: 'Program' },
    { id: 'live', name: 'Live' },
    { id: 'ambient', name: 'Ambient' }
  ],

  // ── Ambient Music Moods ───────────────────────────────────
  ambientMoods: [
    { id: 'working', name: 'Working', icon: '💻', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' },
    { id: 'studying', name: 'Studying', icon: '📖', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' },
    { id: 'designing', name: 'Designing', icon: '🎨', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)' },
    { id: 'reading', name: 'Reading', icon: '📕', gradient: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)' },
    { id: 'sleeping', name: 'Sleeping', icon: '🌙', gradient: 'linear-gradient(135deg, #a18cd1 0%, #fbc2eb 100%)' },
    { id: 'yoga', name: 'Yoga', icon: '🧘', gradient: 'linear-gradient(135deg, #fbc2eb 0%, #a6c1ee 100%)' },
    { id: 'lounge', name: 'Lounge', icon: '🍷', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)' },
    { id: 'relaxing', name: 'Relaxing', icon: '🌊', gradient: 'linear-gradient(135deg, #a1c4fd 0%, #c2e9fb 100%)' }
  ],

  // ── Khmer Singers ─────────────────────────────────────────
  singers: [
    {
      id: 'sin-sisamoth',
      name: 'Sin Sisamoth',
      nameKh: 'ស៊ីន ស៊ីសាមុត',
      genre: 'Classic',
      followers: '1.2M',
      color: '#ffd700',
      bio: 'The King of Khmer Music. Sin Sisamoth was Cambodia\'s most beloved singer, known for his romantic ballads and sentimental songs that defined the golden era of Cambodian music.',
      songs: [
        { title: 'Champa Battambang', duration: '4:32', plays: '2.1M' },
        { title: 'Bopha Angkor', duration: '3:45', plays: '1.8M' },
        { title: 'Stung Meanchey', duration: '5:10', plays: '1.5M' },
        { title: 'Prey Nokor', duration: '4:01', plays: '1.2M' }
      ]
    },
    {
      id: 'preab-sovath',
      name: 'Preab Sovath',
      nameKh: 'ព្រាប សុវត្ថិ',
      genre: 'Pop',
      followers: '2.8M',
      color: '#00e5ff',
      bio: 'One of the most popular modern Khmer pop artists. Preab Sovath\'s powerful vocals and emotional ballads have made him a household name across Cambodia.',
      songs: [
        { title: 'Bong Srolanh Oun', duration: '4:15', plays: '3.5M' },
        { title: 'Mnus Boak Brambey', duration: '3:52', plays: '2.9M' },
        { title: 'Kon Prous Nek Na', duration: '4:28', plays: '2.3M' },
        { title: 'Sne Ha Chong Kroy', duration: '3:40', plays: '1.9M' }
      ]
    },
    {
      id: 'tina',
      name: 'Tina',
      nameKh: 'ទីណា',
      genre: 'Pop / R&B',
      followers: '1.5M',
      color: '#ff4081',
      bio: 'A rising star in the Khmer pop scene. Tina blends modern R&B with traditional Khmer melodies to create a unique, fresh sound loved by younger audiences.',
      songs: [
        { title: 'Besdong Dek Leng', duration: '3:30', plays: '1.8M' },
        { title: 'Oun Nis Mean Songsar', duration: '4:05', plays: '1.4M' },
        { title: 'Sromai Sromai', duration: '3:22', plays: '1.1M' },
        { title: 'Khlach Bong Tov', duration: '3:55', plays: '900K' }
      ]
    },
    {
      id: 'vanna',
      name: 'Vanna',
      nameKh: 'វណ្ណា',
      genre: 'Pop',
      followers: '890K',
      color: '#7c4dff',
      bio: 'Known for her sweet voice and catchy pop tunes. Vanna has won multiple music awards and continues to captivate fans across Southeast Asia.',
      songs: [
        { title: 'Plerng Sne Bong', duration: '3:48', plays: '1.2M' },
        { title: 'Sok Sabay Chea Nich', duration: '4:12', plays: '950K' },
        { title: 'Chnam Oun 16', duration: '3:35', plays: '800K' },
        { title: 'Mean Oun Teat Hery', duration: '4:00', plays: '720K' }
      ]
    },
    {
      id: 'khem',
      name: 'Khem',
      nameKh: 'ខេម',
      genre: 'Pop / Rock',
      followers: '3.1M',
      color: '#ff6e40',
      bio: 'Cambodia\'s top male vocalist. Khem is famous for his powerful voice, emotional delivery, and genre-spanning discography from ballads to rock anthems.',
      songs: [
        { title: 'Bong Srolanh Oun Phorng', duration: '4:20', plays: '4.2M' },
        { title: 'Tngai Nis Bong Niyeay', duration: '3:55', plays: '3.1M' },
        { title: 'Monus Srey Kbal Mday', duration: '4:45', plays: '2.8M' },
        { title: 'Sranoh Sne Romdoul', duration: '3:38', plays: '2.2M' }
      ]
    },
    {
      id: 'meng-keo-pichenda',
      name: 'Meng Keo Pichenda',
      nameKh: 'ម៉េង កែវពេជ្ឆតា',
      genre: 'Classic',
      followers: '980K',
      color: '#69f0ae',
      bio: 'A legendary voice of the Cambodian golden era. Meng Keo Pichenda is celebrated for her timeless classic ballads and contributions to Khmer culture.',
      songs: [
        { title: 'Pka Mlis Plerng', duration: '4:10', plays: '1.3M' },
        { title: 'Tum Teav', duration: '5:25', plays: '980K' },
        { title: 'Besdong Kmouch', duration: '3:50', plays: '850K' },
        { title: 'Stung Sangke', duration: '4:30', plays: '720K' }
      ]
    },
    {
      id: 'sous-songveacha',
      name: 'Sous Songveacha',
      nameKh: 'ស៊ូស សុងវាចា',
      genre: 'Pop',
      followers: '750K',
      color: '#448aff',
      bio: 'A versatile pop artist known for heartfelt lyrics and smooth vocal style. Sous Songveacha connects deeply with audiences through emotional storytelling.',
      songs: [
        { title: 'Mek Oun Yum', duration: '3:42', plays: '890K' },
        { title: 'Bong Tha Bong Min Deng', duration: '4:18', plays: '670K' },
        { title: 'Sne Knong Besdong', duration: '3:55', plays: '540K' },
        { title: 'Tronapy Neak Na', duration: '4:05', plays: '480K' }
      ]
    },
    {
      id: 'nob-bayarith',
      name: 'Nob Bayarith',
      nameKh: 'ណូប បាយ៉ារិទ្ធ',
      genre: 'Pop / Dance',
      followers: '1.1M',
      color: '#ea80fc',
      bio: 'The dance-pop king of Cambodia. Nob Bayarith brings energy and fun to every performance with catchy hooks and infectious dance rhythms.',
      songs: [
        { title: 'La La La Love', duration: '3:28', plays: '1.5M' },
        { title: 'Dance All Night', duration: '3:45', plays: '1.2M' },
        { title: 'Sne Plerng Jet', duration: '4:02', plays: '980K' },
        { title: 'Party Phnom Penh', duration: '3:15', plays: '850K' }
      ]
    }
  ],

  // ── Ambient Tracks (linked to moods) ─────────────────────
  ambientTracks: {
    working: [
      { title: 'Focus Flow', artist: 'Ambient Studio', duration: '45:00', description: 'Deep concentration beats to power through your work.' },
      { title: 'Productivity Pulse', artist: 'LoFi Beats', duration: '60:00', description: 'Steady rhythms for sustained focus and creative output.' },
      { title: 'Office Zen', artist: 'Calm Waves', duration: '30:00', description: 'Minimal ambient sounds for a distraction-free workspace.' }
    ],
    studying: [
      { title: 'Study Sessions', artist: 'Brain Beats', duration: '50:00', description: 'Scientifically designed music for enhanced memory retention.' },
      { title: 'Library Ambience', artist: 'Nature Sounds', duration: '40:00', description: 'Quiet library atmosphere with soft page-turning sounds.' },
      { title: 'Exam Prep Mix', artist: 'Focus FM', duration: '55:00', description: 'Calm instrumental tracks for pre-exam study sessions.' }
    ],
    designing: [
      { title: 'Creative Canvas', artist: 'Art Beats', duration: '45:00', description: 'Inspirational soundscapes to fuel your creative vision.' },
      { title: 'Color Theory', artist: 'Synth Studio', duration: '35:00', description: 'Vibrant electronic atmospheres for design work.' },
      { title: 'Pixel Perfect', artist: 'Digital Waves', duration: '50:00', description: 'Modern ambient for UI/UX and graphic design flow.' }
    ],
    reading: [
      { title: 'Book Nook', artist: 'Fireplace FM', duration: '60:00', description: 'Warm, cozy ambience for getting lost in a good book.' },
      { title: 'Rainy Pages', artist: 'Rain Sounds', duration: '45:00', description: 'Gentle rain with soft piano for deep reading sessions.' },
      { title: 'Novel Notes', artist: 'Acoustic Dreams', duration: '40:00', description: 'Soft acoustic guitar with nature backgrounds.' }
    ],
    sleeping: [
      { title: 'Dreamscape', artist: 'Sleep FM', duration: '8:00:00', description: 'All-night ambient sounds for deep, restful sleep.' },
      { title: 'Night Whispers', artist: 'Ocean Sounds', duration: '6:00:00', description: 'Gentle ocean waves for peaceful slumber.' },
      { title: 'Starlight Lullaby', artist: 'Piano Dreams', duration: '4:00:00', description: 'Ultra-soft piano melodies to drift off to sleep.' }
    ],
    yoga: [
      { title: 'Morning Flow', artist: 'Zen Studio', duration: '30:00', description: 'Gentle, meditative music for your morning yoga practice.' },
      { title: 'Chakra Balance', artist: 'Healing Tones', duration: '45:00', description: 'Tibetan bowls and nature sounds for spiritual alignment.' },
      { title: 'Sunset Stretch', artist: 'Calm Yoga', duration: '35:00', description: 'Warm evening yoga soundtrack with sitar and flute.' }
    ],
    lounge: [
      { title: 'Velvet Evening', artist: 'Jazz Lounge', duration: '60:00', description: 'Smooth jazz and cocktail bar ambience for sophisticated evenings.' },
      { title: 'Golden Hour', artist: 'Chill FM', duration: '45:00', description: 'Sunset-inspired downtempo beats and warm synths.' },
      { title: 'Midnight Groove', artist: 'Deep House', duration: '50:00', description: 'Deep house rhythms for late-night relaxation.' }
    ],
    relaxing: [
      { title: 'Ocean Breeze', artist: 'Nature FM', duration: '60:00', description: 'Calming ocean waves and seagull calls for total relaxation.' },
      { title: 'Forest Bath', artist: 'Earth Sounds', duration: '45:00', description: 'Immersive forest ambience with birdsong and rustling leaves.' },
      { title: 'Cloud Drift', artist: 'Ambient Sky', duration: '50:00', description: 'Ethereal, floating soundscapes for complete unwinding.' }
    ]
  },

  // ── Helper: Get programs by category name ────────────────
  getProgramsByCategory(categoryName) {
    return this.programs.filter(p =>
      p.category.toLowerCase() === categoryName.toLowerCase()
    );
  },

  // ── Helper: Find category by id ──────────────────────────
  getCategoryById(catId) {
    return this.categories.find(c => c.id === catId);
  },

  // ── Schedule Data (days of the week) ──────────────────────
  getScheduleForDate(date) {
    // Returns the daily schedule - same programs but with live status based on current time
    const now = new Date();
    const isToday = date.toDateString() === now.toDateString();
    const currentHour = now.getHours();

    return this.programs.filter(p => p.startHour >= 6 && p.startHour <= 20).map(program => ({
      ...program,
      isLive: isToday && currentHour >= program.startHour && currentHour < program.endHour
    }));
  },

  // ── Get current live program ──────────────────────────────
  getCurrentLive() {
    const now = new Date();
    const currentHour = now.getHours();
    return this.programs.find(p =>
      currentHour >= p.startHour && currentHour < p.endHour
    ) || this.programs[0]; // fallback to first program
  },

  // ── Recently Played ──────────────────────────────────────
  recentlyPlayed: [
    { programId: 'weekend-stories', playedAt: 'Sat 08:00 – 09:00' },
    { programId: 'health-you', playedAt: 'Fri 10:00 – 11:00' }
  ],

  // ── Saved Items ───────────────────────────────────────────
  savedItems: [],

  // ── Helper: get week days around today ────────────────────
  getWeekDays() {
    const today = new Date();
    const dayOfWeek = today.getDay(); // 0=Sun, 1=Mon...
    const monday = new Date(today);
    monday.setDate(today.getDate() - (dayOfWeek === 0 ? 6 : dayOfWeek - 1));

    const days = [];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      days.push({
        name: dayNames[i],
        date: d.getDate(),
        fullDate: new Date(d),
        isToday: d.toDateString() === today.toDateString()
      });
    }
    return days;
  }
};
