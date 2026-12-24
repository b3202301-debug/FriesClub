# FriesClub — 薯條同好社群

專為薯條同好打造的美食分享社群前端應用：探索酥脆好店、評分沾醬組合、參與口味投票、發布討論話題，並透過瀏覽器 `localStorage` 記錄個人薯條檔案。

## 技術架構

- **UI 框架**：React 19 + TypeScript
- **建置工具**：Vite 8（`@vitejs/plugin-react`）
- **樣式系統**：Tailwind CSS v4（`@tailwindcss/vite`）
- **圖示與字體**：Material Symbols Outlined、Google Fonts（`Boogaloo`、`Capriola`、`Noto Sans TC`）
- **狀態管理**：React Context API + `localStorage`（鍵值：`friesclub_state_v1`）
- **自動部署**：GitHub Actions + GitHub Pages

## 專案結構

```text
FriesClub/
├── .github/
│   └── workflows/
│       └── deploy.yml       # GitHub Pages 自動建置與部署流程
├── src/
│   ├── components/          # Header、BottomNav、Modal、Toast、Icon、FriesImage
│   ├── context/
│   │   └── AppContext.tsx   # 全站狀態與 localStorage 同步
│   ├── data/
│   │   └── seed.ts          # 初始店家、貼文、討論串與圖片資料
│   ├── screens/             # Home / Explore / Upload / Community / Profile
│   ├── App.tsx              # 主殼層與分頁切換
│   ├── index.css            # Tailwind v4 主題 tokens 與基礎樣式
│   ├── main.tsx             # React 掛載入口
│   └── types.ts             # TypeScript 型別定義
├── .env.example             # 環境變數範本（實際 .env 已被 .gitignore 排除）
├── .gitignore               # 忽略套件、建置輸出、快取、暫存檔與機密檔
├── index.html               # HTML 入口與 SEO / 字體設定
├── package.json             # 專案資訊、腳本與相依套件
├── tsconfig.json            # TypeScript 編譯選項
└── vite.config.ts           # Vite 建置與動態 base path 設定
```

## 環境需求

- **Node.js**：`>= 20.19.0`（GitHub Actions 使用 Node.js `22`）
- **npm**：建議隨 Node.js 一併安裝的最新版

## 本機開發與驗證步驟

```bash
# 1. 安裝相依套件（初次執行會產生 package-lock.json，建議一併 commit）
npm install

# 2. TypeScript 型別檢查
npm run typecheck

# 3. 啟動本機開發伺服器（預設 http://localhost:3000）
npm run dev

# 4. 建置正式環境靜態檔（輸出至 dist/）
npm run build

# 5. 預覽正式環境建置結果（預設 http://localhost:4173）
npm run preview

# 6. 清除 dist/ 建置產出（跨平台相容 Windows / macOS / Linux）
npm run clean
```

## 常用 npm scripts 說明

| 指令 | 說明 |
| --- | --- |
| `npm run dev` | 啟動 Vite 開發伺服器（`--port=3000 --host=0.0.0.0`） |
| `npm run build` | 建置正式環境靜態資源至 `dist/` |
| `npm run preview` | 預覽 `dist/` 建置成果（`--port=4173 --host=0.0.0.0`） |
| `npm run typecheck` | 執行 `tsc --noEmit` 型別檢查 |
| `npm run lint` | 與 `typecheck` 相同，執行 `tsc --noEmit` |
| `npm run clean` | 使用 Node.js `fs.rmSync` 跨平台刪除 `dist/` |

## GitHub Actions 自動部署上線（GitHub Pages）

專案已內建 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)，會在以下時機自動執行「安裝套件 → 型別檢查 → 正式建置 → 部署到 GitHub Pages」：

- **自動觸發**：每次推送（`push`）至 `main` 分支時
- **手動觸發**：於 GitHub 儲存庫的 **Actions** 頁面手動點擊 **Run workflow**

### 首次啟用步驟

1. 將本專案推送至 GitHub 儲存庫（預設分支為 `main`）。
2. 進入儲存庫的 **Settings** → **Pages**。
3. 在 **Build and deployment** 區段中，將 **Source** 選擇為 **GitHub Actions**。
4. 推送程式碼或手動觸發 workflow 後，即可在 Actions 頁面看到部署網址。

### 路徑與快取設計說明

- **動態 `base` 路徑**：workflow 透過 `actions/configure-pages@v5` 取得 `base_path` 並傳入環境變數 `VITE_BASE_PATH`，再由 [vite.config.ts](vite.config.ts) 正規化結尾斜線，因此不論部署於 `https://<user>.github.io/<repo>/` 子路徑、使用者主站或自訂網域皆能正常載入資源。
- **SPA 與 Jekyll 相容**：建置後自動產生 `dist/.nojekyll` 與 `dist/404.html`。
- **`package-lock.json` 相容處理**：由於目前專案尚未提交 `package-lock.json`，workflow 會自動判斷：若存在 `package-lock.json` 則執行 `npm ci`（確保建置可重現），否則執行 `npm install --no-audit --no-fund`。建議本機執行 `npm install` 後將 `package-lock.json` 加入版本控制，屆時也可在 `actions/setup-node@v4` 中補上 `cache: 'npm'` 加速 CI。

## `.gitignore` 忽略分類與安全性提醒

為避免將不必要的檔案與機密資料上傳至 Git 儲存庫，[.gitignore](.gitignore) 已依下列分類進行控管：

| 項目 | 類型說明 | 主要忽略規則 |
| --- | --- | --- |
| `node_modules` | 專案型檔案（相依套件目錄） | `node_modules/`、`.pnp`、`.pnp.*`、`.yarn/*` |
| `dist` | 專案自動生成檔案（建置產出與快取） | `dist/`、`dist-ssr/`、`build/`、`.vite/`、`.cache/`、`*.tsbuildinfo` |
| `logs` | 日誌類型檔案（記錄檔與暫存檔） | `logs/`、`*.log`、`npm-debug.log*`、`yarn-error.log*`、`*.tmp`、`*.bak` |
| `env` | 資料庫隱私資訊（帳密 / API key / 憑證） | `.env`、`.env.*`、`.env*.local`（保留 `!.env.example`）、`*.pem`、`*.key`、`secrets/`、`credentials*.json`、`.npmrc` |

- 僅保留 `.env.example` 作為範本，切勿將真實帳密、資料庫連線字串或 API key 提交至 Git 儲存庫。
- 若未來新增後端或 AI API 呼叫，請透過環境變數或伺服器端代理管理金鑰，避免直接將機密寫入前端程式碼。

## 操作與設定變更紀錄

以下為本次專案工程化設定的完整紀錄（`2026-12-24`）：

1. **整理與設定 [package.json](package.json)**
   - 將專案名稱由 `"react-example"` 更新為 `"friesclub"`、版本更新為 `"1.0.0"`，補上 `description` 與 `engines.node`（`>=20.19.0`）。
   - 將建置期套件（`vite`、`@vitejs/plugin-react`、`@tailwindcss/vite`、`tailwindcss`）由 `dependencies` 移至 `devDependencies`；保留實際使用的 `react`、`react-dom` 於 `dependencies`。
   - 移除未於 `src/` 中使用的範本套件：`@google/genai`、`express`、`dotenv`、`@types/express`、`tsx`、`esbuild`、`autoprefixer`、`lucide-react`（專案圖示已改由 Material Symbols Outlined 呈現，狀態皆存放於瀏覽器 `localStorage`）。
   - 新增 `typecheck` 腳本，並將 `clean` 改寫為跨平台 Node.js 指令（取代原本在 Windows 不相容的 `rm -rf`）。
2. **調整 [vite.config.ts](vite.config.ts) 與 [tsconfig.json](tsconfig.json)**
   - `vite.config.ts` 新增動態 `base` 設定（讀取 `VITE_BASE_PATH`，預設 `./`）以支援 GitHub Pages 子路徑與本機預覽。
   - 改以 `fileURLToPath(import.meta.url)` 取得根目錄路徑以符合 ESM 規範，並從 `optimizeDeps.include` 移除已刪除的 `lucide-react`；保留原有 `copy-unbundled-src-assets` 建置外掛。
   - `tsconfig.json` 的 `types` 補上 `"node"`（`["vite/client", "node"]`），避免 `npm run typecheck` 檢查 `vite.config.ts` 時找不到 Node 模組與 `process` 型別。
3. **重設 [.gitignore](.gitignore)**
   - 擴充涵蓋：相依套件目錄（`node_modules/`、`.pnp`、`.yarn/*`）、建置與快取檔（`dist/`、`build/`、`.vite/`、`*.tsbuildinfo`）、測試覆蓋率（`coverage/`）、環境變數與機密/憑證檔（`.env*` 保留 `!.env.example`、`*.pem`、`*.key`、`secrets/` 等）、暫存與記錄檔、OS 雜檔（`.DS_Store`、`Thumbs.db`、`Desktop.ini`）及 IDE 設定（`.vscode/*` 保留 `!.vscode/extensions.json`、`.idea/`）。
4. **建立 GitHub Actions 部署流程 [.github/workflows/deploy.yml](.github/workflows/deploy.yml)**
   - 設定推送 `main` 與手動觸發（`workflow_dispatch`）自動建置並部署至 GitHub Pages。
   - 納入最小權限設定、`concurrency` 防衝突、動態判斷 `npm ci` / `npm install`、型別檢查、動態 `VITE_BASE_PATH` 建置、`.nojekyll` 與 `404.html` 準備步驟。
5. **撰寫操作文件 [README.md](README.md)**
   - 紀錄專案架構、指令、GitHub Pages 部署步驟、安全注意事項與本次設定變更。
6. **驗證狀態說明**
   - 因本次工作階段的終端機指令權限未開放，尚未在此環境實際執行 `npm install`、`npm run typecheck`、`npm run build` 與 `npm run dev`。請在本機終端機依上方「本機開發與驗證步驟」執行確認，並將產生的 `package-lock.json` 一併提交。
