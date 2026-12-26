# 越南江山不動產｜精選公寓地圖與置產工具

本網站專為 **越南江山不動產（GIANG SON PROPERTY INVESTMENT CO.,LTD）** 打造，可直接免費放上 GitHub Pages，讓客戶透過 LINE 或瀏覽器一鍵開啟，並加入手機桌面當作日常 App 使用。

---

## 一、如何放上 GitHub 免費上線？（3 分鐘完成）

1. 登入您的 GitHub 帳號，點右上角 **`+`** → **`New repository`**（建立新儲存庫）。
2. 名稱可填例如：`property` 或 `map`（權限選 **Public 公開**），按 **`Create repository`**。
3. 進入新儲存庫頁面，點選 **`uploading an existing file`**，將整個 `giang-son-property` 資料夾裡面的所有檔案與資料夾（`index.html`、`manifest.webmanifest`、`sw.js`、`css/`、`js/`、`assets/`）拖曳上傳並按 **`Commit changes`**。
   *(若您電腦有安裝 Git，也可以直接用 Git 推送整包資料夾)*
4. 點選上方 **`Settings`** → 左側 **`Pages`** → 在 **Branch** 處選擇 **`main`** 與 **`/ (root)`** → 按 **`Save`**。
5. 等待約 1～2 分鐘，頁面會顯示您的正式網址：
   `https://您的GitHub帳號.github.io/儲存庫名稱/`

### 分享給 LINE 客戶的小秘訣
在網址最後面加上 `?openExternalBrowser=1`，例如：
`https://您的GitHub帳號.github.io/儲存庫名稱/?openExternalBrowser=1`
這樣客戶在 LINE 點開時，會自動跳轉到手機 Safari / Chrome，定位、導航與「加入手機桌面」都能一次到位！

---

## 二、未來如何新增更多公寓建案？

1. 把新建案的照片放進 `assets/projects/新建案名稱/` 資料夾。
2. 打開 `js/data.js`，找到 `projects: [ ... ]` 區塊。
3. 複製原本的 `Masteri CT2` 區塊並貼在後面，修改建案名稱、區域、經緯度、單價、總價、圖片路徑與介紹即可。
   - **如何查經緯度**：在 Google 地圖點選該建案 → 右鍵點擊紅點 → 第一行就是「緯度, 經度」（例如 `10.800912, 106.770578`）。
4. 存檔後重新上傳 `js/data.js` 與新照片到 GitHub，約 1 分鐘就會自動更新！
