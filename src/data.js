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
    { label: 'LinkedIn', href: 'https://tw.linkedin.com/in/cc-li-516631119' },
  ],
}

export const works = [
  {
    id: 'dream-diary', title: '夢境日記 Dream Diary', role: '把夢記下來，醒來再慢慢讀懂它。',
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
    summary: '雲端版記帳軟體，已上線。',
    categories: ['web', 'solution'], tags: ['Web', 'Cloud'], status: 'Live',
    visual: 'tally', short: 'iTALLY', visualLabel: 'SMART FINANCE', visualTitle: 'iTally',
    visualSub: 'Small steps, clearer numbers.', index: '03',
    highlights: ['雲端記帳流程與資料呈現', '以日常使用為核心的響應式介面'],
    links: [{ label: '前往網站', href: 'https://itally-app.pages.dev/' }],
  },
  {
    id: '2s-app', title: '2s-App', role: '時時問候情侶間的悄悄話，關於我們才有的密語。',
    summary: '網頁版。',
    categories: ['web'], tags: ['Web'], status: 'Live',
    visual: 'couple', short: '2S APP', visualLabel: 'SHARED MOMENTS', visualTitle: '2s-App',
    visualSub: 'A language of your own.', index: '04',
    highlights: ['為兩人打造的私密共享空間', '以行動裝置為優先的互動設計'],
    links: [{ label: '前往網站', href: 'https://2s-app.pages.dev/' }],
  },
  {
    id: 'inote', title: 'iNote', role: '想法很多，先記下來再說。',
    summary: '筆記軟體，網頁版。',
    categories: ['web'], tags: ['Web', 'Notes'], status: 'Live',
    visual: 'note', short: 'iNOTE', visualLabel: 'THOUGHTS & NOTES', visualTitle: 'iNote',
    visualSub: 'Catch a thought. Keep it.', index: '05',
    highlights: ['輕量化筆記與內容整理', '跨裝置響應式網頁介面'],
    links: [{ label: '前往網站', href: 'https://inote-seven.vercel.app/' }],
  },
  {
    id: 'ifit', title: 'iFit', role: '吃什麼、重多少，慢慢看見變化。',
    summary: '熱量紀錄軟體，網頁版。',
    categories: ['web'], tags: ['Web', 'Health'], status: 'Live',
    visual: 'fit', short: 'iFIT', visualLabel: 'DAILY WELLNESS', visualTitle: 'iFit',
    visualSub: 'Notice your everyday progress.', index: '06',
    highlights: ['飲食與體重紀錄流程', '以趨勢觀察為核心的資訊設計'],
    links: [{ label: '前往網站', href: 'https://ifit-ten.vercel.app/' }],
  },
  {
    id: 'nous', title: 'NOUS', role: '推開五扇門，看看今天的自己最需要什麼。',
    summary: '內在探索遊戲，已上線。',
    categories: ['web'], tags: ['Web', 'Game'], status: 'Live',
    visual: 'nous', short: 'NOÛS', visualLabel: 'INNER EXPLORATION', visualTitle: 'NOÛS',
    visualSub: 'Five doors into the self.', index: '07',
    highlights: ['互動式自我探索體驗', '氛圍視覺、敘事與互動設計'],
    links: [{ label: '前往網站', href: 'https://nous-app-dh0.pages.dev/' }],
  },
]

export const lab = [
  { title: '今天吃什麼 What2Eat', desc: '不知道吃什麼，就讓轉盤決定。低壓力的決策小工具原型。', status: 'Prototype', href: 'https://what2eat-web.pages.dev/' },
  { title: '我們的語言 UnMe', desc: '和喜歡的人，同步聽同一首歌。', status: 'Login required', href: 'https://unme-app.pages.dev/' },
  { title: 'Potti – My Little Garden', desc: '種花養成遊戲，種下一棵種子，你的小花園，每天都在等你。「Potti Up. Bloom On!」', status: 'Live', href: 'https://potti.pages.dev/' },
]

export const services = ['前端網頁設計', '網站建置諮詢顧問', 'AI 諮詢顧問', '客製化軟體開發']
