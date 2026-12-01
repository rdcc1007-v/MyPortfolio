# My Portfolio

CC 的個人作品集。Stack：React 19 + Vite 6 + Tailwind CSS 4，部署於 Cloudflare Pages。

- GitHub：https://github.com/rdcc1007-v/MyPortfolio  
- 正式網址：https://cc-portfolio-eif.pages.dev（`cc-portfolio.pages.dev` 若仍指向舊站，須在 Cloudflare 調整專案網域）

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

表單送到同源 `/api/contact`（Cloudflare Pages Function）。收件信箱只存在環境變數，不會出現在前端原始碼。

1. 本機：在 `.dev.vars` 設定 `CONTACT_EMAIL`
2. Cloudflare Pages：Settings → Environment variables（Production / Preview）加入 `CONTACT_EMAIL`
3. 第一次透過 FormSubmit 轉寄時，收件信箱會收到啟動確認信，點過之後才會開始轉寄

可選 `RESEND_API_KEY`：有設定時改走 Resend。

## Cloudflare Pages

- 專案名稱：`cc-portfolio`（對應 `cc-portfolio.pages.dev`）
- Build command：`npm run build`
- Output directory：`dist`
- `main` 推送後由 GitHub Actions 自動部署（`.github/workflows/deploy.yml`）  
  需在 repo **Settings → Secrets** 加入 `CLOUDFLARE_API_TOKEN`（Cloudflare API Token，需含 Pages 寫入權限）；`CLOUDFLARE_ACCOUNT_ID` 已設定  
  或改在 [Cloudflare Pages](https://dash.cloudflare.com/) 將 `cc-portfolio` 連到本 repo（可省去 Actions）

## 內容編輯

- `src/data.js`：個人介紹、作品、分類、Lab、服務項目與外部連結
- 作品分類：`categories: ['app', 'web', 'solution']`
