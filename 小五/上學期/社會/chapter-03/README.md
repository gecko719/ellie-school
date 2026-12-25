# 五上社會第三單元
開啟 HTML 可離線閱讀。PDF 為 A4，選原尺寸列印。家長和學生第 1–21 頁對應，家長 22–24 頁為模擬題解答。單獨印第 17–20 頁等同 04，另印 05 可核對填空與口試。
 
## 更新
文字、題庫與頁次在 src/build.py，使用【】標示雙版填空，版面在 src/style.css。執行 python3 src/build.py 產生 HTML，再以已安裝 Playwright 和 Google Chrome 的 Node.js 執行 node src/print.cjs。列印檢查數值為正文到補充區的像素距離。原課本逐頁圖保存在 src/b-01.jpg 到 b-21.jpg。原始 PDF、康軒逐頁 HTML 與三張風格圖保留在工作區根目錄。
