---
title: "MRVL.US(marvell)"
ticker: "MRVL"
market: US
exchange: NASDAQ
sector: 客製ASIC / 光互連 / 半導體
tags:
  - 公司/Marvell
  - 產業/AI伺服器
  - 技術/CPO
  - 技術/矽光子
  - 環節/光纖與光通訊
updated: 2026-11-13
aliases:
  - Marvell
  - 邁威爾
  - MRVL
  - Celestial AI
  - Photonic Fabric
  - plasmonics
related_companies:
  - "[[3443_創意電子（市）]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[2330_台積電（市）]]"
  - "[[Polariton（未）]]"
  - "[[2360_致茂（市）]]"
  - "[[ANET.US(arista)]]"
---

# MRVL.US(marvell)

## 基本資料

Marvell 是客製 ASIC 與資料中心連結（光 DSP、AEC、光模組元件）的主要供應商，並透過**收購 Celestial AI** 切入 scale-up 光互連。營收驅動來自客製運算（hyperscaler ASIC）、光學 DSP 與電互連。供應鏈位置：fabless，Celestial 的 Photonic Fabric chiplet 採 [[2330_台積電（市）]] 5nm。資料來源：SemiAnalysis CPO Book（2026-01-02）。

### 2026-10-21 中信投顧 ASIC 產業近況

- AI ASIC 市占由 2023 年不到 5% 升至 2026 年約 25%，為 CSP 在 Broadcom 之外的替代選擇；核心優勢在 800G／1.6T 光通訊與 Custom XPU，收購 Celestial AI、Xconn 補強機櫃內光互連與交換。
- 設計案：AWS Trainium2、Trainium2.5、Trainium3（互聯）、Microsoft Maia 300、Google TPU 周邊晶片，並為 TPU v10 潛在設計廠商之一。
- 來源：[[報告_中信_ASIC產業近況_20261021]]（中信投顧，2026-10-21），信心中。

## Polariton 收購（2026）— 調變器路線多元化

> ⚠️ **路線轉向（規則 #14）**：2026 年 Marvell 收購 plasmonics 技術公司 **[[Polariton（未）]]**（ETH Zurich 衍生新創），把 plasmonics 調變器路線收進矽光子生態。調變器路線從「Si MZM/MRM 主導」轉為「**Si / TFLN / plasmonics / EML 四線並進**」。

| 調變器路線 | 代表廠商 | EO 頻寬 | 定位 |
|-----------|---------|---------|------|
| Si MZM / MRM | 多數 SiPh 廠 | 50–60 GHz（RC 限制）| 當前量產主流 |
| TFLN（薄膜鈮酸鋰）| Nokia Bell Labs | >50 GHz，Vπ·L=2.3 V·cm | 低驅動電壓先進路線 |
| Plasmonics（SPP）| **Marvell / Polariton** | **~1 THz**（~10 µm 長度）| 極小尺寸、超高頻寬 |
| EML（III-V 電吸收）| Mitsubishi Electric | 89 GHz，106.25 Gbaud PAM4 | 每 lane 400G 推進 |

Polariton 里程碑：2022 低溫驗證 → 2025-03 **1.1 THz 世界紀錄** → 2026 交付含 plasmonic transponder 的 400G/lane 元件 → 2026 被 Marvell 收購。

資料來源：[[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]

## 核心技術／競爭優勢

- **Celestial AI「Photonic Fabric™（PF）」**：把光子元件（調變器、PD、波導）做進中介層，對外經 GC + FAU。
  - **PF Chiplet**（TSMC 5nm，UCIe/MAX PHY）：第一代 16 Tbit/s，第二代 64 Tbit/s。
  - **OMIB™ 光學中介層**：類 CoWoS-L/EMIB 的橋接，把 I/O 放到晶片中央、繞過 shoreline 限制。
  - **PFMA 記憶體 appliance**：TSMC 5nm、115.2T，連 16 顆 ASIC（每顆 7.2T scale-up），作 KVCache 卸載的「warm」記憶層。
- **差異化：採 EAM（電吸收調變器）**——熱穩定佳（可容忍瞬間 35°C），適合放在高功率 XPU 下方的中介層；但需自行把 EAM 整合進晶圓廠，C-band 雷射生態較 O-band 不利。
- 在光學端同時保有可插拔 transceiver / DSP / AEC 業務（June note 視為相對 CPO 量曝險較低的偏好標的）。

### 2026-03-12 官方 1.6T 光學 DSP 平台更新

- Marvell 宣布擴充 3nm 1.6T 光學 DSP 平台，Ara T、Ara X、Petra 與 Aquila M 分別對應 transmit-retimed optics、鏈路可靠性、8x100G↔4x200G gearbox，以及 O-band coherent-lite／MACsec 安全需求。
- 公司表示 Ara 已向全球客戶大量出貨，Ara X、Ara T、Petra 與 Aquila M 自 2026Q1 起向客戶送樣；以上為公司官方產品與供貨說法，並不等同於特定客戶訂單或收入承諾。
- Marvell 將 DSP、SerDes、交換器、互連、Driver、TIA、Silicon Photonics Light Engine 與 RELIANT telemetry 串成 scale-up、scale-out、scale-across 的端到端連結平台，強化其在 AI 資料中心互連的全棧定位。

### 2026-03-16 加入 XPO MSA：外型與 DSP 架構分開

- [[web_Marvell_加入XPOMSA_20260316]] 確認 Marvell 是 [[ANET.US(arista)]] 主導之 XPO MSA 創始成員，協議定義 AI 基礎建設用的新可插拔光模組外型（fact／高）。規格合作不等同於 Arista 已指定 Marvell 為獨家 DSP 供應商。
- 單模組整合 64×200G＝12.8T，搭配約 400W 散熱能力的內建冷板；Marvell 以 16 顆模組／204.8T、1U（1.75 吋）示意，Arista 原文則用 1OU，兩者機構單位差異保留於 [[技術_光模塊]]。
- XPO 支援 fully retimed、half retimed、linear optics，可覆蓋 DR、FR、LR、SR、ZR／ZR+ 等配置。對 Marvell 的觀察重點是最終採用的 DSP／重定時產品組合，不能由 XPO 名稱推論「全面去 DSP」；這項投資判讀為 inference／中，尚無本來源支持的訂單、ASP 或量產收入。

## 圖片 / 架構圖

![[報告_Semianalysis_CPO_20260102_016.png]]
*圖（Celestial AI）：Photonic Fabric 把光子互連做進中介層，提供 XPU↔XPU / XPU↔Switch / XPU↔Memory 連結。*

![[報告_Semianalysis_CPO_20260102_017.png]]
*圖（Celestial AI, Marvell）：OMIB 光學中介層置於 ASIC 下方，I/O 可置於晶片中央以繞過 shoreline 限制。*

![[報告_Semianalysis_CPO_20260102_018.png]]
*圖（Celestial AI, Marvell）：相較 Lightmatter 大型多光罩光中介層，Celestial 採類矽橋的光子橋接，scope 較收斂。*

## 產品與應用

| 產品 / 服務 | 應用 | 相關客戶 / 下游 |
|-------------|------|-----------------|
| 客製 ASIC | hyperscaler 加速器 | 雲端大廠（未建頁） |
| 光 DSP / AEC / 光模組元件 | scale-out 可插拔光學 | 模組廠 |
| Celestial PF chiplet / OMIB | scale-up 光互連 | 採 EAM 的 bookended 系統 |

## 供應鏈位置

- 製造夥伴：[[2330_台積電（市）]]（PF chiplet 5nm）
- 標準生態夥伴：[[ANET.US(arista)]] 主導 XPO MSA，Marvell 於 2026-03-16 確認為創始成員；本來源未揭露直接採購或獨家供應合約。
- 所屬供應鏈：[[供應鏈_CPO]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[NVDA.US(nvidia)]] | 同業 / 競對 | scale-up 光互連與 ASIC 競爭 |
| [[AVGO.US(broadcom)]] | 同業 / ASIC 競對 | 客製 ASIC 與 CPO 競爭 |
| [[2330_台積電（市）]] | 製造夥伴 | Celestial PF chiplet 5nm 代工 |
| [[Polariton（未）]] | 收購對象 | 2026 年收購，plasmonics 調變器技術整合中 |
| [[2360_致茂（市）]] | 客戶／測試設備鏈 | Aletheia 將 Marvell 列為致茂高功耗高 site-count SLT 的潛在成長客戶，屬券商觀點 |
| [[ANET.US(arista)]] | 標準生態夥伴 | Arista 主導 XPO MSA，Marvell 為創始成員；供貨份額未揭露 |

## 券商觀點與催化劑

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-10-06（原報告預告；日期已過） | Analyst Day | 發表／驗證 | ⭐⭐⭐ | BofA 2026-09-29 預告；本批未收活動結果，不推定已完成或新指引；[[時程_2026-2028九月底AI材料與算力驗證]] |

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-03-12 | Ara T／Ara X／Petra／Aquila M 1.6T DSP 平台宣布；OFC 2026 展示 | 新產品／驗證 | ⭐⭐⭐ | 公司公告 Ara 已大量出貨；四款新品自 2026Q1 起送樣，需追蹤客戶採用與量產收入 |
| 2026-03-16 | 確認成為 XPO MSA 創始成員，預告 OFC 2026 現場展示 | 標準合作／展示 | ⭐⭐ | [[web_Marvell_加入XPOMSA_20260316]]；加入為 fact／高，展示為當時預告；跨公司節點見 [[時程_2026-2027高速互連與分散式算力]] |

> [!warning] 關鍵 claim：Celestial AI 營收 run-rate（需追蹤時程）
> - 來源：[[報告_Semianalysis_CPO_20260102]]（2026-01-02）轉述 Marvell 交易摘要與 Barclays 會議。
> - Marvell 估 Celestial 在 **F1/28（2028 年 1 月底）達 $500M run-rate**，並於 **2028 曆年底翻倍至 $1B**，隱含至 2027 年底約 2 年達商業化。
> - June note（[[報告_Semianalysis_CPOand800VDC_20260609]]，2026-06）整體下修 CPO 時程，scale-up CPO 真正放量看 2026+ 但 2028 跳升「樂觀」——此 run-rate 目標的達成節奏需留意。

- June note 偏好「槓桿可插拔 transceiver / DSP 而非 CPO 量」的光學名單，Marvell 列為偏好標的之一。

## MS Bus Tour 更新（Morgan Stanley，2026-06-15）

管理層展現「新高度的信心」，主要訊息：

- **全棧廣度成競爭優勢**：Marvell 是少數同時橫跨 DCI、die-to-die IP、scale-out switching、scale-up switching、optics、SerDes、CXL、NICs、客製矽 的廠商。在供應鏈受限、整合複雜度高的環境下，全棧位置愈來愈重要。
- **Scale-up optics 預計名列第一**：在 merchant（非客製）scale-up 光學解決方案中，管理層預期 Marvell 排名第一。客戶傾向非 Broadcom 替代選項，支撐 Marvell 地位。
- **Scale-up switching 仍是多方競爭**：UAL、ESUN、NVL Fusion 都在選項中。
- **財務規模框架**：客製業務 ~$4B 成長至 ~$10B；legacy 部門（儲存/網路）以 GDP 速度成長；連接業務 ~$10B、成長 ~70%（短期無放緩跡象）。Agentic AI 增加 NIC、CXL、交換器需求（未納入當前預估）。
- **估值爭議**：MS 態度正面但承認「2.5× NVDA 本益比倍數、但 Marvell 尚未比 NVDA 成長更快」是評價壓力。

## FMS 2026 Photonic Fabric 記憶體池觀察

- [[memo_FMS2026_CXL記憶體池與光互連_日期不詳]]（日期不詳）轉述 Marvell 在「Scale Up and Scale Out Fabrics for AI」分享中，以 Photonic Fabric 將 CXL／memory fabric 從機內或機櫃延伸至跨 rack，藉此提高分散 DRAM 的可利用率。
- 這與本頁既有 PFMA「warm memory／KV Cache offload」定位方向一致，但本次未附 FMS 原始簡報，不能據此確認產品規格、客戶採用、量產時程或收入。CXL 的協定語意與 Photonic Fabric 的承載方式也需分開驗證。
- 投資追蹤重點由「是否有光互連」進一步轉為：PFMA／OMIB 是否取得客戶、跨 rack 延遲與功耗、CXL switch／controller 整合方式，以及每 rack 光學內容值。詳見 [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]。

## 2026-09-29 Agentic AI 研究更新

| 券商／日期 | 評等 | 目標價 | 評價基礎 | 來源／信心 |
|---|---|---:|---|---|
| BofA，2026-09-29 | Buy | US$365 | 33× CY2028E P/E（不含 SBC） | [[報告_BofA_AgenticAI半導體市場_20260929]]，estimate／中 |

BofA 將 Marvell 列為 4Q26 top picks；客製 AI 加速器收入模型 CY2026／27／28／30 為 US$1.7bn／3.0bn／6.8bn／15.1bn，不包含所有光 DSP、AEC、交換器收入。其市場模型與公司 FY27／FY28 總營收目標分開。 上述均為 BofA estimate／thesis、信心中；與既有不同報告日期、年度、SBC 及產品範圍並列。

跨模型與驗證框架：[[分析_AgenticAI需求到供電與材料獲利的驗證_20260929]]。

## Aletheia 2026-09-22：創意 COT／Turnkey 研究關聯

Aletheia p6–7把 Microsoft Maia200 描述為客戶自主架構、Marvell／[[2330_台積電（市）]] 與 [[3443_創意電子（市）]] TK3 生產管理共同參與的鏈條，並稱 Marvell 取得 Maia300 設計。來源又推測創意可能贏回 Maia400 且已接洽：兩代專案與前端設計／後段交付角色分開，不能由「接洽」判定 Marvell 已失單。

[[MSFT.US(microsoft)]] 的 Maia300 設計關係為券商 channel_check／中低；Maia400 勝率為 thesis／中低，未新增官方合約、金額、量產時點或 Marvell EPS 模型。

來源：[[報告_Aletheia_創意電子首次覆蓋_20260922]]（2026-09-22；券商 estimate／channel_check／thesis，信心依上段）。分析：[[分析_創意COT獲利與營運資金驗證_20260922]]。

## 近期營運與研究更新

### 2026-10-28 傳洽購 Lumentum（傳聞）

- **事件（傳聞，2026-10-28 Bloomberg）：** Marvell 與 Lumentum 進行進階併購洽談，最快一週內宣布；雙方未證實，價格與結構未公布。LITE 市值約 US$830 億、MRVL 約 US$2,210 億；消息後 LITE 盤後漲 11–17%，MRVL 10/29 收跌 13.24%。
- **產業邏輯（大叔美股筆記）：** 800G／1.6T／CPO 需 DSP 與光元件協同設計，併購可把 DSP／SerDes 與雷射／EML 整合為一站式方案；市場傳 Lumentum 光學產能售罄至 2029 年。延續 Marvell 2025-12 以約 US$32.5 億（含里程碑上看 US$55 億）收購 Celestial AI。
- **財務與監管疑慮：** Marvell 現金僅約標的市值 4.7%，預期以全股票為主，零溢價下 LITE 股東取得合併後約 27% 股權；LITE 市值／營收約 27 倍。NVIDIA 為 Lumentum 大客戶並自 2026-03 起持股約 US$20 億，垂直整併涉及競爭對手關鍵供應，FTC／DOJ、中國、歐盟審查可能以年計並附行為承諾。
- **台廠連動（國泰 Good Morning）：** 訊芯-KY CPO 光引擎封測（51.2T 小量、102.4T 送樣）、鼎元 200G PD 認證、穩懋 PD、華星光（與 Marvell 800G ZR 長期合作）、聯亞列為可能受影響的台灣供應鏈。

來源：[[memo_大叔美股筆記_Marvell洽購Lumentum_20261029]]、[[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]。

## 2026-11 併購 Lumentum（FOMOSoc 分析）

- 11/2 宣布全換股收購 Lumentum：每股換 4.5 股 Marvell，10/28 基準隱含企業價值約 1,150 億美元（溢價 23.9%），交割後 Marvell／Lumentum 股東持股 67%／33%，預計 1H28 交割，無 collar。
- Marvell 股價 10/28 251.65 美元 → 11/9 154.60 美元（累計 -38.6%），隱含企業價值縮至約 700 億美元；傳聞至宣布三日跌 31.9%，同期費半約 -10%。
- 作者論點：Marvell 以三分之一股權換 InP 雷射產能與 CPO 架構定義權（Control），而 NVIDIA 以 20 億美元投資鎖產能（Access）；CPO 外接 CW Laser 門檻低於 EML，雷射利潤率可能被壓縮。判斷標準：Lumentum 營業利益是否達 Marvell 一半。（thesis，[[memo_FOMOSoc_Marvell併購Lumentum_20261111]]，信件版截斷）

## FY3Q27 法說（國泰 Call Memo，2026-12-02）

- **實績（fact／高）：** FY3Q27 營收 US$31.55 億（QoQ +15%、YoY +52%，創高），Non-GAAP 毛利率 58.4%、營益率 37.5%、EPS US$1.11；Data Center US$26.5 億（QoQ +22%、YoY +75%），Communications 及其他 US$5.05 億（YoY −9%）。季末庫存 US$16.4 億（QoQ +21%），FY2027 預計支付供應商約 US$10 億產能預付款。
- **光互連：** scale-across 營收已接近年化 US$10 億（早於原訂 FY2028）；scale-out 800G 強、1.6T 顯著放量，FY2027 interconnect 約翻倍、FY2028 類似成長。scale-up optics（NPO＋Celestial AI CPO）目前實質為零，預計 FY2028 底年化逾 US$10 億、FY2029 數十億美元。
- **交換器路線轉向（⚠️ 路線）：** 主要客戶轉向 Ethernet-based scale-up，公司認為專用 UAL 交換器已無市場，UAL 團隊轉投 Ethernet；102.4T TeraLynx T100 可能 FY2028 底前放量，FY2028 switching 營收顯著超過 US$10 億。
- **Custom：** FY2028 年增逾一倍、FY2029 年增逾 2 倍至逾 US$120 億；新 Tier 1 XPU 2H28 放量，XPU attach 已在美國所有 hyperscaler 取得 design win。
- **財測（guidance／高）：** FY4Q27 營收 US$39 億 ±5%、Non-GAAP 毛利率 59–60%、EPS US$1.38–1.56；FY2028 營收上修至逾 US$220 億（YoY 逾 +80%，較投資人日多逾 US$20 億）、EPS 接近 US$9。
- **併購 Lumentum：** 合併後 FY2031 營收約 US$1,150 億、EPS 逾 US$35；交割由原 1H28 力拚提前至 2027 年底前（視監管）。產能仍非常緊張，上修來自預付款與供應商支持；兩家 CY2027 合併年化營收約 US$330 億。
- 來源：[[活動_MarvellMRVL_國泰CallMemo_20261202]]（2026-12-02；公司說法／高）。

### 富邦法人業務處財報會議整理（2026-12-02）

- 補充口徑：Data Center 占營收 84%；FY27 Scale-out Interconnect 翻倍、Scale-out Switch 成長逾 100%；51.2T Teralynx 10 今年分析師估逾 US$6 億、明年約 US$12 億，102.4T T100 最快 2027 年底量產，並推進 200T／400T roadmap。Scale-up optics 產品含 NPO 用 Broadband Analog 晶片、自研 NPO 方案與 Celestial AI CPO，2027 年開始貢獻；維持 2030 年 Interconnect 營收約 US$370 億長期目標。
- 併購綜效：合併 TAM 約 US$5,500 億（新增約 US$600 億），FY31 成本綜效逾 US$30 億、營益率有機會逾 50%（Marvell 獨立目標 44–46%）；Lumentum 2027 年營收預期上修至逾 US$105 億。供應商已依 FY31 營收 US$700–900 億目標準備產能。
- 光模組約 85–90% 最終流向美國四大 hyperscaler 或美國市場，Neocloud 約 10–15%。
- 富邦模型（estimate）：FY27F／FY28F／FY29F 營收 US$120.59 億／196.59 億／315.32 億、Non-GAAP EPS US$4.22／7.34／12.63；附表券商目標價 US$175（TD Cowen）至 US$450（Jefferies）。
- 來源：[[報告_富邦_MarvellMRVL財報會議_20261202]]（富邦，2026-12-02；公司說法＋法人整理／中高）。

## 2026-12-02 中信投顧：維持買進，TP 下修至 US$200

- 評等（estimate／中）：維持「買進」，目標價由 US$275 下修至 US$200（FY28 EPS US$8.99 × 22 倍）；併購 Lumentum 為全股票交易（4.5:1 換股），股權稀釋大且尚未通過監管審查，盤後股價下跌 5%。
- 實績與財測：FY3Q27 營收 US$31.6 億、Non-GAAP 毛利率 58.4%、EPS US$1.11 均符合共識；FY4Q27 財測中值 US$39 億（QoQ +24%、YoY +75%）、Non-GAAP EPS 中值 US$1.47，優於共識 US$37.5 億／US$1.37；資料中心預期季增約 30%、年增逾 100%。
- 業務拆分：scale-across 年營收接近 US$10 億；scale-up（銅轉光、NPO、CPO）FY28 已有約 US$10 億年化訂單；51.2T 交換器使 FY27 翻倍、FY28 再翻倍，102.4T 交換器預期 FY28 年底量產，客戶在 scale-up 由 UALink 轉向 Ethernet；交換器 FY28 逾 US$10 億，FY31 交換器加儲存目標 US$100 億。ASIC FY28 成長一倍以上、FY29 逾 US$120 億，FY31 客製化營收目標 US$300 億。
- 併購：目標 2027 年完成，合併後一年成本綜效約 US$10 億；FY31 合併營收逾 US$1,150 億（含 US$110 億營收綜效）、合併 TAM US$5,500 億。中信模型 FY27F／FY28F 營收 US$122.6 億／223.2 億、EPS US$4.35／8.99。
- 來源：[[報告_中信_MarvellMRVL_20261202]]（中信投顧，2026-12-02；券商觀點／中）。

## 來源

- [[報告_群益講座_3.2T光電晶片測試與量產_20261208]] — 群益講座（Latitude Design Systems），2026-12-08；同調 PIC（Tower 矽光子平台）累計出貨 500 萬顆以上（截至 2026/6）。
- [[報告_中信_MarvellMRVL_20261202]] — 中信投顧，2026-12-02；維持買進，TP US$275 → US$200，FY28 財測上修主因光通訊。

- [[報告_富邦_MarvellMRVL財報會議_20261202]] — 富邦法人業務處 FY3Q27 財報會議整理，2026-12-02。
- [[活動_MarvellMRVL_國泰CallMemo_20261202]] — FY3Q27 法說（國泰，2026-12-02）：FY28 營收逾 US$220 億、Ethernet scale-up 轉向、Lumentum 交割提前。
- [[活動_AppliedOptoelectronicsAAOI_國泰CallMemo_20261112]] — AAOI 法說（國泰，2026-11-12）：800G DSP 缺貨，AAOI 與 Marvell、Broadcom 協商並認證 Credo；Marvell 併購 Lumentum 後成為 AAOI 競爭對手。

- [[web_Marvell_加入XPOMSA_20260316]] — Marvell 官方部落格，2026-03-16（創始成員、12.8T 與重定時／線性配置）。
- [[報告_Aletheia_創意電子首次覆蓋_20260922]] — Aletheia Capital，2026-09-22；創意專案、合作分工與未確認的上行情境。
- [[報告_BofA_AgenticAI半導體市場_20260929]] — BofA，2026-09-29；Agentic AI 產業模型、個股估值與風險

- [[web_SEMICON_Taiwan_2026_矽光子國際論壇_20260831]]（Simple Tech Trend，2026-08-31；pJ/bit、plasmonics 與光子互連觀察）

- [[報告_Semianalysis_CPO_20260102]]（CPO Book，2026-01-02）
- [[報告_Semianalysis_CPOand800VDC_20260609]]（2026-06-09）
- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（Polariton 收購；調變器路線多元化 Si/TFLN/plasmonics/EML 四線並進，2026-06-29）
- [[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]（MS bus tour，2026-06-15）
- [[報告_GFHK_Marvell_20260828]]（GF Securities，2026-08-28；F2Q、custom ASIC、800G／1.6T、CPO／NPO 與 FY27/FY28E 展望）
- [[報告_中信投顧_Marvell_20260901]]（中國信託投顧，2026-09-01；FY2Q27、FY27／FY28 展望與 800G／1.6T 光互連）
- [[web_Marvell_1.6T光學DSP_20260312]]（Marvell 官方新聞稿，2026-03-12；Ara T／Ara X／Petra／Aquila M 與端到端互連平台）
- [[memo_FMS2026_CXL記憶體池與光互連_日期不詳]]（使用者 FMS 2026 產業觀察，日期不詳；Photonic Fabric 跨 rack memory fabric 轉述，未查證）

- [[260521_2360致茂_aletheia_ATE]]（2026-05-21）
- [[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]（2025-09-30）
- [[GFHK - Marvell Preview]]（2026-07-17）
- [[GHHK - ASIC Outlook Wrap-up]]（2026-08-23）
- [[報告_GoldmanSachs_Marvell_20260827]]（2026-08-28）
- [[報告_Jefferies_日本先進封裝趨勢_20260721]]（2026-07-21）
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（2026-07-13）
- [[報告_申万宏源_光通信光電集成深度_20260630]]（2026-06-30）
- [[活動_JPM_頎邦訪談_20260527]]（2026-05-27）

- [[報告_MS_ATS_Marvell_ABF載板合作_20260923]]（2026-09-23）

- [[報告_統一_華星光新聞評析_20260922]]（統一投顧，2026-09-22；800G ZR／ZR+ 與華星光供應鏈新聞評析）

- [[報告_UBS_智邦_20260918]]（2026-09-18）
- [[報告_中信_ASIC產業近況_20261021]] — 中信投顧 ASIC 產業近況，2026-10-21

- [[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]（2026-10-30）
- [[memo_大叔美股筆記_Marvell洽購Lumentum_20261029]]（2026-10-29）
- [[報告_MorganStanley_致茂2360_20261029]]（2026-10-29）

- [[活動_環宇-KY4991_國泰CallMemo_20261103]]（2026-11-03）

- [[報告_Daiwa_信驊5274_20261105]]（2026-11-05）
- [[報告_MorganStanley_ABF載板ATS財報影響_20261105]]（2026-11-05）

- [[活動_環宇-KY4991_珩石資本法說筆記_20261103]]（2026-11-03）

- [[memo_FOMOSoc_Marvell併購Lumentum_20261111]]（2026-11-11）

- [[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_TPU卸載架構與COT分工_70562075_日期待確認]]（原日期未標）

- [[報告_統一_Coherent_COHR_20261118]]（2026-11-18）

- [[報告_國泰_晶技3042_20261119]]（2026-11-19）
- [[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]] — 永豐證券／智璞產業趨勢研究所，2026-09-21（NVIDIA 2026-03-31 投入 US$2B 合作 NVLink Fusion／SiPh／Celestial AI；1.6T 矽光引擎宣稱 <5 pJ/bit 換算約 8W／模組；2026-05 強調單通道失效即報廢高價組件，推升早期 KGD 測試需求）

- [[活動_CredoCRDO_國泰CallMemo_20261202]]（2026-12-02）

- [[報告_陽明交大陳智弘_OCP2026分享_20261130]]（2026-11-30）

- [[報告_凱基_聯發科2454_20261207]]（2026-12-07）

## 相關頁面

- [[分析_TPU架構卸載與ASIC合約口徑_日期待確認]]
- [[技術_光模塊]]（元大 2026-09-21 光通訊產業報告引用）
- [[分析_Credo_ZeroFlap毛利結構與1.6T節奏_20261005]]
- [[分析_Coherent專家訪談_光模組量價NPO與OCS_20261005]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[分析_光通訊產業2026]]
- [[2345_智邦（市）]]
- [[供應鏈_先進封裝載板]]
- [[技術_ABF載板]]
- [[分析_半導體AI供應鏈與NPO轉折_20260824]]
- [[分析_SEMICON_Taiwan_2026矽光子量產瓶頸]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[6147_頎邦（櫃）]]
- [[分析_頎邦矽光GoldBump與營運轉型2026]]
- [[4979_華星光（櫃）]]
- [[分析_2026-08_AI網通與硬體報告更新]]
- [[TSEM.US(tower semiconductor)]]
- [[供應鏈_AI光互聯]]
- [[時程_2026記憶體與AI催化劑]]
- [[2303_聯電（市）]]
- [[3711_日月光投控（市）]]
- [[ALAB.US(astera labs)]]
- [[MTSI.US(macom)]]
- [[技術_CPO]]
- [[技術_TFLN]]
- [[技術_矽光子（SiPh）]]
- [[技術_AI推論與ASIC平台]]（2026-10-27 批次新增引用）

## GF Securities 2026-08-28 更新

- F2Q 營收 **US$2.74bn**（季增 13%、年增 37%）、non-GAAP EPS **US$0.94**；F3Q 指引營收 **US$3.15bn**，管理層預期 custom ASIC mix 使毛利率季減，但營業槓桿可推動 non-GAAP OPM 朝 38%–40% 目標。
- 管理層將 FY27／FY28 營收展望上修至約 **US$12bn／18bn**（原 US$11.5bn／16.5bn）；GFHK 將 FY27E／FY28E EPS 上修 7%／3% 至 US$4.41／7.96，均屬 estimate。
- Google 多年期框架協議涵蓋 inference accelerator、storage controller、NIC、CXL 與 near-memory compute；另一大型 hyperscaler XPU 專案仍在推進，實際認列節奏需驗證。
- 800G 維持強勁、1.6T DSP 加速，51.2T switch 營收預期本財年倍增；Celestial AI 強化 CPO／NPO 與 optical fabric，FY28 scale-up optical 機會高於先前 US$300m，另配置約 US$1bn supplier prepayments 保供，均屬管理層／券商口徑。

## 關鍵財務與評等更新

| 券商 | 報告發布日 | 評等 | 目標價 | 評價基礎 | 來源 |
|---|---|---|---:|---|---|
| GF Securities | 2026-08-28 | Buy | US$290 | 20x FY29E EPS | [[報告_GFHK_Marvell_20260828]] |

| 年度 | GFHK EPS | 備註 |
|---|---:|---|
| FY27E | US$4.41 | 較前次 +7%，custom silicon／connectivity 成長 |
| FY28E | US$7.96 | 較前次 +3%，1.6T、51.2T switch 與 scale-up optics |

## 中信投顧 2026-09-01 更新

- FY2Q27 營收 US$2.739bn（年增 37%）、資料中心營收 US$2.13bn（年增 43%）、non-GAAP EPS US$0.94；FY3Q27 營收指引中值 US$3.166bn、EPS US$1.11，均略高於市場共識，但毛利率 58.0% 指引低於共識。
- 公司將 FY27／FY28 營收展望再上修至 US$12bn／18bn；中信將 FY27E／FY28E EPS 調為 US$4.21／6.85，維持買進與 US$275 目標價（FY28E 40 倍 PER）。上述均為券商 estimate，與 GFHK 的 US$290 目標價與 EPS 估計並列，不合併為單一真值。
- 光互連仍是本次上修主因：Celestial AI 的 NPO、CPO、DSP 與 800G／1.6T 光模組預期在 FY28 持續貢獻；Google 合作的 ASIC 認列細節未新增，仍須追蹤客製矽專案落地。

| 券商 | 報告發布日 | 評等 | 目標價 | 評價基礎 | 來源 |
|---|---|---|---:|---|---|
| 中國信託投顧 | 2026-09-01 | Buy | US$275 | 40x FY28E EPS | [[報告_中信投顧_Marvell_20260901]] |

## 廣發香港 2026-07-17 更新

- 維持 Buy、目標價 US$280；FY27E／FY28E EPS 估為 US$4.2／7.6，FY29E custom ASIC 營收估逾 US$15bn，均屬券商 estimate。
- 管理層將 FY27 interconnect 成長展望上修至年增逾 70%，800G／1.6T optics、DSP、retimer、AEC 與 scale-up networking 是主要驅動。
- NPO 專案由客戶驗證進入初始量產；Google CXL／DPU、Trainium 4 與 Maia 300 出貨屬券商推估，需與公司後續揭露交叉驗證。

來源：[[GFHK - Marvell Preview]]（廣發香港，2026-07-17）。

相關公司補充：[[CRDO.US(credo)]]（AEC／光互連同業與競爭觀察）。

### 2026-09-22 華星光供應鏈新聞更新

- [[報告_統一_華星光新聞評析_20260922]] 轉述華星光取得 Marvell 800G ZR／ZR+ 光被動元件委外訂單；Marvell 與華星光的直接採購、訂單金額與獨家性仍待公司或後續供應鏈資料確認。

## 2QFY27 法說補充（國泰 Call Memo，2026-08-28）

- 2QFY27 資料中心營收 21.72 億美元（YoY +46%、QoQ +18%，占 79%）；3QFY27 資料中心預估 QoQ 逾 20%、YoY 約 75%，communications and other 季減後 4Q 恢復成長；GAAP 毛利率指引 52.9–53.9%（custom 放量稀釋），non-GAAP 營利率 4QFY27 進入 38–40% 長期目標區間。
- **Scale-up optics：** 現階段 scale-up 仍以銅互連為主，客戶最快 2027 年起導入光學；市場同時評估 NPO、CPO 與 MZM、EAM、MRM 等調變架構。先前 FY28 scale-up optics 展望約 3 億美元（含 Celestial AI CPO 約 1.5 億美元），目前 NPO 與 CPO 需求均強於前次預估，是 FY28 營收上修 15 億美元的重要來源之一。
- **CXL 與記憶體：** CXL 因 AI 推論記憶體需求與記憶體供應限制被多家 hyperscaler 導入不同架構並新增 design win；記憶體限制同時推升 memory controller、custom HBM、near-memory compute 需求。
- **其他：** 51.2T switching 客戶增加、FY27 scale-out switching 營收預期翻倍以上；Tier 1 hyperscaler（TPU ecosystem XPU attach）協議的較大增量偏 FY29 之後；FY27 non-GAAP 營業費用約 25.5 億美元；FY27 預付供應商約 10 億美元產能預付款；2QFY27 回饋股東 2.54 億美元。
- 群組補充：法說後盤後股價下跌被解讀為 Google 協議營收已含在 FY28 目標內（I048），屬市場解讀。

### 來源（2026-10-04 LINE 彙整）

- [[活動_Marvell_2QFY27法說_20260828]] — 國泰證期 2QFY27 法說 Call Memo，2026-08-28
