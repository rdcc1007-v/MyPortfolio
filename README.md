# My Portfolio

CC 的個人作品集。Stack：React 19 + Vite 6 + Tailwind CSS 4，部署於 Cloudflare Pages。

- GitHub：https://github.com/rdcc1007-v/MyPortfolio  
- 正式網址：https://cclee-portfolio.pages.dev

## 本機開發

```bash
npm install
cp .env.example .dev.vars   # 填入 CONTACT_EMAIL
npm run dev
```

## 建置

```bash
npm run build
```

產出目錄：`dist/`。

## 諮詢表單

前端表單直接 POST 至 [FormSubmit](https://formsubmit.co)（`src/App.jsx` 內有預設 endpoint）；建置時若要換端點可設 `VITE_FORM_ENDPOINT`。

## Cloudflare Pages（Git 自動部署）

不使用 GitHub Actions。在 [Cloudflare Dashboard](https://dash.cloudflare.com/) 將專案 **`cclee-portfolio`** 連到 GitHub repo **`rdcc1007-v/MyPortfolio`**，之後 push `main` 即由 Pages 自動建置部署。

建議設定：

| 項目 | 值 |
|------|-----|
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Root directory | `/`（repo 根目錄） |
| Node version | 22（或依 `.node-version`） |

首次連線需在 Cloudflare 授權 GitHub，並選定上述 repository。

## 內容編輯

- `src/data.js`：個人介紹、作品、分類、Lab、服務項目與外部連結
- `src/data.js` 的 `about`：`/profile` 頁的文案、角色、流程、合作模式、工具與 GitHub / Website / LinkedIn 連結
- 作品分類：`categories: ['app', 'web', 'solution']`