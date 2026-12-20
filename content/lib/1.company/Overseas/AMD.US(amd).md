---
title: "AMD.US(amd)"
ticker: "AMD"
market: US
exchange: NASDAQ
sector: XPU / AI 加速器 / CPU
tags:
  - 公司/AMD
  - 技術/OCI
  - 技術/CPO
  - 技術/先進封裝
  - 技術/CoWoS
  - 產業/AI伺服器
  - 環節/IC設計
updated: 2026-12-01
aliases:
  - AMD
  - Advanced Micro Devices
  - 超微
  - Instinct
  - EPYC
related_companies:
  - "[[3189_景碩（市）]]"
  - "[[META.US(meta)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[2330_台積電（市）]]"
  - "[[MU.US(micron)]]"
  - "[[3711_日月光投控（市）]]"
  - "[[Anthropic（未）]]"
  - "[[3706_神達投控（市）]]"
  - "[[3653_健策（市）]]"
  - "[[2454_聯發科（市）]]"
  - "[[ARM.US(arm)]]"
  - "[[2324_仁寶（市）]]"
  - "[[3533_嘉澤（市）]]"
  - "[[8046_南電（市）]]"
  - "[[2368_金像電（市）]]"
  - "[[8358_金居（市）]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[AMKR.US(amkor)]]"
  - "[[6239_力成（市）]]"
---

# AMD.US(amd)

## 圖解

![[報告_GFHK_AMD更新_20260701_003.png]]
*圖（廣發香港，2026-07-23）：AMD Helios Rack vs NVIDIA Vera Rubin NVL72 對比——+15% AI Compute、+50% HBM 容量 / 頻寬、+50% Scale-out Bandwidth；底部為 Tokens/s/GPU 在三種 Interactivity 情境下 Helios 均領先 10-15%。*

![[報告_GFHK_AMD更新_20260701_001.png]]
*圖（AMD 官方 / 廣發香港，2026-07-23）：MI455X vs MI355X 效能對比——Throughput 最高 34×（High Interactivity），Token Cost 最低 1/18×，CDNA5 架構跨代躍升。*

![[報告_AMD_AdvancingAIDay_20260727_005.png]]
*圖（AMD Advancing AI 2026 / 富邦投顧，2026-07-27）：EPYC Venice CPU 完整 SKU 陣列——Venice HF（CPU Servers Host Node）、Venice 256c（Agent CPU Sandbox）、Venice SP7/SP8（General Purpose）、Venice-X（Technical/HPC）；展示 AMD EPYC 從一般 Server 到 AI Agent 的完整布局。*

## 基本資料

Advanced Micro Devices（AMD）是全球第二大 x86 CPU 製造商，也是 AI 加速器（Instinct MI 系列）的主要供應商。2026-07-23 舉辦 **Advancing AI Day**（AMD AI Day），正式發表 Helios Rack、MI455X、Venice EPYC CPU 及 ROCm.AI 完整 AI 計算平台。

在光互連戰略上，AMD 是 **OCI 200G MSA 的三家共同編輯之一**（與 Meta、Broadcom），以 XPU 廠商角色參與定義 scale-up 光互連開放標準。

### 2026-10-27 GFHK 3Q26 法說預覽（Buy，TP US$720，原 700）

- 法說 11-03；3Q26 營收預估 US$13.3bn（指引中值 US$13bn、BBG US$13.1bn、買方 US$13.3bn），含一個月 MI450 出貨；4Q26 預估 US$17.6bn（BBG US$16.3bn、買方 US$18–18.5bn）。預期結果符合但當季指引偏保守，並重申 2027 年資料中心年增遠超 100%。
- 伺服器 CPU：2027E／2028E 營收年增 100%／50%；Intel 將更多需求轉回 18A，AMD 2027 年 2nm 晶圓配額增加；封裝以 [[3711_日月光投控（市）]] 為主要夥伴；Venice CoWoS 主線良率逾 99%、第二條線近 99%，2027 年出貨 >5mn 顆。
- MI450／MI455X 按計畫，但 Helios 機櫃受重量與交換限制，2026 年底前出貨有限，待問題解決與 Anthropic 客製 MI455 就緒後 1Q27 放量；維持 2027 年 >20k 機櫃（多個 GW 級協議）。MI500 主流版採 dual-die／12-Hi HBM，高階 quad-die／8-Hi 2027 年底推出。
- 2026E／2027E EPS -5%／+15%；TP 720（40x 2027E、28x 2028E）。
- 來源：[[報告_GFHK_AMD3Q26預覽_20261027]]（廣發證券香港，2026-10-27），信心中。

## Instinct GPU 路線圖

| 世代 | 製程 | 封裝 | HBM | 頻寬 | TDP | 時程 |
|------|------|------|-----|------|-----|------|
| MI300X | 5nm | SoIC+CoWoS-L | HBM3e 192GB | 5.3 TB/s | 750W | 量產中 |
| MI325X | 5nm | SoIC+CoWoS-L | HBM3e 256GB | — | — | 2025 量產 |
| MI350X | CDNA4 | — | — | — | — | 2025/26 |
| **MI455X** | N2+N3（2+3nm） | SoIC+CoWoS-L | **HBM4 432GB** | **19.6 TB/s** | **2300W** | **3Q26** |
| MI500 | — | CoWoS-L | HBM4E | — | — | 2027 商用 |
| MI600（CDNA6） | — | — | — | — | — | 2028 |

**MI455X 關鍵規格**（2026-07-23 正式發布）：
- CDNA 5 架構，N2（8 XCD 計算 Tile）+ N3P（2 I/O Die）混合
- 封裝：CoWoS-L（5.5× Reticle，業界最大）+ SoIC-X Hybrid Bonding（垂直 Z 軸疊層），共 3,470mm² 邏輯矽
- **Active LSI（aLSI）**：首款搭載 TSMC aLSI 技術的量產 GPU；主動式 Bridge 於 Chiplet 間再生訊號，壓低 PHY 面積、釋出計算與記憶體岸線
- HBM4 12 堆疊（12-Hi）432GB；HBM4 Pin Speed 7.6 Gbps → 總頻寬 **23.3 TB/s**（AMD AI Day 宣布 19.6 TB/s，SemiAnalysis 實測/推算 23.3 TB/s，詳見下方衝突說明）
- 封裝夥伴：[[2330_台積電（市）]] CoWoS + SoIC，OSAT [[3711_日月光投控（市）]] FOCoS-Bridge（AMD Venice 獨家）

> [!warning] HBM4 頻寬數字衝突
> AMD 官方 Advancing AI Day（2026-07-23）宣布 MI455X HBM4 頻寬 **19.6 TB/s**；SemiAnalysis 報告（2026-07-24）根據 12 堆疊 × HBM4 Pin 7.6 Gbps 推算為 **23.3 TB/s**。可能差異原因：AMD 採保守功耗模式、或兩者量測基準不同（peak vs. sustained）。暫並列，待 AMD 官方確認。
> 來源：[[報告_AMD_AdvancingAIDay_20260727]]（19.6 TB/s）、[[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]（23.3 TB/s）

**MI500 特點**（2027 商用）：
- 更大 Scale-up Domain
- **Copper + Optical Interconnect**（CPO 光互連）
- 新一代 HBM4E

來源：[[報告_GFHK_AMD更新_20260701]]（GFHK，2026-07-23）、[[報告_AMD_AdvancingAIDay_20260727]]（富邦投顧，2026-07-27）

## Helios Rack 系統架構

AMD Advancing AI Day 首次完整公開 Helios Rack 規格，定位為整機架 AI 系統（Rack-scale AI System），對標 NVIDIA NVL72。

| 元素 | 數量 | 規格 |
|------|------|------|
| Compute Tray | 18 個 | 每 Tray：4× MI455X GPU + 1× Venice CPU + 1× Pensando DPU + 12× 800G Volcano NIC |
| Switch Tray | 6 個 | 每 Tray：2× 102.4 TB/s Switch Chip（Broadcom TH6） |
| 網路架構 | — | UALink over Ethernet（Scale-up） + Ultra Ethernet（Scale-out） |

**vs NVIDIA NVL72**：Helios 提供 +15% Compute、**+50% HBM4 容量/頻寬**、+50% Scale-out Bandwidth，固定功耗下整體推論效率 +10–15%，Tokens/Dollar +30%。

**製造挑戰（SemiAnalysis 分析）：**
- 非 Cableless 設計：Compute Tray 與 Switch Tray 間使用大量 Flyover Cable（NVIDIA Vera Rubin NVL72 已改為 Cableless）
- Backplane Retimer：AMD SerDes 弱點導致 ~**85% Scale-up 連結需 Broadcom Ethernet Retimer**，每架約 550 顆，增加成本與組裝複雜度
- Memory Despec：原 EAM 模組計畫的 1TB LPDDR5x 第二層記憶體已取消（供應緊張）

**Meta 自定義版 MI455X（Recsys 用途）：**
- 計算 Tile 從 8 顆砍半至 4 顆；HBM 從 12 堆疊縮減至 6 堆疊（8-Hi 而非 12-Hi）
- 定位 Recsys 推薦系統，對 LLM 訓練/推論吸引力較低；SemiAnalysis 建議 AMD 直接向 Meta TBD 推廣標準版 MI455X

來源：[[報告_AMD_AdvancingAIDay_20260727]]、[[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]

## Venice EPYC CPU（第六代 / Zen 6）

AMD Venice 是 EPYC 第六代處理器，在 AI Server 中扮演 GPU Host Node 角色，也是 Helios Rack 的內建 CPU。

| SKU 類型 | 核心數 | 定位 |
|---------|--------|------|
| Venice HF | — | GPU Host Node（Helios Rack 內建），最高頻率與 I/O |
| Venice（256 核） | 256 核 / 512 線程 | Agent Sandbox，最高核密度 |
| Venice（128 核） | 128 核 | Enterprise / General Purpose Server |

- **製程**：N2（2nm），台積電代工
- **效能**：vs Turin 提升 ~1.8×；vs NVIDIA Vera +2.2×；vs Intel Xeon 6 +2.0×
- **記憶體**：最高支援 12TB DDR6，500–700W TDP（256-core SKU）
- **封裝**：主要由 [[3711_日月光投控（市）]] FOCoS-Bridge 承接（獨家），CoWoS-L 搭配 [[2330_台積電（市）]]
- **需求規模**（JPM 估）：2026E 0.4M 顆 → 2027E 3.2M 顆 → 2028E 4.5M 顆
- **CoWoS 需求**（JPM 估）：2026E 95K → 2027E 355K → 2028E 540K wfpy（AMD 合計，含 MI 系列）

搭配 Verona（次世代 AI Host CPU）和 Venice X（3D V-Cache，HPC）的後續路線。

來源：[[報告_JPM_台積電CoWoS先進封裝_20260709]]（J.P. Morgan，2026-07-09）

## ROCm.AI 軟體生態

AMD 將 ROCm 升級為 **ROCm.AI**，整合 **Hyperloom AI 最佳化引擎**：
- AI Agent 自動完成 GPU Kernel 最佳化、Runtime 調校、Parallelism 配置
- 自動分析 14,000+ 模型
- vs ROCm 7：推論效能 +3.3×，訓練效能 +2.4×

**Anthropic 案例**（AMD AI Day 現場分享）：Anthropic 部署 MI355 平台時，僅 1 位工程師利用 Claude 完成 Bring-up 與最佳化，凸顯 AI-assisted GPU 開發門檻大幅降低。

[[Anthropic（未）]] 管理層在 IPO 路演另稱，Claude 在三天內於 AMD GPU 平台運作，並移植或撰寫近 100% 的 kernel。這組數字來自單次工程案例，路演未載 GPU 型號、部署規模或合約金額。詳見 [[分析_Anthropic_IPO路演算力效率與現金流_20261118]]。

**SemiAnalysis 軟體進度評估（2026-07-24）：**

| 面向 | 現況 | 風險 |
|------|------|------|
| SemiAnalysis 整體評級 | 升評至「great chance of success」（前：non-zero） | 仍需解決 CI cluster 與 Backplane 兩大風險 |
| vLLM Gating | 朝 90% CUDA Parity 推進；因 cluster 被抽調近期回退 | Cluster 穩定性是瓶頸 |
| SGLang Nightly CI | 2-node MI355X 1P1D 合併主線；EP8/DP-attention/Kimi K2.6 覆蓋 | 持續擴展中 |
| Kubernetes / Pollara NIC | CI Parity 0%（AMD 為 llm-d 創始夥伴但 CI 未就緒）| 工程阻力來自 cluster 不足而非技術意願 |
| MI455X vLLM/SGLang CI | 計畫 October 2026；原目標 Advancing AI 2026 未達成 | 新 ISA（gfx1250）需獨立測試路徑 |

**主要內部障礙（SemiAnalysis 觀察）：** 開發用 GPU Cluster 長期不足，且在 Distributed Multi-node Inferencing 時代需求倍增；AI Agent 開發模式下每名工程師需同時跑數十個 Agent，各 Agent 又各需 GPU，Cluster 缺口比傳統估算大一個數量級。

## 其他發表（AMD Advancing AI 2026）

- **MI350P**：風冷設計企業推論 GPU，不需液冷設施，支援 260B 參數模型，4× Tokens/Dollar vs 競爭品
- **Ryzen AI Halo**：PC 平台，120GB Unified Memory，支援 200B 參數模型，2Q26 上市
- **Gorgon AI Halo**：次代 PC，192GB Unified Memory，300B 參數，3Q26 上市
- **Kria AI SoM**：AI 機器人大腦，整合 CPU+GPU+NPU，vs NVIDIA Jetson Thor +3.4× 即時推論
- **Cerebras 合作**：Disaggregated Inference——Helios 負責 Prefill，Cerebras WSE 負責 Decode，2H26 上線

## 主要客戶動態（2026）

| 客戶 | 動態 | 說明 |
|------|------|------|
| Anthropic | 公開宣布部署 **2GW AMD chips** | 重大背書；Claude 推論首選 AMD ROCm 平台 |
| OpenAI | **Azure MI455X 主要最終客戶** | Microsoft-AMD 合作框架下，OpenAI 是主要用量方 |
| Microsoft | 反轉：原因 MI300X 後 HBM 記憶體問題中止（跳過 MI325X/MI355X），2026 重新部署 MI455X Helios | Samsung 2023 HBM 品質問題 + 軟體問題導致 2023 年短暫離開 |
| Meta | 部署自定義 Cut-down MI455X（Recsys 用）；標準版興趣待確認 | SemiAnalysis 建議 AMD 向 Meta TBD 推廣標準版 |
| Cerebras | 分離式推論合作：Helios Prefill + Cerebras WSE Decode | 2H26 上線 |
| Vultr | 2026-10-21 宣布印度清奈 20 MW MI355X 超級叢集（印度最大 AMD Instinct 部署），2027 年加入 MI455X 與 Helios 擴充 | 官方 fact；與美國俄亥俄州 Springfield 並列其兩大 AMD 據點，來源 [[research_產業合作技術發表_2026-10-24]] |

**105% Equity Rebate 結構（AMD vs OpenAI/Meta）：**
- AMD 給予 OpenAI / Meta 高達 **105% 股權折扣回饋**（clever financial engineering）
- 觸發條件：AMD 股價達 $600 + 買方採購量達標
- 效果：MI455X Helios 的每百萬 Token 成本幾乎為負，AMD 實質上是在補貼客戶採購
- 來源：[[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]（信心：高，estimate）

## 產品與應用

| 產品 / 服務 | 應用 | 相關客戶 / 下游 |
|-------------|------|-----------------|
| Instinct MI455X GPU | AI 訓練 / 推論 | 雲端大廠（AWS、Azure、Oracle） |
| Instinct MI500 | AI Scale-up + CPO 光互連 | 大型 AI Cluster |
| Venice EPYC CPU | AI Host Node / Agent Sandbox / 一般伺服器 | Helios 整架方案 |
| EPYC CPU（一般） | 資料中心 | 廣泛伺服器 |
| Helios Rack | 整機架 AI 系統 | 對標 NVIDIA NVL72 |
| ROCm.AI | GPU 軟體生態 | AI 開發者 |
| OCI 200G MSA 共編 | scale-up 光互連標準 | Meta、Broadcom 陣營 |

## 券商觀點

### UBS 2026-09-29：機架功率與出貨模型

UBS 假設 Helios NVL72 約 235kW、MI500 MegaPod 256 GPU 約 1MW，並以多 die 與機架密度估 GW；均為 estimate／中、非正式功耗指引。第 7 頁 AMD 2027 約 700 萬顆的供應敘述與第 8–9 頁 2027／28 GPU 約 130／180 萬顆的模型口徑未一致，保留疑義，不選一組當確定出貨。

2027–2028 平台驗證同步 [[時程_2026-2028九月底AI材料與算力驗證]]。來源：[[報告_UBS_AI算力與資料中心電力供給_20260929]]（UBS，2026-09-29）。

### 廣發香港（GFHK）— Buy，TP US$640（2026-07-23）

- **評等**：Buy，TP US$640（45× 2027E EPS US$14.22）
- **AMD AI TAM**：2030 年 AI 加速器 TAM $1.4 兆（AMD 管理層），GFHK 估 2028 年 $1 兆
- **收入預估**：2026E $52.3B（+51% YoY）→ 2027E $82.2B（+57%）→ 2028E $113.3B（+38%）
- **EPS**：2026E $7.92 → 2027E $14.22 → 2028E $20.2

來源：[[報告_GFHK_AMD更新_20260701]]（GFHK，2026-07-23）

### 富邦投顧 — 買進，TP US$520（2026-07-27）

- **評等**：買進，TP US$520（AMD AI Day 後維持）
- **EPS**：FY26F $6.29 → FY27F $10.48
- 收盤價（基準）：US$522

來源：[[報告_AMD_AdvancingAIDay_20260727]]（富邦投顧，2026-07-27）

## 供應鏈位置

- **晶圓代工**：[[2330_台積電（市）]]（N2/N3 Instinct，CoWoS + SoIC；N2 Venice CPU）
- **先進封裝（OSAT）**：[[3711_日月光投控（市）]]（FOCoS-Bridge，Venice CPU 獨家）
- **記憶體**：[[MU.US(micron)]]、SK Hynix（HBM4）
- **光互連標準**：OCI MSA（與 [[META.US(meta)]]、[[AVGO.US(broadcom)]]）

## 相關公司

[[3189_景碩（市）]] 為載板供應鏈觀察公司；華南 2026-10-07 memo 提及 AMD 客戶占比，但分母及期間未明，保留需求關聯，不外推單一料號份額。來源：[[活動_華南投顧_景碩3189_20261007]]，信心中低。

| 公司 | 關係 | 說明 |
|------|------|------|
| [[META.US(meta)]] | OCI 共編夥伴 | 買方（CSP）角色 |
| [[AVGO.US(broadcom)]] | OCI 共編夥伴 | Helios Switch TH6 供應 |
| [[NVDA.US(nvidia)]] | 競爭對手 | NVLink 垂直整合 vs AMD 開放路線 |
| [[2330_台積電（市）]] | 晶圓代工 | Instinct N2/N3 + CoWoS + SoIC |
| [[3711_日月光投控（市）]] | 先進封裝 OSAT | Venice CPU FOCoS-Bridge 獨家 |
| [[MU.US(micron)]] | 上游 HBM | AI 加速器記憶體（HBM4） |
| [[3706_神達投控（市）]] | 系統整合夥伴 | 神達展示 MI355X 液冷與 MI350X 氣冷 AI 機櫃 |
| [[GOOGL.US(alphabet)]] | 主機 CPU 客戶 | Google TPU 8tx 以第五代 EPYC 為主機 CPU，提供機密運算推論（2026-11-10 官方，[[research_產業合作技術發表_2026-11-10_2]]） |
| [[AMKR.US(amkor)]] | 先進封裝 OSAT（二供洽談／簽約） | 2026-11-25 日月光專家會議指 AMD 已與 Amkor 簽產能合約規劃約 1 萬片／月，最快 2027 底–2028/1 開出 |
| [[6239_力成（市）]] | 先進封裝 OSAT（遊戲產品） | 2026-11-25 日月光專家會議指目前業務僅限遊戲產品，尚未能承接伺服器 CPU（與力成公司派展望並列見力成頁） |

## 2026-09-29 Agentic AI 研究更新

| 券商／日期 | 評等 | 目標價 | 評價基礎 | 來源／信心 |
|---|---|---:|---|---|
| BofA，2026-09-29 | Buy | US$720 | 30× CY2028E non-GAAP P/E（含 SBC） | [[報告_BofA_AgenticAI半導體市場_20260929]]，estimate／中 |

BofA 的 AI 加速器收入模型 CY2026／27／28／30 為 US$14.5bn／40.6bn／64.2bn／102.3bn；2030 伺服器 CPU 美元份額約 31%、顆數份額約 30%。CPU 高核心密度與 GPU 商業化是不同收入來源，不能用單一市占推算整家公司收入。 上述均為 BofA estimate／thesis、信心中；與既有不同報告日期、年度、SBC 及產品範圍並列。

跨模型與驗證框架：[[分析_AgenticAI需求到供電與材料獲利的驗證_20260929]]。

## 本批來源更新（2026-10-11 入庫）

### 2026-10-01 Aletheia：GPU 與 Agent CPU 雙引擎

供應與競爭關係：JPM 9-29 將 [[3653_健策（市）]] 列入 MI450 可拆式上蓋供應鏈；Aletheia 以 AMD 為 [[2454_聯發科（市）]]／Broadcom ASIC 方案的潛在替代競爭情境，未確認 TPU 合作或贏單。

Buy／TP US$700（原採 SOTP），26x 2027–28 平均 non-GAAP EPS；CY26／27／28 non-GAAP EPS US$7.86／19.71／34.62，GAAP 5.80／17.05／31.81，營收 US$51.450／118.112／191.354bn（estimate／中）。

2027 GPU 部署估逾 5GW、2028 10GW（原 4.5／7–8），AI 營收 56.2／98.25bn 是客戶需求全部兌現情境。CPU 2027 約 1,350 萬顆、US$40bn，2028 單位 +30%、收入 +70% 假設受到 N2 與 FOCoS-Bridge 供給限制；不等同供應已鎖定。

MI550 半配置 2H27、完整配置 1H28，16／32 GPU rack 約 100／200kW+、512-GPU pod，是研究版路線，不覆蓋原頁其他報告的 MI500／MI455 規格。Meta Muse 的每用戶 CPU、DRAM、eSSD 推算屬需求敏感度；AMD 參與 Google TPU 或與 Marvell 合作屬低信心 thesis，非設計贏單。時間軸與供給驗證同步 [[時程_2026-2028十月券商催化劑]]；細節 [[分析_2027加速器供電與ASIC價值移轉_20261001]]。

## 近期營運與研究更新

### 2026-12-06 Citi（台積電亞利桑那 Fab 5 動土）：EPYC 在地生產

- AMD 已於台積電亞利桑那完成第五代 EPYC 伺服器處理器導入與驗證，計畫以 2nm 在當地量產第六代 EPYC，未來高效能運算產品將採用亞利桑那 A14。來源：[[報告_Citi_台積電2330_20261206]]（Citi，2026-12-06；公司宣布 fact）。

### 2026-11-04 3Q26 財報延伸：FOMOSoc 財報解剖、MS 台灣硬體影響

- 股價：10-06 至 11-03 由 US$649.42 跌至 US$483.90（−25.5%），10-30 Intel 發出 PC 需求警訊當日 AMD 跌近 11%；財報後盤後反彈（FOMOSoc）。
- 3Q26：營收 US$134 億（YoY +45%），資料中心 YoY +97%，資料中心營業利益 US$29 億（YoY +168%，利潤率約 34%，去年約 25%）；自由現金流 YoY −64%；為綁定大客戶發出的認股權證帶來近 US$11 億業外損失。4Q26 營收指引 US$170 億（YoY +66%），毛利率由 56% 降至 55%；4Q AI 晶片營收首度超越伺服器 CPU；2027 年營收成長逾 80%。
- Helios：AMD 賣 Instinct GPU、EPYC、網路晶片與軟體，機殼、電源與整機由 HPE、Dell、Supermicro 等出貨收費；MI455X 3Q 大量出貨，Anthropic、Meta、Microsoft、OpenAI、Oracle 首批 Helios 已上線。HBM 成本與價格優惠壓抑毛利率。
- 作者推算（FOMOSoc，非公司揭露）：PC 與電競 3Q 營收 US$37 億、4Q 衰退逾 20%（至少少 US$7.4 億），資料中心 4Q 須季增約 US$43 億（約 +50%）；4Q 總毛利約 US$93.5 億（+US$18.7 億），假設 PC 毛利率 50%，新增資料中心營收邊際毛利率約 50%；4Q 營業利益由 US$39 億升至約 US$56 億。
- MS（台灣硬體）：AMD 稱 3Q 後段 PC sell-through 放緩（消費型為主），預估 CY27 PC 出貨雙位數下滑（MS 估約 −11%），AMD 將優於市場；CPU TAM 2030 年 US$2,200 億（CAGR 約 50%）；Venice 3Q 開始出貨、雲端 4Q 部署；已取得 2027 年所需晶圓、載板、先進封裝與記憶體，仍「需求大於供給」。IDC 3Q26 全球 PC 出貨 6,268.5 萬台（QoQ −9%、YoY −20%）。MS 看空 Acer、仁寶等低階消費 PC，看好嘉澤、緯穎、欣興、南電，間接受惠金像電、台光電、台燿、金居。

來源：[[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（信件版截斷）、[[報告_MorganStanley_AMD財報對台灣硬體影響_20261104]]。

### 2026-11-04 3Q26 財報：2027 營收成長逾 80%、伺服器 CPU 倍增、4Q26 資料中心 AI 超越 CPU（國泰 call memo／富邦）

- 3Q26 營收 US$13.4bn（YoY +45%、QoQ +16%），non-GAAP 毛利率 56%，營業利益 US$3.9bn，non-GAAP EPS US$2.09（GAAP US$1.46，含客戶認股權證 US$1.1bn 非現金費用）；資料中心 US$8.5bn（YoY +97%、QoQ +27%，占 64%），Client US$2.9bn、Gaming US$773mn（YoY -40%）、Embedded US$1.1bn（YoY +29%）（fact）。
- 4Q26 指引：營收約 US$17bn（±3%，YoY +66%、QoQ +27%），資料中心 QoQ 約 +50%，資料中心 AI 首度超越伺服器 CPU；Client 與 Gaming QoQ 減逾 20%；毛利率約 55%。
- 2027：整體營收成長逾 80%，伺服器 CPU 由逾 70% 上修為約倍增（主要來自出貨量與核心數），資料中心占營收逾 80%；已確保晶圓、載板、先進封裝、記憶體供給，需求仍高於供給；PC 市場以出貨年減雙位數規劃。
- 產品：Venice 3Q26 認列營收，OEM／ODM 逾 240 個平台（較 Turin 多 20%）；Helion 全 CPU 機櫃最多 144 顆 Venice、近 7.4 萬執行緒，已貢獻 OCP；MI450（MI455X）系列量產出貨，Anthropic、Meta、Microsoft、OpenAI、Oracle 已上線首批 Helios；HPE、Dell、Lenovo、Supermicro 4Q26 開始出貨；MI500／MI600 與前沿實驗室共同設計、客戶規劃數 GW 部署。OpenAI 以 Turin 作為首個客製加速器平台主機 CPU。
- 併購：低延遲推論晶片團隊（富邦寫 Taalas）與李飛飛 World Labs，預計年底前完成。伺服器 TAM 未來三到四年 CAGR 約 50%，伺服器 CPU TAM 2030 年約 US$220bn。
- 來源：[[活動_AMD_國泰CallMemo_20261104]]、[[報告_富邦_AMD財報CallMemo_20261104]]。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2027Q1（風險窗口） | Helios 爬坡可能非常有限、ODM 問題或致延後 | 放量驗證 | ⭐⭐⭐ | estimate／rumor／低；[[時程_2026-2029功率調價與AI平台驗證]] |
| 2027 底–2028/1 | 洽談／簽約 [[AMKR.US(amkor)]] 規劃約 1 萬片／月先進封裝產能最快開出窗口 | 供給擴充 | ⭐⭐⭐ | [[活動_日月光投控3711_專家會議_20261125]]（estimate／中）；受限 13–15 個月設備交期 |
| 2028–2029 | MI600 系列 GPU 可能導入 CPO 光引擎，封裝尺寸擴至 120×170mm～150×240mm | 規格升級 | ⭐⭐⭐ | [[活動_日月光投控3711_專家會議_20261125]]（estimate／中）；[[時程_2026記憶體與AI催化劑]] |

## 產業筆記補充（2026-11-14 收錄；原日期未提供）

[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（使用者彙整，機構未具名；原日期未知，未外部查證）估 Helios Rack 2027Q1 產量爬坡非常有限，可能因 ODM 生產問題進一步延後（estimate／rumor，低）。未具名 ODM、受影響數量與延後長度，不歸因特定系統廠。

> [!warning] Helios 交付階段與來源差異
> [[活動_AMD_國泰CallMemo_20261104]]（2026-11-04）稱 MI450 3Q26 量產、首批 Helios 已上線、4Q26 部署將增加；新筆記日期不明、偏向 1Q27 產量風險，可能涉及首批與大規模爬坡差異。原記錄保留，不改寫成 Helios 尚未出貨或 AMD 已正式下修。

完整口徑與反證：[[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]；術語母頁：[[技術_AI推論與ASIC平台]]。

## 2026-11-18 凱基：伺服器 CPU 需求暴增，AMD 2027 市占首度超越 Intel

- Agentic AI 使 CPU 在工作負載占比達 40–50%；凱基估 2026／2027 年全球伺服器 CPU 出貨 YoY +41%／+34%，高於整體伺服器 +21.5%／+24.5%；單台 CPU 搭載數由 2024 年 1.55 顆升至 2027 年 2.47 顆，Agentic AI 伺服器 GPU:CPU 由 4:1 降至 2:1，部分達 1:1；AI 用途 CPU 占比由 2024 年 4.3% 升至 2027 年 28.1%（estimate）。
- AMD 2027 年 CPU 出貨估 YoY 逾 55%，成長居主要供應商之冠，市占首度超越 Intel；市占（Intel／AMD／ARM／NVIDIA）2027F 約 33%／35%／19%／13%。Venice 與 NVIDIA Vera 皆採 CoWoS，[[3711_日月光投控（市）]] 為主要受惠者。
- 來源：[[報告_凱基_伺服器CPU出貨展望_20261118]]。

## 2026-11-25 日月光專家會議側寫：2028 封裝需求暴衝、供應鏈分工與 CPU／GPU 路線差異

來源：[[活動_日月光投控3711_專家會議_20261125]]（OSAT 專家視角，2026-11-25；estimate／信心中）。

- **2028 年需求預測**：在 Agent AI 爆發驅動下（AMD 目標在資料中心伺服器 CPU 需求超越 [[INTC.US(intel)]] 與 [[NVDA.US(nvidia)]]），AMD 最新預測 2028 年月均先進封裝需求達**近 10 萬片／月**、峰值達 **12–15 萬片／月**，遠超 [[3711_日月光投控（市）]] 2028 底 4 萬片／月可見供給，主要受限於設備交期與建廠速度（且因 [[6640_均華精密（市）]] Die Bonder 交期延遲，部分 CPU 於 1Q 出貨恐出現缺口）。
- **封裝與測試供應鏈分工**：
  - **伺服器 CPU 全製程**：[[2330_台積電（市）]] 2nm 晶圓出廠 → 日月光處理 Bumping／Wafer Sort、Interposer 製作約 2 層 RDL、CoW 貼裝、加做 **BSM（Backside Metal）**、進入 FC-BGA／LGA on-substrate → **通富微電（檳城廠）**完成 Burn-in、FT 至 SLT 最終測試。
  - **MI450 系列 GPU**：封裝尺寸約 **100×120mm**；CoW 前段全由台積電自製（不外包），日月光僅承接 on-substrate，後段測試交由通富微電。
  - **二供擴展**：AMD 已與 [[AMKR.US(amkor)]] 簽訂產能合約規劃約 **1 萬片／月**，但受限 13–15 個月設備交期與 RDL 經驗，最快 2027 底至 2028 年 1 月才可能實現；[[6239_力成（市）]] 現階段則僅限遊戲產品（尚未能做伺服器 CPU）。
- **未來三年 CPU vs GPU 封裝分流**：
  - **CPU**：未來三年預計**不採用 Hybrid Bonding／SoIC**、亦不整合 HBM，維持傳統 CoWoS 或 FOPLP 路線。
  - **GPU（MI 系列）**：路線更為激進，預計 2–3 年內 **MI600** 系列可能導入 **CPO 光引擎（OE）**，且封裝基板尺寸由 MI450 的 100×120mm 大幅擴大至 **120×170mm**，甚至達 **150×240mm** 級別（研發中）。

> [!warning] 資訊衝突：2028 封裝需求口徑與 CPO 導入世代
> - **2028 需求規模**：[[活動_日月光投控3711_專家會議_20261125]] 引述 AMD 客戶端需求預測月均近 10 萬片（年化 ~120 萬片）、峰值 12–15 萬片／月；顯著高於 JPM（2026-07-09）2028E 54 萬片／年與 2026-05 專家會的 5 萬片／月。前者為客戶端需求願景，實際出貨受限於 OSAT／設備供給。
> - **CPO 導入世代**：本專家會議稱 MI600（2–3 年內）導入 CPO OE；本頁既有 GFHK／富邦（2026-07）則於 MI500（2027 商用）即提及 Copper + Optical Interconnect。兩者可能反映光互連由機櫃／模組延伸至封裝級 CPO OE 的世代差異，並列保留。

### 2026-11-27 Azure 專家：Microsoft 加速卡份額約 4%

- 匿名 Azure 專家稱，在 [[MSFT.US(microsoft)]] FY27 約 US$2,300 億 capex 的 AI 加速卡採購中（係數 0.35–0.37），AMD 份額長期穩定在約 4%。成因是 AMD 以 AI PC 端側晶片的優勢，在年度框架協議中要求 Microsoft 一併採購資料中心 GPU。若 NVIDIA 出現更大變數，AMD 份額可能增加零點幾個百分點，但不超過 1 個百分點（低至中，未外部查證）。來源 [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]。

## 來源

- [[活動_華擎3515_法說彙整_20261217]]（2026-12-17）
- [[報告_MorganStanley_Anthropic首次覆蓋_20261214]]（Morgan Stanley，2026-12-14；Anthropic 對 AMD 算力採購 CY2027 逾 US$20bn、無固定金額承諾，AMD GPU 為 Anthropic 四種可調度晶片之一，estimate／中）
- [[報告_GF_CPO加速與個股影響_20260929]]（GF Securities (HK)，2026-09-29；AMD 6.4T NPO OE 2027E／2028E 為 0.5M／1.7M 個，estimate／中）
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（Azure 調研（三），Notion 日期 2026-11-27；Microsoft 加速卡份額約 4%、框架協議成因，匿名專家／低至中）
- [[活動_日月光投控3711_專家會議_20261125]]（日月光專家會議，2026-11-25；2028 封裝需求預測、CPU／MI450 供應鏈分工、Amkor 1 萬片合約、MI600 CPO 與 150×240mm 封裝趨勢）
- [[報告_凱基_伺服器CPU出貨展望_20261118]]（凱基投顧，2026-11-18；伺服器 CPU 出貨與市占預估）

- [[memo_Anthropic_IPO路演中文逐字稿與PM摘要_日期待確認]]（路演日期不詳，2026-11-18 收錄）— 第九節 AMD GPU 移植案例，Anthropic 管理層自報，信心中。

- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]] — 使用者提供，原日期未提供，2026-11-14 收錄。

- [[報告_台新_Nvidia領導層變化對科技供應鏈影響_20261112]] — 台新，2026-11-12：輝達領導層事件下 AMD Instinct／Helios 為最直接替代方案，11/11 AMD 漲 7.32%。

- [[活動_廣達2382_元大CallMemo_20261111]] — 廣達 3Q26 法說：AMD 平台 2026 年已開始出貨、2027 年延續，占 GPU Server 比重低於 NVIDIA。

- [[memo_M報_350_Intel財報與AgenticAI_CPU需求_20261106]] — M報 #350，2026-11-06；作者認為伺服器 CPU 缺貨下 AMD 同樣受產能限制，採購方對 Intel x86 相容性信心較高（作者觀點）。
- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]] — FOMO研究院 KP 電子報，2026-11-04；信件版截斷
- [[報告_MorganStanley_AMD財報對台灣硬體影響_20261104]] — Morgan Stanley，2026-11-04
- [[活動_AMD_國泰CallMemo_20261104]] — 國泰證期，2026-11-04 財報 call memo。
- [[報告_富邦_AMD財報CallMemo_20261104]] — 富邦證券，2026-11-04 財報會議紀要。
- [[research_產業合作技術發表_2026-10-24]] — Vultr Business Wire India 新聞稿，2026-10-21；清奈 20 MW MI355X 叢集、2027 MI455X／Helios 擴充。
- [[報告_JPM_健策可拆式上蓋_20260929]] — JPM，2026-09-29；MI450 上蓋內容值與量產估計（中）。
- [[報告_Aletheia_2027AI加速器關鍵變化_20261001]] — Aletheia Capital，2026-10-01；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[報告_UBS_AI算力與資料中心電力供給_20260929]] — UBS，2026-09-29；Helios／MI500 功率與模型口徑疑義
- [[報告_BofA_AgenticAI半導體市場_20260929]] — BofA，2026-09-29；Agentic AI 產業模型、個股估值與風險

- [[報告_Daiwa_景碩_20261006]]（Daiwa，2026-10-06）：Daiwa 估 [[3189_景碩（市）]] 在 AMD Venice 取得 teens% 載板份額、4Q26 起逐步放量；屬券商估計。
- [[報告_GFHK_AMD更新_20260701]]（廣發香港，AMD Advancing AI Takeaways，2026-07-23）
- [[報告_AMD_AdvancingAIDay_20260727]]（富邦投顧，AMD AI Day 報告，2026-07-27）
- [[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]（SemiAnalysis，"Can AMD break the CUDA Moat?"，2026-07-24）
- [[報告_JPM_台積電CoWoS先進封裝_20260709]]（J.P. Morgan，TSMC CoWoS，Venice 需求，2026-07-09）
- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（OCI 200G MSA，2026-06-29）
- [[報告_中信_AMD_OpenAI合作_20251006]]（中信投顧，2025-10-06）

- [[20260709_0823_260708_ms_AI-supply-chain]]（2026-07-08）
- [[260521_2360致茂_aletheia_ATE]]（2026-05-21）
- [[GFHK - AMD  2Q26 review]]（2026-08-02）
- [[GFHK - AMD  update(1)]]（2026-07-24）
- [[GFHK - ASE 2Q26 review]]（2026-07-30）
- [[memo_AI半導體_top_picks_UMC_ABF_MLCC_ASIC_20260601]]（2026-06-01）
- [[memo_AI半導體_top_picks_UMC_Kaori_ABF_Yageo_Delta_20260615]]（2026-06-15）
- [[memo_AI半導體_top_picks_update_UMC_Kaori_ABF_20260615v2]]（2026-06-15）
- [[memo_AMD爆发_光模块需求超预期_acecamptech_20260519]]（2026-05-19）
- [[memo_CPU半導體_Aletheia研究_20260402]]（2026-04-02）
- [[memo_日月光_CoWoS_CPO_專家會議_20260520]]（2026-05-20）
- [[memo_永豐_Jeff分享會_AI半導體記憶體代工ASIC_20260630]]（2026-06-30）
- [[事件分析_AMD Advancing AI Day_20260727]]（2026-07-27）
- [[凱基-電子硬體產業-20260616]]（2026-06-16）
- [[報告_Broadcom_Bailly_51.2T_CPO_20240314]]（2024-03-14）
- [[報告_CTBC_AMD_20260805]]（2026-08-05）
- [[報告_GoldmanSachs_神達_20260718]]（2026-07-18）
- [[報告_MS_CoWoS分配NVDA_Google_TSMC_20260623]]（2026-06-23）
- [[報告_UBS_力成_20260728]]（2026-07-28）
- [[報告_UBS_日月光投控3711_20260701]]（2026-07-01）
- [[報告_UBS_緯穎_20260717]]（2026-07-17）
- [[報告_富邦_2027年半導體展望_20260728]]（2026-07-28）
- [[報告_廣發香港_日月光3711_20260701]]（2026-07-01）
- [[報告_摩根士丹利_鴻勁精密2Q26財報_20260730]]（2026-07-30）
- [[報告_美林_健策MCL時程更新_20260728]]（2026-07-28）
- [[報告_美林_鴻勁精密2Q26營收_20260729]]（2026-07-29）
- [[報告_高盛_神達AI擴產_20260718]]（2026-07-18）

- [[報告_JPM_HBM市場更新_20260922]]（2026-09-22）
- [[報告_MS_ATS_Marvell_ABF載板合作_20260923]]（2026-09-23）
- [[報告_UBS_ASIC_CPU驅動CoWoS擴產_20260922]]（2026-09-22）

- [[報告_統一_英特爾Arm與MetaMuse新聞評析_20260922]]（統一投顧，2026-09-22；Meta Muse 與 CPU／GPU 需求評析）

- [[報告_UBS_緯穎_20260918]]（2026-09-18）

- [[活動_華南投顧_景碩3189_20261007]]（2026-10-07）

- [[261019_citi_wiwynn]]（2026-10-19）
- [[261019_ms_OCP-MGX]]（2026-10-19）

- [[報告_群益上海_玻璃材料_20261020]]（2026-10-20）

- [[報告_富邦_2027-2028半導體展望CoWoS模型_20261022]]（富邦投顧 2026-10-22 CoWoS 模型：MI450X 2027／2028 年 100.8 萬／92.2 萬顆、MI500X 45.9 萬／184.1 萬顆；Venice CPU 為日月光 FoCoS 全方位服務三大產品之一（estimate，中））
- [[報告_GFHK_AMD3Q26預覽_20261027]] — GFHK 3Q26 預覽，2026-10-27（Buy，TP US$720）

- [[memo_大叔美股筆記_AnthropicS1七大重點_20261027]]（2026-10-27）

- [[research_EBO技術細節_2026-10-28]]（網路彙整，擷取 2026-10-28）：2026-05 EBO 擴束光學連接器 MSA 創始成員，見 [[技術_EBO擴束連接器]]

- [[報告_Daiwa_景碩3189_20261030]]（2026-10-30）

- [[報告_MorganStanley_美國CSP3Q26財報與台灣硬體供應鏈_20261102]]（2026-11-02）

- [[報告_富邦_SupermicroSMCI財報CallMemo_20261104]]（2026-11-04）

- [[報告_富邦_ArmARM財報CallMemo_20261105]]（2026-11-05）

- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]（2026-11-05）
- [[報告_MorganStanley_ABF載板ATS財報影響_20261105]]（2026-11-05）
- [[報告_MorganStanley_南電8046_20261105]]（2026-11-05）
- [[報告_中信_欣興3037_20261106]]（2026-11-06）

- [[活動_勤誠8210_國泰CallMemo_20261106]]（2026-11-06；[[8210_勤誠（市）]] 法說：持續參與 NVIDIA、AMD、CSP ASIC 三大平台）

- [[報告_Citi_緯穎6669_20261108]]（2026-11-08）
- [[報告_MorganStanley_緯穎6669_20261108]]（2026-11-08）
- [[報告_中信_勤誠8210_20261109]]（2026-11-09）

- [[報告_中信_定穎投控3715_20261110]]（2026-11-10）

- [[報告_UBS_祥碩5269_20261110]]（2026-11-10）
- [[報告_UBS_英業達2356_20261110]]（2026-11-10）
- [[報告_UBS_萬潤6187_20261110]]（2026-11-10）
- [[報告_中信_英業達2356_20261111]]（2026-11-11）
- [[活動_奇鋐3017_法說彙整_20261110]]（2026-11-10）

- [[報告_Daiwa_廣達2382_20261111]]（2026-11-11）
- [[報告_MorganStanley_祥碩5269_20261111]]（2026-11-11）
- [[活動_廣達2382_法說彙整_20261111]]（2026-11-11）

- [[memo_Notion_AceCamp_Agent_CPU與GPU配比需求_70568172_20261019]]（2026-10-19）
- [[memo_Notion_AceCamp_CPU_GPU供需與CSP自研_70560703_20260413]]（2026-04-13）
- [[memo_Notion_AceCamp_CPU價格與有效需求缺口_70562270_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_CPU產出價格與架構比較_70562271_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_CPU高核數價格與渠道_70560702_20260412]]（2026-04-12）
- [[memo_Notion_AceCamp_MI455X_Rubin驗證與交付_70562090_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_伺服器CPU配比與提價_70561025_日期待確認]]（原日期未標）

- [[報告_中信_AnthropicIPO評析_20261120]]（2026-11-20）

- [[報告_元大_雙鴻3324_20261119]]（2026-11-19）

- [[報告_MorganStanley_嘉澤3533_20261124]]（2026-11-24）
- [[報告_中信_廣達2382_20261125]]（2026-11-25）

- [[報告_Citi_台光電2383_20261125]]（2026-11-25）

- [[活動_景碩3189_富邦CallMemo_20261127]]（2026-11-27）

- [[報告_WilliamBlair_Anthropic首次覆蓋_20261119]]（2026-11-19）

- [[活動_CredoCRDO_國泰CallMemo_20261202]]（2026-12-02）

- [[報告_MorganStanley_貿聯3665_20261202]]（2026-12-02）

- [[活動_威強電3022_國泰CallMemo_20261202]]（2026-12-02）

- [[活動_力成6239_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_景碩3189_國泰CallMemo_20261203]]（2026-12-03）

- [[活動_健策3653_法人座談_20261207]]（2026-12-07）

- [[報告_Citi_台積電2330_20261206]]（2026-12-06）

- [[報告_凱基_聯發科2454_20261207]]（2026-12-07）

- [[報告_GoldmanSachs_神達3706_20261207]]（2026-12-07）

- [[報告_宏遠_鑫聯大投控3709_20261209]]（2026-12-09）

- [[報告_Citi_萬潤6187_20261210]]（2026-12-10）

## 相關頁面

- [[3709_鑫聯大投控（櫃）]]
- [[分析_Agent_CPU需求與Rubin成本口徑交叉檢查_20261028]]
- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[4062.JP(ibiden)]]
- [[2454_聯發科（市）]]
- [[技術_AI推論與ASIC平台]]
- [[2383_台光電（市）]]
- [[3037_欣興（市）]]
- [[6274_台燿（市）]]

- [[3515_華擎（市）]]
- [[7711_永擎（市）]]
- [[DELL.US(dell)]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[技術_ABF載板]]
- [[6239_力成（市）]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_2026Q3半導體供需與AI伺服器供應鏈]]
- [[AMKR.US(amkor)]]
- [[時程_2026記憶體與AI催化劑]]
- [[3189_景碩（市）]]

- [[2059_川湖（市）]]
- [[3017_奇鋐（市）]]
- [[3231_緯創（市）]]
- [[3533_嘉澤（市）]]
- [[3653_健策（市）]]
- [[6669_緯穎（市）]]
- [[7769_鴻勁精密（市）]]
- [[2360_致茂（市）]]
- [[2449_京元電子（市）]]
- [[COHR.US(coherent)]]
- [[供應鏈_半導體測試設備]]
- [[分析_先進封裝與RDL]]
- [[分析_日月光深度報告]]
- [[3711_日月光投控（市）]]
- [[2330_台積電（市）]]
- [[技術_CoWoS與先進封裝]]
- [[技術_CPO]]
- [[技術_OCI]]
- [[技術_光互連]]
- [[供應鏈_先進封裝載板]]
- [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]
- [[技術_FOPLP]]
- [[技術_混合鍵合]]
- [[供應鏈_CPO]]
- [[6640_均華精密（市）]]

## 廣發香港 2026-07-24 更新

- AMD 將 2030 年 AI accelerator TAM 上修至 US$1.4tn、server CPU TAM 超過 US$220bn；這是公司展望，非已實現市場規模。
- MI455X、MI500、Helios rack 與 ROCm 是縮小與 NVIDIA 差距的產品路線；報告估 2027 年約 30 萬 CoWoS builds，屬券商 estimate。
- 廣發香港維持 Buy、目標價 US$640；主要風險為 AI 需求放緩、產品延遲與同業競爭。

來源：[[GFHK - AMD  update(1)]]（廣發香港，2026-07-24）。

## CTBC 2026-08-05 更新

- 2Q26 營收 US$115.36 億、資料中心營收 US$67 億，Non-GAAP EPS US$1.66；3Q26 營收指引中位數 US$130 億，均為公司財報／指引。
- Helios 預計 3Q26 小量出貨、4Q26 至 2027 年放量；客戶部署規模與產品量產節奏仍待後續揭露驗證。
- CTBC 以 2027E EPS US$15.33、37 倍 PER 給予目標價 US$567、評等 Overweight，屬券商 estimate。

來源：[[報告_CTBC_AMD_20260805]]（中國信託，2026-08-05）。

## 富邦 AMD Advancing AI Day 2026-07-27 更新

- AMD 發表 Helios rack：18 個 compute tray、6 個 switch tray；MI455、Venice CPU、Pensando DPU 與 800G Volcano NIC 組成 scale-up／scale-out 平台。
- MI500 將導入 HBM4E、擴大 scale-up domain 與銅／光互連；MI600 預計 2028 年推出，均屬公司 roadmap，非已實現出貨。
- ROCm 升級為 ROCm.AI，並以 Hybrid AI Computing、Kria robotics 平台延伸至企業、邊緣與機器人；Helios 的客戶部署與量產節奏仍待驗證。

來源：[[事件分析_AMD Advancing AI Day_20260727]]（富邦證券，2026-07-27；公司展望／券商整理）。

### 2026-09-22 Meta Muse／CPU 需求新聞評析

- 統一投顧認為 AMD 同時具備 Meta 既有 Instinct GPU 供應鏈與 EPYC CPU 受惠位置，AI 代理背景運算增加時，可能同時受益於模型推論與通用運算；此為券商推論。
- 報告轉述 Meta 為 AMD 第二大客戶、雙方有最高 6GW Instinct 部署協議；客戶占比與部署規模應以公司公告／法說交叉驗證，不視為本次新增訂單。

來源：[[報告_統一_英特爾Arm與MetaMuse新聞評析_20260922]]（統一投顧，2026-09-22）。

## 2026-10-19 OCP 2026 Helios 觀察與 ODM 估計

- MS：[[6669_緯穎（市）]]、Meta 與 AMD 在 OCP 展出 Helios 機櫃，與去年相比僅把 dummy tray 換成實際 compute tray；機櫃估 1Q27 ramp。試產觀察：MI455 Helios EAM PCB 供應商之一為深南電路，compute tray 快接頭為 [[6805_富世達（市）]]（MQD02）與 Parker（UQD04）；Helios switch tray 由 HPE 展出，另一供應商估為 Celestica（channel_check／中）。
- Citi：估緯穎 2027 年 Helios 約 5k racks，4Q26 起小幅 ramp（estimate）。

來源：[[261019_ms_OCP-MGX]]（Morgan Stanley，2026-10-19）；[[261019_citi_wiwynn]]（Citi，2026-10-19）。

- [[6213_聯茂（市）]]（一般伺服器 CPU 平台 CCL 供應鏈觀察；2027 年初換代）
