---
title: "NVDA.US(nvidia)"
ticker: "NVDA"
market: US
exchange: NASDAQ
sector: AI 晶片 / GPU
tags:
  - 公司/NVIDIA
  - 技術/GPU
  - 技術/CoWoS
  - 技術/CPO
  - 技術/光互連
  - 供應鏈/先進封裝載板
  - 環節/IC設計
  - 產業/半導體
  - 產業/AI伺服器
updated: 2026-12-20
aliases:
  - NVIDIA
  - 輝達
  - Nvidia Backstop
related_companies:
  - "[[3665_貿聯-KY（市）]]"
  - "[[2317_鴻海（市）]]"
  - "[[005930.KR(samsung)]]"
  - "[[3189_景碩（市）]]"
  - "[[2330_台積電（市）]]"
  - "[[3037_欣興（市）]]"
  - "[[8046_南電（市）]]"
  - "[[AMKR.US(amkor)]]"
  - "[[COHR.US(coherent)]]"
  - "[[LITE.US(lumentum)]]"
  - "[[GFS.US(globalfoundries)]]"
  - "[[GLW.US(corning)]]"
  - "[[3711_日月光投控（市）]]"
  - "[[CBRS.US(cerebras)]]"
  - "[[2357_華碩（市）]]"
  - "[[技術_CPO]]"
  - "[[2454_聯發科（市）]]"
  - "[[索爾思光電（未）]]"
  - "[[3653_健策（市）]]"
  - "[[INTC.US(intel)]]"
  - "[[ANET.US(arista)]]"
  - "[[6213_聯茂（市）]]"
  - "[[3529_力旺（市）]]"
---

# NVDA.US(nvidia)

> [!note] 本頁範圍說明
> 本頁涵蓋：**CoWoS / Rubin 供應鏈**、**光互連技術棧與 GB300 出貨**、**光學戰略投資（Coherent / Corning）**。NVIDIA 的 GPU 路線細節、CUDA 軟體 stack、汽車等其他主題等之後 ingest 對應來源時再補。

## 基本資料
NVIDIA（輝達），全球 AI GPU 龍頭。本次主題範圍內的角色是**全球 CoWoS / HBM 產能主要消耗者**，且其 Rubin 世代已出現 CoWoS **產能外溢**訊號。

主要資料來源：[[報告_其他_玻璃基板_20260511]]（國金證券，2026-05-11）。

### 中信 GTC Washington, D.C. 評析（2026-12-04）

- GTC Washington, D.C. 2026（11/30–12/3）：宣示與夥伴在美國打造最高 US$500bn 先進運算基礎設施、創造逾 30 萬個製造業職缺；Groq 3 LPX 全面量產，在量子糾錯解碼精度提高 5 倍、效能提高近 14 倍，可減少 20% 以上實體量子位元。
- 與 SpaceX 合作 Kyber Galaxy（重新設計的 Vera Rubin NVL72 軌道運算版，體積約地面機櫃三分之一，具輻射耐受），2027 年發射；鴻海將於德州生產 DSX POD 模組化 AI 工廠貨櫃。
- 與 Cerebras 多年期合作：GB300 NVL72 負責 prefill、Cerebras CS-3 負責 decode；Cerebras Cloud 年底前推出，2027 年延伸至 Vera Rubin NVL72 與 CS-4／CS-5。發表 Vera RTX PRO Server、Nemotron 4（Super 預計 2027 年初）、cuPlasma（核融合）。黃仁勳 12/2 國會閉門聽證後短暫出席，首度未在大型會議發表主題演講。
- 中信：FY3Q27 營收 US$116.0bn（YoY +103%），資料中心 US$107.6bn；FY4Q27 指引 US$130bn（±3%），FY2028 營收年增指引由 70% 上調至 75%。近期風波對獲利影響有限，維持買進，TP US$242（FY2028 EPS 17.26 美元 ×14 倍）。（[[報告_中信_NVIDIA_GTC華府評析_20261204]]）
- 12-05 延遲申報 10-Q 並揭露財報內控重大缺失（國泰快訊，未 ingest）事件晚於本報告。

## 核心技術／競爭優勢

- **CoWoS / HBM 雙資源主導**：[[NVDA.US(nvidia)]]、Google、AMD、Amazon 四家共占 [[2330_台積電（市）]] CoWoS / HBM **90% / 92%** 產能（國金引 Epoch AI 2025 數據；claim 類型 estimate、信心中）
- **Rubin 部分 CoWoS 外溢**：Rubin 世代部分 CoWoS 訂單外包給 [[AMKR.US(amkor)]] 與日月光，反映 TSMC CoWoS 產能仍不足以應付需求（claim 類型 fact、信心中）
- **ABF 載板需求驅動**：透過 TSMC CoWoS → 由 [[3037_欣興（市）]]、[[8046_南電（市）]] 等 ABF 載板廠供應

## 產品與應用

| 產品 / 服務 | 應用 | 上游製造 |
|-------------|------|----------|
| AI GPU（Hopper / Blackwell / Rubin） | 資料中心 / AI 訓練與推論 | [[2330_台積電（市）]] CoWoS + [[3037_欣興（市）]] / [[8046_南電（市）]] ABF 載板 |
| Rubin 部分 CoWoS（外溢部分） | 同上 | [[AMKR.US(amkor)]] + 日月光（OSAT 外包） |
| NVLink Fusion／NVLink-C2C／NVHBM | 讓第三方客製 XPU 接入 NVIDIA rack-scale AI factory | [[2454_聯發科（市）]] 等客製 ASIC 設計夥伴 |

## 圖片 / 架構圖

![[報告_Aletheia_2027AI加速器關鍵變化_20261001_p002.png]]

圖說：Aletheia p2：2027 晶片生產及理論功率；不等同當年安裝、通電及收入。

![[web_NVIDIA_CPO_20250826_001.webp]]
*圖（NVIDIA Technical Blog，2025-08-26）：Quantum-X／Spectrum-X CPO 交換器的實體系統配置，對應光子引擎、光纖介面、液冷與 ELS 的整合。*

![[nvidia-800-vdc-industry-alignment-white-paper_001.png]]
*圖（NVIDIA，2026-08-20）：800VDC 由 Power Rack、Power Center 到 DC Power Block 的三層部署選項，說明其由 AI 機櫃供應延伸至 cluster 與 data hall 的系統定位。*

![[報告_其他_玻璃基板_20260511_005.png]]
> 頭部企業包攬 CoWoS / HBM 產能：NVIDIA、Google、AMD、Amazon 共占 90%/92%（來源：國金證券，原引 Epoch AI）

```mermaid
flowchart LR
    A[3037 欣興 + 8046 南電<br/>ABF 載板] --> B[2330 台積電<br/>CoWoS 主代工]
    B --> C[NVIDIA AI GPU<br/>Hopper / Blackwell / Rubin]
    B -.Rubin 部分外溢.-> D[Amkor + 日月光<br/>OSAT 外包]
    D --> C
    C --> E[AI 資料中心客戶<br/>含 Google / AMD / Amazon<br/>四家共占 90%/92% 產能]

    classDef material fill:#b2f2bb,stroke:#222,color:#000
    classDef core fill:#a5d8ff,stroke:#222,color:#000
    classDef customer fill:#fff3bf,stroke:#222,color:#000
    classDef outsource fill:#ffd8a8,stroke:#222,color:#000

    class A material
    class B core
    class C,E customer
    class D outsource
```

## EPS 記錄
（本次來源未涉及）

| 季度 | EPS (USD) | YoY | 備註 |
|------|-----------|-----|------|
| — | — | — | 本次來源未揭露 |

## EPS 預估
（本次來源未涉及）

## 目標價與評等
（本次來源未涉及）

## 時間軸

| 時間 | 本筆記追蹤節點 | 類型 | 重要性 | 來源與限制 |
|---|---|---|---|---|
| 2026H2／2027／2027H2（預估） | 獨立 Vera 200／500 萬顆；Rubin 2027 700–800 萬顆；Ultra 2027H2 放量 | 放量驗證 | ⭐⭐⭐ | estimate／低；[[時程_2026-2029功率調價與AI平台驗證]] |

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2027／2028（預估） | UBS 模型 GPU 約 1,430／1,830 萬顆，racks 約 16.8／16.5 萬架 | 出貨驗證 | ⭐⭐⭐ | 多 die、密度與機架功率假設；非公司指引；[[時程_2026-2028九月底AI材料與算力驗證]] |

### 本批匿名訪談觀察（入庫 2026-10-01）

| 時間 | 事件 | 類型 | 資訊狀態 |
|---|---|---|---|
| 2026Q4（預估） | 興森 CPU 類載板可能送樣 | 驗證 | 08-28 未下單／未稽核，非 GB300 量產；[[時程_2026-2028_SOFC與載板DCI驗證]] |
| 2027（預估） | 向 Coherent 採購約 300 台 OCS | 驗證 | Coherent 專家訪談 estimate，低信心；另稱 NVIDIA 占 Coherent 光學模組銷售額約 48%；[[時程_2026-2027高速互連與分散式算力]] |

### 既有時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|------|------|------|--------|------|
| 2025 | 與 Google/AMD/Amazon 共占 TSMC CoWoS/HBM 90%/92% 產能 | 產能分配 | ⭐⭐⭐ | 國金引 Epoch AI 數據 |
| 2026（Rubin 時程） | Rubin 部分 CoWoS 外包給 [[AMKR.US(amkor)]] 與日月光 | 供應鏈外溢 | ⭐⭐⭐ | TSMC CoWoS 產能不足首次公開信號 |
| 2026-08-20 | 發布 800VDC Architecture: Industry Alignment & Execution 白皮書 | 技術路線 | ⭐⭐⭐ | Power Rack／Power Center／DC Power Block；系統級保護、認證與驗證框架，屬 roadmap／execution framework |
| 2025-08-26 | 公開 Quantum-X／Spectrum-X CPO 平台與 ELS 架構 | 技術下線／驗證 | ⭐⭐⭐ | 官方 Blog；200Gbps PAM4、TSMC COUPE、Q3450 115.2Tbps 全雙工與模組化 ELS 數字為公司說法 |
| 2026-08-31 | 投資聯發科 US$3.5bn 可轉債，擴大 NVLink Fusion、Cloud AI Factory、AI PC／本地運算與車用合作 | 策略投資／平台合作 | ⭐⭐⭐ | 投資與合作公告為 fact；特定 XPU design win 仍待客戶與量產驗證 |
| 2026Q4（預估） | Coherent 為 NVIDIA anchor customer 的 scale-out CPO 進入爬坡 | 技術下線／驗證 | ⭐⭐⭐ | [[報告_Citi_CoherentPhotonLink垂直整合_20260921]] 轉述 COHR 管理層；LTA 已稱取得，實際收入、型號與 NVIDIA 端部署仍待雙方確認 |
| 2026-10-12 | 與 Cisco 發表 USFP 400G/lane 可插拔外型（16×400G＝6.4T，可擴至 12.8T），TE、[[APH.US(amphenol)]] 為夥伴 | 技術標準 | ⭐⭐⭐ | 官方 fact；MSA 待成立，見 [[技術_光模塊]]、[[時程_2026-2027高速互連與分散式算力]] |
| 2026-11-12 | 黃仁勳辭去 CEO 與董事，Colette Kress 任代理 CEO | 治理 | ⭐⭐⭐ | [[活動_NVIDIANVDA_法說彙整_20261118]] |
| 2027 年初（公司指引） | DSX POD 首批交付美國與中歐客戶 | 放量 | ⭐⭐⭐ | FY3Q27 法說；見 [[時程_2026-2027高速互連與分散式算力]] |

## 供應鏈位置
- **上游晶圓代工**：[[2330_台積電（市）]]（CoWoS 主代工）
- **上游 ABF 載板**：[[3037_欣興（市）]]、[[8046_南電（市）]]、Ibiden（日）、Shinko（日）
- **上游 OSAT（Rubin 外溢）**：[[AMKR.US(amkor)]]、日月光（3711.TW，未建頁）
- **下游 AI 資料中心客戶**：Google、AMD、Amazon 等（與 NVIDIA 共同占用 CoWoS/HBM 產能）
- **CPO 光互連合作生態**：[[2330_台積電（市）]] COUPE、光纖／封裝／連接器與 ELS 供應商共同構成 Quantum-X／Spectrum-X 平台；具體合作份額仍需供應鏈資料確認。
- **客製 XPU 生態**：[[2454_聯發科（市）]] 透過 NVLink Fusion／NVLink-C2C 將客製 ASIC 接入 NVIDIA GPU、CPU、網路與 rack-scale fabric；NVIDIA 以 US$3.5bn CB 投資深化合作。
- **所屬光互連供應鏈**：[[供應鏈_CPO]]
- **所屬供應鏈**：[[供應鏈_先進封裝載板]]

## 相關公司

[[005930.KR(samsung)]] 為 HBM 供應關聯：高盛 2026-09-30 認為其 NVIDIA HBM4 份額持續改善，屬渠道 estimate／中，未揭露新份額或合約。來源 [[報告_高盛_三星HBM與獲利預估_20260930]]。

[[3529_力旺（市）]] 為潛在安全 IP 供應關聯：力旺董事陳莉菁 2026-12-17 稱 7nm 時競爭對手搶下 NVIDIA，至今仍在洽談；NVIDIA 過去以 eFuse 做 SRAM 修補與降規。此說法與媒體轉引「Vera Rubin 採用力旺信任根」不同，見力旺頁 warning。供應方內部人說法，信心中。來源 [[活動_力旺3529_午茶交流會_20261217]]。

| 公司 | 關係 | 說明 |
|------|------|------|
| [[3665_貿聯-KY（市）]] | 互連及交換器機構供應 | 貿聯 3Q26 會後筆記列 NVIDIA 為高成長客戶之一，以 DGX 為主，Interplex 供應交換器機殼。Rubin 線束追蹤見 [[分析_貿聯-KY_3Q26會後_電源與光互連放量_20261118]] |
| [[2330_台積電（市）]] | 上游主代工 | CoWoS 主代工，Rubin 部分外溢出口 |
| [[3037_欣興（市）]] | 上游 ABF 載板 | 載板供應，Ajinomoto 漲價傳導至此 |
| [[8046_南電（市）]] | 上游 ABF 載板 | 同上 |
| [[AMKR.US(amkor)]] | 上游 OSAT / Rubin 外包 | 接 TSMC CoWoS 外溢的 OSAT 之一 |

> [!warning] 風險與注意事項（本次範圍）
> - **CoWoS 產能瓶頸**：雖然 TSMC 擴產（2024 ~3.5 萬 → 2027 ~17 萬月產能），但 Rubin 已被迫外溢，後續需求增速是否能被吸收待觀察
> - **玻璃基板路線間接影響**：若 [[2330_台積電（市）]] CoPoS 或 [[INTC.US(intel)]] 3DGS 量產順利，NVIDIA 未來世代是否轉用玻璃基板未明（claim 類型 thesis、信心低，本次來源未直接點到 NVIDIA 與玻璃基板的關係）
> - **資料來源限制**：本次只有國金證券二手引述。NVIDIA 自家對 CoWoS / Rubin / HBM 規劃應另查 NVIDIA 法說與 Computex / GTC 發表


| 公司 | 關係 | 說明 |
|------|------|------|
| [[2330_台積電（市）]] | 上游主代工 | CoWoS 主代工，COUPE 平台合作 |
| [[3037_欣興（市）]] | 上游 ABF 載板 | 載板供應 |
| [[8046_南電（市）]] | 上游 ABF 載板 | 同上 |
| [[AMKR.US(amkor)]] | 上游 OSAT / Rubin 外包 | 接 TSMC CoWoS 外溢 |
| [[COHR.US(coherent)]] | 戰略投資／CPO 光學供應 | NVIDIA 入股 USD 20 億、InP CW 雷射供應；Citi 2026-09-21 轉述 COHR 已取得以 NVIDIA 為 anchor 的 CPO LTA，量產與收入待驗證 |
| [[LITE.US(lumentum)]] | 戰略採購 | USD 20 億採購承諾，ECTC 2026 聯合論文 |
| [[ANET.US(arista)]] | AI 網路競爭 | Spectrum-X 乙太網與 Arista（Broadcom 晶片）品牌交換器在 AI scale-out 網路競爭；Meta Prometheus 建築內用 Minipack3N（Spectrum-4），跨建築用 Arista 7800（[[research_產業合作技術發表_2026-10-26]]） |
| [[GFS.US(globalfoundries)]] | 光連接器合作 | GLASSBRIDGE 可拆光纖連接器 |
| [[GLW.US(corning)]] | 戰略合作 | 光纖取代銅纜（2026-05-06） |
| [[3711_日月光投控（市）]] | 封測（Rubin 外溢） | 接 CoWoS 外溢封測 |
| [[CBRS.US(cerebras)]] | 競爭者 | NVIDIA 收購 Groq 技術整合入 Vera Rubin；fast inference 細分市場競爭（Groq LPU vs WSE）|
| [[2357_華碩（市）]] | 系統整合夥伴 | 華碩 HGX、NVL72 AI 伺服器採用 NVIDIA 平台 |
| [[2454_聯發科（市）]] | 策略投資／客製 ASIC 合作 | NVIDIA 投資 US$3.5bn CB；合作擴至 NVLink Fusion、AI factory、AI PC 與車用平台 |

## 光互連技術棧（Optical Interconnect Stack，2026）

ECTC 2026 NVIDIA 論文揭示其光互連技術棧演進路線，與 [[2330_台積電（市）]] COUPE 平台、[[LITE.US(lumentum)]] 雷射陣列、[[GFS.US(globalfoundries)]] 光連接器合作多篇論文：

| 技術路線 | 合作方 | 關鍵特性 |
|---------|-------|---------|
| DWDM CW-DFB 外部雷射陣列 | TSMC COUPE + Lumentum | MRR DWDM；multiple-λ 共封裝 |
| 可拆 GLASSBRIDGE 光纖連接器 | GlobalFoundries + Corning | TE 1.44 dB/facet，PDL 0.3 dB，MT 相容，被動對準 |
| V-groove 玻璃耦合器 | Intel（平行生態）| 450 次熱循環 IL <0.7 dB，被動對準 |

**2026-10 補充：可插拔與 CPO 雙軌**

- **USFP（官方 fact／高）**：2026-10-12 與 Cisco 發表 USFP，首批 16 個 400G 全雙工通道、OSFP 尺寸、最高 100 W 且不需模組內冷卻迴路，支援交換器與 SuperNIC；TE Connectivity、[[APH.US(amphenol)]] 開發 cage／連接器／模組，並計畫成立社群主導的 multi-source 專案。NVIDIA 一面推 CPO（Quantum-X／Spectrum-X），一面為 400G/lane 世代保留可插拔路線（[[web_NVIDIA_Cisco_USFP可插拔光模組外型_20261012]]）。規格與 XPO 比較見 [[技術_光模塊]]。
- **CPO 被動件（券商整理／中）**：招商證券把 Corning、SENKO、波若威、天孚列為 NVIDIA CPO 矽光生態官方 FAU 夥伴；102.4T CPO 交換器需 32 個 36 通道 hybrid FAU＋16 個 ELS 保偏 FAU；Rubin Ultra（576 GPU）2027H2 量產帶出柜間 scale-up 光互連與 Shuffle 需求，托盤前面板為 MMC16 × 64（[[報告_招商證券_FAU與MPO在ScaleUp時代的價值通脹_20261013]]；見 [[技術_FAU]]）。

> ⚠️ **路線觀察（規則 #14）**：NVIDIA 採**垂直整合**路線（NVLink 封閉生態），與 Meta+Broadcom+AMD 的 OCI 200G MSA **開放標準**路線形成對立。NVIDIA 以戰略入股 Coherent / 採購承諾 Lumentum 鎖定光學上游，而非透過開放 MSA 合作。

### 1.6T 出貨節奏（規則 #14 — 生產節奏）

| 指標 | 值 | 來源 |
|------|----|----|
| 2026 全球 1.6T 光模塊出貨 | **~850K 支**（+280% YoY）| STT AI 供應鏈 W26 |
| GB300 NVL72 機櫃 2026 年出貨 | **~55K 台**（+129% YoY）| STT AI 供應鏈 W26 |

## 光學戰略投資（規則 #14 — 關係更新）

- **NVIDIA × [[COHR.US(coherent)]]**：NVIDIA 戰略入股 **USD 20 億**，鎖定 InP CW 雷射供應（詳見 Coherent 頁）
- **NVIDIA × [[LITE.US(lumentum)]]**：採購承諾 USD 20 億，ECTC 2026 聯合發表 DWDM CW-DFB 雷射陣列論文
- **NVIDIA × [[GLW.US(corning)]]**：2026-05-06 戰略合作，確認「光進銅退」方向，光纖取代銅纜

資料來源：[[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]

## GPU Backstop 計畫（2026 新業務）

NVIDIA 作為「AI 中央銀行」角色，推出 GPU Backstop 計畫，為 Neocloud 提供最低收入保證以解鎖融資。

### 架構
- **期限**：6 年
- **保底機制**：NVIDIA 承諾以預設價格收購 Neocloud 空閒算力（take-or-pay）；Neocloud 從未調用保底為預期目標
- **收益分享**：Neocloud 實際租金超出保底部分，NVIDIA 抽取 40-60%（估計平均 take rate ~18-20%）
- **保底價格曲線**：SemiAnalysis 估計平均約 $2.36/hr/GPU（GB300，6 年平均），屬較低端；市場預期多數在此之上

### AI Project Trinity
Neocloud 建設需要三條腿同時站穩：
1. **Capital**（資本）：貸款方要求 IG 級擔保；NVIDIA AA/Aa2 信用等級使其保底可替代超大算力商保證
2. **Offtake**（租約）：保底在手讓 Neocloud 可接觸多元短期租客（inference provider 最高只要 1 年租約）
3. **Datacenter**（機房）：仍是最難解決的一環；NVIDIA 也開始保底部分 DC 租約

### 已公告案例（截至 2026-07-06）

| Neocloud | 地點 | 規模 | 保底金額 | 備註 |
|---------|------|------|---------|------|
| SharonAI | 澳洲 | 72MW / 40k GB300 | $4.88B（6 年）= 約 $2.33/hr/GPU | 首個公告案例（2026-06）|
| Firmus | 印尼峇淡島（Batam）| 360MW | $25-30B 客戶收入（6 年）| 由 Blackstone / Coatue 融資；第二個公告 |

> [!note] AMD 也有類似計畫
> AMD 從 2025 年起已向 AWS、OCI、Digital Ocean、Vultr、Tensorwave、Crusoe 等提供保底，換取客戶增購 AMD GPU。

### NVIDIA 財務影響預測（SemiAnalysis，estimate，信心中）

| 指標 | F1/27（截至 Jan 2027）| F1/29（截至 Jan 2029）|
|------|--------|--------|
| Cloud service agreements（含保底）| $77.5B | $175.3B |
| 保底相關增量收入 | $1.8B | $13.9B |
| 保底對應算力 | 932MW（432MW 已公告）| 3,432MW 累計 |
| 每 100MW 保底合約對應擔保金額 | ~$5.9B | — |

**每個 Neocloud 保底計畫的邊際收入幾乎是純利**（near-pure margin）。

詳見 [[技術_GPU_Backstop]] 及 報告_SemiAnalysis_NVIDIA_GPU_Backstop_AI_Trinity_20260706

### 大型 AI 融資預測（SemiAnalysis，2026-07-06）

- 2029 年全球 AI 相關債務餘額：**>$7T**（僅次於美國 MBS 市場 $13T，成為全球第二大 ABS 市場）
- 2024-2029 年累計 AI 資本支出（GPU + 機房）：**$11.1T**
- 2028 年年化 AI 資本支出：**>$2T**

## InferenceX 與 TileRT 關聯

NVIDIA 承諾向 SemiAnalysis InferenceX 平台提交 **Vera Rubin** 可驗證數字（Blackwell 後繼）。InferenceX 持續追蹤 NVIDIA GPU（B200/GB300/B300/NVL72 等）推理效能。

- TileRT（第三方 OSS）在 B200 8-GPU server 上，批大小=1 下達 340-494 tokens/s/user，比傳統推理引擎快 1.9-3x
- 目前 NVIDIA GPU + TileRT 軟體在超低延遲場景可部分取代 Cerebras WSE / Groq LPU 的市場

詳見 [[技術_TileRT]]

## Rubin Ultra NVL576／Oberon 架構更新（2026-08-10）

### GTC 2026 官方交換骨架

[[video_NVIDIA_GTC2026_AI平台與NVL576_202603]]（44:42–45:54）顯示 NVIDIA 已用 GB200 建立 NVL576 的多 rack 原型：rack 內 NVSwitch 採銅互連，rack 間以光纖直接連到其他 rack 的交換器，目標是把多個 rack 合成完整 576-GPU NVLink scale-up system。講者同時說明當時運行中的原型實際為 288-GPU，用於先行跑大規模訓練，為 Vera Rubin Ultra 做系統驗證。

官方已確認的是 optical scale-up 的拓撲方向；NPO／CPO 封裝形態、9+18+9 機構、每 rack 72 顆 NVLink Switch ASIC 與供應商份額，仍需分別以後續正式 BOM 或產品文件驗證。

### FMS 2026 記憶體池解讀

[[memo_FMS2026_CXL記憶體池與光互連_日期不詳]]（日期不詳）把 NVL72／NVL576 的 NVLink／NVSwitch scale-up fabric 解讀為提高 HBM／host DRAM 利用率的記憶體池化路徑，並認為 NVL576 跨 rack 光互連會擴大可存取範圍。這是使用者 thesis，不等於 NVIDIA 已確認所有 GPU 可透明共享任意遠端 HBM／DRAM；實際 memory semantics、一致性、軟體調度、NPO／CPO 封裝與量產規格仍需官方文件驗證。詳見 [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]。

### 2026-08-27 台灣供應鏈交叉觀察

- [[260827_ms_NVDA-implication]] 與 [[260827_citi_nvda-implication]] 均指向 FY/CY27 約 70% 營收成長展望、Rubin 已進入量產；瓶頸由 GPU 延伸至 HBM、CoWoS、網路、rack 整合、電力與資料中心實體容量。MS 估 NVIDIA 2027 年 CoWoS-L 用量約 910k wafers、年增約 40%（estimate，信心：中）。
- 台灣受惠鏈由 [[2330_台積電（市）]]、[[3711_日月光投控（市）]] 延伸至 [[2317_鴻海（市）]]、[[2382_廣達（市）]]、[[3231_緯創（市）]]；Citi 另強調 [[2308_台達電（市）]] 的電力基礎設施角色。

[[報告_SemiAnalysis_RubinUltraNVL576_20260810]] 將 Rubin Ultra 的 NVL576 Oberon 描述為 9+18+9 rack：18 個 compute tray 平分於上下方，18 個 0.75U NVLink Switch tray 置中；相較 Rubin，交換器 tray 數量加倍，以控制最遠銅背板通道距離。可擴充 Portia switch tray 有 NPO 與 CPO 兩種版本，每架 72 顆 NVLink Switch ASIC；報告認為 NPO 因 form factor 成熟度較高，可能先於 CPO 上市。上述為 SemiAnalysis 研究模型，且來源註明規格仍可能變動。

| 架構項目 | Rubin Ultra NVL576 研究模型 | 投資觀察 |
|---|---|---|
| Compute tray | 18 個，9+9 配置 | 機架與滑軌內容值增加 |
| NVLink Switch tray | 18 個、每個 0.75U | [[2059_川湖（市）]] 等機構供應商受惠方向 |
| Expandable switch | 4 顆 ASIC／tray、72 顆／rack | NPO socketed；CPO 為不可更換 optical engine |
| Tachyon HPM | PCB 26 層升至 30 層，材料不變 | 高層數 PCB／CCL 認證與良率需追蹤 |

![[報告_SemiAnalysis_Rubin_Ultra_NVL576_Flash_Overview_20260810_003.png]]
圖說：SemiAnalysis／NVIDIA 研究圖將 Rubin Ultra NVL576 的 9+18+9 rack 與 NPO／CPO scale-up 選項並列；架構尚非 NVIDIA 最終規格。

## 本次 ingest 更新（2026-08-31）

- FY2027Q2 法說逐字稿（2026-08-26）稱 Q3 營收指引約 $108bn，Vera Rubin 開始出貨；供應約為需求的 70%，FY2028 成長受供應限制。
- AWS、OpenAI 與其他 AI 實驗室的採購／融資敘述為管理層與客戶說法，需與正式申報交叉驗證；來源：[[活動_NVIDIA_FY2027Q2法說_20260826]]。

### 2026-09-01 CPO／ELS 待查證觀察

- 使用者轉述 NVIDIA 2026-08-21 新版 IB Switch System User Manual 提到一個 CPO 搭配 18 個 ELS，並將第一代 CPO InfiniBand scale-out switch 稱為 Q3450-LD；原始 manual 尚未收錄，不能視為 NVIDIA 正式規格。
- 相關觀察與 ELS-COS 架構假說詳見 [[分析_光通_CPO與ELS-COS_20260901]]；目前僅列為低信心 rumor／thesis。

## 近期營運與研究更新

### 2026-12-17 Morgan Stanley：NVIDIA 提議保留 neocloud GPU 所有權的商業模式
- Forbes（12/11）報導 NVIDIA 在美國眾議院情報常設特別委員會的聲明中，提議對特定「區域雲端業者」保留完整 Vera Rubin 系統在使用年限內的所有權，以完整掌握服務的終端客戶並防止硬體轉售至受限地區；NVIDIA 已證實該提議，但尚無政府接受條款的跡象（fact＋rumor／中）。
- MS 解讀僅涉及 neocloud 業務，租賃模式細節尚不明朗；若推進，預期 NVIDIA 直接與 NPI ODM 夥伴（鴻海／FII 或緯創）合作打造出租機櫃。對 NVIDIA NPI ODM 夥伴正面，對目前供應 neocloud 的 ODM／OEM（華碩、技嘉、仁寶、和碩）負面（thesis／中）。
- 來源：[[報告_MorganStanley_GPU伺服器商業模式_20261217]]。

### 2026-11-18 FY3Q27 法說：營收 US$115.8bn、FY28 成長預期上修至 75%、CEO 交接

- 財報（fact）：FY3Q27 營收 US$115.8bn（QoQ +20%、YoY +103%），資料中心 US$107.6bn（QoQ +21%）；Hyperscale US$60bn（QoQ +23%）、ACI&E US$47bn（QoQ +18%、YoY 約 2 倍）；網通逾 US$21bn、Edge Computing US$8.2bn（QoQ +14%、YoY +42%）；GAAP／Non-GAAP 毛利率 74.8%／74.9%，Non-GAAP EPS US$2.68。對中國授權 Hopper 資料中心產品營收 US$2.4bn，已停止出貨且未納入指引。
- 指引（公司說法）：FY4Q27 營收 US$130bn ±3%（含多 1 週），GAAP／Non-GAAP 毛利率 71%–72%，公司稱為本輪低點（履行既有訂單、成本上漲未完全轉嫁）；FY28 營收年增預期由 70% 上修至 75%、毛利率回升 72%–73%；Vera CPU 與企業業務 FY28 皆預期成長逾 1 倍。Rubin Ultra 2027、Feynman 2028 維持。
- Vera Rubin：8 月開始量產出貨，首季貢獻近 US$20bn，為史上最快放量；hyperscaler 約 1 個月導入正式生產（GB 系列一半時間）；tokens/watt 為 GB300 的 10 倍。CPO 進入量產，Lambda 部署首個 Photonics CPO Switch（連接逾 1 萬顆 GB300）。
- 供需與供應鏈：雲端產業 backlog US$2.5tn（3 個月前 US$2tn）；採購承諾增至 US$390bn；瓶頸為 wafer、載板、先進封裝。法說當天宣布與 [[3189_景碩（市）]]、[[009150.KR(semco)]] 簽載板新約，與矽品（[[3711_日月光投控（市）]]）簽先進封裝新約，延續 [[AMKR.US(amkor)]]、[[4062.JP(ibiden)]]、[[2449_京元電子（市）]]、[[3037_欣興（市）]] 合作；DSX POD 夥伴含 [[2317_鴻海（市）]]、Dell、Schneider、Vertiv，首批 2027 年初交付。
- 治理：11-12 黃仁勳辭去 CEO 與董事，CFO Colette Kress 任代理 CEO；董事會無意讓其回任，委託 Heidrick & Struggles 遴選，並新設國家安全及出口管制監督委員會。（後續：元大投顧整理 11-23 黃仁勳回任 CEO，見下方「2026-11-30 元大投顧」段落。）
- 融資：Neocloud 承諾 US$32bn、擔保總額 US$118bn（含 Ports-Pike 園區 US$105bn 信用支援，20 年租給 OpenAI，2028 年起分階段上線）；公司強調擔保在客戶完成 Land／Power／Shell 與融資後才生效，非新制度，未來支援將「有紀律、有選擇」。產能分配看資料中心就緒度、資金與 offtake，各類客戶同價。
- 三家券商口徑差異：國泰與富邦以 US$116bn／1,160 億美元四捨五入；大和稱法說不到 50 分鐘、對管理層表現評價負面（sales note，非正式報告）。富邦另列 Bernstein、Evercore 等 2026-11-11～18 目標價 US$170–515。
- 群益速報（2026-11-18）：維持鴻海、廣達、緯穎 Trading Buy；Vera CPU 帶動 2027 年新載板應用，全球載板產能 2027 年續緊，CCL／PCB 規格隨 Rubin Ultra、Feynman 升級，受惠台光電、景碩、欣興。
- BIS 新規（2026-11-17，UBS／Morgan Stanley）：限制中國企業經第三國資料中心遠端取得先進算力，馬來西亞、泰國、印尼、新加坡出貨改需許可；UBS 估可能抽掉 1–2GW 需求、以 NVIDIA 受影響最大（約 10% 需求影響，US$30bn+/GW），短期可轉給其他客戶，偏長期議題（estimate／中）。
- 來源：[[活動_NVIDIANVDA_法說彙整_20261118]]（國泰、富邦、大和 call memo，2026-11-18）；[[報告_群益_NVIDIA_FY3Q27財報_20261118]]；[[報告_UBS_全球IO半導體BIS雲端存取管制_20261117]]。

### 2026-11-09 AI觀察日記：Groq 技術授權與 AI 新創交易結構

- NVIDIA 與 Groq 於 2025-12-24 宣布非獨家推論技術授權協議，NVIDIA FY26 年報揭露相關交易總對價約 US$17bn，涉及推論技術授權與 Groq 部分核心人才轉往 NVIDIA，並非完整收購；NVIDIA 年報同時提示授權技術整合、客戶採用與回報的不確定性。
- Groq 保留獨立營運：2026-06-22 取得 US$650mn 成長資金（擴張推論雲，13 座資料中心、服務 500 萬名以上開發者），2026-08-17 完成 US$350mn Series A（Disruptive 領投、規劃讓 NVIDIA 參與），估值 US$3.5bn；新資金支援採用 NVIDIA 加速運算基礎設施的叢集，角色轉向 Neocloud。
- Dealroom 統計 NVIDIA 2026 年截至 9 月中參與 76 輪 AI 融資，為歷年最多，但 NVIDIA 少揭露實際出資額，統計的是輪次而非金額。作者把 NVIDIA 的做法解讀為建立推論技術路線的選擇權（thesis）。
- 來源：[[memo_futureaitw_AI併購與技術瓶頸Groq與Modular_20261109]]（AI觀察日記電子報，2026-11-09；交易數字引用公司公告與 10-K，觀點屬作者 thesis）。

### 2026-10-30 Vera Rubin 官方規格下修：NVLink 6 與 HBM4 頻寬

- NVIDIA 約於 2026-09 上旬修改產品頁：**現行 Vera Rubin** 每 GPU NVLink 6 由 3.6 降至 3.0 TB/s（約 −17%），HBM4 頻寬由 22 降至 19.2 TB/s（約 −13%，每 pin 約 11.7→9.6 Gbps）；NVL72 機櫃 NVLink 260→216 TB/s、HBM4 1,580→1,400 TB/s；HGX NVL8 HBM4 176→130 TB/s。每 GPU HBM4 容量 288GB 與 NVFP4 算力不變，scale-out 網路每 Superchip 0.8→0.9 TB/s（fact／官方產品頁，信心高）。
- SemiAnalysis（2026-10-30）歸因於 448G 同時雙向 SerDes 在銅背板上的串擾與插入／反射損耗，NVIDIA 改以降低訊號速率換取穩定度（estimate，中）。NVIDIA 聲明新數字反映量產可持續的規格，NVL72 已全面量產出貨（company_comment）。
- 產業影響（銅互連極限、光學 scale-up、低損耗材料、HBM 速度溢價、AMD 競爭）詳見 [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]。

### 2026-10-29～30 國泰：Rubin Ultra HBM 配置傳聞、Hugging Face 反壟斷問詢

- 國泰 US Open Bell 傳 Rubin Ultra 改採 8 層 HBM4 與 HBM4E 混合方案，考量散熱、良率與供應（傳聞）。
  > [!warning] 更正（2026-10-31）：國泰原文把「Rubin GPU 頻寬由 22 降至 19.2 TB/s」歸在 Rubin Ultra；依 NVIDIA 產品頁與官方聲明，19.2 TB/s 是**現行 Vera Rubin** 的修正規格（見上一節），與 Rubin Ultra HBM 分級不是同一事件。Rubin Ultra 的 HBM 分級另見 [[分析_MS_AI供應鏈_HBM降規與Kyber延遲_20260810]]。
- 美國司法部就 NVIDIA 以 US$129.3 億收購 Hugging Face 展開反壟斷問詢，預計 1H27 完成交易（國泰 Good Morning）。
- 台達電 3Q26 法說：800V HVDC 由 NVIDIA 推動、導入較慢；Vertiv 與 NVIDIA 合作 DSX／數位孿生方案。

來源：[[memo_國泰_美股開盤AI基建記憶體光通訊_20261029]]、[[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]、[[活動_台達電2308_國泰CallMemo_20261029]]、[[活動_VertivVRT_中信CallMemo_20261029]]。

### 2026-09-02 J.P. Morgan／2026-09-01 富邦與大和更新

- J.P. Morgan NDR 指出 FY28 約 70% 年增框架由 hyperscaler、neocloud、AI lab、主權 AI 與企業需求共同支撐；若無供給限制，營收可能超過倍增。這是管理層／券商轉述，屬 outlook，不是已認列營收。
- 先進晶圓與記憶體是主要供給瓶頸；NVIDIA 持續與 [[2330_台積電（市）]]、[[MU.US(micron)]]、[[000660.KR(sk_hynix)]]、[[005930.KR(samsung)]] 協調供應。記憶體成本上升同時造成毛利率下壓風險。
- AI lab 與 neocloud 在終端消費 mix 的占比提高，推論工作負載占比也上升，但平台可轉用使 training／inference 無法精確拆分；OpenAI／Anthropic 約 20% 終端消費占比、FY28 可能接近 25% 為 NDR 口徑，信心中。
- 大和法說摘要補充 Q2 FY27 營收 US$96.2bn、資料中心 US$89.0bn，以及 Vera Rubin 每 GW 約 US$40bn、目前供給約滿足需求 70%；季度／年度口徑保留來源原文，未合併成單一預測。

來源：[[Nvidia (NVDA.US)_1150902_JPM]]（J.P. Morgan，2026-09-02）、[[大和 Nvidia 2QFY27法說摘要]]（大和，2026-08-27）、[[Jefferies— 芝加哥全球半導體大會要點 Call memo_Fubon 20260901]]（富邦，2026-09-01）。

- [[分析_AgenticAI光互連與先進封裝瓶頸_20260916]]

### 2026-09-29～30 物料分級、散熱與電源渠道觀察

- **物料分級與 AVL**：散熱材料匿名訪談稱 NVIDIA 把機櫃物料分為 Group A（NVIDIA 指定、ODM 代工）、Group B（提供參考設計）與 Group C（提供 AVL，ODM 可自選但須分配份額給 AVL 廠）；Rubin TIM2 石墨烯片屬 Group C，於 L6 選商。這解釋為何部分零件份額由 ODM 決定，但分級名單與份額規則未經 NVIDIA 公開確認，信心低。
- **熱路徑演進**：同一來源稱 Rubin 全 ODM 以石墨烯片為 TIM2，Rubin Ultra 蓋板可能升級金剛石銅複合，相變冷板較可能在 Feynman 導入；詳見 [[供應鏈_AI伺服器散熱]]。
- **電源份額**：判讀為 Infineon 端的功率專家稱其在 NVIDIA 與 Google TPU 供應鏈份額穩定、明年可望增加，並估 800V 在 AI 伺服器滲透率 2027 年達 40%–50%；此口徑高於既有券商估計，見 [[技術_800VDC供電架構]]。

來源：[[memo_AceCamp_匿名Rubin散熱TIM2與金剛石_20260929]]（2026-09-29）、[[memo_AceCamp_Infineon_AI電源與800V_20260930]]（2026-09-30）；辨識見 [[分析_20260929-30專家紀要受訪公司辨識與供給驗證]]。

### 2026-08-27 FQ2 FY27 法說座談摘要與群組轉傳（LINE 彙整）

- **FQ2 FY27：** 營收 962.2 億美元（YoY +106%）、資料中心 890.2 億美元（YoY +117%、約占 93%）、non-GAAP 毛利率 75%、EPS 2.22 美元；庫存 316 億美元（為 Vera Rubin 備貨），自由現金流約 213.4 億美元（應收帳款大增）。FQ3 營收指引 1,080 億美元（±2%）、毛利率約 74%，不含中國資料中心收入；Vera Rubin 8 月初進入全面量產。
- **FY28 展望（座談摘要）：** 營收 YoY 約 +70%，但客戶 forecast 顯示需求接近 +100%，供給限制至少到 FY28 年底；CPU 營收預期翻倍以上；毛利率 FY27Q4 降至 71–72%、FY28 隨 Q1 漲價回到 72–73%。
- **每 GW 價值量：** 通用運算約 30–50 億美元、Hopper 180 億、Grace Blackwell 250 億、Vera Rubin 400 億美元，Rubin 後仍將更高。
- **AI Labs 與融資：** 需資產負債表支援的 AI Labs 預計貢獻明年約 25% 業務；OpenAI 現有及規劃中 NVIDIA 算力承諾約 12GW（PORTS-Pike 初期 4.25GW）；另為一家 AI Lab 提供近 2GW credit enhancement，並與資本夥伴籌集逾 5,000 億美元第三方資金。
- **客戶與投資：** AWS 將採購 200 萬顆 NVIDIA GPU 並使用 Vera CPU（部分獨立部署）；NVIDIA 以可轉債形式投資聯發科 35 億美元（聯發科 39 億美元、0% 票息、5 年期 ECB，轉換價 4,513.75 元），聯發科採用 NVLink Fusion 與 NVHBM。
- 來源：[[活動_NVIDIA_earnings_call座談摘要_20260827]]（座談摘要）、[[memo_LINE投資人超商_產業消息與群友討論彙整_20260725-20261004]]（I045、I047、I051、I052），信心中高（財報數字）／中（座談轉述）。

## 2026-08-28 載板渠道資訊邊界

興森匿名訪談稱接洽 NVIDIA CPU 類專案，仍在設計／可能送樣階段，**未有正式訂單或稽核，也不是取得 GB300 資格**；屬 rumor／中低信心。提及 [[3189_景碩（市）]]、[[3037_欣興（市）]] 與 Ibiden 為 GB300 載板供應商，僅作渠道佐證，不據此新增份額或供應資格。

另一訪談稱 NVIDIA 2028 年採玻璃基板，屬 rumor／低信心，非公司路線圖；世代與年份有疑義，不列確定量產催化劑。小型 GPU 客戶轉國產載板須跨產品週期與認證，不能外推 NVIDIA 認證速度。

來源：[[memo_AceCamp_興森ABF與BT載板_20260828_70566407]]、[[memo_AceCamp_興森mSAP與客戶驗證_20260828_70566408]]（2026-08-28）；見 [[分析_20260828-29專家紀要公司辨識與供給瓶頸]]。

## 2026-09-29 Agentic AI 研究更新

| 券商／日期 | 評等 | 目標價 | 評價基礎 | 來源／信心 |
|---|---|---:|---|---|
| BofA，2026-09-29 | Buy | US$350 | 22× CY2027E P/E（扣除現金） | [[報告_BofA_AgenticAI半導體市場_20260929]]，estimate／中 |

BofA 將 NVIDIA 列為 4Q26 top picks；AI 加速器收入模型為 CY2026／27／28 約 US$298.9bn／515.0bn／721.1bn，2030 約 US$1,001.5bn，與公司 FY 總營收及包含網路的收入不同。 上述均為 BofA estimate／thesis、信心中；與既有不同報告日期、年度、SBC 及產品範圍並列。

跨模型與驗證框架：[[分析_AgenticAI需求到供電與材料獲利的驗證_20260929]]。

## 本批來源更新（2026-10-11 入庫）

### 2026-10-01 Aletheia：同一電力預算下的 Rubin 部署

本批補充關係：[[3653_健策（市）]] 為 JPM 9-29 研究的 Rubin 可拆式上蓋供應鏈；[[INTC.US(intel)]] 的 x86 server／client 合作由國泰 9-17 訪談轉述，不推定 NVIDIA 新晶圓代工訂單。

Buy／TP US$340，20x FY28（CY27）EPS；FY 截至 1 月，FY27／28 non-GAAP EPS US$9.32／17.00，GAAP US$9.95／16.74，營收 US$407.605／758.364bn。財年、GAAP 與既有 BofA 曆年模型不能混用（estimate／中）。

Aletheia 估 2027 生產 950 萬顆 NVIDIA 加速器；單位是 production，不等於年內安裝。其 1GW、PUE 1.1 的 DSX 模型可放 Rubin MaxP 約 27.5 萬顆、MaxQ 33 萬、MaxLPS 40 萬；低功耗模式提高晶片數，效果取決於實際效能／工作負載。Rubin NVL72 約 225kW，Ultra 兩 tile MaxP／MaxQ／MaxLPS 約 235／170／140kW 是報告情境。

時間軸：封測完整爬坡由 9–10 月延到 2026 年 11 月是 Aletheia 查核，HBM 供給為限制；FY27 Rubin 出貨由 160→150 萬顆的調整與年內生產不是同一口徑。Ultra 以 8 個 Oberon72 組 576-GPU pod、Kyber576 更晚，跨 rack 光互連需求仍需驗證。同步 [[時程_2026-2028十月券商催化劑]]；模型差異見 [[分析_2027加速器供電與ASIC價值移轉_20261001]]。

## 2026-10-19 OCP 2026：MGX 零組件升級

- 系統層面無新硬體，重點在 ramp 時點（MS 調查）：VR200 機櫃已小量 ramp；Groq 3 LPX 機櫃 2026 年底／2027 年初跟進；獨立 Vera CPU 機櫃 1Q27 末／2Q27 初。
- **PTFE**：Kyber 延後、Rubin Ultra 不再採 Kyber 後，焦點回到 Oberon；NVIDIA 重新評估 Rubin Ultra 採 PTFE，展示 NVLink PTFE PCB 與 7 家供應商（VGT、TTM、Taiflex、SYTECH、深南、景旺、Flexium），MS 認為名單有缺（[[2368_金像電（市）]]、[[3037_欣興（市）]] 亦在開發），導入時程未定。
- **Ultra Dense Interconnect**：取代 [[APH.US(amphenol)]] HD2 的次世代 midplane／cable cartridge 連接器，6 家供應商，量產約兩年後；Kyber 板對板連接器（Voronoi）關鍵設計夥伴為 FIT。
- **ZQD**：更高單位面積流量的新快接頭，14 家供應商展示，ASP 估高於現行 QD 每組 US$20–30。
- 以上為 MS 現場觀察與供應鏈調查（channel_check／中）；細節見 [[技術_CCL]]、[[供應鏈_AI伺服器散熱]]、[[技術_正交背板]]。

來源：[[261019_ms_OCP-MGX]]（Morgan Stanley，2026-10-19）。

## GTC Berlin：供應鏈擴產、DSX POD 與 Google A5X（2026-10-21）

- **供應鏈擴產（fact／高）**：NVIDIA 以產能預留／預付款綁定六家夥伴——載板 [[4062.JP(ibiden)]]（大野廠 3 倍、1Q28）、[[009150.KR(semco)]]（世宗／釜山）、[[3037_欣興（市）]]（KF 廠 2Q27–2028 中）；封裝 [[AMKR.US(amkor)]]（韓國 interposer 2028 底 +300% 以上）；測試 [[2449_京元電子（市）]]（11 億美元、美國廠 2027-04 量產）；CPO 光引擎矽品（[[3711_日月光投控（市）]]，2027 年中 15 倍）。三年內載板產能 2.5 倍，測試產能 2026→2027 倍增。細節見 [[供應鏈_先進封裝載板]]、[[供應鏈_半導體測試設備]]、[[供應鏈_CPO]]。
- **DSX POD**：貨櫃式 Vera Rubin AI 工廠參考設計，部署由約 6 個月縮到最快 14 天，2027 年初交付；台系夥伴為 [[2317_鴻海（市）]]、[[2382_廣達（市）]]、[[3231_緯創（市）]]、[[4938_和碩（市）]]、[[2376_技嘉（市）]]、[[2308_台達電（市）]]。同日 DSX Flex／MaxLPS 電網協同見 [[技術_800VDC供電架構]]。
- **雲端與生態**：[[GOOGL.US(alphabet)]] A5X（Vera Rubin NVL72）11 月 GA，規劃最多 96 萬顆 Rubin GPU；[[IFX.DE(infineon)]] 合作 800 VDC GaN HV IBC；[[CDNS.US(cadence)]] 於慕尼黑推出歐洲主權 AI 設計平台，規劃加入 Vera／Grace 與 Blackwell 系統。
- 來源：[[research_產業合作技術發表_2026-10-22]]（NVIDIA 新聞稿與部落格、Infineon、Cadence 新聞稿，2026-10-21）。
- **續報（2026-10-21～22）**：[[009150.KR(semco)]] 自家新聞稿補充載板範圍含網路交換器晶片載板、雙方共同出資專用線，並把 MLCC／矽電容內埋載板（見 [[供應鏈_先進封裝載板]]）。NVIDIA 另於 10-22 推出 AI 工廠 AIOps 平台 **Minerva**：整合 GPU、網路、儲存與排程器遙測，每小時分析數十億筆資料，以知識圖譜對應 GPU／SuperNIC／交換器／線纜並預測故障；IREN 已上線，[[DELL.US(dell)]]、Lenovo、[[SMCI.US(supermicro)]] 納入產品組合。屬軟體層，對硬體供應鏈影響有限（fact）。來源：[[research_產業合作技術發表_2026-10-23]]。

- **CPU 機櫃與 LPU 機櫃落地（fact）**：[[DELL.US(dell)]] 10-21 新聞稿發表 Vera CPU Rack 版本 PowerEdge M9882（48U、256 顆 Vera CPU）與首款 Groq 3 LPU 機櫃 XE9810（16 個液冷托盤），皆 2027Q1 供貨；另有氣冷雙路 Vera 伺服器 R8822（2026-10 供貨）。與上方 MS OCP 調查的 Groq 3 LPX 機櫃 2026 年底／2027 年初、獨立 Vera CPU 機櫃 1Q27 末／2Q27 初大致吻合，CPU 機櫃與 LPU 機櫃成為 GPU 機櫃以外的新增產品線。
- **主權 AI：哈薩克（fact）**：NVIDIA 10-22 部落格：Firebird 已取得美國出口許可可進口 45,000 顆 Grace Blackwell GPU，第一期在 Data Center Valley 興建、2027Q3 商轉，規劃第二期後總潛在容量約 500 MW；Kazakhtelecom 已部署 400 顆 H200、480 顆 B300，2027 年規劃再部署 1,000 顆以上 GPU 及 Ekibastuz 地區 1,000 顆以上 Vera Rubin；NVIDIA 宣布投資 Higgsfield AI。黃仁勳 10-23 訪問阿斯塔納。未點名系統代工廠。
- 來源：[[research_產業合作技術發表_2026-10-24]]（Dell Business Wire 新聞稿 2026-10-21；NVIDIA 部落格 2026-10-22）。

## 2026-11-11 FY3Q27 財報預覽與 ODM 機櫃追蹤

- 凱基：預期 FY3Q27 營收 1,150 億美元（高於財測上緣與共識 1,090 億美元），毛利率 74%；FY4Q27 指引中位數 1,250 億美元、毛利率 71%。Rubin 因設計更改自第三季底起量；HBM4 2027 年報價估 4–5 美元／Gb（HBM3e 1.7–2.2 美元／Gb），記憶體占 AI 晶片廠營收比重由 15–25% 升至 50%、2027 年上看 70%，預估 NVIDIA 2027 年漲價 15%；Vera 獨立機櫃 2027 年貢獻 600 億美元。增加持股，TP US$345（22x 2027 年 EPS）；財報 11/17。（[[報告_凱基_NvidiaNVDA_20261111]]）
- Morgan Stanley：2026 年 NVL72 機櫃 82K（年增約 209%），2027 年 90.4K（年增 10%）。（[[報告_MorganStanley_NVL72機櫃出貨鴻海廣達緯創_20261110]]）

## 本批歷史訪談時間軸（預估，2026-11-13 整理）

| 窗口 | 來源所述節點 | 證據與限制 |
|---|---|---|
| 2026Q4 | CPO 工程交付（預估） | [[memo_Notion_AceCamp_CPO與NPO交付及價值分工_70562118_日期待確認]] 稱數千／1萬，2027 二十萬；日期未標，不視為已完成。 |
| 2027H2–2028 | LPU 獨立／整合封裝（情境） | [[memo_Notion_AceCamp_Feynman_LPU三種整合情境_70559280_日期待確認]] 作者稱 2027 獨立、2028–29 同封裝；非官方路線。 |
| 2026–2027 | Rubin HBM 與散熱整櫃驗收（待核） | [[memo_Notion_AceCamp_MI455X_Rubin驗證與交付_70562090_日期待確認]] 與 [[memo_Notion_AceCamp_Rubin排產與電源液冷資格_70560355_日期待確認]] 延遲說法相反，[[memo_Notion_AceCamp_GB300機櫃交付與延遲_70560558_20260406]] 機櫃數矛盾。 |

匿名訪談未獨立核實；日期已過不能視為已完成，亦不取代本頁較晚官方規格。跨公司與技術時程見 [[時程_Notion歷史訪談的2026-2031驗證窗口_20261113]]，完整反證與數字衝突見 [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]。未確認的新供應商不增列為既定公司關係。

## 2026-11 黃仁勳領導層事件與供應鏈影響

- 事件時間軸（台新整理，美東時間）：10/29 紐時披露黃仁勳被列為中國情報人員接觸目標；11/08 黃仁勳致信員工坦承婚外情，董事會成立獨立委員會；11/10 委任 Wachtell Lipton 調查；11/11 Baird 降評中立、TP US$500 → US$200，Morgan Stanley 移出首選（OW、TP US$300 不變），Bernstein 降中立（TP US$400 → US$200），BofA 維持買進（TP US$350）但移出首選；11/11 盤後跌 8.1%（US$159.68），本週市值蒸發約 US$6,000 億；11/17 FY3Q27 財報；11/18 眾院三委員會要求閉門簡報。獨立董事 10／11 席。
- 後續（LINE 晨會轉述，fact／中）：黃仁勳辭去總裁、執行長及董事，財務長 Colette Kress 暫代執行長，Harvey C. Jones 出任董事長。
- 台新：輝達對 AI 雲端夥伴算力回購承諾約 US$36B、租約與土地擔保合計約 US$108.5B；若新任 CEO 重新檢視融資支持，neocloud（CoreWeave、Nebius、Nscale）受壓。相對受益：AMD、Broadcom、ASIC 供應鏈（創意、世芯、聯發科）、營邦（AMD 機櫃）；中性：台積電、HBM；台系 ODM 分化（同時承接 AMD Helios 者彈性較高）；出口管制為政策變數。2Q26 輝達算力份額降至兩年低點、Google TPU 創高。
- 產業情境簡報（未具名）：四種情境（接班順利／接班磨合／技術領導缺口／競爭者補位）；短期既定產品不會停擺，中期系統級創新可能放緩；高階液冷、HVDC、特定高速互連、載板與新機櫃設計較直接承壓，先進製程、ASIC 設計、Ethernet 與跨平台電源散熱較具韌性；結論為風險不只是訂單重分配，而是 2027 年高階硬體升級獲利可能遞延至 2028 年。
- 來源：[[報告_台新_Nvidia領導層變化對科技供應鏈影響_20261112]]、[[報告_未具名_黃仁勳離任對台灣AI硬體供應鏈影響_20261112]]。

### 2026-11-30 元大投顧：黃仁勳 11/23 回任 CEO，Feynman 遞延風險降低

- **事件更新（元大投顧整理自 NVIDIA 8-K 與公告、Reuters、WSJ，fact／中高）**：10/29 媒體報導 NVIDIA 與 Megaspeed 往來；11/05 美國眾議院三委員會要求閉門簡報；11/08 黃仁勳致信員工、董事會啟動獨立調查；11/10 委任 Wachtell Lipton；11/11 董事會接受請辭；11/12 CFO Kress 暫代 CEO；11/17 FY3Q27 財報；**11/23 黃仁勳回歸擔任 CEO**。元大稱事件期間股價重挫 48.8%，11 月底川普表態力挺回任。本頁前段「董事會無意讓其回任」為 11 月中旬口徑，已被回任事實取代。
- **元大觀點（thesis／中）**：一年一代策略不變，主要零組件已完成階段性驗證，1H27 訂單大致底定；Feynman 遞延風險降低，2028 年後規格升級與零組件單價成長可期。GPU TDP 演進：H200 700W → B200 1,000W → B300 1,100W → Rubin 2,250W（4Q26F）→ Rubin Ultra 2,600W（2H27F）→ Feynman 4,000W+（2H28F）。
- **ASIC 短期放量受限**：先進封裝、載板良率與水冷方案需要時間驗證；Google TPU V9 部分設計擬採 EMIB-T、載板良率待驗證；AWS Trainium 3 水冷零組件曾出問題、出貨一度遞延。
- **台廠 NV／ASIC 營收占比（元大估計，estimate／中）**：

| 公司 | NV 2026E | NV 2027E | ASIC 2026E | ASIC 2027E |
|---|---|---|---|---|
| [[2330_台積電（市）]] | 20–25% | 20–25% | 15–20% | 20–25% |
| [[2454_聯發科（市）]] | 0–5% | 5–10% | 10–15% | ~40% |
| [[3711_日月光投控（市）]] | 5–10% | 5–10% | 5–10% | 10–15% |
| [[2449_京元電子（市）]] | 40% | 35–40% | 10–15% | 15–20% |
| [[3661_世芯-KY（市）]] | 0% | 0% | 75–80% | 85–90% |
| [[7769_鴻勁精密（市）]] | 20–25% | 20–25% | 40–45% | 45–50% |
| [[2360_致茂（市）]] | 15–20% | 10–15% | 5–10% | 5–10% |
| [[6510_中華精測（櫃）]] | 30–35% | 25–30% | 35–40% | 40–45% |
| [[6223_旺矽（櫃）]] | 20–25% | 20–25% | 15–20% | 20–25% |
| [[6515_穎崴（市）]] | 60–65% | 65–70% | 0–5% | 5–10% |
| [[2317_鴻海（市）]] | 30–40% | 50–60% | 4–8% | 4–8% |
| [[2382_廣達（市）]] | 30–40% | 60–65% | 4–8% | 4–8% |
| [[6669_緯穎（市）]] | 3–5% | 3–5% | 20–25% | 40–45% |
| [[3017_奇鋐（市）]] | 25–30% | 20–25% | 5–10% | 30–40% |
| [[3324_雙鴻（市）]] | 30–40% | 30–40% | 1–5% | 6–10% |
| [[2368_金像電（市）]] | 0% | 0% | 100% | 100% |
| [[2383_台光電（市）]] | 10–15% | 10–15% | 45–50% | 45–50% |
| [[6274_台燿（市）]] | 0% | 0% | 10–15% | 10–15% |
| [[3037_欣興（市）]] | 10–15% | 10–15% | 20–25% | 20–25% |
| [[2308_台達電（市）]] | 15% | 10% | 30% | 25% |
| [[2301_光寶科（市）]] | 14% | 20–25% | 20–25% | 30–35% |
| [[3665_貿聯-KY（市）]] | 10–15% | 25–30% | 20–25% | 25–30% |
| [[3533_嘉澤（市）]] | 0–5% | 5–10% | 0% | 0% |
| [[3605_宏致（市）]] | 0% | 0% | 10–15% | 15–20% |
| [[2059_川湖（市）]] | 35–40% | 30–35% | 35–40% | 45–50% |
| [[2357_華碩（市）]] | 20–25% | 25–30% | 0–5% | 5–10% |
| [[2376_技嘉（市）]] | 50–55% | 50–55% | 0–5% | 5–10% |

- 來源：[[報告_元大投顧_1Q27台股產業展望_20261130]]（元大投顧，2026-11-30）。

### 2026-12-02 元大投顧 2027 經濟展望：BIS 遠端算力管制與資料中心許可

- **BIS 暫行最終規則（IFR）**：11/16 公布、預定 11/19 刊登《聯邦公報》生效。(1) 印尼、馬來西亞、新加坡、泰國、巴西五國新增許可要求，受管制先進 AI 晶片與伺服器的出口、再出口與境內移轉需申請（美國總部業者符合申報條件可例外）；(2) 全球遠端算力納管：境外資料中心若向中國、澳門等 D:5 地區總部企業提供逾 1,200 萬 aggregate TPP 算力，相關設備出貨需許可；(3) 晶片出口商、海外晶圓廠與資料中心需追查最終客戶與用途；正式撤銷未實施的 AI Diffusion Rule（fact，元大整理自 BIS RIN 0694-AK50，截至 11/18）。元大認為東南亞資料中心與 NeoCloud 建置、GPU 採購時程可能拉長，合規美系 CSP 與台廠相對緩衝（thesis）。
- **後續觀察點**：12/01 黃仁勳國會閉門聽證、12 月 FOMC、2027 年 1–2 月四大 CSP 法說；台股 10/6 49,822 點跌至 11/6 39,701 點（−20.3%）。
- **資料中心電力與許可**：參議院 11/19 以 62:33 通過 BAAJA（擴大 FERC 輸電備援選址權），尚待眾議院；德州 11 月中恢復資料中心環境許可（SpaceX US$240 億天然氣發電與超級運算設施取得空污許可），12/10 ERCOT 稽核報告；紐約州（50MW 以上暫停最長一年）、俄勒岡州（至 2027-07-01）、維吉尼亞 Loudoun County（最長 12 個月）暫停許可，喬治亞州長當選人支持暫停。美國主要資料中心在建容量由 2022H1 約 1.6GW 增至 2026H1 約 7.5GW，空置率 1.4%、在建預租率 80.4%；H100／B200／B300 租金指標仍處高檔。
- 來源：[[報告_元大投顧_2027經濟與市場展望_20261202]]（元大投顧顏承暉，2026-12-02）。

![[報告_元大投顧_2027經濟與市場展望_20261202_p06.png]]

圖說：元大整理 BIS 11/16 IFR 的三項措施（五國新增許可、全球遠端算力納管、強化客戶盡職調查），左下為東南亞資料中心與 NeoCloud 的潛在壓力、右下為合規美系 CSP 與台廠的相對緩衝。

## 2026-11-13 永豐：黃仁勳辭任事件分析

- 結論（thesis）：短期基本面衝擊有限，被打折的是評價倍數；AMD 與 ASIC 陣營可趁隙搶市占。永豐維持 FY2027／FY2028 營收 US$412.6bn／US$699.5bn（年增 91%／69.5%）預估，雲端積壓訂單約 US$2tn；H200 銷中國比重不到 1%。評價下修主因為轉型為 AI 軟體公司的前景受 CEO 去職影響；Neocloud 融資平台（US$500bn、最高 25% 殘值保證）若縮手，衝擊 Neocloud。
- 次產業看法：正向台積電、聯發科、世芯、創意、緯穎、台光電、欣興、Broadcom；中性日月光、旺矽、信驊、鴻海、廣達、奇鋐、台達電、光寶科、大立光；偏保守辛耘、弘塑；負向京元電（GPU 占 35–40%）、精測（30–35%）、穎崴（約 30%）。規格升級放緩使零組件成長斜率趨緩而非停止；HVDC 2028 年放量可能遞延；陸系 PTFE（生益）、HDI（勝宏）供應地位改變反利台光電、欣興。
- 網通：CSP 降低 NVIDIA 依賴可加速 ASIC 比重；若 NVLink 開發受交接影響，乙太網在 Scale-up／out 取得優勢，利 Broadcom、Celestica、Arista。信驊 BMC 用量：NVIDIA 機櫃約 69 顆、ASIC 機櫃約 20–30 顆。
- 觀察節點：11/17 NVDA FQ3 FY27 財報、11/18 眾院閉門簡報、換代節奏與 Neocloud 融資擔保。
- 來源：[[報告_永豐_黃仁勳辭任Nvidia事件分析_20261113]]。

## 產業筆記補充（2026-11-14 收錄；原日期未提供）

來源：[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（使用者彙整，機構未具名；未外部查證）。

| 項目 | 筆記觀察／預估 | 類型／信心與限制 |
|---|---|---|
| B300 | 自「今年夏季」交期升近 40 週且維持 | field_observation／低；絕對年份、樣本未定 |
| Stand-alone Vera CPU | Agent 工作負載；2026H2 出貨 200 萬、2027 500 萬顆 | estimate／低；獨立 CPU、伴隨 GPU CPU 與 CPU rack 口徑待核 |
| Vera 交付 | 據稱因 [[2317_鴻海（市）]] 生產問題延後 | rumor／低；既有製造合作延伸的交付風險，不是已確認停產 |
| Rubin／Ultra | Rubin「近期」送樣、2027 出貨 700–800 萬顆；Ultra 2027H2 放量 | estimate／低；送樣年份與 SKU 待確認 |
| 香港 H200 | 10–20 萬顆通路存貨待中國批准，滯銷或有數十億美元減損風險 | rumor／風險情境／低；所有權、成本及可轉售性未知，不直接認定 NVIDIA 必須提列 |
| 中國間接需求 | Baird 估占 NVIDIA GPU 需求 10–30% | 二手 estimate／低；只有此項具名 Baird，無原報告日期／分母 |
| 已認列未部署 | 約 100 萬顆、筆記稱約當營收 12.5% | estimate／低；存量日、營收期間及單價未明；不等於收入認列不當 |

> [!warning] Rubin 階段與 GPU 統計口徑
> 本頁既有 2026-08／10 來源已記錄 Rubin 量產／出貨；本筆記日期未知的「近期送樣」保留為不同時點／SKU 的待核觀察，不覆蓋原紀錄。全體 GPU 2026 出貨與部署落差約 100 萬顆（2025 約 100–200 萬）與 NVIDIA 已認列未部署 100 萬顆，範圍、期間及流量／存量未對齊，不相加。中國間接需求與 H200 正式銷中收入亦不可混成同一曝險比例。

完整口徑與反證：[[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]；跨公司時程：[[時程_2026-2029功率調價與AI平台驗證]]。Agent 與 CPU 平台：[[技術_AI推論與ASIC平台]]。

## 2026-11-13 群益：更換執行長對台灣供應鏈影響

- 結論：既有訂單多已進入認證或量產，短期影響有限；Neocloud（CoreWeave、Nebius）因與 NVIDIA 有投資、供應與算力承購關係，融資與採購進程最可能受影響；OEM（Dell、HPE、Supermicro）過往關係優勢可能消失；CSP 自研 ASIC 可能直接受惠。
- 台廠分類：鴻海、英業達（GPU 伺服器 CSP 約 60%）影響較小；廣達、緯穎以 ODM-Direct 服務 CSP，ASIC 端可能受惠；緯創 Vera Rubin 世代主要客戶為 Dell，可能直接受影響但有限；川湖具 ASIC 平台先發優勢。
- 半導體：上游晶圓代工與先進封裝相對具韌性；京元電 NVIDIA 訂單比重最高，可能面臨估值下修；欣銓、力成、矽格、頎邦受惠 ASIC 比重。台達電、奇鋐、光寶科營運不受影響。
- 評等：台積電、台達電、光寶科、創意、世芯 Buy；奇鋐、鴻海、英業達、廣達、緯穎、聯發科 Trading Buy。來源：[[報告_群益_NVIDIA更換執行長對台灣供應鏈影響_20261113]]

### 2026-11-13 SemiAnalysis 下修加速器需求，NVIDIA 承受最大減幅

- **下修理由（thesis／中）**：(1) 前沿 AI 實驗室 3Q26 新增 ARR 放緩，重設整體 token 營收預期；(2) 資本市場緊縮，無 hyperscaler 承購的 AI 資本支出較難融資；(3) 美國期中選舉使原訂 2H27–1H28 的 5.8GW 美國資料中心供給遞延。客戶依 perf/TCO、perf/W 加上融資能力排序，最差平台受最大減幅。
- **NVIDIA**：以算力營收計 2027E／2028E／2029E／2030E 出貨下修 22%／39%／56%／66%（以全口徑功耗計 14%／35%／50%／59%）；Feynman ASP 由約 US$110k 降至約 US$78k、Feynman Ultra 由約 US$175k 降至約 US$98k、Feynman Next 由約 US$191k 降至約 US$118k；Groq LPU 與獨立 CPU 一併下修。理由為 Anthropic 四大平台（TPU、Trainium、AMD、NVIDIA）中 NVIDIA 最邊際、OpenAI 優先部署 AMD（warrant）與自研 ASIC、NVIDIA 對 Neocloud 曝險最高且 RASA Act 可能將中國遠端存取視為出口。SemiAnalysis 稱模型不反映黃仁勳辭任，但領導層交接增加下行風險。
- **近期**：Vera Rubin L6 板由 3Q 遞延至 4Q，約 10 萬顆 Rubin GPU 移至 4Q26，2026 年 Vera Rubin 維持約 98 萬顆；3Q 由 GB300 增加約 13 萬顆補位，4Q26 移除約 26 萬顆 GB300 與約 15 萬顆 H200；估 NVIDIA 3Q26 總營收約 US$1,091 億、4Q26 約 US$1,253 億；2027 年 ODM 模型對 Microsoft 的 Vera Rubin 機櫃減 200 櫃。
- **其他平台**：Broadcom 2026–2030 ASIC 營收合計下修 11%（主要為 HBM 成本下降帶動 ASP）；MediaTek TPU v9i（Triggerfish）生命週期量減 42%、Humufish 2028–29 減 47 萬顆；AMD 以功耗計 2028E–2030E 下修 23%／55%／57%；Amazon Trainium 2027–2028 不下修。
- **群益解讀**：對台廠 ODM 影響主要在 2028 年後，Vera Rubin 專案已定案、零組件出貨與預期相仿，鴻海、廣達稱 Vera Rubin 1Q27 如期放量，維持鴻海、廣達、緯穎 Trading Buy。
- 來源：[[報告_SemiAnalysis_加速器需求與出貨下修_20261113]]、[[報告_群益_SemiAnalysis下修AI展望與ODM_20261117]]。

> [!warning] 2027 出貨預估衝突
> SemiAnalysis 下修 NVIDIA 2027E 22%（算力營收口徑），與既有 Rubin 2027 年 700–800 萬顆等預估並列；群益供應鏈調查稱 2027 ODM 出貨預期不變。未裁定。

## 2026-11-18 中信投顧：FY3Q27 財報與 FY4Q27 財測優於預期（買進，TP US$242）

- FY3Q27（截至 2026-10-25）營收 US$116.0bn（YoY +103%、QoQ +20%），高於中信預期 US$110bn 與公司財測上緣；資料中心 US$107.6bn（YoY +110%、QoQ +21%），其中 Hyperscale US$60.1bn、ACIE（AI 雲、工業、企業、主權 AI）US$47.5bn；Edge Computing US$8.2bn（YoY +42%）。毛利率 74.9%、Non-GAAP EPS US$2.68（fact）。
- FY4Q27 財測營收 US$130bn（±3%），毛利率 71–72%（近期低點）；FY2028 營收年增指引由 70% 上調至 75%，毛利率回升至 72–73%（公司指引）。
- Vera Rubin 首季貢獻近 US$20bn，史上最快 ramp；Hyperscaler 導入生產環境平均約一個月（Grace Blackwell 的一半）。Vera Rubin Ultra 仍於 FY2028、Feynman 於 FY2029 推出；FY2028 CPU 營收預估翻倍以上；雲端在手訂單由 US$2trn 擴至 US$2.5trn；Frontier Labs（OpenAI、Anthropic 等）約占全年資料中心營收 15%。
- 主權 AI 營收 YoY 逾三倍（澳洲夥伴 2027 年前開發至 2GW）、實體 AI 營收 YoY 近三倍、全年將破 US$25bn；Neocloud 融資擔保僅在土地、電力、機房與資本到位時生效。
- CEO 過渡：董事長 Harvey Jones 表示董事會一致決議不再聘任黃仁勳為 CEO，已委託獵才；台積電高層於法說當週拜訪，記憶體與先進封裝產能已確保。FY3Q27 回購 US$22bn＋股利 US$6bn，新增 US$150bn 回購授權，剩餘 US$227bn 計畫於 FY2028 底前執行完畢。
- 中信因高層變動下調評價基準：FY2028 EPS US$17.26 × 14x PER，TP US$242，維持買進。
- 來源：[[報告_中信_NVIDIA_FY3Q27財報_20261118]]。

## 2026-11-18 國內五家投顧 FY3Q27 財報評析（玉山／元大／凱基／兆豐／統一）

- 共同事實（fact，信心高）：FY3Q27 營收 US$115.8bn（QoQ +20%、YoY +103%），Non-GAAP 毛利率 74.9%、EPS US$2.68；資料中心 US$107.6bn（Hyperscale US$60.1bn、ACIE US$47.5bn）、Edge Computing US$8.2bn；FY4Q27 財測營收 US$130bn±3%、毛利率 71–72%（谷底），FY2028 營收年增指引 70%→75%、毛利率回升至 72–73%。
- 元大：Vera Rubin 為公司歷來放量最快產品，8M26 初全面量產；FY4Q27 供應鏈採購承諾 US$390bn（前季 US$279bn，主因多年度記憶體協議）、雲端服務及資料中心租賃承諾 US$102bn、總擔保 US$118bn（含 SB Energy US$105bn）。DSO 由 60 天升至 64 天、存貨 US$31.6bn→US$39.7bn。台灣供應鏈列台積電、京元電、鴻勁、奇鋐、川湖、欣興，需觀察 CY2H27／2028 規格或需求調整。
- 凱基：維持增加持股，TP US$345→US$230（13x 2027 EPS，過去幾年低點）；黃仁勳離職後的不確定性為重新議約（與台積電等無實質法律合約）、技術迭代推進放慢、共生共榮供應鏈文化改變。補充：GPU 租金全面上漲（Hopper 續約價最高原價 2 倍、B300 租金漲逾 60%），中國授權 Hopper 出貨 US$2.4bn 已停止且未納入財測；擔保 US$105bn 為 OpenAI 專用 PORTS-Pike 園區。
- 兆豐：評等逢低買進→買進，TP US$211→US$239（14x FY28 PER）；每 GW 資料中心營收 Hopper US$18bn、Grace Blackwell US$25bn、Vera Rubin US$40bn；OpenRouter 週 Token 量年增 35 倍、Agentic AI 占 80%。認為 SemiAnalysis 下修（CY27–30 算力營收 -22%／-39%／-56%／-66%）基於 AI 投資放緩與市占下滑假設，與本季 Rubin 順利放量不一致。
- 統一：維持買進、TP US$220，評價基準改 FY2029（11x，區間 8–14x）；FY2027–2029 EPS 預估 US$9.60／US$16.10／US$19.80，FY2028 營收預估年增 70% 低於公司 75%。美國 2026-11-16 出口新規將新加坡、馬來西亞等五國納入許可管理，預期 FY4Q27–FY1H28 部分訂單遞延；新加坡營收占比 FY2025 約 18%、FY2027 推估逾 20%。
- 玉山：財報快訊，Forward PE 回落 10 倍以下，建議正向看待；網路業務營收突破 US$21bn，企業 AI 過去 12 個月地端部署營收近 US$5bn。
- 來源：[[報告_玉山_NVIDIA_FY3Q27財報_20261118]]、[[報告_元大_NVIDIA_FY3Q27財報_20261118]]、[[報告_凱基_NVIDIA_FY3Q27財報_20261118]]、[[報告_兆豐_NVIDIA_FY3Q27財報_20261118]]、[[報告_統一_NVIDIA_FY3Q27財報_20261118]]。

### 2026-11-20 富邦美國路演回饋：2028 年後不確定性升高

- 富邦於美加會見逾 200 位投資人，看法較三個月前明顯悲觀，焦點轉向 2028–2029 年 AI 支出硬／軟著陸；信貸市場到 2028 年可能僅約 US$1.5trn 額度，富邦晶片生產模型推算 2027 年至少需 US$1.5trn 資本支出、2028 年 US$2trn 以上。
- 短期尚未看到 2027 年訂單削減或產能分配變化；馬來西亞 2027–2028 年約 15–20GW 新資料中心（每 GW 資本支出 US$15–20bn，TAM 約 US$300–400bn）可能受美國出口管制影響，NVIDIA 在台積電的產能分配可能低於往年（情境，非確定）。Rubin Ultra 出貨目標被下修，2H27 推出但出貨受限，影響 CPO 與 800V HVDC 滲透。
- 來源：[[報告_富邦_台灣半導體2027展望美國路演回饋_20261120]]（富邦投顧事件分析，2026-11-20；thesis／中）。

> [!warning] 目標價與評價基準分歧（2026-11-18，estimate）
> 中信 TP US$242（14x FY28）、兆豐 US$239（14x FY28）、凱基 US$230（13x 2027／FY28，自 US$345 下調）、統一 US$220（11x FY29）；元大、玉山未評等。統一 FY2028 EPS US$16.10 低於兆豐 US$17.10、凱基 US$17.15。未裁定。

## 2026-11-22 中國券商通訊週報（國金、開源）

- NVIDIA FY27 3Q 營收 US$115.8bn（年增 103%、季增 20%），資料中心 US$107.6bn（年增 110%）；4Q 指引 US$130bn±3%，FY28 營收成長展望由 70% 上調至約 75%；董事會設國家安全與出口管制監督委員會；雲端訂單積壓由 US$2trn 增至 US$2.5trn（fact）。來源 [[報告_國金證券_通訊週報算力管制與AnthropicIPO_20261122]]、[[報告_開源證券_通訊週報AI巨頭財報與CPO_20261122]]。

## 2026-11-26 兆豐：GPU 轉售、租賃價格與 NeoCloud 融資

- 事件：CNBC 報導尋求轉售的 NVIDIA GPU 增加，含二級市場數千顆中國客戶 B300，主因美國商務部 11-19 擴大出口管制、限制中國企業透過海外資料中心取得算力；SemiAnalysis 指 SpaceX 將 Blackwell 小型集群租價由每 GPU 每小時 15–15.5 美元降至 10–12 美元，市場傳 Anthropic 不再續租 SpaceX 5 萬顆 H200。
- 價格：B200／B300 租價較一個月前下跌 7%（B300 由 7.72 降至 7.19 美元），H100／H200 反漲 1%／4%；調降後的 SpaceX 價格接近大型客戶原取得價，SemiAnalysis 認為仍支持新建 Blackwell 資料中心。
- 融資風險：以 CoreWeave 2026-08 取得 26 億美元設備融資（DDTL 5.5）條件為例，新合約須達債務償付覆蓋率 1.35 倍、合約價值 2.4 倍，客戶租期縮短即須提前還款；若貸款成數由 80% 降至 60%，同樣自有資金可購設備減少 50%。兆豐對 NeoCloud 中性。
- NVIDIA 供應與產能採購承諾由 2,790 億美元增至 3,900 億美元（FY28 為 2,030 億），最大潛在擔保責任 1,180 億美元（其中 1,050 億為 SB Energy 專案，FY29 生效）。兆豐維持買進，FY27／FY28 non-GAAP EPS 9.6／17.1 美元，18x FY28E PE，目標價 319 美元（estimate）。
- 來源：[[報告_兆豐_GPU租賃價格與NeoCloud融資_20261126]]。

## 2026-11-27 Azure 專家與 H200 退租評論：CSP 配比與 Neocloud 信用背書

- **[[MSFT.US(microsoft)]] 採購配比（匿名專家，低至中）：** FY27 預算約 35–37% 用於 AI 加速卡。NVIDIA 約占 87%（原規劃 90–91%），重點為 B300 及 2026 年底起、2027 年放量的 Rubin。讓出的約 3 個百分點轉給 Maia；CY2026 至 2027 年初的 B300 與少量 Rubin 供應不受 CEO 交接影響，2027 年中後期存不確定性。來源 [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]。
- **Neocloud 信用背書（專家轉述，rumor／低）：** 專家認為 Neocloud 的 GPU 配額與融資優勢高度依附前任 CEO，代理 CEO Colette Kress 自 2025 年起質疑擔保估值與 ROI；新管理層資源分配趨嚴，中小 Neocloud 融資壓力最大，中期可能整併為 1–3 家。管理層內部互動與個人租約細節無公開佐證。公司在 11-18 法說稱擔保在客戶完成土地、電力、廠房與融資後才生效、未來支援「有紀律、有選擇」，兩者方向可並看。來源 [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]]。
- **H200 退租與租價（作者評論，低至中）：** Anthropic 退租 SpaceX 5 萬張 H200 被解讀為汰換高價舊卡與 Hopper 訓練性價比落後，不代表總需求轉弱。FUNDA 至 2026-11-25 的 H100／H200／B200／B300 現貨指數近兩周全數上漲，H200 預留實例約 US$5.34／卡時。來源 [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]]。

## 來源

- [[活動_力旺3529_午茶交流會_20261217]] — 力旺午茶交流會逐字稿，2026-12-17；力旺稱仍在與 NVIDIA 洽談安全 IP（供應方內部人說法／中）
- [[報告_MorganStanley_GPU伺服器商業模式_20261217]] — Morgan Stanley，2026-12-17；NVIDIA 擬保留 neocloud GPU 所有權、對台系 ODM／OEM 影響

- [[報告_中信_美光MU_20261218]] — 中信投顧，2026-12-18；美光與 NVIDIA 合作開發業界首款客製化 HBM4E（NVHBM）。
- [[活動_MicronMU_國泰CallMemo_20261218]]（2026-12-18）
- [[活動_華擎3515_法說彙整_20261217]]（2026-12-17）
- [[活動_光環3234_法說彙整_20261217]]（2026-12-17）
- [[報告_MorganStanley_Anthropic首次覆蓋_20261214]]（Morgan Stanley，2026-12-14；Anthropic 經 SpaceXAI 租用 NVIDIA GPU 最高 US$120.5bn（至 2029 年、2027 年初後可提前 90 天解約），NVIDIA GPU 為 Anthropic 四種可調度晶片之一；Nemotron 開源權重模型列為壓價風險，estimate／中）
- [[報告_GoldmanSachs_京元電子2449_20261208]] — Goldman Sachs，2026-12-08；次世代 AI GPU 2027 年起放量、測試時間拉長，京元電為主要 final test 夥伴。
- [[報告_GF_CPO加速與個股影響_20260929]] — GF Securities (HK)，2026-09-29；Spectrum-X CPO 交換器已量產，出貨 4Q26／1Q27／2Q27／2027 為 15k／16k／30k／100k 台；NVL576 scale-up 2H27E 導入、預期全面採 NPO（每顆 ASIC 配 4 個 3.2T OE）；Feynman 的 CPO 版為 QM6 配 6 個 6.4T OE。estimate／中。
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]] — Azure 調研（三），Notion 日期 2026-11-27；Microsoft AI 加速卡採購配比。匿名專家，低至中。
- [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]] — Azure 調研（二），Notion 日期 2026-11-27；Neocloud 信用背書與融資風險。專家轉述，低。
- [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]] — AceCamp 評論，Notion 日期 2026-11-27；H200 退租解讀與 GPU 租價指數。

- [[報告_兆豐_GPU租賃價格與NeoCloud融資_20261126]] — 兆豐投顧，2026-11-26；GPU 轉售、租賃價格與 NeoCloud 設備融資風險，買進 TP 319 美元。

- [[報告_國金證券_通訊週報算力管制與AnthropicIPO_20261122]]、[[報告_開源證券_通訊週報AI巨頭財報與CPO_20261122]]（2026-11-22；FY27 3Q 財報摘要）
- [[報告_UBS_台灣CCL產業首次覆蓋_20261123]]（UBS，2026-11-23；NVIDIA 各代平台 CCL 等級：GB200/300 M8、Rubin M8/M8.5、Feynman M9/M10）
- [[報告_UBS_台光電2383_20261123]]（UBS，2026-11-23；NVIDIA 平台 CCL 供應商配比）
- [[報告_UBS_聯茂6213_20261123]]（UBS，2026-11-23；聯茂 M9 通過 NVIDIA 認證）
- [[活動_聯茂6213_座談Memo_20261207]]（未署名座談筆記，2026-12-07；聯茂稱確定出給 NVIDIA M7+、主攻 SWB 二供，並由 NVIDIA 協助 secure 玻纖布）
- [[報告_富邦_台灣半導體2027展望美國路演回饋_20261120]]（富邦投顧，2026-11-20；美國路演回饋、馬來西亞出口管制情境、Rubin Ultra 出貨下修）
- [[活動_CoreWeaveCRWV_凱基CallMemo_20261119]]（凱基 call memo，2026-11-19；NVIDIA 持有 CoreWeave 約 8.5%，算力承購 Backstop 已於 1Q26 終止，管理層變動未影響合作）
- [[報告_玉山_NVIDIA_FY3Q27財報_20261118]]（玉山投顧，2026-11-18；財報快訊）
- [[報告_元大_NVIDIA_FY3Q27財報_20261118]]（元大投顧，2026-11-18；未評等、法說 memo）
- [[報告_凱基_NVIDIA_FY3Q27財報_20261118]]（凱基投顧，2026-11-18；增加持股 TP US$230）
- [[報告_兆豐_NVIDIA_FY3Q27財報_20261118]]（兆豐投顧，2026-11-18；買進 TP US$239）
- [[報告_統一_NVIDIA_FY3Q27財報_20261118]]（統一投顧，2026-11-18；買進 TP US$220）

- [[報告_中信_NVIDIA_FY3Q27財報_20261118]]（中信投顧，2026-11-18；FY3Q27 財報、買進 TP US$242）

- [[memo_Notion_AceCamp_Microsoft_Maia與Copilot計費_70569355_20261118]] — 2026-11-18（Notion 日期），Microsoft 視角。採購節奏變化為情境；人事交接另以 NVIDIA 公告核對。判讀見 [[分析_AI商業化從交付到變現的五項檢查_20261118]]。

- [[活動_貿聯3665_3Q26會後_日期待確認]] — 3Q26 會後筆記，2026-11-18 收錄，DGX、Interplex 交換器機殼及 Rubin 電源。

- [[報告_SemiAnalysis_加速器需求與出貨下修_20261113]] — SemiAnalysis，2026-11-13；加速器需求與出貨下修。
- [[報告_群益_SemiAnalysis下修AI展望與ODM_20261117]] — 群益投顧產業速報，2026-11-17。

- [[報告_群益_NVIDIA更換執行長對台灣供應鏈影響_20261113]]：群益產業速報（2026-11-13）
- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]] — 使用者提供，原日期未提供，2026-11-14 收錄。


- [[報告_永豐_黃仁勳辭任Nvidia事件分析_20261113]] — 永豐投顧，2026-11-13；黃仁勳辭任事件與台系供應鏈影響。
- [[報告_台新_Nvidia領導層變化對科技供應鏈影響_20261112]] — 台新投顧，2026-11-12；領導層事件與供應鏈影響。
- [[報告_未具名_黃仁勳離任對台灣AI硬體供應鏈影響_20261112]] — 未具名產業情境簡報，2026-11-12（第 4–14 頁為圖片簡報，已人工閱讀）。

- [[報告_群益_廣達2382_20261112]] — 群益，2026-11-12：Vera Rubin 預期 1Q27 於廣達放量，VR 平台 ASP 較 GB300 近乎倍增。

- [[活動_廣達2382_元大CallMemo_20261111]] — 廣達 3Q26 法說：2027 年 GPU Server 仍以 NVIDIA 平台為主，由 GB200／GB300 延伸至 Vera Rubin，1Q27 較大量出貨。

- [[活動_鴻海2317_法說彙整_20261112]]、[[報告_Citi_鴻海2317_20261112]]、[[報告_Daiwa_鴻海2317_20261112]]、[[報告_MorganStanley_鴻海2317_20261112]]、[[報告_中信_鴻海2317_20261113]] — 2026-11-12 鴻海 3Q26 法說：新一代 NVIDIA 機櫃市占提升、部分 GPU 方案改採 consignment。

- [[web_NVIDIA_Cisco_USFP可插拔光模組外型_20261012]] — NVIDIA 新聞稿，2026-10-12；USFP 規格與 TE／Amphenol 生態系。
- [[web_Cisco_USFP技術部落格_20261012]] — Cisco 部落格，2026-10-12；USFP 定位與多架構並存。
- [[web_NVIDIA台灣_USFP中文新聞稿_20261012]] — NVIDIA 台灣中文新聞稿，2026-10-12。
- [[報告_招商證券_FAU與MPO在ScaleUp時代的價值通脹_20261013]] — 招商證券，2026-10-13；NVIDIA CPO FAU 夥伴、102.4T FAU 用量、Rubin Ultra scale-up 光互連（券商整理，信心中）。
- [[research_產業合作技術發表_2026-10-24]] — 官方發表彙整，2026-10-21～22；Dell Vera CPU／Groq 3 LPU 機櫃、哈薩克 Firebird 45,000 顆 Grace Blackwell。
- [[research_產業合作技術發表_2026-10-23]] — 官方發表彙整，2026-10-21～22；三星電機載板新聞稿、Minerva AIOps。

- [[research_產業合作技術發表_2026-10-22]] — GTC Berlin 官方發表彙整，2026-10-21；供應鏈六夥伴、DSX POD、Google A5X、Infineon、Cadence。

- [[報告_JPM_健策可拆式上蓋_20260929]] — JPM，2026-09-29；上蓋供應鏈與量產窗口（estimate／中）。
- [[活動_國泰_美國參訪訪談紀要_20260914-18]] — 國泰，2026-09-17 Intel 訪談；x86 合作轉述（中）。
- [[報告_Aletheia_2027AI加速器關鍵變化_20261001]] — Aletheia Capital，2026-10-01；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[報告_UBS_AI算力與資料中心電力供給_20260929]] — UBS，2026-09-29；GPU／rack／GW 模型、機房供電限制
- [[報告_高盛_三星HBM與獲利預估_20260930]] — Goldman Sachs，2026-09-30；三星 HBM4 供應改善估計
- [[報告_BofA_AgenticAI半導體市場_20260929]] — BofA，2026-09-29；Agentic AI 產業模型、個股估值與風險

- [[報告_Daiwa_景碩_20261006]]（Daiwa，2026-10-06）：Daiwa 估 [[3189_景碩（市）]] 在 NVIDIA CPU 載板市占 70%–80%，NVIDIA CPU 約占景碩營收 5%–10%；屬券商估計，與景碩論壇所稱 Vera 80–100% 口徑不同。
- [[memo_Coherent專家訪談_光模組量價_NPO_OCS_EML與獲利目標_日期不詳]] — Coherent 專家訪談整理稿，日期不詳（2026-10-05 收錄）；NVIDIA 占 Coherent 光學模組銷售額約 48%、2027 年約 300 台 OCS，低信心
- [[活動_NVIDIA_earnings_call座談摘要_20260827]] — FQ2 FY27 earnings call 座談摘要（LINE 群組轉傳），2026-08-27
- [[memo_LINE投資人超商_產業消息與群友討論彙整_20260725-20261004]] — 群組轉傳之財報、AWS GPU 採購與聯發科投資新聞
- [[活動_景碩3189_國泰論壇_20260825]] — 景碩稱 Grace CPU 載板供應比 50–60%、Vera 80–100%
- [[memo_AceCamp_匿名Rubin散熱TIM2與金剛石_20260929]] — AceCamp Tech，2026-09-29，匿名散熱材料專家；Group A／B／C 物料分級、TIM2 與 Rubin Ultra 散熱路線，低信心。
- [[memo_AceCamp_Infineon_AI電源與800V_20260930]] — AceCamp Tech，2026-09-30，Infineon 視角匿名功率專家；NVIDIA 電源供應份額與 800V 滲透率，低信心。

- [[memo_AceCamp_興森ABF與BT載板_20260828_70566407]] — AceCamp Tech，2026-08-28，匿名專家紀要。
- [[memo_AceCamp_興森mSAP與客戶驗證_20260828_70566408]] — AceCamp Tech，2026-08-28，匿名專家紀要。
- [[報告_Citi_CoherentPhotonLink垂直整合_20260921]]（Citi Research，2026-09-21；Coherent 管理層所述 NVIDIA CPO anchor LTA 與 2026Q4 爬坡目標）
- [[活動_現觀科技法說_20260918]]（國泰證期研究部，2026-09-18；現觀生成式 AI 使用 NVIDIA CUDA／GPU 的法說轉述，未揭露採購金額）
- [[活動_騰雲法說_20260917]]（富邦投顧，2026-09-17；騰雲所述 NVIDIA Edge AI／AI Server 合作為二手法說轉述，未揭露合約金額）
- [[報告_Citi_聯發科_20260831]]（Citi Research，2026-08-31；NVIDIA 投資與 NVLink Fusion 合作）
- [[報告_MorganStanley_聯發科_20260831]]（Morgan Stanley，2026-08-31；CB 投資與合作範圍）
- [[web_NVIDIA_CPO_industry_collaboration_20250826]] — NVIDIA Technical Blog，2025-08-26
- [[報告_CTBC_NVIDIA_20260827]]（中信投顧，2026-08-27；2QFY27 營收、Rubin／Vera CPU 與供應鏈瓶頸）
- [[報告_Daiwa_NVIDIA_2QFY27_20260827]]（大和，2026-08-27；法說摘要，供應鏈與 AI factory 需求）
- [[20260709_0823_800VDC_UBS_20260707]]（UBS，2026-07-07；800VDC 三層部署選項與 AI 資料中心電力架構）
- [[memo_OCPAPAC_CPO_NPO_XPO專家會議_20260820]]（OCP APAC panel，2026-08-20；NVIDIA CPO 系統設計、MMC／ELS／800G fabric 與 CPO 路線）
- 報告_SemiAnalysis_NVIDIA_GPU_Backstop_AI_Trinity_20260706（SemiAnalysis，2026-07-06；GPU Backstop 計畫、AI Project Trinity、Neocloud 融資）
- [[報告_SemiAnalysis_TileRT_InferenceX_20260809]]（SemiAnalysis，2026-08-09；TileRT on GPU 超低延遲推理；InferenceX 基準）
- [[報告_SemiAnalysis_RubinUltraNVL576_20260810]]（SemiAnalysis，2026-08-10；Rubin Ultra NVL576／Oberon rack、NPO／CPO 與 PCB／背板變化）
- [[video_NVIDIA_GTC2026_AI平台與NVL576_202603]]（NVIDIA GTC 2026 Session S81911，Ian Buck；NVL576 rack 內銅／rack 間光原型與 288-GPU 先行驗證）
- [[報告_SemiAnalysis_NvidiaCCL_20260702]]（SemiAnalysis，2026-07-02；GB300／VR NVL72／Rubin 板卡 CCL 供應：EMC/斗山/南亞，見 [[技術_CCL]]）
- [[260702_gs_TSMC]]（高盛，2026-07-02；台積電為 NVIDIA AI 加速器加速擴 CoWoS 產能、2027E 280kwpm，見 [[技術_CoWoS與先進封裝]]）
- [[報告_其他_玻璃基板_20260511]]（國金證券「玻璃基板行業深度」，2026-05-11；分析師李陽 S1130524120003）
- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（光互連技術棧、光學戰略投資、GB300 出貨節奏，2026-06-29）
- [[報告_Bloomberg_NVDA_Q2CY25法說_20250827]]（Bloomberg，Q2CY25 法說，2025-08-27）
- [[報告_中信_NVIDIA_20260303]]（中信投顧，NVIDIA 評析，2026-03-03）
- [[報告_中信_NVIDIA_GTC2026評析_20260319]]（中信投顧，GTC2026 評析，2026-03-19）
- [[報告_富邦_NVDA_Q1FY26法說_20250529]]（富邦投顧，Q1FY26 法說，2025-05-29）
- [[報告_富邦_NVDA_Q3FY26法說_20251120]]（富邦投顧，Q3FY26 法說，2025-11-20）
- [[報告_美股專題_NVIDIA_GTC2026台廠評析_20260319]]（美股專題，GTC2026，2026-03-19）

- [[(付費內容) SemiAnalysis Co-Packaged Optics (CPO) Book – Scaling with Light for the Next Wave of Interconnect]]（2026-01-03）
- [[20260624_0819_TECHNOLOGY_20260623_1150]]（2026-06-23）
- [[20260626_0803_JPM_Micron_Technology_Su_2026-06-25_5345710 (1)]]（2026-06-25）
- [[20260709_0823_260708_ms_AI-supply-chain]]（2026-07-08）
- [[20260821_1040_華鑫證券20260818_AI算力產業週報：英偉達CPO交換機量產落地，南亞塑膠調漲CCL價格]]（2026-08-18）
- [[260521_2360致茂_aletheia_ATE]]（2026-05-21）
- [[260607_ms_computex]]（2026-06-07）
- [[260817_ubs_chenbro-buy-initiation]]（2026-08-17）
- [[260827_citi_nvda-implication]]（2026-08-27）
- [[260827_ms_NVDA-implication]]（2026-08-27）
- [[260828_gs_compal]]（2026-08-28）
- [[AI供應鏈_NVL72 Server Rack_MS250602]]（2025-06-02）
- [[AMKR Q2 Earnings Call memo_Fubon 20260728]]（2026-07-28）
- [[CEREBRAS_20260608_0419]]（2026-06-08）
- [[Computex 2025評析_CTBC250523]]（2025-05-23）
- [[GF - PCB- Content Upside & PTFE Adoption 20260909]]（2026-09-09）
- [[GFHK - ASE 2Q26 review]]（2026-07-30）
- [[Hedge Fund 260220 GS trend monitor positioning]]（2026-02-20）
- [[JPM_PCB__CCL_and_Substra_2026-09-01_5431668(1)]]（2026-09-01）
- [[Jefferies— 芝加哥全球半導體大會要點 Call memo_Fubon 20260901]]（2026-09-01）
- [[MS-AI Supply Chain 20260910]]（2026-09-10）
- [[NVIDIA Computex 2025 Keynote評析_CTBC250520]]（2025-05-20）
- [[NVIDIA(NVDA,FY1Q26財報)_CTBC250529]]（2025-05-29）
- [[NVIDIA(NVDA,OW_增加持股)-CTBC250602]]（2025-06-02）
- [[NVIDIA（NVDA US）0827]]（2026-08-27）
- [[Nvidia (NVDA.US)_1150902_JPM]]（2026-09-02）
- [[Nvidia in Talks to Back OpenAI Lease of $500 Billion]]（2026-07-28）
- [[Semiconductor Outlook 251217 MS AI semi ecosystem]]（2025-12-17）
- [[Silicon Photonics 260528 TrendForce forum OCI CPO OCS memo]]（2026-05-28）
- [[Tech 250701 GF AI continues semi plateau]]（2025-07-01）
- [[Technology Monthly 250601 GFHK AI semiconductor update]]（2025-06-01）
- [[Technology Monthly 250714 GFHK AI semis electronics update]]（2025-07-14）
- [[citi 2360]]（2026-07-30）
- [[citi 6510]]（2026-07-28）
- [[memo_CPU半導體_Aletheia研究_20260402]]（2026-04-02）
- [[memo_EML_InP_CW_ELS_NPO_CPO專家觀點_日期不詳]]（null）
- [[memo_光通_CPO_ELS_COS_20260901]]（2026-09-01）
- [[memo_大量聯鈞_2Q26法說_20260818]]（2026-08-18）
- [[memo_富世達_Lumentum_Rubin_20260901]]（2026-09-01）
- [[memo_日月光_CoWoS_CPO_專家會議_20260520]]（2026-05-20）
- [[memo_永豐_Jeff分享會_AI半導體記憶體代工ASIC_20260630]]（2026-06-30）
- [[memo_騰旭_AI產業趨勢簡報_20260916]]（2026-09-16）
- [[memo_FMS2026_CXL記憶體池與光互連_日期不詳]]（日期不詳；FMS 2026 CXL／NVLink memory pooling 與跨 rack 光互連觀察，未查證）
- [[meta-compute-neocloud]]（2026-07-02）
- [[nvidia-800-vdc-industry-alignment-white-paper]]（2026-08-20）
- [[nvidia-gpu-backstop]]（2026-07-06）
- [[tilert-inferencex]]（2026-08-09）
- [[凱基-電子硬體產業-20260616]]（2026-06-16）
- [[台達電(2308,UG,B)-CTBC250801]]（2025-08-01）
- [[報告_AMD_AdvancingAIDay_20260727]]（2026-07-27）
- [[報告_BofA_聯發科_20260901]]（2026-09-01）
- [[報告_CLSA_鴻海2Q26財報_20260812]]（2026-08-12）
- [[報告_CTBC_穎崴6515_20260701]]（2026-07-01）
- [[報告_Citi_聯發科_20260831_來源副本]]（2026-08-31）
- [[報告_GFHK_Dell_20260828]]（2026-08-28）
- [[報告_GFHK_NVIDIA_F2Q26_20260901]]（2026-08-27）
- [[報告_GHHK_AI伺服器散熱_20260901]]（2026-09-08）
- [[報告_GoldmanSachs_聯發科_20260901]]（2026-09-01）
- [[報告_JPM_台積電CoWoS先進封裝_20260709]]（2026-07-09）
- [[報告_JPMorgan_奇鋐2Q26預覽_20260723]]（2026-07-23）
- [[報告_Jefferies_日本先進封裝趨勢_20260721]]（2026-07-21）
- [[報告_KGI_半導體2H26_20260700]]（2026-07-01）
- [[報告_MS_ABF產業_20260222]]（2026-02-22）
- [[報告_MS_ABF產業_260508]]（2026-05-08）
- [[報告_MS_AI供應鏈_20251112]]（2025-11-12）
- [[報告_MS_AI供應鏈_20260810]]（2026-08-10）
- [[報告_MS_CoWoS分配NVDA_Google_TSMC_20260623]]（2026-06-23）
- [[報告_MS_GB200機櫃出貨_20250609]]（2025-06-09）
- [[報告_MS_仁寶_20260813]]（2026-08-13）
- [[報告_MS_伺服器市場_20250616]]（2025-06-16）
- [[報告_MS_勤誠_20260809]]（2026-08-09）
- [[報告_MorganStanley_NVL72機櫃_20260909]]（2026-09-09）
- [[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]（2026-07-24）
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（2026-07-13）
- [[報告_SemiAnalysis_PTFE延伸銅互連_20260820]]（2026-08-20）
- [[報告_Semianalysis_CPO_20260102]]（2026-01-02）
- [[報告_UBS_Micron_HBM供需_20260810]]（2026-08-10）
- [[報告_UBS_緯穎_20260717]]（2026-07-17）
- [[報告_UBS_記憶體月報_20260807]]（2026-08-07）
- [[報告_中信_Palantir_PLTR_20251104]]（2025-11-04）
- [[報告_中信證券_輝達Computex演講NVIDIAetf_20250520]]（2025-05-20）
- [[報告_外資_SEMICONTaiwan2025_Takeaways_20250905]]（2025-09-05）
- [[報告_大和_Vertiv電話會議摘要_20260810]]（2026-08-10）
- [[報告_富邦_2027年半導體展望_20260728]]（2026-07-28）
- [[報告_廣發香港_日月光3711_20260701]]（2026-07-01）
- [[報告_摩根士丹利_鴻勁精密2Q26財報_20260730]]（2026-07-30）
- [[報告_永豐_COMPUTEX2025_20250521]]（2025-05-21）
- [[報告_統一投顧_GTC2026台廠評析_20260320]]（2026-03-20）
- [[報告_美林_健策MCL時程更新_20260728]]（2026-07-28）
- [[報告_美林_鴻勁精密2Q26營收_20260729]]（2026-07-29）
- [[報告_金正禾論壇_CPO光電共封裝_20260325]]（2026-03-25）
- [[報告_金正禾論壇_InP晶圓代工CPO_20260130]]（2026-01-30）
- [[大和 Nvidia 2QFY27法說摘要]]（2026-08-27）
- [[活動_Lumentum_Fubon_LITE_IR_20260820]]（2026-08-20）
- [[活動_Lumentum_IR問答_20260916]]（2026-09-16）
- [[memo_索爾思光電專家會議_日期不詳]]（使用者提供；來源稱 800G／1.6T 送樣測試後合作暫停，會議日期未提供，待雙方驗證）

- [[報告_Aletheia_2027AI加速器產能_20260812]]（2026-08-12）

- [[memo_國泰證期_聯陽CallMemo_20260910]]（2026-09-10）

- [[報告_JPM_HBM市場更新_20260922]]（2026-09-22）
- [[報告_UBS_ASIC_CPU驅動CoWoS擴產_20260922]]（2026-09-22）

- [[報告_UBS_智邦_20260918]]（2026-09-18）
- [[報告_UBS_緯穎_20260918]]（2026-09-18）

- [[活動_華南投顧_景碩3189_20261007]]（2026-10-07）

- [[261019_ms_OCP-MGX]]（2026-10-19）

- [[報告_富邦_SpaceX3Q26法說_20261021]]（2026-10-21）
- [[報告_群益上海_玻璃材料_20261020]]（2026-10-20）

- [[報告_MorganStanley_欣興3037_20261021]]（2026-10-21）

- [[memo_LINE_金像電定穎上游材料CCL_20261022]]（2026-10-22）

- [[memo_FOMOSoc_CoreWeave與AI基建_20261020]]（2026-10-20）
- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）

- [[報告_富邦_2027-2028半導體展望CoWoS模型_20261022]]（富邦投顧 2026-10-22 CoWoS 模型：GPU 占 2028 年晶片價值 75.7%、額定功耗 70.3%；2028 年 R200 874.0 萬顆、R300 Ultra 377.4 萬顆、B300 148.5 萬顆；富邦估 NVIDIA 晶片毛利率 75–80%（estimate，中））

- [[memo_CathayWatch_AI科技股重挫與美債避險_20261023]]（國泰 Cathay Watch 2026-10-23：10-22 股價 -4.40%；推出 AI 維運平台 Minerva，IREN 已使用，Tesla、IBM、Lambda 計畫部署，Dell、Lenovo、Supermicro 整合進 AI 工廠維運產品（新聞轉述，中））

- [[報告_GFHK_VR200展望_20261026]]（2026-10-26）
- [[報告_GoldmanSachs_800VDC電氣設備入門_20261021]]（2026-10-21）
- [[報告_JPMorgan_Ibiden4062_20261022]]（2026-10-22）
- [[報告_JPMorgan_台灣測試介面_20261026]]（2026-10-26）

- [[memo_緯創緯穎_AWS客戶結構與ODM訂單機制專家觀點_日期不詳]]（ODM 端匿名專家紀要，日期不詳，2026-10-28 入庫；GPU 龍頭決定 CSP 訂單分配給哪些 ODM、AI 伺服器需提前半年溝通）

- [[報告_MorganStanley_聯發科2454_20261028]]（2026-10-28）
- [[活動_MicrosoftMSFT_國泰CallMemo_20261029]]（2026-10-29）
- [[活動_ServiceNowNOW_國泰CallMemo_20261028]]（2026-10-28）

- [[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]] — 匿名專家訪談，日期不詳（2026-10-30 收錄；CPO 無源器件與 OCS 供應鏈，判讀見 [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]，低信心）

- [[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]（2026-10-30）
- [[memo_國泰_美股開盤AI基建記憶體光通訊_20261029]]（2026-10-29）
- [[memo_國泰證期_先進封裝HBM矽光子技術解析講座_20261029]]（2026-10-29）
- [[memo_大叔美股筆記_Marvell洽購Lumentum_20261029]]（2026-10-29）
- [[報告_Citi_台達電2308_20261029]]（2026-10-29）
- [[報告_中信_台達電2308_20261030]]（2026-10-30）
- [[活動_VertivVRT_中信CallMemo_20261029]]（2026-10-29）
- [[活動_台達電2308_國泰CallMemo_20261029]]（2026-10-29）

- [[memo_國泰_GoodMorning_Anthropic上市聯發科鴻海聯電矽光子_20261102]]（2026-11-02）
- [[報告_Citi_聯發科2454_20261030]]（2026-10-30）
- [[報告_Citi_鴻海2317_20261030]]（2026-10-30）
- [[報告_Daiwa_景碩3189_20261030]]（2026-10-30）
- [[報告_Nomura_聯發科2454_20261030]]（2026-10-30）
- [[報告_UBS_聯發科2454_20261030]]（2026-10-30）
- [[報告_中信_聯發科2454_20261102]]（2026-11-02）
- [[報告_元大_台達電2308_20261030]]（2026-10-30）
- [[報告_富邦_11月台股產業投資策略_20261030]]（2026-10-30）
- [[報告_富邦_鴻海2317科技日_20261102]]（2026-11-02）
- [[報告_統一_台光電2383_20261029]]（2026-10-29）

- [[報告_Citi_雙鴻3324_20261102]]（2026-11-02）
- [[報告_GoldmanSachs_台達電2308_20261102]]（2026-11-02）
- [[報告_MorganStanley_美國CSP3Q26財報與台灣硬體供應鏈_20261102]]（2026-11-02）
- [[報告_MorganStanley_鴻海2317科技日_20261102]]（2026-11-02）

- [[memo_FOMOSoc_Palantir3Q26財報焦點_20261103]]（2026-11-03）
- [[memo_M報_AnthropicS1與Google微軟財報_20261103]]（2026-11-03）
- [[memo_SemiAnalysis_SpaceX資料中心13GW與BESS_20261103]]（2026-11-03）
- [[報告_富邦_SupermicroSMCI財報CallMemo_20261104]]（2026-11-04）
- [[活動_富世達6805_法說彙整_20261103]]（2026-11-03）
- [[活動_是方6561_國泰CallMemo_20261103]]（2026-11-03）

- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（2026-11-04）
- [[報告_GoldmanSachs_富世達6805_20261104]]（2026-11-04）
- [[報告_中信_台郡6269_20261105]]（2026-11-05）
- [[報告_富邦_ArmARM財報CallMemo_20261105]]（2026-11-05）
- [[活動_CoherentCOHR_國泰CallMemo_20261104]]（2026-11-04）
- [[活動_台郡6269_富邦CallMemo_20261104]]（2026-11-04）

- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]（2026-11-05）
- [[報告_BofA_京元電2449_20261105]]（2026-11-05）
- [[報告_Citi_京元電2449_20261105]]（2026-11-05）
- [[報告_MorganStanley_京元電2449_20261105]]（2026-11-05）
- [[報告_中信_欣興3037_20261106]]（2026-11-06）

- [[memo_FOMOSoc_KP思考筆記67_美國期中選舉與資料中心審批_20261107]]（2026-11-07）
- [[活動_勤誠8210_國泰CallMemo_20261106]]（2026-11-06）
- [[活動_群聯8299_國泰CallMemo_20261106]]（2026-11-06；[[8299_群聯（櫃）]] 3Q26 法說）
- [[memo_SemiAnalysis_中國內蒙古Galaxy園區800VDC與SGLS_20261107]]（SemiAnalysis，2026-11-07；信件版截斷。中國 Envision Galaxy 園區 5MW SST 直出 800V DC 至機櫃的現場試點；NVIDIA 稱 Vera Rubin 可用 45°C 水免冰水機運轉、Kyber 約 600kW 機櫃需 800V DC）

- [[報告_MorganStanley_緯穎6669_20261108]]（2026-11-08）
- [[報告_中信_勤誠8210_20261109]]（2026-11-09）
- [[報告_中信_群聯8299_20261109]]（2026-11-09）

- [[memo_futureaitw_AI併購與技術瓶頸Groq與Modular_20261109]]（2026-11-09）
- [[報告_中信_定穎投控3715_20261110]]（2026-11-10）

- [[報告_BofA_萬潤6187_20261110]]（2026-11-10）
- [[報告_UBS_英業達2356_20261110]]（2026-11-10）
- [[報告_UBS_萬潤6187_20261110]]（2026-11-10）
- [[報告_中信_奇鋐3017_20261111]]（2026-11-11）
- [[報告_中信_英業達2356_20261111]]（2026-11-11）
- [[報告_兆豐_AI供電與散熱產業_20261109]]（2026-11-09）
- [[活動_奇鋐3017_法說彙整_20261110]]（2026-11-10）
- [[活動_禾伸堂3026_國泰CallMemo_20261110]]（2026-11-10）

- [[memo_FOMOSoc_Marvell併購Lumentum_20261111]]（2026-11-11）
- [[報告_BofA_奇鋐3017_20261110]]（2026-11-10）
- [[報告_Daiwa_廣達2382_20261111]]（2026-11-11）
- [[報告_Daiwa_緯創3231_20261111]]（2026-11-11）
- [[報告_MorganStanley_NVL72機櫃出貨鴻海廣達緯創_20261110]]（2026-11-10）
- [[報告_MorganStanley_台光電2383_20261111]]（2026-11-11）
- [[報告_凱基_NvidiaNVDA_20261111]]（2026-11-11）
- [[報告_凱基_金像電2368_20261111]]（2026-11-11）
- [[報告_國金證券_美國期中選舉與AI資料中心監管_20261110]]（2026-11-10）
- [[活動_廣達2382_法說彙整_20261111]]（2026-11-11）

- [[memo_Notion_AceCamp_Blackwell_Rubin機櫃與PCB預測_70562188_20260515]]（2026-05-15）
- [[memo_Notion_AceCamp_CPO與NPO交付及價值分工_70562118_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_CSP海外算力與Rubin交付_70569137_20261112]]（2026-11-12）
- [[memo_Notion_AceCamp_GB300機櫃交付與延遲_70560558_20260406]]（2026-04-06）
- [[memo_Notion_AceCamp_MI455X_Rubin驗證與交付_70562090_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_NVIDIA機櫃整合與供應份額_70561811_20260506]]（2026-05-06）
- [[memo_Notion_AceCamp_Rubin_NPO可維修性與MMC供應_70567848_20261029]]（2026-10-29）
- [[memo_Notion_AceCamp_Rubin_Ultra正交背板與PTFE_70563028_20260718]]（2026-07-18）
- [[memo_Notion_AceCamp_Rubin排產與電源液冷資格_70560355_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_Rubin機櫃BOM與供應瓶頸_70567955_20261016]]（2026-10-16）
- [[memo_Notion_AceCamp_TPU成本折舊與現金流_70560967_20260417]]（2026-04-17）
- [[memo_Notion_NVIDIA_NVLink世代規格儲存本_3386101c_日期待確認]]（原日期未標）
- [[memo_Notion_ScaleUp_CPO光源與FAU舊筆記_bd3fe2d7_20260618]]（2026-06-18）
- [[memo_Notion_YahooFinance_SKhynix2026Q1法說_cecc08db_日期待確認]]（原日期未標）
- [[memo_Notion_財報狗_Fortinet2025Q4法說_62922b58_20260206]]（2026-02-06）

- [[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]（2026-11-15）

- [[報告_開源證券_電子週報Anthropic衝刺IPO與黃仁勳卸任_20261115]]（2026-11-15）

- [[報告_UBS_全球IO半導體BIS雲端存取管制_20261117]]（2026-11-17）
- [[報告_群益_NVIDIA_FY3Q27財報_20261118]]（2026-11-18）
- [[活動_NVIDIANVDA_法說彙整_20261118]]（2026-11-18）

- [[報告_中信_雙鴻3324_20261119]]（2026-11-19）
- [[活動_雙鴻3324_法說彙整_20261118]]（2026-11-18）

- [[報告_凱基_伺服器CPU出貨展望_20261118]]（2026-11-18）

- [[報告_統一_Coherent_COHR_20261118]]（2026-11-18）

- [[報告_Macquarie_雙鴻3324_20261118]]（2026-11-18）

- [[報告_統一_雙鴻3324_20261119]]（2026-11-19）

- [[報告_宏遠_健鼎3044_20261118]]（2026-11-18）

- [[活動_閎康3587_國泰CallMemo_20261120]]（2026-11-20）

- [[報告_統一_景碩3189_20261119]]（2026-11-19）

- [[報告_中信_AnthropicIPO評析_20261120]]（2026-11-20）

- [[報告_元大_雙鴻3324_20261119]]（2026-11-19）

- [[報告_中信_PCB機械鑽孔_20261119]]（2026-11-19）
- [[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]] — 永豐證券／智璞產業趨勢研究所，2026-09-21（2026H1 合計 US$6.5B 光通訊策略投資：Lumentum／Coherent／Marvell 各 US$2B、Ayar Labs US$0.5B；100k GPU AI 工廠 CPO 元件需求估算與輝達 vs 博通 CPO 供應鏈對照）
- [[活動_高明鐵4573_技術論壇Memo_20261021]] — [[4573_高明鐵（櫃）]] 技術論壇 memo，2026-10-21（設備商口述：CPO 各 Insertion 用什麼設備由 NVIDIA 決定，Broadcom、AMD 等客戶另有偏好供應鏈；ADST 在 NVIDIA 併購 Mellanox 前即在供應鏈內、難以替換；NVIDIA 把 RCP 段集中在一家 OSAT，場地不足迫使客戶要求更高 UPH；thesis／中低）

- [[報告_中信_廣達2382_20261125]]（2026-11-25）
- [[活動_DellDELL_國泰CallMemo_20261125]]（2026-11-25）

- [[活動_耀穎光電7772_法說會後交流Memo_20261016]]（2026-10-16）

- [[報告_Citi_信驊5274_20261125]]（2026-11-25）
- [[報告_Citi_台光電2383_20261125]]（2026-11-25）
- [[報告_Citi_日月光投控3711_20261124]]（2026-11-24）
- [[報告_Citi_精測6510_20261125]]（2026-11-25）

- [[報告_Citi_京元電子2449_20261125]]（2026-11-25）
- [[報告_Citi_廣達2382_20261125]]（2026-11-25）
- [[報告_Citi_景碩3189_20261125]]（2026-11-25）

- [[活動_台光電2383_富邦CallMemo_20261127]]（2026-11-27）
- [[活動_景碩3189_富邦CallMemo_20261127]]（2026-11-27）

- [[活動_良維6290_國泰CallMemo_20261127]]（2026-11-27）
- [[活動_貿聯3665_富邦CallMemo_20261127]]（2026-11-27）

- [[報告_廣發證券_AI半導體超跌反彈策略_20261130]]（2026-11-30）

- [[報告_WilliamBlair_Anthropic首次覆蓋_20261119]]（2026-11-19）
- [[報告_元皓_光聖松川與專家JeffPu晨會_20261127]]（2026-11-27）

- [[活動_CredoCRDO_國泰CallMemo_20261202]]（2026-12-02）

- [[報告_MorganStanley_KyberGalaxy太空AI供應鏈_20261201]]（2026-12-01）
- [[報告_MorganStanley_技嘉2376_20261201]]（2026-12-01）
- [[報告_廣發證券_台光電2383_20261201]]（2026-12-01）

- [[報告_Nomura_中國AI產業展望2027_20261130]]（2026-11-30）
- [[報告_中信投顧_華碩2357_20261202]]（2026-12-02）

- [[報告_元大投顧_1Q27台股產業展望_20261130]]（2026-11-30）
- [[報告_陽明交大陳智弘_OCP2026分享_20261130]]（2026-11-30）

- [[報告_元大投顧_2027經濟與市場展望_20261202]]（2026-12-02）

- [[報告_Citi_NVIDIA太空運算KyberGalaxy_20261202]]（2026-12-02）

- [[報告_Citi_高力8996_20261202]]（2026-12-02）

- [[活動_奇鋐3017_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_景碩3189_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_貿聯3665_國泰CallMemo_20261203]]（2026-12-03）

- [[報告_群益_登豐7872_20261203]]（2026-12-03）

- [[報告_中信_NVIDIA_GTC華府評析_20261204]]（2026-12-04）

- [[報告_元大_台達電2308_20261204]]（2026-12-04）
- [[報告_宏遠_2027低軌衛星產業_20261204]]（2026-12-04）

- [[活動_健策3653_法人座談_20261207]]（2026-12-07）

- [[報告_Citi_致茂2360_20261207]]（2026-12-07）
- [[活動_創意3443_法說會重點_20261207]]（2026-12-07）

- [[報告_Citi_奇鋐3017_20261207]]（2026-12-07）
- [[報告_富邦_散熱產業北京上海路演_20261207]]（2026-12-07）

- [[報告_富邦_台灣科技展望新加坡吉隆坡路演_20261207]]（2026-12-07）

- [[報告_宏遠_鑫聯大投控3709_20261209]]（2026-12-09）

- [[活動_MorganStanley_新經濟熱點前瞻直播_20261211]]（2026-12-11）

- [[活動_OracleORCL_國泰CallMemo_20261215]]（2026-12-15）
- [[活動_麗臺2465_國泰CallMemo_20261211]]（2026-12-11）

- [[報告_Citi_萬潤6187_20261210]]（2026-12-10）

- [[報告_MorganStanley_NVL72機櫃出貨_20261210]]（2026-12-10）

- [[報告_中信_富喬1815_20261216]]（2026-12-16）

- [[報告_MorganStanley_ODM與OEM_20261215]]（2026-12-15）
- [[報告_凱基_太空資料中心與Neocloud_20261216]]（2026-12-16）

## 相關頁面

- [[3709_鑫聯大投控（櫃）]]
- [[Anthropic（未）]]
- [[6680_鑫創電子（櫃）]] — 鑫創電子：NVIDIA 平台無人機 AI 視覺控制器（2026-11-27）
- [[6290_良維（櫃）]] — 良維：800VDC 電源線配合 Vera Rubin／Rubin Ultra（2026-11-27）
- [[分析_Agent_CPU需求與Rubin成本口徑交叉檢查_20261028]]
- [[分析_Fortinet硬體成長到服務認列的驗證_20260507]]
- [[分析_Neocloud電力轉換率與融資成本驗證_20261112]]
- [[分析_PCB鑽針合格孔數與刀具需求驗證_日期待確認]]
- [[分析_Rubin正交背板材料與良率情境_20260718]]
- [[分析_TPU自研成本與折舊現金流邊界_20260417]]
- [[分析_光互連架構選擇與驗證良率瓶頸_20261030]]
- [[分析_光互連歷史紀要的架構與預測基線_20260812]]
- [[分析_FAU與MPO在ScaleUp時代的價值通脹_招商證券_20261030]]
- [[3008_大立光（市）]]（GS 2026-10-09 FAU 模型以 Spectrum-X Photonics 3.2T CPO 交換器作為主要需求基礎，非確認客戶關係）
- [[分析_緯創緯穎專家紀要_AWS集中度與ODM訂單機制_20261028]]
- [[SIMO.US(silicon_motion)]]
- [[SU.FR(schneider_electric)]]
- [[分析_美股低淨槓桿與高Beta曝險並存_20261002]]
- [[技術_PTFE]]
- [[6269_台郡（市）]]
- [[8039_台虹（市）]]
- [[ARM.US(arm)]]
- [[6805_富世達（市）]]

- [[2301_光寶科（市）]]
- [[分析_Coherent專家訪談_光模組量價NPO與OCS_20261005]]
- [[3013_晟銘電（市）]]
- [[3515_華擎（市）]]
- [[6584_南俊國際（市）]]
- [[6933_AMAX-KY（市）]]
- [[7711_永擎（市）]]
- [[分析_2026Q3法說季_AI供應鏈瓶頸與擴產節奏_LINE彙整]]
- [[分析_20260829-30專家紀要受訪公司辨識與追蹤]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[3014_聯陽（市）]]
- [[分析_聯陽PC循環車用SoC與EdgeAI_20260910]]
- [[6870_騰雲（櫃）]]
- [[6906_現觀科技（市）]]
- [[分析_現觀科技電信生成式AI與BoostQuant_20260918]]
- [[分析_騰雲Tspace實體場域AI商業化_20260917]]
- [[00285.HK(byd_electronic)]]
- [[分析_2026-08_AI算力CPO與高階PCB報告更新]]
- [[分析_中國基礎模型_Token經濟與算力瓶頸_20260905]]
- [[分析_全球機器人具身智能與台灣供應鏈_20260818]]
- [[分析_半導體AI供應鏈與NPO轉折_20260824]]
- [[時程_2026能源與AI電力設備]]
- [[技術_AI推論與ASIC平台]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_Lumentum_CPO_NPO_OCS與雷射產能_20260820]]

- [[8121_越峰（市）]]
- [[SNPS.US(synopsys)]]
- [[分析_20260826_AI軟體與晶片平台法說]]
- [[分析_20260827_NVIDIA供應鏈與AI伺服器]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[AEHR.US(aehr)]]
- [[供應鏈_AI光互聯]]
- [[分析_2026-08_AI半導體與電源供應鏈新來源]]
- [[3665_貿聯-KY（市）]]
- [[TSEM.US(tower semiconductor)]]
- [[688836.SH(unitree robotics)]]
- [[2486_一詮（市）]]
- [[分析_CPO_NPO_XPO與409.6T光互連轉折]]
- [[SMCI.US(supermicro)]]
- [[2324_仁寶（市）]]
- [[8210_勤誠（市）]]
- [[分析_MS_AI供應鏈_HBM降規與Kyber延遲_20260810]]
- [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]
- [[4938_和碩（市）]]
- [[NBIS.US(nebius)]]
- [[OpenAI（未）]]
- [[3189_景碩（市）]]

- [[技術_GPU_Backstop]]
- [[技術_TileRT]]
- [[7907_源傑科技（興）]]
- [[分析_先進封裝與RDL]]
- [[分析_日月光深度報告]]
- [[ALAB.US(astera labs)]]
- [[SNX.US(td_synnex)]]
- [[時程_2026記憶體與AI催化劑]]
- [[000150.KR(doosan)]]
- [[000660.KR(sk_hynix)]]
- [[005930.KR(samsung)]]
- [[1303_南亞（市）]]
- [[2059_川湖（市）]]
- [[2308_台達電（市）]]
- [[2317_鴻海（市）]]
- [[2345_智邦（市）]]
- [[2376_技嘉（市）]]
- [[2382_廣達（市）]]
- [[285A.JP(kioxia)]]
- [[3017_奇鋐（市）]]
- [[3231_緯創（市）]]
- [[3324_雙鴻（市）]]
- [[3357_台慶科（市）]]
- [[3533_嘉澤（市）]]
- [[3653_健策（市）]]
- [[6223_旺矽（櫃）]]
- [[6503.JP(mitsubishi electric)]]
- [[6510_中華精測（櫃）]]
- [[6515_穎崴（市）]]
- [[2449_京元電子（市）]]
- [[6669_緯穎（市）]]
- [[7751_竑騰（市）]]
- [[7769_鴻勁精密（市）]]
- [[8042_金山電（市）]]
- [[DELL.US(dell)]]
- [[PLTR.US(palantir)]]
- [[供應鏈_AI伺服器散熱]]
- [[供應鏈_半導體測試設備]]
- [[供應鏈_被動元件]]
- [[技術_HBM高頻寬記憶體]]
- [[技術_InP磷化銦]]
- [[2327_國巨（市）]]
- [[2360_致茂（市）]]
- [[2368_金像電（市）]]
- [[2383_台光電（市）]]
- [[3105_穩懋（櫃）]]
- [[3363_上詮（櫃）]]
- [[4958_臻鼎（市）]]
- [[6285_啟碁（市）]]
- [[AAOI.US(applied optoelectronics)]]
- [[AMD.US(amd)]]
- [[APH.US(amphenol)]]
- [[META.US(meta)]]
- [[MRVL.US(marvell)]]
- [[MU.US(micron)]]
- [[VRT.US(vertiv)]]
- [[供應鏈_CPO]]
- [[技術_OCI]]
- [[技術_矽光子（SiPh）]]
- [[技術_ABF載板]]
- [[技術_玻璃基板]]
- [[技術_CPO]]
- [[分析_大量與聯鈞_2Q26法說_20260818]]
- [[技術_光互連]]

### 2026-08-23 OpenAI 資料中心合作新聞

- [[Nvidia in Talks to Back OpenAI Lease of $500 Billion]]（Bloomberg，2026-07-28）報導 NVIDIA 與 OpenAI 資料中心租賃／融資安排的討論；屬新聞 rumor，未視為已簽署合約或已確認訂單。

### 2026-08-27 GFHK F2Q26 更新

- F2Q26 營收 US$96.2bn、資料中心營收 US$89bn、毛利率 75%、EPS US$2.22；F3Q guidance US$108bn，Vera Rubin 預計貢獻約 20% 資料中心營收。
- FY28 營收指引約 YoY +70%（supply-constrained），Vera Rubin 每 GW 價值約 US$40bn，高於 Blackwell 約 US$25bn；屬 management outlook，不能直接轉成出貨量。
- 記憶體成本使 F4Q 毛利率指引降至 71%–72%；GFHK 維持 Buy、目標價 US$345。來源：[[報告_GFHK_NVIDIA_F2Q26_20260901]]。

### 2026-09-01 Rubin 平台分化觀察

- 使用者轉述 NVL72 TTM 資源集中，勝宏板子問題解決後 VR200 已進入 PVT，NVL72 的 L11 目標於 4Q 中出貨；這些節點仍待 NVIDIA 與供應鏈實際公告／出貨驗證。
- NVL8 的 QS 被描述為大幅遞延，可能難以在 2026 年內形成量產；屬時程風險觀察。
- L10 從既有 roadmap 轉為 Group A 的傳聞，據稱在新版 roadmap 的某一 model 開始實施，可能影響下游生態系統，但目前缺乏原始 roadmap 檔案。
- Vera rack 的 use case 仍偏 GPU server control plane；使用者據此認為短期不足以衝擊 x86 enterprise application，並不構成放空 Intel／AMD 的理由。以上為使用者觀點，信心低。

來源：[[memo_富世達_Lumentum_Rubin_20260901]]（使用者 Rubin 觀察，2026-09-01）；詳見 [[分析_富世達_Lumentum_Rubin_20260901]]。

相關公司補充：[[AVGO.US(broadcom)]]（AI ASIC／Ethernet scale-up 夥伴與供應鏈觀察）。

- [[索爾思光電（未）]]
- [[分析_索爾思光電800G與1.6T出貨追蹤]]
- [[分析_20260929-30專家紀要受訪公司辨識與供給驗證]]
- [[技術_800VDC供電架構]]
- [[時程_2026-2027高速互連與分散式算力]]

### 2026-10-22 OpenShell／Sentry：代理安全綁定 BlueField

- NVIDIA 推出開放代理安全平台，宣稱逾 100 家夥伴；投影片 25 家包括 AI 實驗室（Anthropic、OpenAI、Mistral、Perplexity、Fireworks）、雲端（AWS、Google Cloud、Microsoft、Oracle）、資安（CrowdStrike、Palo Alto、Fortinet、Cisco、Okta）、企業軟體與產業客戶。
- 作者判斷重點在 Sentry 而非 OpenShell：軟體開源免費，監控須跑在 BlueField-4 DPU 上，若企業資安法遵要求硬體監控，每台 agent 伺服器多一顆 BlueField，並帶動 Vera CPU。hyperscaler 有自家隔離技術（如 AWS Nitro），較可能採用者為企業自建機房、主權 AI 與 neocloud。觀察點為後續財報 DPU 搭載率。
- 保留：「100 家夥伴」列名不代表付費；毫秒級隔離為廠商說法未經獨立測試。
- 來源：[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（大叔美股筆記，2026-10-22；整理媒體報導與作者觀點，信心中）
- [[CRWV.US(coreweave)]]
- [[6561_是方（櫃）]]
- [[7772_耀穎光電（櫃）]]
- [[2465_麗臺（市）]]
