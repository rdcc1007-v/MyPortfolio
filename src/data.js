// Portfolio content: add projects here; categories drive the App / Web / Solution filters.
export const profile = {
  name: 'CC',
  tagline: '從想法、設計到程式實現，打造真正能被使用的數位產品。',
  status: 'Available for projects',
  intro: [
    '我是 CC，在台灣從事 UI/UX 設計、前端開發與網站策略。習慣從「為什麼要做」開始，把脈絡想清楚，再決定介面長什麼樣子。',
    '我偏好克制、可維護的設計：資訊層級清楚、元件可重複使用、無障礙與效能一開始就納入考量，而不是最後補上。',
    '這裡收錄的是我願意被細看的作品。每個專案都附上角色與脈絡，完整成果請到各產品官網查看。',
  ],
  social: [
    { label: 'GitHub', href: 'https://github.com/rdcc1007-v' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/cc-lee-516631119/' },
  ],
}

// Profile page (/profile) copy; links render in the profile card and the "Find me online" list.
export const about = {
  title: 'Senior UI/UX Designer',
  roles: ['SR. UI/UX DESIGNER', 'PLANNER', 'PM', 'PROJECT DESIGN'],
  lead: '我是 CC，一名資深 UI/UX 設計師。比起只交付漂亮的畫面，我更在意一個產品能不能被好好做完、被真正用好。從發想、規劃、專案管理到設計落地，我可以陪你走完整段路——需要方向時，我是顧問；需要人把事做完時，我捲起袖子執行。',
  facts: [
    ['Role', 'Senior UI/UX Designer'],
    ['Also', 'Planner · PM · Project Design'],
    ['Based', 'Taiwan'],
    ['Status', 'Open to opportunities'],
  ],
  links: [
    { label: 'GitHub', desc: '程式碼、實驗與開源專案', href: 'https://github.com/rdcc1007-v' },
    { label: 'Website', desc: 'CC Digital Studio 作品集官網', href: 'https://cclee-portfolio.pages.dev' },
    { label: 'LinkedIn', desc: '經歷與職涯紀錄', href: 'https://www.linkedin.com/in/cc-lee-516631119/' },
  ],
  hats: [
    { title: 'UI / UX Designer', icon: 'grid', desc: '使用者研究、資訊架構、流程與 Wireframe、視覺與設計系統。讓產品好看，更重要的是好用、好維護。' },
    { title: 'Planner', icon: 'sparkle', desc: '把模糊的想法變成清楚的藍圖：釐清目標與受眾、排定功能優先順序、定義 MVP 與上線路徑。' },
    { title: 'Project Manager', icon: 'layers', desc: '掌握時程、範圍與資源。拆解任務、串起設計與工程、管理風險與溝通，讓專案穩定交付。' },
    { title: 'Project Design', icon: 'compass', desc: '設計「專案本身」：合作流程、交付物與驗收標準，讓每個角色都清楚下一步是什麼。' },
  ],
  process: [
    { phase: 'Discover', title: '發想與診斷', desc: '訪談、現況盤點與競品觀察，先找到真正要解決的問題，而不是急著畫畫面。' },
    { phase: 'Plan', title: '規劃與提案', desc: '產品藍圖、功能範圍、時程與預算建議，讓決策有依據、團隊有共識。' },
    { phase: 'Design', title: '設計與原型', desc: '使用流程、Wireframe、高保真介面與可互動原型，在投入開發前先驗證。' },
    { phase: 'Build', title: '協作與執行', desc: '與工程團隊緊密協作，或親自完成前端實作，確保設計被如實落地。' },
    { phase: 'Launch', title: '上線與優化', desc: '驗收、上線、觀察數據與使用回饋，提出下一輪迭代的建議。' },
  ],
  modes: [
    { name: 'Advisory', title: '顧問模式', fit: '適合已有團隊，需要專業方向與第二意見的你。', items: ['產品與 UX 健檢', '需求梳理與規格建議', '設計審查與改善方向', '團隊協作流程建議'] },
    { name: 'Execution', title: '執行模式', fit: '適合需要有人把事情從頭做到完的你。', items: ['從規劃到設計一手包辦', '專案推進與進度管理', '設計與前端實作落地', '單一窗口，負責到底'] },
  ],
  toolkit: ['User Research', 'Information Architecture', 'User Flow', 'Wireframing', 'Prototyping', 'Design System', 'Figma', 'Product Planning', 'Project Management', 'Frontend (React / Vite)', 'AI-assisted Workflow'],
}

export const works = [
  {
    id: 'dream-diary', title: '夢境日記 Dream Diary', role: '把夢記下來，醒來再慢慢讀懂它。',
    serviceLabel: '形象官網 + App', planId: 'responsive',
    summary: 'Android App 已於 Google Play 上架，另有官網與網頁版。',
    categories: ['app', 'web'], tags: ['Android', 'Web'], status: 'Live on Play',
    visual: 'dream', short: 'DREAM DIARY', visualLabel: 'DREAM JOURNAL', visualTitle: 'Dream Diary',
    visualSub: 'A softer way to remember.', index: '01',
    highlights: ['Android App 與響應式網頁體驗', '產品識別、介面設計與前端實作'],
    links: [
      { label: '官網', href: 'https://dreamdiary-start.pages.dev' },
      { label: '網頁版', href: 'https://dreamdiary-web.pages.dev' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=app.dreamdiary.cc' },
      { label: 'Instagram', href: 'https://www.instagram.com/dreamdiary.cc' },
    ],
  },
  {
    id: 'readhere', title: '「讀到這裡」Readhere', role: '讀書的時候，把那一句話留下來。',
    serviceLabel: '形象官網 + Web App', planId: 'multi-page',
    summary: 'Android App 已於 Google Play 上架，另有官網與網頁版。',
    categories: ['app', 'web'], tags: ['Android', 'Web'], status: 'Live on Play',
    visual: 'read', short: 'READHERE', visualLabel: 'READING COMPANION', visualTitle: 'Readhere',
    visualSub: 'Keep the words that stay.', index: '02',
    highlights: ['閱讀筆記與文字摘錄體驗', '跨平台產品規劃與介面實作'],
    links: [
      { label: '官網', href: 'https://readhere.pages.dev' },
      { label: '網頁版', href: 'https://readhere-web.pages.dev' },
      { label: 'Google Play', href: 'https://play.google.com/store/apps/details?id=app.hiyori.readhere' },
      { label: 'Instagram', href: 'https://www.instagram.com/readhere.app' },
    ],
  },
  {
    id: 'itally', title: 'iTally 智慧記帳', role: '記帳不用很厲害，每天記一點就好。',
    serviceLabel: '帳號系統、資料庫、後台', planId: 'fullstack',
    summary: '雲端版記帳軟體，已上線。',
    categories: ['web', 'solution'], tags: ['Web', 'Cloud'], status: 'Live',
    visual: 'tally', short: 'iTALLY', visualLabel: 'SMART FINANCE', visualTitle: 'iTally',
    visualSub: 'Small steps, clearer numbers.', index: '03',
    highlights: ['雲端記帳流程與資料呈現', '以日常使用為核心的響應式介面'],
    links: [{ label: '前往網站', href: 'https://itally-app.pages.dev/' }],
  },
  {
    id: '2s-app', title: '2s-App', role: '時時問候情侶間的悄悄話，關於我們才有的密語。',
    serviceLabel: '會員同步', planId: 'fullstack',
    summary: '網頁版。',
    categories: ['web'], tags: ['Web'], status: 'Live',
    visual: 'couple', short: '2S APP', visualLabel: 'SHARED MOMENTS', visualTitle: '2s-App',
    visualSub: 'A language of your own.', index: '04',
    highlights: ['為兩人打造的私密共享空間', '以行動裝置為優先的互動設計'],
    links: [{ label: '前往網站', href: 'https://2s-app.pages.dev/' }],
  },
  {
    id: 'inote', title: 'iNote', role: '想法很多，先記下來再說。',
    serviceLabel: '雲端同步筆記', planId: 'fullstack',
    summary: '筆記軟體，網頁版。',
    categories: ['web'], tags: ['Web', 'Notes'], status: 'Live',
    visual: 'note', short: 'iNOTE', visualLabel: 'THOUGHTS & NOTES', visualTitle: 'iNote',
    visualSub: 'Catch a thought. Keep it.', index: '05',
    highlights: ['輕量化筆記與內容整理', '跨裝置響應式網頁介面'],
    links: [{ label: '前往網站', href: 'https://inote-seven.vercel.app/' }],
  },
  {
    id: 'ifit', title: 'iFit', role: '吃什麼、重多少，慢慢看見變化。',
    serviceLabel: '飲食紀錄、食物資料庫', planId: 'fullstack',
    summary: '熱量紀錄軟體，網頁版。',
    categories: ['web'], tags: ['Web', 'Health'], status: 'Live',
    visual: 'fit', short: 'iFIT', visualLabel: 'DAILY WELLNESS', visualTitle: 'iFit',
    visualSub: 'Notice your everyday progress.', index: '06',
    highlights: ['飲食與體重紀錄流程', '以趨勢觀察為核心的資訊設計'],
    links: [{ label: '前往網站', href: 'https://ifit-ten.vercel.app/' }],
  },
  {
    id: 'nous', title: 'NOUS', role: '推開五扇門，看看今天的自己最需要什麼。',
    serviceLabel: '互動測驗遊戲', planId: 'multi-page',
    summary: '內在探索遊戲，已上線。',
    categories: ['web'], tags: ['Web', 'Game'], status: 'Live',
    visual: 'nous', short: 'NOÛS', visualLabel: 'INNER EXPLORATION', visualTitle: 'NOÛS',
    visualSub: 'Five doors into the self.', index: '07',
    highlights: ['互動式自我探索體驗', '氛圍視覺、敘事與互動設計'],
    links: [{ label: '前往網站', href: 'https://nous-app-dh0.pages.dev/' }],
  },
]

export const lab = [
  { title: '今天吃什麼 What2Eat', desc: '不知道吃什麼，就讓轉盤決定。低壓力的決策小工具原型。', status: 'Prototype', href: 'https://what2eat-web.pages.dev/', serviceLabel: '一頁式工具型網站', planId: 'one-page' },
  { title: '我們的語言 UnMe', desc: '和喜歡的人，同步聽同一首歌。', status: 'Login required', href: 'https://unme-app.pages.dev/', serviceLabel: '即時互動', planId: 'fullstack' },
  { title: 'Potti – My Little Garden', desc: '種花養成遊戲，種下一棵種子，你的小花園，每天都在等你。「Potti Up. Bloom On!」', status: 'Live', href: 'https://potti.pages.dev/', serviceLabel: '遊戲化互動', planId: 'multi-page' },
]
