# 劉皇發中學 · 學生app

世界龍岡學校劉皇發中學的學生應用程式。學生用學校 Google 帳戶（`@g.lwfss.edu.hk`）登入後，可使用校方提供的學生功能。

目前第一個（亦是登入後預設的）功能是 **中三升中四選科**：為 X1／X2／X3 共 21 科填上不重複的優次 1–21，並必須選擇來年數學科修讀語言（中文修讀／英文修讀）。

教職員管理選科（改選限期、關閉表格、已提交／未提交名單、第一志願人數、CSV 匯出）仍在 [學校行政系統](https://tlc-cmyk.github.io/lwfss-school-admin/) 進行。兩套系統共用同一個 Supabase 專案與同一套 Google 登入。

## 網址

- 學生app（本倉庫 GitHub Pages）：<https://tlc-cmyk.github.io/lwfss-student-app/>
- 學校行政系統：<https://tlc-cmyk.github.io/lwfss-school-admin/>

## 學生點樣用選科

1. 用 `@g.lwfss.edu.hk` Google 帳戶登入。
2. 選擇班別（3A–3D）與學號，確認名單上的中／英文姓名。
3. 選擇「希望中四修讀數學科的語言」。
4. 為全部 21 科填上 1 至 21，數字不可重複，然後提交。限期前可以回來更改。
5. 改選限期過後或老師關閉表格後，仍可查看已提交選擇，但不能再改（會顯示「改選限期已過」）。

現時學生名單的電郵欄位仍是空的，所以系統不能單靠登入電郵自動對學生；提交會記在登入電郵＋班別＋學號，不會把電郵寫回名單。

## 教職員登入本 app

若用教職員帳戶登入學生app，不會看到管理工具。畫面上會提示前往學校行政系統的選科管理頁，並可選擇預覽學生填表畫面（預覽不會提交）。

## 本機預覽

```bash
python3 -m http.server 8080 --directory docs
# http://localhost:8080/
```

Google 登入要完成，Supabase Authentication → URL Configuration 的 Redirect URLs 必須包含本機與正式網址，例如：

- `https://tlc-cmyk.github.io/lwfss-student-app/**`
- `http://localhost:8080/**`

Site URL 可以維持學校行政系統的正式網址。未列入允許清單時，登入完成後會無法導回本站。

## 部署（GitHub Pages）

本倉庫以 `docs/` 作為 Pages 網站根目錄（與學校行政系統相同），分支 `main`。相對路徑引用 CSS／JS，適用於 `https://tlc-cmyk.github.io/lwfss-student-app/`。

前端只用公開的 anon key（`docs/js/config.js`）。**不要**把 `service_role` key 或 Google Client Secret 放進這個倉庫。真正的權限限制是資料庫 RLS 與觸發器（見學校行政系統倉庫的 `db/subject_choice.sql`）。

## 目錄

```
lwfss-student-app/
├── README.md
└── docs/                 # GitHub Pages 網站根
    ├── index.html
    ├── css/app.css
    └── js/
        ├── config.js     # Supabase URL／anon key、行政系統網址
        ├── auth.js       # 與行政系統相同的 Google／Supabase 登入
        ├── subject-choice.js
        └── app.js        # 登入後載入預設功能（選科）；方便日後加其他學生功能
```
