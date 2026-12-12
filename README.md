# EMBER & DOUGH — 暗黑街頭漢堡 × 義式小點餐廳網站

這是一個使用 **純 HTML + CSS + JavaScript** 製作的雙語（繁體中文 / 英文）餐廳網站範本，專為 **GitHub Pages** 靜態部署設計，無需任何 Node.js 打包工具，雙擊 `index.html` 即可預覽。

---

## 一、如何客製化你的餐廳資料

所有文字、店名、菜單、價格與門市資訊都直接寫在 `index.html` 中，搜尋並修改對應區塊即可：

1. **修改餐廳名稱與標語**：搜尋 `EMBER & DOUGH`，替換為你的店名。
2. **替換美食照片**：將自己的照片放入 `assets/` 資料夾，並保持檔名相同，或在 `index.html` 修改 `<img src="./assets/...">`。
3. **修改或新增菜單項目**：在 `index.html` 找到 `<article class="menu-card" ...>`：
   - `data-category` 可設定：`burgers`、`pasta-pizza`、`bites`、`drinks`
   - `data-tags` 可設定（以空白分隔）：`chef`（主廚推薦）、`spicy`（微辣）、`veg`（蔬食可）、`beef`（含牛肉）
   - 雙語文字分別放在 `<span class="lang-zh">...</span>` 與 `<span class="lang-en">...</span>`
4. **修改地址、營業時間與 Google 地圖**：在 `index.html` 搜尋 `id="visit"` 區塊。

---

## 二、一步步部署到 GitHub Pages

本專案已內建 `.github/workflows/deploy.yml` 與 `.nojekyll`，只要推送到 GitHub 的 `main` 分支就會自動部署。

### 步驟 1：在 GitHub 建立新的 Repository
1. 登入你的 [GitHub](https://github.com/)。
2. 點擊右上角 `+` → **New repository**。
3. 輸入 Repository 名稱（例如 `ember-dough-restaurant`），選擇 **Public**，**不要**勾選 Add README（維持空倉庫）。
4. 點擊 **Create repository**，複製頁面顯示的 HTTPS 或 SSH 網址。

### 步驟 2：在本機專案資料夾初始化 Git 並推送
在專案資料夾（`1212專案`）打開終端機執行：

```powershell
git init
git add .
git commit -m "Initial restaurant website"
git branch -M main
git remote add origin https://github.com/<你的GitHub帳號>/<你的Repo名稱>.git
git push -u origin main
```

### 步驟 3：啟用 GitHub Pages
1. 進入你的 GitHub Repository 頁面 → 點擊上方 **Settings**。
2. 左側選單找到 **Pages**。
3. 在 **Build and deployment** 的 **Source** 下拉選單選擇 **GitHub Actions**。
4. 切回上方 **Actions** 分頁，等待 `Deploy static site to GitHub Pages` 工作流程亮綠燈完成（約 30 秒）。
5. 完成後即可透過 `https://<你的GitHub帳號>.github.io/<你的Repo名稱>/` 瀏覽網站！
