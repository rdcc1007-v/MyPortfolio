#!/usr/bin/env bash
# 在「舊的 cc-portfolio.pages.dev（CC Lim）」專案已於 Cloudflare 刪除後執行。
set -euo pipefail
cd "$(dirname "$0")/.."

echo "→ 刪除目前的 cc-portfolio（可能是 cc-portfolio-eif.pages.dev）…"
npx wrangler@4 pages project delete cc-portfolio -y

echo "→ 重新建立 cc-portfolio（若網域已釋放，預設會是 cc-portfolio.pages.dev）…"
npx wrangler@4 pages project create cc-portfolio --production-branch=main

if [[ -f .dev.vars ]]; then
  echo "→ 上傳 CONTACT_EMAIL…"
  npx wrangler@4 pages secret bulk .dev.vars --project-name=cc-portfolio
fi

echo "→ 建置並部署…"
npm run build
npx wrangler@4 pages deploy dist --project-name=cc-portfolio --commit-dirty=true

echo "→ 完成。請到 Cloudflare Pages 確認 Project Domains 是否為 cc-portfolio.pages.dev"