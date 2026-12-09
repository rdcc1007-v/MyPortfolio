# INTEGRATION_PLAN — 服務與報價頁整合規劃書

> **專案**：cclee-portfolio（`rdcc1007-v/MyPortfolio`）  
> **正式網址**：https://cclee-portfolio.pages.dev  
> **文件目的**：為新增 `/services`（服務與方案）與引導式洽詢表單提供整合藍圖。  
> **狀態**：規劃階段 — **尚未實作任何程式變更**（本文件除外）。

---

## 0. 現有專案結構掃描（2026-12 快照）

```
MyPortfolio/
├── index.html                 # 單一 HTML 殼層，掛載 #root
├── package.json               # React 19 + Vite 6 + Tailwind 4
├── vite.config.js             # React、Tailwind、本機 /api/contact 中介
├── wrangler.toml              # Cloudflare Pages：dist
├── README.md
├── .env.example               # CONTACT_EMAIL、VITE_* 說明
├── .cursor/rules/             # 部署慣例（Pages Git，非 Actions）
├── functions/
│   └── api/
│       └── contact.js         # Pages Function（可選；目前上線表單未走此路）
└── src/
    ├── main.jsx               # createRoot → <App />
    ├── App.jsx                # 全站 UI、導覽、區塊、表單（單檔約 200+ 行）
    ├── index.css              # 設計 token + 全站自訂樣式（主樣式來源）
    └── data.js                # profile、works、lab、services（洽詢主題列表）
```

**架構特徵**

| 項目 | 現況 |
|------|------|
| 路由 | **無** `react-router`；單頁 + **錨點** `#work` `#approach` `#playground` `#contact` |
| 元件拆分 | 幾乎全在 `App.jsx`（`Header`、`WorkCard`、`ProjectDialog`、`ContactForm` 等） |
| 內容來源 | `src/data.js` 靜態資料 |
| 樣式 | **自訂 CSS class** 為主；Tailwind 4 僅透過 `@import "tailwindcss"` + `@theme` 提供 **設計 token**，元件內幾乎不用 utility class |
| 表單 | 瀏覽器 `fetch` → **FormSubmit** JSON（`VITE_FORM_ENDPOINT` 或內建預設 URL） |
| 部署 | Vite `npm run build` → `dist/`，Cloudflare Pages Git 整合 |

---

## 1. 現有技術棧與路由架構

### 1.1 技術棧

| 層級 | 技術 | 版本／備註 |
|------|------|------------|
| 框架 | **React** | 19（`react` / `react-dom`） |
| 建置 | **Vite** | 6 |
| 樣式 | **Tailwind CSS** | 4（`@tailwindcss/vite`）；**實際視覺以 `index.css` 為準** |
| 語言 | JavaScript（JSX） | 無 TypeScript |
| 字型 | Google Fonts | `DM Sans`、`Manrope`、`DM Mono`、`Noto Sans TC`（`index.html` + `index.css`） |
| 託管 | **Cloudflare Pages** | `wrangler.toml` → `pages_build_output_dir = "dist"` |
| 後端 | 無自有 API（上線） | 可選 `functions/api/contact.js` + 本機 Vite middleware |

**不是**：Next.js、Astro、Vue、純靜態多 HTML 分頁。

### 1.2 頁面切換方式

- **目前**：同一 `App` 內多個 `<section>`，`Header` 內 `<a href="#work">` 等錨點導覽。
- **`html` 設定**：`scroll-behavior: smooth`、`scroll-padding-top: 90px`（配合 sticky header）。
- **深連結**：僅支援 hash（如 `#contact`），**不支援** `/services` 這類 path。

### 1.3 新增 `/services` 時的路由策略（建議）

要在 Cloudflare Pages 上正確處理 **直接開啟** `https://cclee-portfolio.pages.dev/services` 與瀏覽器重新整理，需引入 **client-side routing + SPA fallback**：

| 方案 | 作法 | 優點 | 注意 |
|------|------|------|------|
| **A（建議）** | 安裝 `react-router-dom`，`main.jsx` 包 `<BrowserRouter>`，`App` 拆為 `HomePage` + `ServicesPage` | 與現有 React 一致、易帶 query（套餐 id） | 需 `public/_redirects` 或 Pages `_routes.json`：`/* /index.html 200` |
| B | 維持單頁，Services 改為 `#services` 大區塊 | 改動最小 | **不符合**「獨立 `/services` URL」需求 |
| C | Vite MPA 第二入口 `services.html` | 無 router | 兩套殼層、Header 重複，不利維護 |

**建議採用方案 A**，並在規劃實作時新增：

- `public/_redirects`（內容：`/* /index.html 200`）或 Cloudflare Pages 等效 SPA 規則  
- `src/pages/HomePage.jsx`（現有首頁區塊搬移）  
- `src/pages/ServicesPage.jsx`（服務與方案）  
- `src/components/Layout.jsx`（共用 `Header`、`Footer`）

---

## 2. 視覺設計規範提取（融入「極簡高級質感」）

以下 token 與 pattern 來自 `src/index.css` 的 `@theme` 與既有 class，**服務頁應複用同名 class 或延伸，避免另起一套視覺語言**。

### 2.1 色彩

| 角色 | 值 | 用途 |
|------|-----|------|
| Paper（背景） | `#F4F3ED` | 全站底色、`theme-color` |
| Ink（主文字／按鈕底） | `#20211F` | 標題、`.button-dark`、filter active |
| Muted 文字 | `#77796F`、`#73756c`、`#686a62` | 內文、說明、hero 副標 |
| Lime（強調） | `#D6F36A` | 品牌點、hover 箭頭、contact 區背景 `var(--color-lime)` |
| Lime 變體 | `#a8c83f`（`.lime-dot`）、`#91a66b`（availability 點）、`#7d963e`（連結 hover） | 點綴 |
| 邊框 | `#20211f19` ~ `#20211f35`（約 10%–21% 黑） | header 底、區塊分隔、卡片 |
| 區塊底色 | `#e9e9e1` | Approach 區、lab hover |
| 作品視覺底 | 各 `#e5dff0` 等柔和色塊 | 僅作品卡；服務頁可用 **paper + 細線** 為主，少量 lime 點綴 |

### 2.2 字型

| Token | 字型棧 | 用途 |
|-------|--------|------|
| `--font-sans` | DM Sans, Noto Sans TC, system-ui | 內文、表單 |
| `--font-display` | Manrope, Noto Sans TC | **大標**（hero、h2） |
| `--font-mono` | DM Mono | eyebrow、編號、標籤、footer |

**標題節奏**

- 區塊大標：`.section-heading h2` — `clamp(48px, 6vw, 76px)`，letter-spacing **-0.075em**，`<em>` 為較輕字重（500）。
- Eyebrow：`.eyebrow` — 10px mono、uppercase、字距 0.1em，常見格式 `01 / SELECTED WORK`。

### 2.3 版型與間距

- 內容寬度：`.section-shell` → `min(1240px, calc(100% - 80px))`（手機見 `@media` 改 48px / 40px）。
- Header：高 76px、sticky、`backdrop-filter: blur(16px)`。
- 區塊垂直節奏：work / playground 約 `padding-top/bottom: 145px`；contact 使用 **全寬 lime 底**。

### 2.4 圓角、邊框、互動

| 元素 | 風格 |
|------|------|
| 品牌圓標 | `.brand-mark` 圓形 31px，黑底 + lime 字 |
| 卡片箭頭 | 圓形 34px 框線；hover → lime 底 + 旋轉 45° |
| 按鈕 | `.button` 微上浮 `translateY(-3px)`；`.button-dark` 黑底白字 |
| 文字連結 | `.text-link`、`.contact-email` — **底線邊框** 1px，非實心按鈕 |
| 標籤 | `.tag-list span` — 9px mono + 1px 框，**小圓角由 padding 營造，非大圓角卡片風** |
| 作品視覺 | `.project-visual` **無大圓角**；窗口 `.visual-window` 微傾斜 -4deg |
| 動效 | `.reveal` 進場；`prefers-reduced-motion` 已降級 |

### 2.5 服務頁 UI 建議（對齊現有語言）

- 方案卡：白／paper 底 + `1px solid #20211f25`，**避免**厚重陰影；價格用 display 字級，說明用 13px / line-height 1.9。
- CTA：主按鈕用 `.button.button-dark`，次要用 `.text-link` 或框線圓箭頭（同 `.card-arrow` 語彙）。
- 編號：方案可用 `01 / STARTER` 格式 eyebrow，與 Works / Playground 一致。

### 2.6 圖示

- 內嵌 SVG：`App.jsx` 內 `Icon` + `iconPaths`（stroke 1.6、arrow / arrowRight）。新頁應 **沿用同一 `Icon` 元件**（建議之後抽至 `src/components/Icon.jsx`）。

---

## 3. 檔案新增與修改清單

### 3.1 目標功能摘要

1. 獨立 **`/services`**：服務說明、方案／報價區、每方案 CTA。  
2. **Navbar** 新增 **Services**（與 Works 等同層級）。  
3. **首頁底部**（contact 之前或 contact 內）**導流橫幅** → `/services` 或 `/services#plans`。  
4. **洽詢表單**：引導式需求評估 + **從方案自動帶入套餐名稱**；寄信改 **Web3Forms**（無後端）。

---

### 3.2 建議新增檔案

| 路徑 | 說明 |
|------|------|
| `INTEGRATION_PLAN.md` | 本規劃書（已建立） |
| `public/_redirects` | SPA fallback（`/* /index.html 200`） |
| `src/main.jsx` | 修改：包 `BrowserRouter` |
| `src/App.jsx` | 修改：改為路由殼層 `<Routes>` |
| `src/pages/HomePage.jsx` | 自現有 `App` 搬移 `#top`～contact 前內容 + 導流橫幅 |
| `src/pages/ServicesPage.jsx` | 服務與方案主頁 |
| `src/components/Layout.jsx` | `Header` + `children` + `Footer` |
| `src/components/Header.jsx` | 自 `App.jsx` 抽出；nav 含 Services |
| `src/components/Footer.jsx` | 自 `App.jsx` 抽出 |
| `src/components/ServicesCtaBanner.jsx` | 首頁導流橫幅 |
| `src/components/PricingCard.jsx` | 單一方案卡（可選） |
| `src/components/InquiryForm.jsx` | 引導式表單（取代或包裝 `ContactForm`） |
| `src/data/services-plans.js` | **方案文案、價格區間、功能列表**（與洽詢主題分離） |
| `src/data.js` | 保留；建議將 `export const services` **重新命名** 為 `contactTopics` 等，避免與 Services 頁語意衝突 |

可選（品質／維護）：

- `src/components/Icon.jsx`、`Reveal.jsx`、`ProjectDialog.jsx` 等自 `App.jsx` 漸進拆分  
- `src/hooks/usePlanFromUrl.js` — 解析 `?plan=`、`location.state`

---

### 3.3 建議修改檔案

| 路徑 | 變更 |
|------|------|
| `package.json` | 新增依賴：`react-router-dom` |
| `index.html` | 可為 `/services` 預留 title 由 React `document.title` 或 router 設定 |
| `src/index.css` | 新增 `.services-*`、`.pricing-*`、`.inquiry-*`、`.services-cta-banner`（**延伸現有 token，不引入新色系**） |
| `.env.example` | 新增 `VITE_WEB3FORMS_ACCESS_KEY=`；標註 FormSubmit 是否保留為 fallback |
| `README.md` | 補 `/services`、Web3Forms、環境變數說明 |
| `vite.config.js` | 無需為 Web3Forms 加 proxy（瀏覽器直連 `api.web3forms.com`） |

**暫不建議改動（除非日後下線 FormSubmit）**

- `functions/api/contact.js`、`vite.config.js` 內 `localContactApi` — 與新表單並存期可保留給本機除錯。

---

### 3.4 如何新增 `/services` 頁面

**內容結構建議（ServicesPage）**

1. **Hero 子區** — eyebrow：`SERVICES & PRICING`；標題呼應現有句型（display + em 行）。  
2. **服務範圍** — 對應現有 `data.js` 四項洽詢主題，可擴寫為段落 + 子服務列表。  
3. **方案區**（`id="plans"`）— 2～4 張方案卡（名稱、適合對象、交付項目、價格「起」、時程參考）。  
4. **流程** — 簡化版 approach（洽談 → 評估 → 設計開發 → 交付）。  
5. **底部 CTA** — 連到同頁 `#inquiry` 或首頁 `/#contact` 並帶 `plan` query。

**路由**

```text
/           → HomePage
/services   → ServicesPage
/services?plan=starter → ServicesPage（預選方案，捲動至表單）
/#contact?plan=starter → HomePage 聯絡區（若表單留首頁）
```

**資料**

- 方案靜態內容放 `src/data/services-plans.js`，方便 CC 只改資料不改版。

---

### 3.5 Navbar 新增 `Services`

**現況**（`Header` / `App.jsx` L44）：

```text
#work → Works | #approach → Approach | #playground → Playground | #contact → Contact
```

**建議**

| 標籤 | 連結 | 備註 |
|------|------|------|
| Works | `/` 或 `/#work` | 首頁錨點；在 Services 頁時用 `/#work` |
| Approach | `/#approach` | 同上 |
| Playground | `/#playground` | 同上 |
| **Services** | **`/services`** | 新項目；建議放在 Playground 與 Contact 之間 |
| Contact | `/#contact` 或 `/services#inquiry` | 可統一導向含表單的區塊 |

實作要點：

- 使用 `react-router-dom` 的 `<Link to="/services">`。  
- 從 Services 頁回首頁區塊：`to="/#work"` 或在 `HomePage` mount 時讀 `location.hash` 捲動。  
- 手機版 `.nav.is-open` 點選後關閉選單（延續現有 `setMenuOpen(false)`）。

---

### 3.6 首頁底部導流橫幅

**位置建議**：`#playground` 與 `#contact` 之間，或 contact 區上方獨立 strip。

**版型建議**（對齊現有元件）：

- 容器：`section-shell` + 淺底 `#e9e9e1` 或細框 paper 卡。  
- 文案例：標題 display 一行 + 一句 muted 說明。  
- CTA：`.button.button-dark`「查看服務與方案」→ `/services`；次 CTA `.text-link`「直接洽詢」→ `/#contact`。

**元件**：`ServicesCtaBanner.jsx`，僅在 `HomePage` 引用。

---

### 3.7 洽詢表單升級（引導式 + 套餐帶入 + Web3Forms）

#### 現況

- `ContactForm` 單頁單次送出：name、email、service（radio，來自 `data.js` 的 `services` 陣列）、message。  
- POST JSON 至 FormSubmit；subject 含服務類型。

#### 目標

- **引導式**：2～4 步（例如：選方案 → 專案類型 → 預算／時程 → 聯絡方式與需求描述）。  
- **自動帶入套餐**：從 Services 頁方案卡 CTA 傳遞 `planId` / `planName`（URL query 或 `Link state`）。  
- **Web3Forms**：`POST https://api.web3forms.com/submit`，body 含 `access_key`（僅 env，不進 git）。

#### 建議欄位映射（寄到信箱）

| 欄位 | Web3Forms key | 來源 |
|------|----------------|------|
| access_key | `access_key` | `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` |
| 姓名 | `name` | 步驟最後 |
| Email | `email` | 步驟最後 |
| 主旨 | `subject` | 模板：`【Portfolio 需求評估】{planName} · {name}` |
| 內文 | `message` | 彙整：方案、洽詢主題、預算、時程、描述 |
| 自訂 | `plan`、`service_type`、`budget`、`timeline` | Web3Forms 支援自訂欄位（會進 email） |
| 蜜罐 | `botcheck` 或 Web3Forms honeypot 欄位 | 防 spam |

#### 套餐帶入流程

```mermaid
flowchart LR
  A[Services 方案卡 CTA] -->|"/services?plan=starter#inquiry"| B[ServicesPage]
  B --> C[usePlanFromUrl 寫入 form state]
  C --> D[步驟 1 顯示已選 Starter 可改]
  D --> E[Submit Web3Forms]
  A2[首頁橫幅 / Navbar Contact] -->|無 plan| F[表單方案下拉可選]
```

- **單一真相**：`services-plans.js` 定義 `id`、`name`、`priceLabel`；CTA 只傳 `id`。  
- **向後相容**：`/#contact` 仍可顯示精簡版表單或連到 `/services#inquiry`。

#### 與 FormSubmit 的關係（建議）

| 階段 | 策略 |
|------|------|
| 實作期 | 以 Web3Forms 為唯一上線端點；`VITE_FORM_ENDPOINT` 保留一版 fallback（feature flag） |
| 驗收後 | README 改為 Web3Forms；FormSubmit 預設 URL 可自 `App.jsx` 移除 |

#### UX 要點

- 步驟指示器用 **mono 小字 + 底線**（同 filter-row 風格），不用厚重 stepper。  
- 錯誤與成功訊息沿用 `.form-bottom span[role=status]` 模式。  
- `prefers-reduced-motion` 下步驟切換用 opacity，避免大幅位移。

---

## 4. 實作階段建議（供排程）

| 階段 | 內容 | 風險 |
|------|------|------|
| **P0** | `react-router-dom` + `_redirects` + Layout 抽離 | Pages SPA 設定錯誤會 404 |
| **P1** | `ServicesPage` + `services-plans.js` + 樣式 | 內容量未完成可先 placeholder |
| **P2** | Header Services、Home CTA 橫幅 | 導覽 hash 與 path 混用需測試 |
| **P3** | `InquiryForm` + Web3Forms + plan query | Access key 僅能放 CF Pages env |
| **P4** | 拆 `App.jsx`、README、無障礙與手機 QA | — |

---

## 5. 部署與環境變數（Web3Forms）

| 變數 | 環境 | 說明 |
|------|------|------|
| `VITE_WEB3FORMS_ACCESS_KEY` | Cloudflare Pages Production / Preview | Web3Forms 後台取得；**必須** VITE_ 前綴才會進 client bundle |
| `VITE_CONTACT_EMAIL` | 選填 | 延續顯示 mailto |
| `CONTACT_EMAIL` | 僅本機 / 舊 Function | 與 Web3Forms 無關 |

部署流程不變：push `main` → Cloudflare Pages Git 建置（見 `.cursor/rules/cloudflare-pages-deploy.mdc`）。

---

## 6. 驗收檢查清單（實作完成後）

- [ ] 直接開啟 `/services` 與重新整理不 404  
- [ ] Navbar 五項導覽在 desktop / mobile 正常  
- [ ] 方案 CTA 開啟表單且 **預選套餐正確**  
- [ ] Web3Forms 送信成功、信箱收到完整欄位  
- [ ] 視覺與首頁同一 paper / ink / lime 語言，無突兀圓角或新字體  
- [ ] Lighthouse 與鍵盤操作（Esc 關閉 dialog 等）無退化  

---

## 7. 命名對照（避免混淆）

| 名稱 | 現有 | 建議未來 |
|------|------|----------|
| `services` in `data.js` | 洽詢表單 radio 四選項 | 重新命名 `contactTopics` |
| Services 頁 | 不存在 | `/services` + `services-plans.js` |
| `services` npm 腳本 | `npm run build` 等 | 不變 |

---

*文件版本：1.0 · 僅規劃，不含程式實作。*