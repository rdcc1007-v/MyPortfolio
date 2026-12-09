# INTEGRATION_PLAN — 服務與報價頁整合規劃書

> **專案**：cclee-portfolio（`rdcc1007-v/MyPortfolio`）  
> **正式網址**：https://cclee-portfolio.pages.dev  
> **文件目的**：為首頁新增 `#services` 服務方案區塊與引導式洽詢表單提供整合藍圖。  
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

### 1.3 服務區塊做法：首頁錨點，不另開路由

服務方案做在首頁，位置在作品集區塊之後、聯絡表單之前，以錨點 `#services` 定位；導覽列加「服務方案」錨點連結，平滑捲動前往（現有 `scroll-behavior: smooth` 已支援）。

**不採用**：`react-router-dom`、獨立 `/services` 路由、`public/_redirects` SPA fallback、拆 `HomePage` / `ServicesPage`。單頁錨點已足夠，且改動最小、無 404 風險（無 client-side 路由，就沒有直接開啟子路徑的問題）。

實作時新增／修改：

- `src/App.jsx`：加入 `#services` 區塊（方案卡 + 流程 + FAQ），導覽錨點 `#services`
- `src/data/services-plans.js`：四方案文案、範例連結、按鈕文案（與洽詢主題分離）
- `src/components/PricingCard.jsx`（可選）：單一方案卡
- `src/components/InquiryForm.jsx`：引導式表單（取代或包裝 `ContactForm`）
- `src/index.css`：新增 `.services-*`、`.pricing-*`、`.inquiry-*`（延伸現有 token，不引入新色系）

---

## 2. 視覺設計規範提取（融入「極簡高級質感」）

以下 token 與 pattern 來自 `src/index.css` 的 `@theme` 與既有 class，**服務區塊應複用同名 class 或延伸，避免另起一套視覺語言**。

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
| 作品視覺底 | 各 `#e5dff0` 等柔和色塊 | 僅作品卡；服務區塊可用 **paper + 細線** 為主，少量 lime 點綴 |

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

### 2.5 服務區塊 UI 建議（對齊現有語言）

- 方案卡：白／paper 底 + `1px solid #20211f25`，**避免**厚重陰影；價格用 display 字級，說明用 13px / line-height 1.9。
- 卡片網格：桌機版 2×2 四張卡片；手機版單欄垂直排列。
- CTA：主按鈕用 `.button.button-dark`，次要用 `.text-link` 或框線圓箭頭（同 `.card-arrow` 語彙）。
- 編號：方案可用 `01 / 一頁式網站` 格式 eyebrow，與 Works / Playground 一致。

### 2.6 圖示

- 內嵌 SVG：`App.jsx` 內 `Icon` + `iconPaths`（stroke 1.6、arrow / arrowRight）。服務區塊應 **沿用同一 `Icon` 元件**（建議之後抽至 `src/components/Icon.jsx`）。

---

## 3. 檔案新增與修改清單

### 3.1 目標功能摘要

1. 首頁 **服務方案區塊**（`#services`）：服務說明、四方案／報價區、每方案 CTA；位置在作品集區塊之後、聯絡表單之前。  
2. **Navbar** 新增 **服務方案** 錨點（與 Works 等同層級），平滑捲動至 `#services`。  
3. **作品 → 服務過渡區**：作品卡服務標籤 + 過渡文案（見 §3.8），由作品接到服務區塊。  
4. **洽詢表單**：引導式需求評估 + **方案卡按鈕帶入對應服務類別**（捲動至表單、自動選好服務類別、需求說明帶入預設範本）；沿用現有 **FormSubmit** 寄信（無後端；免費方案支援附件）。
5. **首頁 Hero 服務定位**：一句話說明服務內容 + 連到 `#services` 的 CTA（見 §3.9）。

---

### 3.2 建議新增檔案

| 路徑 | 說明 |
|------|------|
| `INTEGRATION_PLAN.md` | 本規劃書（已建立） |
| `src/App.jsx` | 修改：加入 `#services` 區塊（方案卡 + 流程 + FAQ），導覽加「服務方案」錨點 |
| `src/components/PricingCard.jsx` | 單一方案卡（可選） |
| `src/components/InquiryForm.jsx` | 引導式表單（取代或包裝 `ContactForm`） |
| `src/data/services-plans.js` | **四方案文案、範例連結、按鈕文案**（與洽詢主題分離） |
| `src/data.js` | 保留；建議將 `export const services` **重新命名** 為 `contactTopics` 等，避免與服務方案語意衝突 |

**不新增**：`public/_redirects`、`src/pages/`、`src/components/Layout.jsx`、`src/components/Header.jsx`、`src/components/Footer.jsx`、`src/components/ServicesCtaBanner.jsx`——不拆路由、不拆頁，沿用現有單頁結構。

可選（品質／維護）：

- `src/components/Icon.jsx`、`Reveal.jsx`、`ProjectDialog.jsx` 等自 `App.jsx` 漸進拆分

---

### 3.3 建議修改檔案

| 路徑 | 變更 |
|------|------|
| `package.json` | 不新增路由依賴（維持現有依賴） |
| `index.html` | 不更動（單頁錨點，無需路由設定） |
| `src/index.css` | 新增 `.services-*`、`.pricing-*`、`.inquiry-*`（**延伸現有 token，不引入新色系**）；方案卡網格：桌機 2×2，手機單欄 |
| `.env.example` | `VITE_FORM_ENDPOINT` 已存在，不新增變數；附件以 multipart/form-data 送出 |
| `README.md` | 補 `#services` 區塊、FormSubmit、環境變數說明 |
| `vite.config.js` | 無需為 FormSubmit 加 proxy（瀏覽器直連 `formsubmit.co`） |

**暫不建議改動**

- `functions/api/contact.js`、`vite.config.js` 內 `localContactApi` — 與新表單並存期可保留給本機除錯。

---

### 3.4 如何新增服務區塊

**內容結構建議（ServicesSection，`#services`）**

頁面順序：作品區 → 過渡區（§3.8）→ 服務區塊 → 聯絡表單；表單第一題為已選服務類別（由方案卡帶入），不以開放式需求提問開場。

1. **區塊標題** — eyebrow：`SERVICES & PRICING`；標題呼應現有句型（display + em 行）。  
2. **四方案卡**（`id="plans"`）— 方案名稱、適合對象、包含項目、價格「專案報價」、交付期程、範例連結；桌機 2×2，手機單欄。  
3. **服務範圍** — 對應現有 `data.js` 四項洽詢主題，可擴寫為段落 + 子服務列表。  
4. **流程** — 簡化版 approach（洽談 → 評估 → 設計開發 → 交付）。  
5. **常見問題** — 對應 BLUEPRINT §6（所有權、費用、微調、維護範圍、素材準備）。  
6. **底部 CTA** — 連到同頁 `#contact` 聯絡表單。

**錨點（無路由）**

```text
#work       → 作品區（現有）
#approach   → Approach（現有）
#playground → Playground（現有）
#services   → 服務方案區塊（新增）
#contact    → 聯絡表單（現有；服務類別由下拉選單選擇）
```

方案卡按鈕不帶 URL query，直接以 state 帶入服務類別：點按鈕 → 平滑捲動至 `#contact` → 表單自動選好對應服務類別、需求說明帶入預設範本（見 §3.7）。

**資料**

- 四方案靜態內容放 `src/data/services-plans.js`，方便 CC 只改資料不改版。

---

### 3.5 Navbar 新增「服務方案」

**現況**（`Header` / `App.jsx` L44）：

```text
#work → Works | #approach → Approach | #playground → Playground | #contact → Contact
```

**建議**

| 標籤 | 連結 | 備註 |
|------|------|------|
| Works | `#work` | 現有錨點 |
| Approach | `#approach` | 現有錨點 |
| Playground | `#playground` | 現有錨點 |
| **服務方案** | **`#services`** | 新項目；建議放在 Playground 與 Contact 之間 |
| Contact | `#contact` | 現有錨點 |

實作要點：

- 沿用現有 `<a href="#services">` 錨點寫法，不引入 router；`scroll-behavior: smooth` 已設定，平滑捲動現成可用。
- 手機版 `.nav.is-open` 點選後關閉選單（延續現有 `setMenuOpen(false)`）。

---

### 3.6 首頁導流：不另設橫幅，改由服務區塊本身承接

**決定**：不新增 `ServicesCtaBanner.jsx` 獨立導流橫幅。服務區塊已在首頁（作品區之後、聯絡表單之前），導流改由以下三處承接：

- 首頁 Hero 服務定位 + 「查看服務與方案」CTA → `#services`（見 §3.9）。
- 作品 → 服務過渡區（見 §3.8）。
- 導覽列「服務方案」錨點（見 §3.5）。

**順序**：作品區 → 過渡區 → 服務區塊 → `#contact`。

---

### 3.7 洽詢表單升級（引導式 + 服務類別帶入 + FormSubmit）

#### 現況

- `ContactForm` 單頁單次送出：name、email、service（radio，來自 `data.js` 的 `services` 陣列）、message。  
- POST JSON 至 FormSubmit；subject 含服務類型。

#### 目標

- **引導式**：2～4 步（例如：選方案 → 專案類型 → 預算／時程 → 聯絡方式與需求描述）。  
- **自動帶入服務類別**：點方案卡按鈕 → 平滑捲動至下方聯絡表單，自動選好對應服務類別（對照表見下方），需求說明 textarea 自動帶入預設範本（例如「您好，我想諮詢【前端網頁設計】，預計需求如下：」）；若使用者已輸入文字，則不覆蓋。  
- **FormSubmit**：沿用現有端點（`VITE_FORM_ENDPOINT`，預設 `https://formsubmit.co/ajax/{email}`）；附件以 multipart/form-data 送出（10 MB 上限，檔案隨信寄出、不留存）。`_autoresponse` 與附件在 `/ajax/` JSON 送出時的行為，列為實作時驗證項目。

#### 建議欄位映射（寄到信箱）

| 欄位 | FormSubmit key | 來源 |
|------|---------------|------|
| 姓名 | `name` | 步驟最後 |
| Email | `email` | 步驟最後 |
| 主旨 | `_subject` | 模板：`【Portfolio 需求評估】{serviceCategory} · {name}` |
| 內文 | `message` | 彙整：服務類別、預算、時程、描述 |
| 回覆對象 | `_replyto` | 步驟最後的 Email |
| 郵件版型 | `_template` | `table` |
| 驗證 | `_captcha` | 沿用現有設定 |
| 送出後導向 | `_next` | 非 AJAX 送出時導向感謝頁；AJAX 送出時顯示同頁成功訊息 |
| 蜜罐 | `_honey` | 防 spam |
| 附件 | multipart/form-data | 檔案隨信寄出，10 MB 上限，不留存 |
| 想諮詢的方案 | `plan` | 下拉選單：前端網頁設計 / 網站建置諮詢 / AI 諮詢顧問 / 客製化軟體開發 / 網站維護與代管 / 「其他需求 / 尚未決定」；由方案卡按鈕按對照表自動帶入 |
| 自訂 | `service_type`、`budget`、`timeline` | 一般欄位名，隨信寄出 |

#### 方案帶入流程

```mermaid
flowchart LR
  A[服務區塊方案卡按鈕] -->|捲動至 #contact| B[聯絡表單]
  B --> C[自動選好對應服務類別]
  C --> D[需求說明帶入預設範本]
  D --> E[Submit FormSubmit]
  A2[導覽列服務方案 / Hero CTA] -->|捲動至 #services| B2[服務區塊]
```

#### 方案卡帶入對照表

下拉選單六項 = 現有 `data.js` 四項洽詢主題（前端網頁設計 / 網站建置諮詢 / AI 諮詢顧問 / 客製化軟體開發）＋網站維護與代管＋「其他需求 / 尚未決定」。方案卡按鈕帶入時按以下對應選取服務類別：

| 方案卡按鈕 | 下拉選單自動選取 |
|-----------|----------------|
| 一頁式網站 | 前端網頁設計 |
| 自適應網站 | 前端網頁設計 |
| 客製化多頁網站 | 網站建置諮詢 |
| 前後端上稿系統 | 客製化軟體開發 |
| 年度維護方案「諮詢維護方案」 | 網站維護與代管 |

AI 諮詢顧問、「其他需求 / 尚未決定」僅下拉選單可選，沒有對應卡片。

- **單一真相**：`services-plans.js` 定義 `id`、`name`、`priceLabel`；CTA 只傳 `id`（state，非 URL query）。
- **直接進表單**：不經方案卡進表單時，服務類別下拉選單可自行選擇（預設「其他需求 / 尚未決定」）。

#### 表單端點（決定）

洽詢表單沿用現有 FormSubmit。原因：FormSubmit 免費方案支援附件（multipart/form-data，10 MB 上限，檔案隨信寄出、不留存），且現有表單已完成啟用並驗證收信，沿用可減少變動。

| 階段 | 策略 |
|------|------|
| 實作期 | 以 FormSubmit 為唯一上線端點；`VITE_FORM_ENDPOINT` 沿用現有設定 |
| 驗收後 | README 維持 FormSubmit 說明；不新增其他表單服務相關設定 |

#### UX 要點

- 步驟指示器用 **mono 小字 + 底線**（同 filter-row 風格），不用厚重 stepper。  
- 錯誤與成功訊息沿用 `.form-bottom span[role=status]` 模式。  
- `prefers-reduced-motion` 下步驟切換用 opacity，避免大幅位移。

---

### 3.8 作品 → 服務過渡區與作品服務標籤

**目的**：作品區目前讀起來是「做過哪些網站」，需要一句話把作品接到服務，讓人知道這些做法也可以用在自己的網站上。

**位置**：首頁，作品區之後、服務區塊（`#services`）之前。

**過渡文案方向**：「你看到的這些作品，背後就是可以為你做的服務。」語氣維持內斂，以作品本身說話，不使用直白叫賣字句。

**作品服務標籤**：每張作品卡加一個小標籤，對應到方案；點標籤捲動至首頁 `#services` 對應方案卡。

| 作品 | 服務標籤 | 對應方案 |
|------|---------|---------|
| 夢境日記 | 形象官網 + App | 自適應網站 |
| 讀到這裡 | 形象官網 + Web App | 客製化多頁網站 |
| What2Eat | 一頁式工具型網站 | 一頁式網站 |
| iTally | 帳號系統、資料庫、後台 | 前後端上稿系統 |
| 2s-App | 會員同步 | 前後端上稿系統 |
| UnMe | 即時互動 | 前後端上稿系統 |
| Potti | 遊戲化互動 | 客製化多頁網站 |
| iNote | 雲端同步筆記 | 前後端上稿系統 |
| iFit | 飲食紀錄、食物資料庫 | 前後端上稿系統 |
| NOUS | 互動測驗遊戲 | 客製化多頁網站 |

### 3.9 首頁 Hero 服務定位

**目的**：首頁目前看不出提供網站建置服務；加一句話定位，讓人一眼知道可以找她做什麼。

**文案**：沿用 BLUEPRINT 服務區塊標題的定位句，首頁版本：「為個人品牌與中小商家打造獨立官網。」CTA：「查看服務與方案」→ `#services`。

**位置**：首頁 Hero 副標之後，不更動現有 Hero 主標與版式。

---

## 4. 實作階段建議（供排程）

| 階段 | 內容 | 風險 |
|------|------|------|
| **P0** | `#services` 區塊骨架 + `services-plans.js` + 導覽「服務方案」錨點 | 錨點 id 與現有 section 衝突需檢查 |
| **P1** | 四方案卡 + 範例連結 + 卡片網格樣式（桌機 2×2、手機單欄） | 範例連結需逐一確認可開 |
| **P2** | `InquiryForm` + FormSubmit + 附件欄位 + 方案連動（捲動、自動選方案、範本文字、不覆蓋） | `/ajax/` JSON 送出時附件與 `_autoresponse` 行為需驗證 |
| **P3** | FAQ + Hero 定位文案 + 作品服務標籤 + 過渡區 | — |
| **P4** | README、手機版 QA | — |

---

## 5. 部署與環境變數（FormSubmit）

| 變數 | 環境 | 說明 |
|------|------|------|
| `VITE_FORM_ENDPOINT` | 選填 | 已存在；未設定時使用 `App.jsx` 內建預設 URL；瀏覽器直連 `formsubmit.co` |
| `VITE_CONTACT_EMAIL` | 選填 | 延續顯示 mailto |
| `CONTACT_EMAIL` | 僅本機 / 舊 Function | 與新表單無關；舊 Function 保留本機除錯用 |

部署流程不變：push `main` → Cloudflare Pages Git 建置（見 `.cursor/rules/cloudflare-pages-deploy.mdc`）。

---

## 6. 驗收檢查清單（實作完成後）

- [ ] 點導覽「服務方案」平滑捲動到 `#services`，重新整理不 404  
- [ ] Navbar 五項導覽在 desktop / mobile 正常  
- [ ] 方案卡按鈕捲動到表單且 **自動選好服務類別、帶入範本文字**；已輸入文字不被覆蓋  
- [ ] FormSubmit 送信成功、信箱收到完整欄位（含附件）
- [ ] 視覺與首頁同一 paper / ink / lime 語言，無突兀圓角或新字體  
- [ ] Lighthouse 與鍵盤操作（Esc 關閉 dialog 等）無退化  

---

## 7. 命名對照（避免混淆）

| 名稱 | 現有 | 建議未來 |
|------|------|----------|
| `services` in `data.js` | 洽詢表單 radio 四選項 | 重新命名 `contactTopics` |
| 服務區塊 | 不存在 | 首頁 `#services` 區塊 + `services-plans.js` |
| `services` npm 腳本 | `npm run build` 等 | 不變 |

---

*文件版本：1.3（2026-12-09 修訂：下拉選單定稿為六個服務類別（四項＋維護＋其他）、方案卡帶入對照表、價格依需求分析報價；v1.2 移除官方無障礙網站方案（CC：太複雜，不做），五方案改為四方案；v1.1 依 CC 提供的 Google AI brief——五方案、首頁 #services 區塊、FormSubmit；展示優先、作品對應方案、FAQ）· 僅規劃，不含程式實作。*