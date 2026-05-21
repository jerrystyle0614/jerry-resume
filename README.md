# Jerry Tang — Portfolio Resume

個人作品集履歷網站，使用 React + Vite 建置，部署於 GitHub Pages。

🔗 **Live Site:** https://jerrystyle0614.github.io/jerry-resume/

## Tech Stack

- React 18
- Vite
- gh-pages（部署）

## Development

```bash
npm install
npm run dev
```

## Deploy

```bash
npm run deploy
```

執行後會自動 build 並推送至 `gh-pages` 分支。

---

## Changelog

### 2026-05-21

- **fix:** 修正 `package.json` 的 `homepage` 欄位（原為佔位字串），確保 GitHub Pages 路徑正確
- **fix:** 改用 `npm run deploy` 部署，將 build 產物推至 `gh-pages` 分支

### 2026-05-20

- **feat:** 字體基礎大小從 16px 調整為 17px
- **feat:** 版面最大寬度從 960px 擴大為 1100px（Section、Nav）
- **feat:** Timeline 卡片最大寬度從 380px 擴大為 480px，字體與間距放大
- **feat:** Achievements 卡片標題與列表字體放大
- **feat:** Footer 移除 "Built with React + Tailwind CSS" 字樣
- **feat:** 新增 Google Analytics 追蹤
- **feat:** 初始版本上線
