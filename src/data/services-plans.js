/** 首頁 #services 區塊與洽詢表單 — 方案文案與對照（BLUEPRINT.md） */

export const inquiryServiceOptions = [
  '前端網頁設計',
  '網站建置諮詢',
  'AI 諮詢顧問',
  '客製化軟體開發',
  '網站維護與代管',
  '其他需求／尚未決定',
]

/** 方案卡 id → 表單「想諮詢的方案」下拉選項 */
export const planInquiryMap = {
  'one-page': '前端網頁設計',
  responsive: '前端網頁設計',
  'multi-page': '網站建置諮詢',
  fullstack: '客製化軟體開發',
  maintenance: '網站維護與代管',
}

export function inquiryMessageTemplate(serviceLabel) {
  return `您好，我想諮詢【${serviceLabel}】，預計需求如下：\n\n`
}

export const servicesHero = {
  eyebrow: 'SERVICES & PRICING / 服務與建置方案',
  title: '專為個人品牌與中小商家打造的「一站式獨立官網」',
  subtitle:
    '從零到一規劃、設計、上線與長期維護，價格透明、無隱藏費用，讓你專心經營事業，技術交給我。',
  priceNote: '價格依方案需求分析後報價，不寫固定價',
}

export const pricingPlans = [
  {
    id: 'one-page',
    index: '01',
    name: '一頁式網站',
    nameEn: 'One-Page Website',
    price: '專案報價',
    audience: '個人品牌、活動宣傳、產品發表、快速建立線上名片',
    features: [
      '單頁流暢動線設計',
      '行動裝置 RWD 適配',
      '聯絡表單串接',
      '基礎 SEO 與社群分享預覽設定',
    ],
    delivery: '約 5–7 個工作天',
    example: { label: 'What2Eat', href: 'https://what2eat-web.pages.dev/' },
    cta: '諮詢此方案',
    featured: false,
  },
  {
    id: 'responsive',
    index: '02',
    name: '自適應網站',
    nameEn: 'Responsive Website',
    price: '專案報價',
    audience: '重視跨裝置瀏覽體驗的工作室與品牌主',
    features: [
      '手機、平板、桌機全尺寸完美自適應',
      '現代化互動動效與介面優化',
      '圖片載入效能調校',
      '基礎 SEO 架構',
    ],
    delivery: '約 7–10 個工作天',
    example: { label: '夢境日記官網', href: 'https://dreamdiary-start.pages.dev' },
    cta: '諮詢此方案',
    featured: false,
  },
  {
    id: 'multi-page',
    index: '03',
    name: '客製化多頁網站',
    nameEn: 'Custom Multi-Page Website',
    price: '專案報價',
    audience: '成長型企業、需要完整展示服務與案例的官方網站',
    features: [
      '首頁、關於我們、服務介紹、作品案例、聯絡我們等多頁架構',
      '專屬品牌視覺系統',
      '完整 RWD 適配與進階 SEO 結構',
    ],
    delivery: '約 14–21 個工作天',
    example: { label: '讀到這裡官網', href: 'https://readhere.pages.dev' },
    cta: '諮詢此方案',
    featured: true,
    badge: '熱門推薦',
  },
  {
    id: 'fullstack',
    index: '04',
    name: '前後端上稿系統',
    nameEn: 'Full-Stack CMS / Web App',
    price: '專案報價',
    audience: '需要自行頻繁更新文章、作品、最新消息或管理後台資料的團隊',
    features: [
      '專屬直覺化後台管理介面 (CMS)',
      '文章與圖片即時新增編輯功能',
      '資料庫串接與權限管理',
      '完整前後端部署',
    ],
    delivery: '依功能複雑度評估',
    examples: [
      { label: 'iTally', href: 'https://itally-app.pages.dev/' },
      { label: '2s-App', href: 'https://2s-app.pages.dev/' },
    ],
    cta: '預約系統評估',
    featured: false,
  },
]

export const maintenancePlan = {
  title: '年度安心維護方案',
  price: 'NT$ 5,000 / 年',
  features: [
    '網站定期備份',
    'SSL 安全憑證維護',
    '網域與主機代管協助',
    '每月最多 2 次既有文字或圖片微調（不包含新增頁面或功能改版）',
  ],
  addons: ['額外獨立分頁擴充', '多語系切換頁面', '基礎網站文案架構梳理'],
  cta: '諮詢維護方案',
  planId: 'maintenance',
}

export const cooperationSteps = [
  { n: '01', title: '填寫需求評估表', desc: '先透過表單確認目標與功能規格，再進行線上對焦，不浪費彼此時間。' },
  { n: '02', title: '確認報價與簽約', desc: '提供正式報價單，確認無誤並支付 50% 訂金後正式排程開工。' },
  { n: '03', title: '設計開發與微調', desc: '客戶提供完整圖文素材，完成初版後包含 2 次免費版面細節微調。' },
  { n: '04', title: '驗收上線與交付', desc: '支付尾款 50% 後正式上線，網站與主機帳號所有權全數交還客戶。' },
]

export const servicesFaq = [
  {
    q: '網域與主機歸誰？',
    a: '網域與主機以客戶名義申請，帳號與所有權 100% 歸客戶。',
  },
  {
    q: '主機費用誰付？',
    a: '網域與主機為第三方服務，相關費用由服務商直接收取，不包含在製作費用內。',
  },
  {
    q: '之後想改東西怎麼算？',
    a: '初版完成後包含 2 次免費版面細節微調；之後的文字或圖片微調可使用年度維護方案（每月最多 2 次）；新增頁面或功能改版不在維護範圍內，另行評估報價。',
  },
  {
    q: '年度維護方案包含什麼？',
    a: 'NT$5,000 / 年：網站定期備份、SSL 安全憑證維護、網域與主機代管協助、每月最多 2 次既有文字或圖片微調（不包含新增頁面或功能改版）。',
  },
  {
    q: '我需要先準備什麼？',
    a: '完整圖文素材（初版製作前提供）；若素材還在整理中，也可以先從需求評估開始，再一起梳理方向。',
  },
]

export const worksBridgeCopy = {
  lead: '這些作品來自不同的起點與規模——有的是一頁式工具，有的是多頁品牌官網，也有需要後台與資料串接的產品。',
  close: '若你正在思考自己的網站需要哪一種做法，下方的方案說明對照的是同一套設計與實作邏輯，而不是另一套服務。',
}

export const purposeOptions = [
  '建立品牌專業形象',
  '導流加 LINE 諮詢',
  '作品與案例展示',
  '活動或課程宣傳',
  '其他',
]

export const materialOptions = ['文字與照片皆已備妥', '正在整理中', '需要協助規劃方向']

export const timelineOptions = ['1 個月內', '1～2 個月', '先了解評估']