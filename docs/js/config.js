// 劉皇發中學 · 學生app 設定
// supabaseAnonKey 是公開的 anon key（會出現在 GitHub Pages）。
// 資料表已開 RLS：只有已登入、且電郵以 @g.lwfss.edu.hk 結尾的 JWT 可以讀寫自己的資料。
// 不要把 service_role key 或 Google Client Secret 放進這個檔案。
window.LWFSS_CONFIG = {
  supabaseUrl: "https://edausixxdclhonkrdzqg.supabase.co",
  supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVkYXVzaXh4ZGNsaG9ua3JkenFnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTE5ODE5NTMsImV4cCI6MjEwNzU1Nzk1M30.yJVhFLSMv1diXIlJTTcWdW7dBeu2JZ9802f2vztun0A",
  googleClientId: "",
  allowedDomain: "g.lwfss.edu.hk",
  emergencyPassword: "",
  schoolName: "世界龍岡學校劉皇發中學",
  schoolShort: "劉皇發中學",
  appName: "學生app",
  adminUrl: "https://tlc-cmyk.github.io/lwfss-school-admin/",
  studentAppUrl: "https://tlc-cmyk.github.io/lwfss-student-app/"
};
// 與學校行政系統共用同一套 auth.js 讀取方式
window.SCHOOL_ADMIN_CONFIG = window.LWFSS_CONFIG;
