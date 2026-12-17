---
title: "DELL.US(dell)"
ticker: "DELL"
market: US
exchange: NYSE
sector: 企業 IT / AI 伺服器 / PC / 儲存
tags:
  - 公司/Dell
  - 產業/AI伺服器
  - 產業/企業IT
  - 環節/AI伺服器組裝
updated: 2026-11-25
aliases:
  - Dell
  - Dell Technologies
related_companies:
  - "[[3665_貿聯-KY（市）]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AMD.US(amd)]]"
  - "[[MU.US(micron)]]"
  - "[[2317_鴻海（市）]]"
  - "[[ORCL.US(oracle)]]"
  - "[[3231_緯創（市）]]"
  - "[[2324_仁寶（市）]]"
---

# DELL.US(dell)

## 基本資料

Dell Technologies（NYSE: DELL）是全球最大的 IT 基礎設施整合解決方案廠商，業務涵蓋 AI 伺服器組裝（ISG）、PC/工作站（CSG）、企業儲存及服務。在 AI 浪潮下，Dell 已從傳統 PC/企業 IT 廠轉型為 AI 基礎設施整合商，AI 伺服器（以 NVIDIA GPU 為核心）是最大成長引擎。

Dell FY27（Feb 2026–Jan 2027）Q1 創歷史紀錄：
- 總營收 USD 43.8B（YoY +88%），ISG（基礎設施解決方案群）USD 29.0B（YoY +181%）
- AI 伺服器季度認列營收 USD 16.1B；AI 訂單積壓創新高 USD 51.3B
- EPS USD 4.86（YoY +214%）

主要上游依賴：NVIDIA GPU（AI 伺服器核心）、DRAM/NAND（主要供應瓶頸，目前供應受限而非需求受限）、處理器（Intel/AMD）。AI 客戶超過 5,000 家，NeoCloud、Sovereign 及企業客戶廣泛成長。

資料來源：[[活動_Dell法說_20260528]]（FY27 Q1 法說，2026-05-28）

## 核心技術／競爭優勢

- **AI 伺服器整合規模**：Dell 具備從單一 GPU 系統到 AI 工廠（rack-scale）的完整整合能力，支援 NVIDIA Vera Rubin（GB300）、RTX GPU 系列、PowerRack 等全系列 AI 基礎設施
- **企業銷售網絡護城河**：直接企業客戶覆蓋廣，5,000+ AI 客戶中 NeoCloud/Sovereign/大型企業均有覆蓋；在波動市場中客戶因穩定性需求轉向 Dell，市佔率在所有主要區隔持續擴大
- **儲存業務 IP 差異化**：PowerMax、PowerStore、PowerScale、ObjectScale（PowerStore Elite 性能/密度提升 3 倍，資料縮減 6：1）連續多季雙位數成長，毛利率高於 AI 伺服器
- **財務紀律**：FY27 Q1 營業費用率降至 8.4%（20 年最低），即使 AI 伺服器年增近 800%，ISG 營業利潤率仍達 10.5%；AI 伺服器符合中個位數（mid-single digit）目標

## 產品與應用

| 產品 / 服務 | 應用 | 相關客戶 / 下游 |
|-------------|------|-----------------|
| AI 伺服器（PowerEdge AI、PowerRack）| AI 訓練/推論基礎設施 | NeoCloud、Sovereign AI、企業客戶、6,500+客戶（2026-10） |
| PowerEdge M9882（256 顆 Vera CPU、48U 機櫃）／R8822（氣冷雙路 Vera） | AI 代理協調、工具呼叫、程式執行與評估 | [[NVDA.US(nvidia)]] Vera CPU 平台；2027Q1／2026-10 供貨 |
| PowerEdge XE9810（Groq 3 LPU 液冷推論機櫃） | 低延遲推論、穩定首字延遲 | NVIDIA Groq 3 LPU；2027Q1 供貨 |
| Dell Modular Data Center with NVIDIA DSX POD | 貨櫃式 AI 工廠（含供電與液冷） | 2027 年初供貨 |
| 傳統伺服器（PowerEdge 18代）| 一般企業運算、虛擬化 | 企業、SMB |
| 企業儲存（PowerMax/PowerStore/PowerScale）| 儲存基礎設施 | 大型企業、CSP |
| AI 數據平台（ObjectScale、PowerFlex）| AI 資料管理 | 企業 AI 工作負載 |
| PC / 工作站（CSG）| 商用 PC、AI PC | 企業、消費者 |

## 圖片 / 架構圖

![[報告_GFHK_Dell_20260828_001.png]]

圖說：GF Securities 對 Dell 資本回報與自由現金流的預測；AI 伺服器擴張提高營收規模，但傳統企業／PC 需求與毛利率仍需同步追蹤（2026-08-28）。

```mermaid
flowchart LR
    A["NVIDIA GPU\n(Vera Rubin/RTX)"] --> B[Dell Technologies\nAI 伺服器整合]
    C["DRAM/NAND\n(Micron等)"] --> B
    D["處理器\n(Intel/AMD)"] --> B
    B --> E["AI 工廠\n(Rack-Scale)"]
    B --> F["NeoCloud\nSovereign AI\n企業客戶\n5,000+"]
    B --> G["企業儲存\nPowerMax/Store/Scale"]
```

> 自製 供應鏈及產品示意圖；來源：[[活動_Dell法說_20260528]]

## EPS 記錄

| 季度 | 總營收 | ISG 營收 | AI 伺服器營收 | EPS | 毛利率 | 備註 |
|------|--------|----------|--------------|-----|--------|------|
| FY27 Q1（2026-05）| USD 43.8B（+88%）| USD 29.0B（+181%）| **USD 16.1B** | **USD 4.86**（+214%）| 18.1% | AI 訂單積壓 USD 51.3B |
| FY27 Q3（2026-11）| USD 54.9B（+103%）| USD 42.0B（+198%）| **USD 22.0B** | **USD 9.45**（+265%）| 21.2% | AI 訂單 USD 60.2B、積壓 USD 132.3B；[[活動_DellDELL_國泰CallMemo_20261125]] |

### FY27 展望（法說指引，2026-05-28）

| 期間 | 總營收 | ISG | CSG | EPS |
|------|--------|-----|-----|-----|
| FY27 Q2（指引）| USD 44–45B（中點 +50%）| +75% YoY | +20% YoY | — |
| FY27 全年（上調指引）| USD 165–169B（中點 +50%）| +80% YoY | 低雙位數 | 上調 USD 5 |

- ISG：傳統伺服器 +60%+，儲存 +中個位數
- FY27 Q1 現金流：營運現金流 USD 4.1B（季度紀錄）

## EPS 預估

| 年度 | 摩根士丹利 EPS（報告日：2026-06-23）| 市場共識 | MS vs 共識 |
|------|--------------------------------------|----------|------------|
| CY26 / FY27E | USD 20.73 | USD 17.95 | +15.5% |
| CY27 / FY28E | USD 23.83 | USD 21.57 | +10.5% |

## 目標價與評等

| 券商 | 報告發布日 | 評等 | 目標價 | 評價基礎 | 來源 |
|------|------------|------|--------|----------|------|
| 摩根士丹利 | 2026-06-23 | Equal-weight | USD 477 | 20x FY28E EPS $23.83 | 報告_MS_IT硬體企業伺服器_20260623 |

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|------|------|------|--------|------|
| 2026-05-28 | FY27 Q1 法說；創紀錄財報 + 全年指引大幅上調 | 財報 | ⭐⭐⭐ | 全年指引 +USD 270億 |
| 2026-06-23 | MS 上調 DELL PT $448→$477；AI 伺服器 FY27 預估升至 $91B | 評等 | ⭐⭐ | MS 維持 EW；傳統伺服器 Q2 +92% Y/Y |
| 2026 全年 | DRAM/NAND 持續供應限制，AI 訂單積壓持續創高 | 供需 | ⭐⭐⭐ | 供應受限非需求受限 |
| 2026 年底 | 預期 AI 訂單積壓仍顯著 | 展望 | ⭐⭐⭐ | |
| 持續 | AI 客戶數從 5,000 持續增長（過去 6 個月 +50%）| 業務 | ⭐⭐ | NeoCloud/Sovereign/企業 |
| 2026-10-21 | GTC Berlin 發表 M9882 Vera CPU 機櫃、XE9810 Groq 3 LPU 機櫃、R8822、DSX POD 模組化資料中心；AI Factory 客戶逾 6,500 家 | 新產品 | ⭐⭐ | 官方 fact |
| 2026-10 | PowerEdge R8822（氣冷雙路 Vera CPU）供貨 | 新產品 | ⭐ | 公司新聞稿 |
| 2027Q1 | M9882 與 XE9810 供貨 | 新產品 | ⭐⭐ | 公司新聞稿；[[時程_2026Q3Q4_AI網通與硬體催化劑]] |
| 2027 年初 | Dell Modular Data Center with NVIDIA DSX POD 供貨 | 新產品 | ⭐⭐ | 公司新聞稿 |
| 2026-11-24 | FY3Q27 法說：營收 US$54.9bn、AI backlog US$132.3bn；FY27 營收上修至 US$202bn、AI 伺服器 US$78bn；追加 US$25bn 回購 | 財報 | ⭐⭐⭐ | [[活動_DellDELL_國泰CallMemo_20261125]]；fact |
| 4QFY27 | AI 伺服器營收指引 US$23.5bn；營收中位數 US$56.25bn | 財測 | ⭐⭐ | 公司指引，estimate |

## 供應鏈位置

- **上游關鍵依賴**：
  - [[NVDA.US(nvidia)]]（AI GPU，最核心供應商）
  - [[MU.US(micron)]]（DRAM/NAND，目前最大瓶頸）
  - 半導體處理器（先進節點已全數分配，交期長達一年）
- **下游客戶**：NeoCloud、Sovereign AI（各國政府主導）、大型企業（所有區域雙位數成長）
- [[供應鏈_AI伺服器散熱]]：AI 伺服器組裝需大量散熱解決方案

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[3665_貿聯-KY（市）]] | Interplex 機櫃供應 | 貿聯 3Q26 會後筆記列 Dell 為其成長率最高的客戶之一，亦為 Interplex 機櫃客戶（筆記轉述） |
| [[NVDA.US(nvidia)]] | 關鍵上游 | AI GPU 主要供應商；Vera Rubin / RTX |
| [[AMD.US(amd)]] | 替代平台／上游 | AI 加速器平台之一；匿名訪談估計其在 Dell AI 出貨中的比重約一成，非公司揭露 |
| [[MU.US(micron)]] | 上游 / 瓶頸 | DRAM/NAND 最大供應瓶頸；SCA 客戶 |
| [[3231_緯創（市）]] | ODM／EMS 代工 | 依 Dell 規格製造通用與 AI 伺服器，品牌、通路與售後由 Dell 掌握（匿名專家紀要） |

> [!warning] 風險與注意事項
> - **供應鏈依賴**：DRAM/NAND 為最大限制因素，若 Micron/三星/SK Hynix 供應緊張持續（或反轉），Dell AI 伺服器出貨節奏直接受影響
> - **地緣政治 / 通膨**：法說明確表示指引未含貿易/地緣政治發展；通膨推升幾乎所有原材料（DRAM、NAND、CPU）價格，Dell 每日調整定價因應，但持續通膨環境可能壓縮毛利
> - **AI 需求週期**：目前需求由 AI capex、提前拉貨、舊設備換新多重因素疊加；若 CSP 資本支出計劃收縮，AI 訂單積壓消化可能快於預期，成長斜率下滑
> - **市佔率維持難度**：Dell 在 AI 伺服器市佔率擴大，但競爭者（HP Enterprise、超微等）持續跟進；長期市佔率能否維持尚待觀察

## 近期營運與研究更新

### 2026-08 xAI 匿名渠道觀察

- [[memo_AceCamp_xAI伺服器供應鏈_Dell_20260820]] 的受訪者高度疑似 Dell 端人士，稱 xAI 目前向 Dell 與 Supermicro 採購，並描述 Dell 在整機櫃液冷、零組件認證與美國本土整合的做法。此為匿名渠道觀察，非 Dell 或 xAI 公告；其中客戶份額、訂單與供應商配置均不得視為已確認事實。

### 2026-09-02 GFHK F2Q26 更新

- F2Q26 營收 US$47bn、EPS US$7.04、ISG 營收 US$31.8bn；AI server booking US$60.9bn、季末 backlog US$95bn，為公司揭露的季度 fact。
- FY27E 指引營收約 US$192bn、ISG 成長約 120%、non-GAAP EPS US$25.50；券商維持 Hold、目標價 US$497，屬 guidance／estimate。
- 記憶體供給、企業需求正常化、PC sell-through 與 SpaceX／CoreWeave 訂單競爭仍是主要風險。來源：[[報告_GFHK_Dell_F2Q26_20260901]]。

### 2026-08-29 Rubin／NeoCloud 匿名渠道觀察

- [[memo_AceCamp_Dell_Rubin與Neocloud出貨_20260829]] 的受訪方依文本判讀為 Dell 端人士；其認為 GB300 將自 2026Q4 起取代 GB200 成為交付主力，整體交付窗口約落在 2026Q3 至 2027Q2。HBM 供給、系統驗收與客戶機房條件皆可能改變此節奏，非 Dell 或 NVIDIA 正式指引。
- 該訪談將 CoreWeave、IREN、NScale、SpaceX 與 Nebius列為觀察中的 NeoCloud／客戶，並稱 Dell 對長約是否轉入 backlog 採較審慎定價策略，以避免記憶體與零組件成本上升侵蝕毛利；客戶份額、機櫃數、價格與毛利率均屬低信心 channel claim。
- 訪談另估 AMD 平台約占 Dell AI 出貨一成。此為匿名人士說法，僅作平台多元化追蹤，不能取代 Dell 實際營收或產品組合揭露。

### 2026-10-21 GTC Berlin：Vera CPU 機櫃與 Groq 3 LPU 機櫃

Dell 在 NVIDIA GTC Berlin 發布新聞稿（Business Wire，2026-10-21），把 AI Factory with NVIDIA 擴到 CPU 與 LPU 兩種新機櫃型態（官方 fact）：
- **PowerEdge M9882**：單一 48U 機櫃 256 顆 NVIDIA Vera CPU，專跑 AI 代理的協調、工具呼叫、程式執行與評估，推論留給 GPU 叢集；2027Q1 供貨。Dell 的論點是 CPU 與 GPU 資源池分開，各自依負載配置供電與散熱。未揭露記憶體與網路配置。
- **PowerEdge XE9810**：Dell 首款 Groq LPU 機櫃級推論系統，16 個直接液冷運算托盤，採 NVIDIA Groq 3 LPU，主打穩定的首字延遲；2027Q1 供貨，未揭露每托盤 LPU 數與吞吐量。
- **PowerEdge R8822**：氣冷雙路 Vera CPU 伺服器，標準 19 吋機櫃、最多 4 張雙寬 GPU，2026 年 10 月供貨，是新平台中最早出貨者。
- **Dell Modular Data Center with NVIDIA DSX POD**：貨櫃式 AI 工廠，含運算、儲存、網路、機櫃級供電與液冷，接上備妥的電力即可，2027 年初供貨。另有 64GB GB10 桌上型（10-23 供貨）與 Windows 版 GB300 桌上型。
- AI Factory 客戶數超過 6,500 家（上季 5,000 家）。

與 [[NVDA.US(nvidia)]] 頁 MS OCP 調查口徑一致（Groq 3 LPX 機櫃 2026 年底／2027 年初、獨立 Vera CPU 機櫃 1Q27 末／2Q27 初）。對供應鏈的含義：Vera CPU 機櫃與 LPU 機櫃是 GPU 機櫃以外的新增機櫃型態，ODM、液冷與電源零組件多一條產品線（thesis／中）。來源：[[research_產業合作技術發表_2026-10-24]]。

### 2026-10-26 GFHK VR200 展望（Hold）

- GFHK 維持中性，因 Dell 在 SpaceX 的份額流失更明顯（SpaceX 部分轉向 ODM 直供鴻海）；OEM 端看好 Lenovo 在 IREN、Nscale 等 Neocloud 的 AI 伺服器訂單。
- 來源：[[報告_GFHK_VR200展望_20261026]]（廣發證券香港，2026-10-26），信心中。

### 2026-10-28 ODM 端匿名專家觀點

- [[memo_緯創緯穎_AWS客戶結構與ODM訂單機制專家觀點_日期不詳]] 的受訪者標記為緯創／緯穎端（Dell 以「某美系服務器與存儲 OEM 巨頭」代號出現，對應屬推定）。
- 專家認為 Dell 是 OEM 中前景最好的一家：除 AI 伺服器訂單外，較早預見儲存風險並投入資金，2H25～2028 儲存供給相對穩定；自有儲存業務（併購 EMC 後）可承接 AI 帶動的儲存需求。另稱 Dell 積壓訂單轉換交付速度很快。
- 記憶體漲價的直接受益者是 OEM：ODM 端記憶體採 consign 或由 OEM 議價後代採，議價權在 OEM。
- 以上為 ODM 端匿名說法，rumor／低至中信心；與本頁 GFHK「SpaceX 份額流失、維持 Hold」的看法方向不同，並列保留。

### 2026-11-16 GFHK：F3Q27 財報預覽，中期展望轉弱

- 股價一個月下跌 24%（CoreWeave 融資疑慮、PC sell-through 疲弱、AI 股回檔）。GFHK 預估 F3Q27E 營收 US$54bn（指引與共識 US$49bn），毛利率 18.4%、EPS US$7.18（共識 19.2%、US$6.5），AI 機櫃出貨與 ASP 較高；FY27E AI 伺服器營收可能上調至 US$85bn、全年營收 US$200bn 以上。法說 11/24。
- **逆風**：企業通用伺服器 1H26 提前拉貨後轉弱，FY2H27E 出貨半年減雙位數、FY27E 年減 9%，FY28E 可能年減超過雙位數；CSG 營收成長 FY27E 下修至 +6%、FY28E -6%（PC 出貨 FY28E 年減高個位數）。
- **SpaceX 份額**：[[2317_鴻海（市）]] 取得 SpaceX 較大份額（最高 45%–50%，SpaceX 明年 2 萬櫃為業界最大買家）；tier-2 neocloud（Nscale、IREN、Crusoe、Lambda）支撐 VR200 backlog；Dell 在 L10 供應商緯創的業務占比下降。維持 GB／VR NVL72 機櫃出貨 FY27E／FY28E 17k／20k 櫃。
- EPS FY27E／FY28E 調整 +2%／-3%，維持 Hold，TP 下修至 US$341（12x FY28E EPS）。來源：[[報告_GFHK_Dell_F3Q27預覽_20261116]]。

### 2026-11-25 FY3Q27 法說（國泰 call memo）：AI 伺服器 backlog US$132.3bn，全年營收上修至 US$202bn

- 財報（fact／高）：3QFY27 營收 US$54.9bn（年增 103%），毛利 US$11.7bn、毛利率 21.2%；營業費用 US$3.8bn，占營收降至 7%，為公司 42 年新低；營業利益 US$7.8bn（年增 213%）、營益率 14.2%；稅後淨利 US$6.1bn，Non-GAAP 稀釋 EPS US$9.45（年增 265%），營收與 EPS 創新高。
- ISG：營收 US$42bn（年增 198%，連續 11 季雙位數成長），其中 AI 伺服器 US$22bn、Traditional Server 及 Networking US$15bn（年增 235%）、Storage US$4.9bn（年增 24%）；ISG 營業利益 US$7.1bn（年增 308%），營益率 17%（年增 4.6ppt）。自 FY24 銷售 AI 伺服器以來，ISG 營收占比由 38% 升至近四季 68%、營業利益占比由 54% 升至 83%。
- AI 訂單：新增訂單 US$60.2bn（第二個單季逾 US$60bn），季底 backlog US$132.3bn，近四季累計訂單 US$180bn、已出貨接近 US$66bn；新訂單以 NVIDIA (NVDA US) Vera Rubin NVL72 為主。Pipeline 為 backlog 數倍；AI Factory 客戶逾 7,500 家（最初 8 季增 3,000 家、近 3 季增 4,500 家），企業客戶為 pipeline 中成長最快類別，全球主要國家多有 2–3 個主權 AI 專案。Backlog 分布全球近 100 個資料中心據點，美國境內外數量相近，尚無客戶重新安排訂單時程。
- 交付能力：出貨前完成 L11 以上整櫃測試（整櫃通電、散熱、Scale-up／Scale-out 網路驗證），交付後 6 小時內完成架設、設備利用率逾 99%；Time-to-First-Token 較競爭對手提前 4–6 週。3QFY27 率先出貨全液冷 Networking Rack，為唯一以標準 L11 Rack 提供 Compute、Accelerator 與 Networking 全 DLC 的 OEM，後續推出液冷 L11 Storage Rack。
- 傳統伺服器：1Q／2Q／3QFY27 營收 US$8.5bn／10.5bn／15bn，前三季 US$34bn 已高於 FY26 全年 US$19.5bn，需求來自既有企業客戶汰換、電力與空間效率、資安與 AI 推論 CPU 需求。3Q 出貨台數下降但單機 CPU Core、DRAM、NAND 容量增加；US$3,000 以下伺服器市場大幅萎縮。17G 伺服器設備整合比約 7:1、18G 達 12–14:1；AI Agent 帶動的 CPU 伺服器（Harness：Container、Sandbox、I/O 與 Orchestration）ASP 約為一般企業伺服器 2 倍，但目前尚非最大營收來源。
- Storage：Dell IP 儲存連續 7 季成長，非結構化儲存連續 3 季三位數成長，PowerStore 連續 10 季雙位數、PowerFlex 連續 3 季雙位數；AI 工作負載帶動 KV Cache、Context Layer 與 Agent 記憶等儲存需求，AI Data Platform 加入 Semantic Layer 與 Enterprise Knowledge Graph。
- CSG：營收 US$12.9bn（年增 3%），營業利益 US$0.7bn、營益率 5.5%；零組件漲價使客戶優先把 IT 預算配置於伺服器與儲存，PC 汰換遞延。
- 獲利率與供應：AI 伺服器整體獲利率維持中個位數百分比，Vera Rubin 依各客戶交付日期報價，未揭露相較 Blackwell 的 ASP 或獲利率差異。Enterprise NAND 與 Server DRAM 價格尚無下跌跡象，DRAM 晶圓轉向 HBM 排擠其他記憶體，供應緊張延續至 2027 年；預期明年零組件供需缺口擴大，資源優先配置予 ISG。下半年部分 PC 晶圓供應改配置於伺服器。
- 信用控管：AI 客戶由 DFS 風險團隊審核資金來源與終端用戶合約，下單與投產前兩次審核；DFS 融資僅選擇性提供短期融資，3QFY27 AI 伺服器出貨 US$22bn，融資應收款僅季增 US$0.5bn。
- 股東回饋：3QFY27 回饋 US$4.9bn 創單季新高（以均價 US$488 回購 900 萬股，每股股利約 US$0.63），董事會追加 US$25bn 回購授權；營業現金流 US$4.5bn，季底現金及投資 US$16.3bn。
- 財測（公司指引）：4QFY27 營收中位數 US$56.25bn（年增 69%），ISG 年增約 120%，AI 伺服器季增至 US$23.5bn，Traditional Server 年增 137%，Storage 年增低十位數；Non-GAAP EPS 中位數 US$8.40（年增約 115%）。4Q ISG 營益率可能自 17% 回落（北美組合正常化），仍高於原區間上緣。FY27 營收 US$202bn（年增近 80%），AI 伺服器 US$78bn（原 US$74bn，FY26 的 3 倍以上），營益率年增約 3.5ppt，Non-GAAP EPS 中位數 US$29.68（年增近 190%）。FY28 PC 環境仍疲弱，ISG 需求強，Token 需求至 2030 年增約 87 倍、Training 約 5 倍，追蹤逾 200GW 資料中心專案。
- 與先前預估差異：GFHK 2026-11-16 預估企業通用伺服器 FY2H27E 出貨半年減雙位數、FY27E 年減 9%；本次公司揭露 Traditional Server 營收 3Q 年增 235%、4Q 指引年增 137%（出貨台數下降但 ASP 大增），口徑一為出貨台數、一為營收，並列保留。
- 台灣供應鏈（國泰 2026-11-25 晨會摘要，未收錄 Raw）：Dell AI 訂單由 [[3231_緯創（市）]] 承接，預期 [[2324_仁寶（市）]] 為 AI 新供應鏈。
- 來源：[[活動_DellDELL_國泰CallMemo_20261125]]（國泰證期研究部，2026-11-25）。

## 來源

- [[活動_DellDELL_國泰CallMemo_20261125]] — 國泰證期研究部 FY3Q27 法說 call memo，2026-11-25。

- [[memo_Notion_AceCamp_Dell_AI伺服器訂單與利潤率_70569333_20261118]] — 2026-11-18（Notion 日期），疑似 Dell 訪談。追蹤 AI 伺服器積壓轉換、企業客戶組合與服務附掛率。判讀見 [[分析_AI商業化從交付到變現的五項檢查_20261118]]。

- [[活動_貿聯3665_3Q26會後_日期待確認]] — 3Q26 會後筆記，2026-11-18 收錄，Dell 客戶與 Interplex 機櫃。

- [[報告_GFHK_Dell_F3Q27預覽_20261116]] — GF Securities (Hong Kong)，2026-11-16；F3Q27 預覽、Hold、TP US$341。

- [[memo_緯創緯穎_AWS客戶結構與ODM訂單機制專家觀點_日期不詳]] — ODM 端匿名專家紀要，日期不詳（2026-10-28 入庫）；Dell 儲存布局與 OEM／ODM 分工。

- [[research_產業合作技術發表_2026-10-24]] — Dell Business Wire 新聞稿，2026-10-21；M9882、XE9810、R8822、DSX POD 模組化資料中心、客戶數 6,500。
- [[活動_Dell法說_20260528]]（FY27 Q1 法說，2026-05-28；Jeff Clarke CEO / David Kennedy CFO）
- 報告_MS_IT硬體企業伺服器_20260623（MS IT Hardware 企業伺服器需求報告，2026-06-23）
- [[報告_GFHK_Dell_20260828]]（GF Securities，2026-08-28；Neocloud AI 伺服器需求、Rubin 競爭、FY27/FY28E EPS 與目標價）

- [[20260624_0819_ITHARDWARE_20260623_0421]]（2026-06-23）
- [[報告_GFHK_Dell_F2Q26_20260901]]（2026-09-02）
- [[memo_國泰證期_DellCallMemo_20260902]]（國泰證期研究部，2026-09-02）
- [[memo_AceCamp_xAI伺服器供應鏈_Dell_20260820]]（AceCamp Tech／Dell 端匿名產業人士，2026-08-20；渠道觀察／低信心）
- [[memo_AceCamp_Dell_Rubin與Neocloud出貨_20260829]]（AceCamp Tech／疑似 Dell 端匿名專家，2026-08-29；GB300、Rubin、NeoCloud 與毛利觀察／低信心）
- [[報告_GFHK_VR200展望_20261026]] — GFHK VR200 展望，2026-10-26

- [[報告_Daiwa_建準2421_20261103]]（2026-11-03）
- [[報告_富邦_AMD財報CallMemo_20261104]]（2026-11-04）
- [[活動_AMD_國泰CallMemo_20261104]]（2026-11-04）

- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（2026-11-04）

- [[報告_MorganStanley_ODM與OEM_20261215]]（2026-12-15）

## 2026-09-02 國泰證期 Call Memo 補充

- FY2Q27 營收 US$47bn、ISG 營收 US$31.8bn、AI 伺服器營收 US$16.4bn，且 AI 訂單／積壓分別為 US$60.9bn／US$95bn，均為公司揭露的季度 fact。
- FY27 營收指引中位數上修至 US$192bn，AI 伺服器營收目標 US$74bn；屬公司 guidance，需同時追蹤 DRAM、NAND、CPU、ABF 與光通訊的供應限制。
- 第 18 代伺服器整併老舊機器的效益與 Agentic AI 長期需求皆屬管理階層論點，不替代實際出貨與價格資料。

## GF Securities 2026-08-28 更新

- 維持 **Hold**、目標價 **US$428**，以 FY28E EPS 18 倍估值；FY27E／FY28E EPS 上修 11%／6% 至 US$22.0／23.8，均屬券商 estimate。
- Tier-2 Neocloud（IREN、NScale、Crusoe）AI 伺服器部署，以及 Oracle／SpaceX 的 Vera CPU 機架，支撐 Dell AI backlog；券商預估 FY27／FY28 NVL72 出貨 17k／20k。
- 風險轉向：企業與 PC 需求在 1H26 提前拉貨後出現放緩，記憶體供應亦限制傳統業務；GFHK 另判斷鴻海取得 SpaceX 多千套訂單，Dell 在 Rubin 週期的領先地位可能被侵蝕，仍屬券商 supply-chain check。

### 相關公司補充（GF Securities，2026-08-28）

| 公司 | 關係 | 說明 |
|------|------|------|
| [[2317_鴻海（市）]] | AI 伺服器競爭者 | GFHK 認為鴻海可能取得 SpaceX 多千套 Rubin 相關訂單，Dell 份額需驗證 |
| [[ORCL.US(oracle)]] | 下游客戶 | Vera CPU 機架出貨對象之一，來源為券商整理 |

## 相關頁面

- [[分析_緯創緯穎專家紀要_AWS集中度與ODM訂單機制_20261028]]
- [[分析_20260820專家會議受訪公司辨識]]
- [[分析_20260829-30專家紀要受訪公司辨識與追蹤]]
- [[分析_2026Q3_AI硬體需求與供應限制_20260903]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[分析_2026-08_AI網通與硬體報告更新]]
- [[時程_2026記憶體與AI催化劑]]
- [[SNX.US(td_synnex)]]
- [[SPCX.US(spacex)]]（2026-10-27 批次新增引用）
- [[WDAY.US(workday)]]（同日法說：企業 Agentic AI 採用）
