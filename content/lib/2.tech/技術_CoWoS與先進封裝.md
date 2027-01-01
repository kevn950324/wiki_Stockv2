---
title: "技術_CoWoS與先進封裝"
tags:
  - 技術/先進封裝
  - 技術/CoWoS
  - 技術/HBM
  - 產業/半導體
  - 環節/封測
maturity: developing
aliases:
  - CoWoS
  - Chip-on-Wafer-on-Substrate
  - 2.5D封裝
  - 先進封裝
  - CoWoS-S
  - CoWoS-R
  - CoWoS-L
  - CoWoS-L TSV
  - LSI TSV
  - TSV
  - Through-Silicon Via
  - 矽穿孔
  - TIV
  - Through-Insulator Via
  - 穿絕緣體通孔
  - TSV深寬比
  - SoIC
  - CoPoS
  - HBM4
  - Super Carrier
  - 超大中介層
  - 玻璃中介層
  - 直接液冷封裝
  - Direct-to-Silicon Liquid Cooling
  - FOCoS
  - FOCoS-CL
  - FOCoS-Bridge
  - sFOCoS
  - FOBGA
  - 2.3D
  - EMIB
  - FO-EB
  - Silicon Bridge
  - 矽橋
  - Adaptive Patterning
  - M-Series
  - aLSI
  - Active LSI
  - Active Local Silicon Interconnect
  - 主動式矽橋
  - TBM
  - Temporary Bonding Material
  - TBDB
  - Temporary Bonding and Debonding
  - RL
  - Laser Release Layer
  - 鐳射離型層
  - "Humufish EMIB-T"
  - "Triggerfish EMIB-T"
  - "Merope SoIC"
  - "Icefish SoIC"
  - GLink3D
  - GLink-3D
  - GLink 2.5D
  - UCIe-3D
  - Advanced Packaging Technology
  - APT
  - BSM
  - Backside Metal
  - Backside Metallization
  - Metal TIM
  - Die Bonder
  - TCB
  - Thermal Compression Bonding
  - On-Substrate
  - Active Alignment
updated: 2027-01-01
---

# 技術_CoWoS與先進封裝

## 圖解（補充：JPM 客戶需求分配）

![[報告_JPM_台積電擴產與財測_20260930_p010.png]]

圖說：JPM p10：CoWoS 類年底月產能與需求口徑。
![[報告_Aletheia_2027AI加速器關鍵變化_20261001_p010.png]]

圖說：Aletheia p10：TPU 多晶粒配置與 EMIB-T／SoIC 路線，屬研究版本。

![[報告_JPM_台積電CoWoS先進封裝_20260709_002.png]]
*圖（J.P. Morgan，2026-07-09）：CoWoS 全球客戶需求堆疊圖（2023-2027E，千片/年）——NVIDIA 為絕對主力；AMD 2027E 大幅爬升；Broadcom（含 Google TPU）、Marvell + AWS、MediaTek 亦顯著成長。2027E 合計約 238 萬片/年。*

![[報告_JPM_台積電CoWoS先進封裝_20260709_003.png]]
*圖（J.P. Morgan，2026-07-09）：TSMC + Non-TSMC CoWoS 季度月產能爬坡（1Q24-4Q28E，kwfpm）——TSMC 自有產能由 1Q24 1.6K 爬升至 4Q28E 225K；OSAT 外包產能（Non-TSMC）至 4Q28E 達 85K；合計 4Q28E 310K wfpm。*

## 定義

CoWoS（Chip-on-Wafer-on-Substrate）是 TSMC 的旗艦 2.5D 先進封裝平台，透過矽中介層（Interposer）把 GPU/ASIC die 與 HBM 堆疊並排互連，繞過傳統有機基板的帶寬瓶頸。AI 晶片的 CoWoS 中介層已從早期 <1,000 mm² 擴大至 Rubin 世代的 **>3,300 mm²**（4× reticle 拼接），HBM 堆疊從 8-Hi 邁向 12-Hi → 16-Hi（HBM4）。

封裝已成為 AI 晶片的**實質供給瓶頸**與效能槓桿：CoWoS 產能分配、HBM 供給、OSAT 角色重組是三條可量化主線。

## 圖解

![[AI硬體架構研究資源總覽_2025-2026_006.png]]
*圖（研究導引，2026-07，自繪概念圖）：CoWoS-L＋SoIC 封裝剖面概念示意。中介層 >3,300 mm²（多光罩「Super Carrier」）；HBM4 堆疊數 8→12→16；SoIC/Hybrid Bonding 普及；趨勢向 CoPoS（面板級）與光引擎（COUPE/CPO）整合。*

## CoWoS 各變體

| 變體 | 中介層類型 | 特點 | 主要應用 |
|------|-----------|------|---------|
| CoWoS-S | 矽（Silicon Interposer） | 最成熟，高密度 TSV 互連；最大 3.3× reticle | A100、H100、H200 世代；AMD MI300（2025延至 CoWoS-L）|
| CoWoS-R | RDL（Redistribution Layer） | 低成本替代（降 20-30% vs S）；無矽橋；100% 外包 OSAT | NVIDIA Vera CPU（2025 Q4 小量）；Qualcomm、Xilinx chiplet |
| CoWoS-L | 局部矽橋（Silicon Bridge + RDL）| 可達 4× reticle → 目標 9×；B200 只需 10 個 silicon bridge（1,000 mm² vs 4,900 mm² for S）| GB300、Rubin Ultra；Google TPU 主力 |

### CoWoS-L 的 TSV、TIV 與深寬比

CoWoS-L 不是「完全無 TSV」。TSMC ECTC 2023 論文顯示，其 LSI-1 與 LSI-2 局部矽基互連晶片均保留 TSV 與 M1 結構；但重組中介層（Reconstituted Interposer, RI）的大範圍垂直訊號與供電路徑，主要由穿過模封絕緣材料的 TIV（Through-Insulator Via）承擔。因此，討論「CoWoS-L TSV 深寬比」時，應限定為 **LSI 矽晶片內的 TSV**，不可直接套用到 TIV，也不是 HBM 堆疊內的 TSV。

| 參數 | 目前可用口徑 | 判讀與信心 |
|------|--------------|------------|
| LSI TSV 孔徑 | 約 **3–5 µm** | [[memo_日月光_CoWoS_CPO_專家會議_20260520]] 對 CoWoS 應用的專家口徑；非 TSMC 公開量產規格，信心：中 |
| TSV 深寬比（深度／孔徑） | 約 **10:1–20:1**；建模中心值可取 **15:1** | 原始紀錄寫作「1:10 或 1:20」，本頁依業界常用的深度／孔徑順序標準化；estimate，信心：中 |
| 對應幾何深度 | 約 **30–100 µm** | 由 3–5 µm 孔徑與 10:1–20:1 的兩端值換算，只用於尺度合理性檢查，inference，信心：中低 |
| TSMC 公開量產深寬比 | **未揭露** | TSMC 官方頁面與 ECTC 2023 論文確認 LSI TSV／RI TIV 結構，但未提供量產版 TSV 孔深與孔徑組合 |

> [!note] 使用建議
> 供應鏈或設備模型可先用 **15:1** 作基準，並用 **10:1–20:1** 做敏感度區間；若要估算單一產品的蝕刻時間、ALD 覆蓋或填銅 throughput，仍需客戶 recipe 或橫截面量測值。

### CoWoS-S vs CoWoS-L 成本比較

以 B200 為例：
- **CoWoS-S**：整塊矽中介層 ~70mm × 70mm（面積 4,900 mm²），一片 12" 晶圓僅產出 ~14 個 interposer（65nm 工藝）
- **CoWoS-L**：使用 10 個 10mm × 10mm silicon bridge，總矽面積僅 1,000 mm²，成本大幅降低

**CoWoS-S 仍存在的原因**：技術路線鎖定難切換（AMD 2025 年仍有 20% 留 S，為舊產品延續）；L 設計難度高、協同設計要求更高。

### CoWoS-R 外包現況（2025 年底起）

台積電自 2025 年底起**不再承接 CoWoS-R**（L 的 RDL interposer 產能擠佔 R 的產能），100% 外包 OSAT：

| 時間 | 外包格局 |
|------|---------|
| 2025 Q4 | 全部由 Amkor 承接 |
| 2026 全年 | Amkor **70%** / ASE（矽品）**30%** |

- CoWoS-R 2026 年總需求量：**80–100K 片**
- NVIDIA Vera CPU 為 CoWoS-R 主要用戶（2026 全年需求約佔總量 15%）

### CoWoS-L 量產時程延期（2026-05 更新）

> ⚠️ CoWoS-L 大量量產時程從原計畫 2028 年延至 **2029-2030 年**
> - 延期原因：Google TPU 訂單暴增（年初 ~80 萬顆 → 約 300 萬顆，增幅近 4×）
> - 台積電原規劃用於 CoWoS-L 的兩座工廠被緊急徵用擴充 CoWoS 產能應對 Google TPU 需求

來源：[[memo_日月光_CoWoS_CPO_專家會議_20260520]]

## HBM 技術路線

| 規格 | 介面寬度 | 堆疊數 | 頻寬/顆 | 主要應用 | 認證狀態 |
|------|--------|--------|--------|---------|---------|
| HBM3 | 1,024-bit | 12-Hi | ~1.2 TB/s | H200 | 量產 |
| HBM3e | 1,024-bit | 12-Hi | ~1.6 TB/s | GB300 | 量產 |
| HBM4 | **2,048-bit** | 12-Hi→16-Hi | ~4 TB/s+ | Rubin | SK Hynix、Samsung、Micron 三廠均於 2026-06 完成 Rubin 認證 |

**HBM4 關鍵變化**：2,048-bit 介面（倍增）＋客製化 Base Die（記憶體廠與晶圓代工分工重組）——Base Die 由 TSMC 或三星先進製程製造，是「記憶體廠 × 邏輯廠協作」模式的轉型。

## 直接液冷封裝（Direct-to-Silicon Liquid Cooling）

**TSMC ECTC 2025 論文**（CoWoS 平台上的晶背直接液冷）是近一年封裝領域指標論文：

- 在約 **3,300 mm²** 矽中介層上整合晶背直接液冷
- 量測熱阻 **0.055°C/W**，支撐 **>2.6 kW TDP**
- 直接回應 Rubin Ultra 級（單封裝估 ~3.6 kW）的「熱牆」問題
- 把散熱從「封裝後外掛」整合進封裝本身

> [!info] 散熱壓力：kW 級 GPU 封裝
> Rubin 世代單 GPU 封裝 TDP 已逼近或超過 3 kW，傳統外部 CDU 冷卻路徑過長、熱阻過高。直接液冷封裝是突破熱牆的必要路線，預期 Rubin Ultra 世代起進入量產討論。

## Rubin 世代封裝組合

| 元素 | 規格 | 重要性 |
|------|------|-------|
| 中介層平台 | CoWoS-L（局部矽橋） | 支撐 >3,300 mm² 超大尺寸 |
| 3D 堆疊 | SoIC（混合鍵合，見 [[技術_混合鍵合]]） | 把 GPU 計算 chiplet 3D 整合 |
| HBM | HBM4（三廠 2026-06 完成 Rubin 認證）| 2,048-bit 頻寬翻倍 |
| 散熱 | 直接液冷封裝（Direct-to-Silicon Cooling）| >2.6 kW TDP 能力 |
| 光互連 | COUPE 光引擎整合入封裝（CPO）| 見 [[技術_CPO]] |

## 前瞻封裝技術

| 技術 | 概念 | 預期時程 |
|------|------|---------|
| **Super Carrier（超大中介層）** | 多光罩拼接突破單一 reticle 面積限制（>3,300 mm²）| Rubin 世代已啟用 |
| **Active LSI（aLSI，主動式矽橋）** | CoWoS-L 中介層的矽橋從被動（純走線+電容）升級為主動（含低功耗再生器電路）；Bridge 承擔訊號完整性後，頂層 Die 的 PHY 可縮小，釋出計算與記憶體岸線 | TSMC ISSCC 2026 發表；首批量產搭載：[[AMD.US(amd)]] MI455X（Helios）2026 H2 |
| **CoPoS（面板級封裝）** | 把 CoWoS 製程移植到大型面板（Glass Panel Processing），降低每顆成本 | 2027-2029 開始量產評估 |
| **玻璃基板** | 矽 → 玻璃中介層，降翹曲、提高密度（見 [[技術_玻璃基板]]）| 2027-2028 初期導入 |
| **Hybrid Bonding 普及** | SoIC 從 HBM→chiplet 全面擴展（見 [[技術_混合鍵合]]）| 已量產，滲透加速 |

> [!info] Active LSI 技術要點
> TSMC 於 ISSCC 2026 展示主動式局部矽橋（aLSI）：Bridge 包含低功耗訊號再生器，可在 Channel 中途恢復訊號，讓 PHY 負擔轉移到 Bridge，縮小頂層晶片的 PHY 面積並降低岸線佔用。SemiAnalysis（2026-07-24）確認 AMD MI455X 是首款量產搭載 aLSI 的晶片，Interposer 上有 2 個 Base Die、12 堆 HBM4 與 2 個 I/O Die。
> 來源：[[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]

## FOCoS 與 2.3D 整合（日月光路線）

> 來源：三篇學術論文（John Lau IMAPS 2023 ×2、Deca×ASE IMAPS 2023），詳見「來源」章節。FOCoS 投資面（AMD Venice 獨家合約、報價、產能）見 [[3711_日月光投控（市）]] 與 [[分析_日月光深度報告]]。

**2.3D 整合定義**（John Lau 分類法）：用「細線寬 RDL 基板（fan-out RDL-substrate，L/S 可達 2/2µm）＋ build-up 載板」組成混合基板（hybrid substrate），取代 2.5D 的 TSV 矽中介層。首篇論文為 STATSChipPac ECTC 2013；ASE 的 FOCoS 是 2.3D 路線目前唯一大規模量產的 OSAT 實作。

![[報告_IMAPS_JohnLau_2.3D整合FOCoS綜述_20230501_001.png]]
圖說：TSMC CoWoS（左，TSV interposer + microbump + underfill）與 ASE FOCoS chip-first（右，fan-out RDL 直連 C4）剖面對比——FOCoS 省去 TSV 中介層、晶片凸塊、C2W 鍵合與 underfill 工序，這是 ASE 報價能比 CoWoS 低 40-50% 的結構性原因（John Lau, IMAPS 2023）。

### FOCoS 三代技術演進

| 世代 | 首發 | 結構特徵 | 關鍵參數 |
|------|------|---------|---------|
| FOCoS chip-first | ECTC 2016 | die-down 置於臨時載板→壓縮成型→再做 RDL；RDL 經 UBM/C4 直連載板 | 省 TSV interposer、bumping、underfill |
| FOCoS chip-last（FOCoS-CL，後改名 FOBGA） | ECTC 2020（量產級） | RDL 先做在玻璃載板（RDL-first），晶片以 µbump 接上 | 4 層 RDL、L/S 2/2µm；示範模組 30×28mm、載板 47.5×47.5mm（1 ASIC + 2 HBM） |
| sFOCoS（FOCoS-Bridge 前身） | ECTC 2021 | 頂側 fan-out RDL（L/S 10/10µm）撐 ASIC+HBM，底側**矽橋埋入 EMC** | Si bridge 6×6mm、橋上 L/S 0.8µm；模組 27×14mm、載板 40×30mm |

- **chip-first vs chip-last 取捨**：chip-first 工序較簡單、成本較低；chip-last 適合**更大 die/封裝尺寸**、無 die shift 問題、RDL 線寬可以更細——這是 AI/HPC 大模組全走 chip-last 的原因。
- **可靠度**（ECTC 2022，JEDEC 標準測試）：FOCoS-CL 與 sFOCoS 全數通過；各項目 FOCoS-CL 均優於 sFOCoS，主因矽橋（CTE 2.5 ppm/°C）與有機載板（18.5 ppm/°C）熱膨脹失配。兩者回焊翹曲接近、皆在允收範圍。
- **良率邏輯**：chip-last 另一優勢是「先測混合基板、確認 known-good 再貼晶片」，把最貴的 KGD（known-good die）損失風險降到最低——OSAT 只需在良品基板上貼片。

![[報告_JMEP_JohnLau_Chiplet水平互連綜述_20230401_034.png]]
圖說：ASE sFOCoS 剖面——ASIC 與 HBM 經 µbump 坐在 fan-out RDL 上，die-to-die 高密度互連由埋在 EMC 中的矽橋（Si Bridge）承擔，其餘訊號走 RDL + C4 到載板。矽只用在需要細線寬的局部，是 FOCoS-Bridge 成本低於全面積 TSV interposer 的核心（John Lau, JMEP 2023）。

![[報告_JMEP_JohnLau_Chiplet水平互連綜述_20230401_035.png]]
圖說：sFOCoS 製程流程——臨時玻璃載板上先貼橋 + 電鍍 Cu post →壓模研磨露出 Cu post →製作 RDL →貼 ASIC/HBM →再壓模→移除載板、植 C4、切割成模組→上載板。與 SPIL FO-EB 流程幾乎相同（集團內兩套平行方案）。

### 矽橋（Bridge）方案全景對照

橋 = 一小片無元件、只有 RDL 的矽片，只在 chiplet 間需要細線寬互連的局部使用。兩大陣營：**埋入載板**（Intel/IBM）vs **埋入 fan-out EMC**（OSAT 陣營，含 ASE）。

| 方案 | 廠商 | 橋的位置 | 特徵 / 參數 |
|------|------|---------|-----------|
| EMIB | [[INTC.US(intel)]] | build-up 載板腔內 | L/S/H 2/2/2µm、橋 2×2–8×8mm、<4 RDL；載板挖腔+再壓合是良率難點 |
| **EMIB-T（TSV 升級版）** | [[INTC.US(intel)]] | 建板腔內＋TSV | **ECTC 2026** 發表 CoWoS-L 替代方案：36/35µm bumps pitch @**2× reticle** 拼接；TSV 可降電源壓降 **-68~80%**；MIM 電容 PDN 阻抗 **-82%**；最大可達 **12× reticle** 拼接（突破 CoWoS-S 物理上限）|
| DBHi | IBM | 一般載板頂部開腔 | C2 bump 做在橋上、TCB+NCP 先橋後板;工序簡單但橋貼合精度要求高 |
| LSI | [[2330_台積電（市）]] | InFO/CoWoS 內 | InFO_LSI 與 CoWoS_LSI（即 CoWoS-L 的矽橋） |
| FO-EB / FO-EB-T | SPIL（日月光投控子公司） | fan-out EMC 內 | 測試載具 GPU+4 HBM、橋最大 36mm²、模組 30×45mm、封裝 70×80mm；**FO-EB-T 橋內加 TSV，供電電阻改善 55%**、DCR 追平 2.5D |
| sFOCoS / FOCoS-Bridge | [[3711_日月光投控（市）]] | fan-out EMC 內 | 見上表；2025-05 再發表 FOCoS-Bridge with TSV（功耗損失降 3×） |
| S-connect | [[AMKR.US(amkor)]] | fan-out EMC 內 | 橋可用矽橋或 molded RDL 橋，另可埋 IPD |
| EFI | IME | fan-out EMC 內 | 模組直貼 PCB，散熱優於 2.5D |
| Hybrid Bonding Bridge | [[3037_欣興（市）]]（提案） | 橋與 chiplet 以 Cu-Cu 混合鍵合 | 免 µbump，pitch 最細的下一步（見 [[技術_混合鍵合]]） |

> [!note] FO-EB-T 的投資意涵
> SPIL 論文證明「橋內加 TSV」把 fan-out 橋方案唯一輸 2.5D 的供電（DCR）補上——這正是 ASE 2025-05 產品化 FOCoS-Bridge with TSV 的技術脈絡。垂直供電路徑同時是散熱通道，對 kW 級 AI 晶片是必要演進。

### Deca M-Series 與 Adaptive Patterning（ASE 授權的面板級路線）

- **問題**：封裝密度 20 年只增 15×（IC 增 500×）；chiplet 裝置常 36×36mm（1,296mm²）> 曝光 reticle 上限（~850mm²），拼接（stitching）技術可行但不符成本。
- **Deca 解法**：**無光罩 LDI 數位微影**——整片 300mm 圓 / 600×600mm 方板單一曝光場，徹底繞過 reticle 限制；Adaptive Patterning 即時量測每顆 die 位移、逐顆動態調整 RDL 圖形（Adaptive Alignment 平移旋轉全圖 / Adaptive Routing 局部改佈線），解 fan-out chip-first 的 die shift 痼疾。
- **設計實證**：4nm die（12×13mm、6,000 die pads）以 5µm L/S **單層 RDL 完成全部佈線**，成品 14×16mm（fan-out ratio 1.44）。
- **與 ASE 關係**：ASE 是 Deca M-Series / Adaptive Patterning 授權夥伴（論文由 Deca 與 ASE 工程團隊合著），此路線是 FOCoS chip-first 端與 FOPLP 面板級的技術底層；ASE ECTC 2026 發表的 FOPLP 600mm 混合流程（RDL 600mm + 組裝 300mm，生產力 7.1×）與此一脈相承。

### UCIe 與 chiplet 互連標準

UCIe 1.0（2022-03）定義 die-to-die 標準互連：advanced package（即 FOCoS/CoWoS/EMIB 級）bump pitch 25–55µm、通道 <2mm、頻寬密度 188–1,350 GB/s/mm²、功耗 0.25 pJ/b。ASE 為創始 promoter 成員（與 TSMC、Intel、Samsung、AMD 等同列）——bridge 方案百家爭鳴後，標準化是 FOCoS 對外承接多家 chiplet 客戶的前提（呼應 [[3711_日月光投控（市）]] Broadcom/Marvell 洽談中的客戶多元化）。

## 2027 全球 CoWoS 需求分配（MS，2026-07-08）

> 來源：報告_MS_AI供應鏈_CoWoS2027分配_20260708（Morgan Stanley，Charlie Chan，2026-07-08）

**2027e 總需求：2,664k 片（YoY +91% vs 2026e 1,394k）**

| AI 晶片商 | 2026e（k 片） | 2027e（k 片） | 2027 占比 | YoY |
|-----------|------------|------------|---------|-----|
| NVIDIA | 780 | 1,222 | 45% | +57% |
| Broadcom（含 Google TPU） | 300 | 484 | 18% | +61% |
| AMD | 130 | 530 | 20% | **+308%** |
| MediaTek（Google TPU Zebrafish） | 40 | 180 | 7% | — |
| AWS/Annapurna | 62 | 90 | 3% | +45% |
| Marvell | 17 | 64 | 2% | +276% |
| GUC 客戶 | 14 | 60 | 2% | +329% |
| Microsoft（Maia） | 9 | 50 | 2% | — |
| Meta（MTIA 3） | 15 | 55 | 2% | — |
| Others | 27 | 28 | 1% | — |
| **合計** | **1,394** | **2,694** | 100% | **+93%** |

**AI HBM 需求：2027e 約 50bn Gb（2026e 約 30bn Gb）**

### NVIDIA Rubin 出貨預估
- **7mn Rubin + Rubin Ultra** chips in 2027（R200: 5,920k + Ultra: 1,040k）
- **90k NVL72 server racks** in 2027（Rubin 啟動 3Q26，racks 4Q26 起出貨）
- 2026 Blackwell 庫存為供應鏈 buffer，將於 2026 年底全數消耗完畢

### AMD 詳細規格（2027）
- **MI455（標準版）**：2 compute dies + 12 HBM4 12hi；搭配 Helios rack（18 CPU + 72 GPU）；主要客戶 Microsoft、AWS、Oracle
- **MI450（Meta 定制版）**：半尺寸，1 compute die + 6 HBM4 12hi（9 CPU + 36 GPU）
- **Venice CPU**：AMD 首款 CoWoS 製程 CPU；CoW 生產集中在 OSATs（ASE/SPIL、Amkor、Powertech）；2027 CPU 出貨 5.7-6mn
- 2027 AMD CoWoS 合計 530k（AI 晶片 240k+Venice CPU 270k）；執行風險存在（2026 曾縮減訂單）

### Google TPU 進度
- KYEC 3Q26 約 +10% QoQ（低於初估 15%），主因 Rubin 與 Sunfish 輕微延後 + MediaTek 手機 SoC 砍單
- **Sunfish**（TPU v8i，Broadcom）：主要出貨集中 4Q26，全年量 960k；2027 CoWoS-S 330k → 約 3.9mn 單位（die 更大、chip value 更高 vs Zebrafish）
- **Zebrafish**（TPU v8t，MediaTek）：4Q26 爬產不變；2027 CoWoS-S 180k → 約 3.6mn 單位；ABF/T-Glass 基板供應是 upside 的主要風險
- **Humufish**（TPU v9，MediaTek）：2027e 400k
- **TriggerFish**（2nm，推論版）：inferencing 版本的 HumuFish；新一代 Google TPU 代號；可能支援 TPU 租賃服務（TPU leasing）

（來源：[[報告_MS_CoWoS分配NVDA_Google_TSMC_20260623]]，2026-06-23）

### CPU CoWoS 消耗（2027）

CPU 開始大量消耗 2.5D 先進封裝產能：
- **NVIDIA Vera CPU**（3nm，CoWoS-R）：2027 預估 **5.75mn 顆**（近翻倍 YoY）；CoWoS-R 幾乎完全翻倍
- **AMD Venice CPU**（2nm，FOCoS-B/CoWoS）：2027 預估 **6.75mn 顆**（vs 2026 ~1.25mn，+440%）；AMD 2027 CoWoS 合計 530k（AI 晶片 240k + Venice CPU 270k）

（來源：[[報告_MS_CoWoS分配NVDA_Google_TSMC_20260623]]，2026-06-23；AMD 2027 詳細見上方 AMD 段落）

### Meta ASIC（Apollo）
- 原 Olympus（2nm ASIC）被取消，由 **Apollo** 接續（同為 2nm，Broadcom 繼續設計服務）
- 量產時程 1Q28；**GUC** 可能贏得 Meta Rivos 團隊旗下另一 ASIC 專案，tape-out 1H27，CoWoS 2027 年底-1H28

## OSAT CoWoS 容量預測

TSMC 本身維持 CoWoS 核心產能，但將 oS（Substrate on Substrate）與 CP（Chip on Substrate）大量外包。各方預估：

### ASE + Amkor 外包 CoWoS（kwpm，季底最大值）

| 時間點 | ASE | Amkor | 合計 | 來源 |
|--------|-----|-------|------|------|
| 3Q25A  | 8   | 6     | ~14  | GFHK |
| 4Q25A  | 9   | 6     | ~15  | GFHK |
| 4Q26E  | **15**  | 10 | ~25  | GFHK |
| 4Q27E  | **45**  | 33 | ~78  | GFHK |
| 4Q28E  | **55**  | 45 | ~100 | GFHK |

**Amkor 詳細擴產計畫**（來源：[[memo_日月光_CoWoS_CPO_專家會議_20260520]]）：

| 時間點 | Amkor CoWoS 月產能 |
|--------|------------------|
| 2026 年初 | **14K 片/月** |
| 2026 年底目標 | **20–25K 片/月** |
| 2027 年目標 | **27K 片/月** |
| 美國新廠（2027 Q3-Q4）| **6K 片/月**（一期）→ 12K/月（總規劃）|

> 美國新廠 2026 年仍在土建階段；2027 Q2 設備移入與驗證；量產 2027 Q3-Q4。

![[GFHK - ASE update_002.png]]
> ASE/SPIL 與 Amkor CoWoS 容量預測（kwpm，季底）。2027 年合計接近 78kwpm，2028 年達 100kwpm（來源：廣發香港，2026-07-01）

### 各方 end-2027 ASE CoWoS 估值比較

| 機構          | ASE end-2027 CoWoS（kwpm） | 口徑說明       |
| ----------- | ------------------------ | ---------- |
| UBS         | **50**                   | 年底最大值      |
| 廣發香港        | **45**                   | 年底最大值（季底）  |
| 定錨（ASE 管理層） | **42** 年均                | 2027 年年均產能 |

> 三者口徑略有差異（年底最大值 vs 年均），實質接近 40-50kwpm。

### TSMC 全廠 CoWoS 年產能估計比較（各機構）

| 機構 | 報告日 | 2026F 年產能 | 2027F 年產能 | 備註 |
|------|--------|------------|------------|------|
| Nomura | 2026-06-30 | 1,100kpcs（TSMC 目標） | 2,000kpcs（目標）；**Nomura 模型 1,800kpcs** | WoS 瓶頸限制實際產出（見下方說明） |
| Goldman Sachs | 2026-07-02 | 1,275kpcs | 2,730kpcs | 含 WMCM；2028F 3,480kpcs |
| Morgan Stanley | 2026-07-08 | 1,394kpcs | 2,664kpcs | 全球客戶分配總量 |
| **J.P. Morgan** | 2026-07-09 | **1,240kpcs** | **2,381kpcs** | 不含 WMCM；2028F 3,320kpcs；[[報告_JPM_台積電CoWoS先進封裝_20260709]] |
| J.P. Morgan | 2026-12-18 | 總消耗 1,204kpcs（台積電 1,134） | 總消耗 2,354kpcs（台積電 1,939） | 首度下修 4%／5%／6%；2028F 總消耗 3,232kpcs（台積電 2,482、OSAT 750）；[[報告_JPM_台積電2330_CoWoS與先進封裝_20261218]] |

### JPM CoWoS 客戶需求分配（2026/27/28E，萬片/年）

| 客戶 | 2026E | 2027E | 2028E |
|------|-------|-------|-------|
| NVIDIA | 72.5 | 119.6 | 173.5 |
| AMD | 9.5 | 35.5 | 54.0 |
| Broadcom（含 Google TPU）| 25.0 | 42.5 | 58.0 |
| **合計** | **~124** | **~238** | **~332** |

**TSMC CoWoS 月產能（JPM 估，wfpm，季底）**：
- end-2026E：TSMC 自有 115K + OSAT 15K = **130K wfpm**
- end-2027E：TSMC 自有 190K + OSAT 50K = **240K wfpm**
- end-2028E：TSMC 自有 225K + OSAT 85K = **310K wfpm**

來源：[[報告_JPM_台積電CoWoS先進封裝_20260709]]（J.P. Morgan，2026-07-09）

> **Nomura WoS 瓶頸論（2026-06-30）**：CoWoS 分為 CoW（Chip-on-Wafer，台積電直接控制）和 WoS（Wafer-on-Substrate，涉及 ABF 載板及外部封裝基板端，台積電不直接控制）。Nomura 的關鍵洞察是 **WoS 而非 CoW 將成為 2027F 更大瓶頸**，因此即便 TSMC 目標 2,000kpcs，Nomura 模型僅取 1,800kpcs。此瓶頸對 [[技術_ABF載板]] 中的 ABF 載板需求是長多訊號（需求遠超供給），對 [[3189_景碩（市）]]、[[8046_南電（市）]]、[[3037_欣興（市）]] 等 ABF 載板廠的定價權有正面支撐。

### CoPoS（CoWoS on Panel-on-Substrate）時程

Nomura（2026-06-30）預期 CoPoS 最早可於 **2H28** 配合 NVIDIA Feynman GPU 時程啟動量產（較業界原估 2029F 大幅提前）。定錨產業筆記（2026-07-22，[[報告_先進封裝技術發展方向_20260722]]）口徑：**2027 試産、2029-30 大量量産**。

- CoPoS 載具：310×310mm 方形面板（TSMC 已定案），單面板切割效益顯著高於 CoWoS 圓晶
- 若 Feynman 完全遷移至 CoPoS，Nomura 估計 TSMC 需要 **700-800kpcs** CoPoS 產能
- SiC Carrier 需求：Feynman 大功率設計驅動 SiC 材質 carrier 採用，利好 [[6488_環球晶（櫃）]]

**CoPoS 台股設備材料映射（定錨，2026-07-22）**：

| 環節 | 台股廠商 | 角色 |
|------|---------|------|
| 面板級 PVD | [[6937_天虹（市）]] | 310×310mm 面板 PVD 二/三號機 |
| 濕製程設備 | [[3583_辛耘（市）]] | CoPoS/FOPLP 濕製程 |
| 應力平衡膜 | [[3595_山太士（興）]] | Balance Film 面板翹曲控制（類獨佔）|
| 液態封裝膠 | [[1717_長興（市）]] | WMCM LMC（WMCM 平台共通）|
| PSPI 介電材料 | [[1717_長興（市）]]、[[5234_達興材料（市）]] | RDL 介電層 |

**MS 2026-10-05 更新：** 台積電正於桃園試產 CoPoS；若順利，MS 估 2028／2029 年 CoPoS 月產能約 5–10／10–20 kwpm，地點可能在 AP9／10 或 AP7P3，但明確標示取決於試產結果（estimate／中低）。MS 並預測 2028 年後台積電可能同時推 300mm 與 500mm 方形面板 CoPoS、SoIC 3.5D 堆疊與玻璃核心基板（解決大於 9.7 倍光罩晶片翹曲）。來源：[[報告_MorganStanley_台積電3Q26預覽與聯電2027_20261005]]。

> [!warning] CoPoS 時程風險
> 定錨報告明確指出 CoPoS **延遲風險最高達 2 年**（即量産可能滑到 2031 以後）。若 Feynman GPU 採用 CoWoS-L 而非 CoPoS，面板級設備材料的催化劑將大幅遞延。

### WMCM Apple A20 産能爬坡

WMCM（Wafer-Level Multi-Chip Module）是台積電為 Apple A20 打造的晶圓級多晶片封裝平台，整合先進製程邏輯晶片與記憶體，以 LMC 液態模封膠取代傳統塑封，[[1717_長興（市）]]為 LMC 獨家認証供應商。

| 時間節點 | WMCM 産能（片/月）| 說明 |
|----------|-----------------|------|
| 2025 年底 | ~10,000 | 爬産初期 |
| 2026E | ~75,000 | ×7.5 YoY（Apple A20 主力量産）|
| 2027E | ~125,000 | ×1.67 YoY |
| 2028E | ~145,000 | 趨近成熟 |

（來源：[[報告_先進封裝技術發展方向_20260722]]，定錨產業筆記，2026-07-22）

關鍵觀察點：WMCM 産能爬坡速度 > CoWoS，是台積電封裝産能 2026-2027 年最主要的隱性增量（未計入多數賣方 CoWoS 産能數字中）。受惠股：[[1717_長興（市）]]（LMC）、[[3583_辛耘（市）]]（濕製程設備）。

### SoIC 產能展望（Nomura，2026-06-30）

| 時間 | SoIC 產能變化 | 主要驅動 |
|------|------------|---------|
| 2027F | **翻倍** | nVidia CPO（光引擎 SoIC 整合） |
| 2028F | **再翻倍** | nVidia Feynman GPU-on-GPU（3D SoIC 堆疊） |

> Feynman 為首款採用 GPU-on-GPU SoIC 堆疊的 GPU，是 SoIC 從 HBM 鍵合延伸到 GPU-on-GPU 的結構性躍升。見 [[技術_混合鍵合]]。

## 封裝成本拆解（2026-05 專家估）

> 來源：[[memo_日月光_CoWoS_CPO_專家會議_20260520]]（信心：中高）

**Blackwell（B200）成本結構**：

| 元素 | 金額（USD） | 說明 |
|------|-----------|------|
| 晶片總成本 | ~9,000 | — |
| 封裝（不含測試）| **~600** | 主要成本來自 Interposer |
| 測試 | 150–200 | — |
| **CoWoS-L Interposer** | **~200** | 三大成本：聚醯亞胺 + 矽橋 + 銅線（電鍍） |
| ├ 聚醯亞胺（PI，Asahi Kasei）| ~100（40%）| 供應緊張，小幅漲價 5-10% |
| └ Silicon Bridge | ~80–100（40-50%）| — |
| 基板 + PCB | **800–1,000** | — |
| （僅供參考）電源模組 | ~600+ | 不含在上述 |

**Rubin 世代預估**：基板 + PCB 上升至 ~US$1,500。

## 富邦 2027 先進封裝模型更新（2026-07-28）

![[報告_富邦_2027年半導體展望_20260728_002.png]]
*圖（富邦投顧，2026-07-28）：台積電 CoWoS／CoPoS 季底月產能估計；CoPoS 自 2028 年小量加入。*

| 項目 | 富邦估計 | 判讀 |
|------|----------|------|
| 台積電 CoWoS 月產能 | 2027 年底 18 萬片；2028 年底 22 萬片 | estimate；與定錨／JPM 約 19 萬片的差異不大 |
| 日月光 FoCoS 月產能 | 5 萬片 | 主要支援 CPU、網通與 AMD；estimate |
| NVIDIA CoWoS 配置 | 2026 年 63 萬片 → 2027 年 103 萬片 | TSMC 與 SPIL 合計；estimate |
| NVIDIA 晶片產出 | 2026 年 820 萬顆 → 2027 年 1,240 萬顆 | Rubin／Rubin Ultra 中介層切割假設為每片 12／10 個 |
| Intel EMIB 月產能 | 2026 年底 1.0–1.2 萬片 → 2027 年底 2.4–2.5 萬片 | 富邦供應鏈調查；學習曲線仍是風險 |

### Rubin 架構與 HBM 成本變化

- 富邦將短期 Rubin 產量下修至約 100 萬顆，理由是熱設計變更與生產延後；3Q26 Blackwell 增產抵銷部分影響。
- 富邦認為原 Kyber 機架取消或延後後，NVIDIA 正評估四櫃 Oberon 與雙櫃 Taycan 兩種替代設計；雙櫃方案可能以 NPO／CPO 做 scale-out。兩種設計均未定案，相關受惠鏈只能列為情境，不能列為確定訂單。
- HBM4 成本估計由 HBM3e 的 US$17–18／GB 升至 US$31–32／GB；其他 GPU／ASIC 專案可能達 US$35–36／GB。這會抬高 BOM 與系統售價，但最終採購價仍取決於記憶體供應、良率與客戶議價。
- 富邦估 Google 2028 年 TPU 目標 1,200–1,500 萬顆，V9 採四顆運算晶片，因此台積電之外可能需要 Intel EMIB-T 支援；這是券商調查推估，不是 Google 官方承諾。

**OSAT 全製程封裝報價比較**（AMD FOCoS，信心：中）：

| 方案 | 報價（USD/顆）| 初期良率 |
|------|-------------|---------|
| ASE FOCoS-Bridge | 3,500–4,000 | ~75%（學習中）|
| TSMC CoWoS | 6,000–7,000 | ~90% |

AMD FOCoS 報價結構（四段）：凸塊制備 + RDL（3層 PI + 3層金屬布線）+ Chip-to-Wafer 鍵合 + On-Substrate 組裝。以 Server CPU（50mm × 50mm，每片晶圓 20 顆）計，On-Substrate 段價值約 US$1,000/片。

## 富邦 2027/2028 CoWoS／晶片生產模型（2026-10-22）

來源：[[報告_富邦_2027-2028半導體展望CoWoS模型_20261022]]（富邦投顧產業深度；全數為模型 estimate，信心中）。

![[報告_富邦_2027-2028半導體展望CoWoS模型_20261022_2028CoWoS產能與價值.png]]
*圖（富邦投顧，2026-10-22）：2028 年供給端模型。經利用率、AI 用途占比與獨立產能調整後，合計 2,848.2 千片有效晶圓當量，可支援 32,226,000 顆封裝、US$1,111.6bn 晶片價值；台積電 CoWoS 占 82.1%。Intel EMIB 的等效晶圓以面積與 CoWoS 比較，不代表相同製程；台積電 CoPoS 與外包 WoS 雖列月產能，有效產出計 0。*

![[報告_富邦_2027-2028半導體展望CoWoS模型_20261022_各元件製造成本.png]]
*圖（富邦投顧，2026-10-22）：加速器製造 BOM 拆解。HBM 是最大成本項；HBM、晶圓代工與先進封裝合計占 2027 年 BOM 86.8%、2028 年 84.4%。*

| 指標 | 2026E | 2027E | 2028E |
|------|------|------|------|
| 加速器封裝產出（百萬顆） | 17.53 | 26.87 | 32.23 |
| 加權平均單價（美元） | 23,583.4 | 27,688.9 | 34,494.4 |
| 晶片價值（US$bn） | 413.5 | 744.1 | 1,111.6 |
| 製造 BOM（US$bn） | 137.7 | 265.0 | 433.6 |
| 其中 HBM／晶圓代工／先進封裝（US$bn） | 80.0／22.0／18.7 | 165.7／33.6／30.8 | 249.9／56.2／60.0 |
| HBM 需求（十億 GB） | 4.28 | 7.14 | 9.37 |
| 加權 HBM 成本（US$/GB） | 18.69 | 25.20 | 32.68 |
| 加權封裝 TDP（W） | 原文未提及 | 1,193 | 1,439 |

- 2028 年封裝產出 +19.9%，晶片價值 +49.4%，製造成本 +63.6%；價值增量 US$367.5bn 中，數量貢獻 US$148.2bn、價格與組合 US$219.3bn（約 60%）。
- 2028 年 GPU 占晶片價值 75.7%、額定功耗 70.3%；ASIC 占 24.3%／29.7%，ASIC 產量成長動能優於 GPU。
- HBM 需求 2026–2028 年 +118.8%，高於封裝產出 +83.8%，每顆封裝記憶體容量增加；加權 HBM 成本是組合變化，不是同一產品報價。7 月版富邦另估 HBM4 單價 US$31–32/GB，口徑不同。
- 2028 年各產品量（百萬顆）：R200 8.740、R300 Ultra 3.774、TPU v8t 3.540、TPU v8i 2.860、Jalapeno／Titan v1 2.143、MI500X 1.841、B300 1.485、MTIA v3 1.439、TPU v9t 1.322、TPU v9i 1.192、Trainium 3 1.043、MI450X 0.922、Trainium 4 0.881、Maia 300 0.596、Trainium 3 Lite 0.447。
- 富邦認為 Intel EMIB 成為替代方案主因是 CoWoS 供給受限；台積電美國先進封裝廠擴建後，2029 年後產能不再是瓶頸，CoPoS 2028 年底前可支援更大封裝。
- 實際產出仍需晶圓廠晶粒、HBM、基板、良率與客戶訂單到位；安裝端另需完整系統與 IT 容量（2027／2028 年新增 41.7／60.3GW）。

## 供給瓶頸

CoWoS 是近年 NVIDIA 出貨最主要的產能限制：
- **4× reticle 拼接需求**：Rubin 世代 CoWoS 需求量相比 H100 大幅倍增，TSMC 須持續擴充中介層產線
- **HBM 供給**：HBM4 三廠齊認證後，供應鏈多元化，但初期 SK Hynix 領先
- **良率**：Hybrid Bonding 初期良率約 35%（見 [[技術_CPO]] 的良率分析）；大面積中介層翹曲控制是另一挑戰
- **暫時接著／解黏材料**：薄晶圓與玻璃承載板需以 TBM／TBDB 固定，再用 RL（Laser Release Layer，鐳射離型層）解黏；[[5234_達興材料（市）]]稱其 RL 已量產並可延伸至 CoWoS-S、FOPLP，另有 4 項 CoWoS 間接材料驗證中。

> [!warning] JPM SBR 執行風險（2026-07-21）
> JPMorgan Semiconductor Bus Review（2026-07-21）提出重要執行風險：
> - **CoWoS-S 實際物理上限約 3.3× reticle**（非市場假設的更大尺寸）
> - **Rubin Ultra 5.5× reticle「進展不順」**——超大中介層拼接良率挑戰超預期
> - 若 Rubin Ultra CoWoS-L 的 5.5× 目標延遲，NVIDIA GPU 出貨量可能不及市場預期
> - Intel EMIB-T 的 12× reticle 路線若成熟，是 CoWoS-L 可能的替代競爭方案
>
> 來源：[[報告_先進封裝技術發展方向_20260722]]（定錨，引 JPMorgan SBR，2026-07-21）

## 近期營運與研究更新

### 2026-11-01～11-02 EMIB 良率、CoWoS 產能與漲價

- 國泰證期供應鏈訪查：Intel EMIB 整體良率約 60–65%，矽橋埋入 ABF 載板製程良率僅 25–30%（傳聞 90% 未含此段），CoWoS 約 98%；EMIB 現階段為 CoWoS 第二來源。CoWoS 月產能 2026 年底約 14 萬片→2027 年底約 20 萬片。
- 國金（引《工商時報》，rumor）：台積電考慮 CoWoS 漲價 10–20%，設備交期 3–6 個月拉長到 6–8 個月；CoWoS 月產能 2026 年突破 13 萬片、2027 年 20 萬片；台積電為唯一量產 5 倍光罩尺寸封裝者，開發 9 倍、14 倍與 CoPoS。
- 玉山：SoIC-X F2B／F2F 互連密度為 CoWoS 20／64 倍，每位元能耗 0.25／0.2 倍；FOPLP 與玻璃基板封裝 2027 年 US$2–3.5bn、2030 年 US$8.1bn。華南（未標日期）：台積電 2nm CoWoS 後段部分委外約 4 萬片／月、明年底 10 萬片。

> [!warning] CoWoS 2026 年底月產能口徑：國泰證期約 14 萬片、國金 13 萬片以上、華南 13.5 萬片（同報告另段稱 4Q26 突破 16 萬片）。

來源：[[報告_國泰證期_晨會聯發科聯亞光寶科鴻海頎邦新應材ABF_20261102]]、[[報告_國金證券_電子週報CoWoS漲價AI端側_20261101]]、[[報告_玉山_2027AI趨勢先進封裝玻璃基板光傳輸散熱_20261102]]、[[報告_華南投顧_第四季總經股市產業展望_20261102]]。

### 2026-11-25 日月光專家會議：全製程工序、定價機制、設備瓶頸與 2028 產能分歧

來源：[[活動_日月光投控3711_專家會議_20261125]]（OSAT 專家會議，2026-11-25；estimate／信心中）。

- **全製程工序拆解（以 [[AMD.US(amd)]] 伺服器 CPU 為例）**：[[2330_台積電（市）]] 2nm 晶圓出廠 → [[3711_日月光投控（市）]] 執行 Bumping 與 Wafer Sort → 在送達的 Interposer 上製作約 2 層 RDL → 切割 Top Die 並透過 CoW 貼裝至 Interposer → **伺服器 CPU 增加一道 BSM（Backside Metal）工序** → On-Substrate（FC-BGA／LGA 封裝）→ 後段 Final Test（Burn-in、FT、SLT）由通富微電檳城廠完成。
- **CoWoS 報價與 OS 成本轉嫁**：台積電對終端客戶 CoWoS（涵蓋 R／S／L）整片報價原則上為 **US$10,000–13,000／片**（CoWoS-L 約 **US$13,000**）；外包 OS 時由 OSAT **按顆（per unit）**報價，台積電加計約 **10%–12%** 利潤轉嫁終端客戶。2026 年 OS 外包漲幅達 **30%–40%**、2027 年漲幅趨緩；台積電約 80% CapEx 投向先進製程、CoWoS／OS 僅佔 <20%，並將 7–8 成 OS 委外給日月光／矽品。
- **三大設備瓶頸**：
  1. **Die Bonder**（Die 貼合至 Interposer）：[[6640_均華精密（櫃）]] 等台廠交期偏長（已致部分 CPU 1Q 出貨缺口），日月光正開發韓廠 Hanmi、荷蘭 Besi 作二／三供。
  2. **On-Substrate TCB（熱壓鍵合）**：日月光主依賴 K&S，台積電另一線採 ASMPT。
  3. **Metal TIM attach**（伺服器 CPU 散熱片 ring attach 前）：[[7751_竑騰（櫃）]] 為單一來源瓶頸（同供台積電、日月光、矽品、通富微電、[[AMKR.US(amkor)]] 與陸廠），日月光正尋求二／三供。
- **產能口徑與 2028 轉折分歧**：專家稱台積電 CoWoS 2026 年 130K → 2027H1 160K → 2027H2 200K 片／月，但 **2028 年不再增加並顯著減少**（轉向 Panel-level／CoPoS）；日月光 FOCoS（以 interposer 晶圓計）現有 7K → 2027Q1 15K → 2027/10 20K → 2028Q1 30K → 2028 底 40K 片／月。

> [!warning] 資訊衝突：2028 年 CoWoS 產能延續擴張 vs 轉向 CoPoS 縮減
> - [[活動_日月光投控3711_專家會議_20261125]]（2026-11-25）：台積電 CoWoS 2027H2 達 200K 後，2028 年不再增加且顯著減少；日月光 FOCoS 2027 底約 20K、2028 底 40K。
> - 主流賣方模型（MS 2026-10-05／JPM 2026-09-30／富邦 2026-10-22）：估 2028 年台積電 CoWoS 續擴至 205–260K、非台積電陣營 85–110K；且定錨 2026-07 提醒 CoPoS 存在最高 2 年遞延風險。並列保留，待 2027 設備訂單驗證。

### 2026-11-30 元大投顧 1Q27 展望：CoWoS 2027 底 22 萬片、OSAT 類 CoWoS 加速

來源：[[報告_元大投顧_1Q27台股產業展望_20261130]]（元大投顧研究中心，2026-11-30；estimate／中）。

- 台積電 CoWoS 月產能 2026 年底年增 100% 至 14 萬片、2027 年底年增 57% 至 22 萬片，主要來自 AI GPU／ASIC；SoIC 2026 年底年增 140% 至 1.5 萬片（AMD／Apple）。OSAT 類 CoWoS 2026 年底年增 119% 至 3.5 萬片，2027 年加速，元大列弘塑、辛耘、志聖為後段設備受惠者。
- 先進封裝 2026–31 年產值 CAGR 約 21%（整體封裝約 12.4%）；製程電晶體密度提升幅度到 N2／A16／A14 僅約 1.1 倍，先進封裝由後段製程轉為系統整合。
- Google TPU 封裝路線（元大整理研調）：V8i（2H26／27）2 顆 N3 compute die、總 die 11 顆、CoWoS、reticle 約 2.5 倍、TDP 約 1,300W → V8.5（2H27／28）22 顆、CoWoS、約 5 倍、約 2,600W → V9（mid-28）24 顆、改 EMIB-T、9.5 倍、約 4,500W → V10（2029）46 顆、EMIB-T＋3D、15 倍、約 10,000W。V9 起 EMIB-T 載板良率待驗證。

![[報告_元大投顧_1Q27台股產業展望_20261130_p18.png]]

圖說：元大投顧 TSMC／OSAT CoWoS 與 SoIC／WMCM 月產能預估，2027F CoWoS 合計約 25 萬片，WMCM 產能 2027F 跳升到約 12 萬片，說明先進封裝擴產從 CoWoS 擴散到 OSAT 與手機 AP 封裝。

> [!warning] 2027 年底台積電 CoWoS 月產能口徑
> JPM 2026-12-18：約 19.5 萬片（2028 年底 22 萬片）；元大 2026-11-30：22 萬片；本頁既有估計表：2027 年底 18 萬片（定錨／JPM 約 19 萬片）；日月光專家會議：2027H2 20 萬片；國泰證期：2027 年底約 20 萬片。並列保留，不自行裁定。

## 2026-12-09 國泰證期：2027 先進封裝展望（OSAT 雙引擎、EMIB 良率、翹曲管理）

- 產能：CoWoS 2026／2027 年底月產能 14／20 萬片，CoWoS-L 7→14 萬片為主要擴產動能；oS 新增產能主要由日月光承接，占比 75%→82.5%。
- EMIB／EMIB-T：矽橋直接嵌入 ABF 載板，受 CTE 差異導致位移、翹曲、界面剝離；導入 TSV 後 NCF 貼合易生空洞；整體良率約 50–55%，矽橋埋入製程良率 20–25%。CoWoS-L 將 LSI 整合於模塑 RDL 中介層再接 ABF 載板，量產經驗與供應鏈較成熟。
> [!warning] EMIB 良率口徑不一（2027-01-01 專家）
> 匿名專家稱 TPU EMIB 良率由八成多升至約九成、矽橋埋入基板良率逾九成，但距 95% 損益兩平點仍有差距；台積電 2027 年 CoWoS 良率預期約 98%（[[memo_Notion_AceCamp_台系晶片巨頭ASIC業務爆發_70570754_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570754)，estimate，信心低）。這與本段整體 50–55%、埋入 20–25%，國泰 11 月整體 60–65%、埋入 25–30%，以及 Aletheia 約 50% 差異很大，量測分母未明，並列待查。

- 翹曲：大尺寸、多晶粒與 SoIC、WMCM、面板級封裝推進下，翹曲管理由事後矯正轉向製程中主動控制，帶動壓力固化、非接觸式抗翹曲與精密量測設備。
- 來源：[[報告_國泰證期_2027先進封裝產業展望_20261209]]

## 2026-12-22 亞東投顧：台灣封測廠在 CoWoS 委外中的分工

- **委外邊界（estimate／中）：** 台積電保留 CoW 約 70–75% 以上，oS（載板組裝）釋出 25–33% 以上；oS 委外逾 90% 由矽品承接，日月光本體低於 10%。
- **總量：** 大和口徑的 CoWoS 年產能 2026E／27E／28E 為 144／215／275 萬片，委外比重 16.7%／25.6%／32.7%。

![[報告_亞東_2027Q1展望_封測產業_20261222_003.png]]

*亞東整理大和預估：CoWoS 年產能（千片等效晶圓）由台積電自製、日月光投控與 Amkor 組成。總量成長的同時，委外比重由 2024 年 4.8% 升到 2028E 32.7%，是封測廠受惠的核心。*

| 廠商 | 平台與客戶 | 產能或時點 |
|---|---|---|
| 矽品 | FO-EB／FO-EB-T；NVIDIA GPU、Vera CPU、Broadcom TPU、AMD | 月產能 4 萬 → 8 萬顆 |
| 日月光本體 | FOCoS-R／FOCoS-Bridge；AMD、美系網通與 CSP | 月產能 1 萬 → 2 萬顆 |
| [[6239_力成（市）]] | 510×515 mm FOPLP、2.5D EFB；Broadcom、AMD | 量產延至 2Q27 |
| [[3374_精材（櫃）]] | 承接台積電 oS，中科新線 | 設備 2027 年底至 2028 年進廠；與台積電協議第一期目標 2029 年量產 |

- 來源原文以「顆／月」標示矽品與日月光產能，與業界常用的「片／月」不同，單位待核對。

來源：[[報告_亞東_2027Q1展望_封測產業_20261222]]（亞東投顧彙整 JPM、GS、大和、野村資料，2026-12-22）。

## 2026-12-18 J.P. Morgan：CoWoS 需求首度下修、2028 年擴產轉向 OSAT

- 產能：台積電 CoWoS 月產能 2027 年底約 19.5 萬片、2028 年底 22 萬片；2028 年台積電擴產放緩、轉向大光罩 CoWoS-L、CoPoS 與 SoIC。OSAT 2028 年新增約 4 萬片／月，[[3711_日月光投控（市）]] 與 [[AMKR.US(amkor)]] 合計 10 萬片／月。SoIC 月產能 2027／2028 年底 3.5／7 萬片（estimate／中）。
- 需求：2026／27／28 年 CoWoS 總消耗下修 4%／5%／6%，為 1Q25 以來首度下修；2028 年需求年增 37%，OSAT 積極擴產下供需缺口大致可補上。

| 客戶 | 2026E | 2027E | 2028E | 修正（26／27／28） | 重點 |
|---|---|---|---|---|---|
| NVIDIA | 690 | 1,190 | 1,605 | -5%／-4%／-11% | Rubin 放量慢；Rubin Ultra 2H27、Feynman 2H28（SoIC＋7 倍光罩 CoWoS-L）；Vera CPU CoWoS-R 外包 Amkor／日月光 |
| AMD | 95 | 355 | 570 | 0%／-7%／-3% | Venice CPU 為主力，多數由日月光封裝；MI500 縮為 9 倍光罩 |
| Broadcom | 250 | 432 | 640 | 0%／+3%／+4% | TPUv7／v8i；Nexus、MTIA 等新 ASIC 開始進入預估 |
| Alchip＋AWS | 73 | 145 | 230 | -9%／-19%／-13% | Trn3 放量變慢 |
| Marvell | 31 | 25 | 55 | -11%／-38%／-31% | 以 MAIA 系列與網通專案為主 |
| MediaTek | 30 | 167 | 92 | 0%／-2%／+67% | TPUv8t 延長壽命；TPUv9 走 Intel EMIB-T 但放量慢 |
| 總計 | 1,204 | 2,354 | 3,232 | -4%／-5%／-6% | 台積電 1,134／1,939／2,482；OSAT 70／415／750 |

單位：千片／年（JPM estimate；未計良率損失）。

- 大光罩路線：9 倍、14 倍 CoWoS-L 為主要候選，但有機中介層翹曲與每片晶圓封裝顆數少使成本高；CoPoS 可能 2027 年底定案、1H29 量產；台積電也與 [[3189_景碩（市）]] 等評估 ABF 載板上直接做 RDL 的類 EMIB-T 方案。ASIC 移往 N2 後需在 SoIC 與 EMIB／CoPoS 之間取捨，2028 年後 SoIC 擴及 MTIA 600 與一款 TPUv10。
- WMCM：Apple iPhone 18 高階機種 2H26 起全面採用，消耗 2026／27／28 年 41.7 萬／72 萬／104.4 萬片。
- 來源：[[報告_JPM_台積電2330_CoWoS與先進封裝_20261218]]（J.P. Morgan，2026-12-18）。

![[報告_JPM_台積電2330_CoWoS與先進封裝_20261218_004.png]]

圖：JPM 估台積電 SoIC 月產能（千片／月），2026-12-18。

## 2026-12-26 專家調研：CPU 封裝成為 OSAT 擴產主因

受訪者任職設備商，未具名（[[memo_Notion_AceCamp_CoWoS與SiC散熱及CPU封裝增量_70570884_20261226]]，匿名專家／中低）。

- **台積電產能**：2026 年出貨約 100 萬片，年底月產能 12–13 萬片；設備交付晚了約一季，所以低於年化產能。2027 年出貨約 200 萬片，年底月產能 17–19 萬片，取決於 AP8 二、三期。
- **增量在 CPU，不在 GPU**：台積電後段專注 GPU 與 TPU，CPU 多由晶片商直接找封測廠。專家估 2027 年矽品新增 2.5–3 萬片／月、Amkor 1 萬片，加上力成，合計約 4 萬片。矽品已在下 2028 年第一至第三季的設備訂單，並向客戶收預付款。
- **統計容易重複計算**：CoWoS-S 的矽中介層由台積電做，晶粒貼合才可能外包。同一片晶圓若在台積電與封測廠各算一次，總量就會虛增。看外包數字要先分清是哪一道工序。
- **2028 年要到 2027 年 4–5 月才明朗**，專家認為 2 奈米、3 奈米與 SoIC 的能見度高，A14 較不確定。
- **CPO 光引擎切割**：矽品規劃 2027 年 400–500 萬顆／月、2028 年 1 月 1,000 萬顆／月。這是切割產能，未扣良率，主要供 NVIDIA。

### SiC 散熱：方向明確，用法未定

HBM 堆到 12 層後，產熱快過散熱，外加散熱片又有翹曲問題，液冷只能解決系統端。碳化矽導熱好，專家認為可能貼在最上層晶粒，或用在局部熱點；整片與局部使用的用量可差一個數量級。台積電也在評估用於 CoWoS，據稱 3Q27 會有少量。美光投資 Wolfspeed 的動機，專家推測與此有關，未經證實。

## 2026-12 專家訪談：中國的類 CoWoS 封裝供過於求

中國封裝廠的 2.5D 結構與台積電幾乎相同，差在良率。問題不是做不出來，而是沒有足夠的晶片可封：它們受限不能接海外訂單，國產 AI 晶片又賣得不如預期（[[memo_閱讀筆記_PEquityResearch_中國先進封裝專家訪談_20261215]]，匿名專家，信心低至中）。

- **供需：** 2026 年需求約 150–200 萬顆、2027 年 200–250 萬顆，產能遠大於此，毛利率持續下滑。約 85% 用整片矽中介層，15% 用局部矽橋。
- **分工：** 通富微電的訂單主要來自寒武紀；沒有自製能力的廠商把中介層交給中芯或華虹。
- **上游限制：** 國產 AI 晶片至少要 HBM3，中國只有一家能做且量極小。
- **口徑矛盾：** 另一位從伺服器組裝端觀察的專家，稱 2027 年國產 AI 卡的預算需求為 550–600 萬張，寒武紀出貨約 60 萬張、崑崙芯約 30 萬張（[[memo_閱讀筆記_PEquityResearch_中國AI算力與國產晶片專家訪談_20261221]]）；與上面的 200–250 萬顆差距很大，未裁定。

## 暫時接著與解鍵合設備

薄晶圓加工時要先黏在載板上，完成後再分離。雷射解鍵合讓雷射穿過玻璃載板、使膠層失效，不必施加機械外力。整理文章列出的格局如下（[[memo_Notion_AceCamp_HBM雷射解鍵合與超薄切割設備_70570877_20261226]]，未註明原始來源／低）：

| 環節 | 主要廠商 | 重點 |
|------|----------|------|
| 暫時接著與解鍵合 | EVG、SUSS | 與三大記憶體廠長期共同開發，已跨多代 HBM 驗證 |
| 隱形切割與薄化分片 | DISCO | 海外品牌約占九成 |
| 整合雷射剝離 | [[8035.JP(tokyo electron)]] | 照射、移除與清洗同機完成，矽載板可重複用 |
| 中國業者 | 大族、華工、德龍、海目星、萊普 | 多在小量驗證，單價約 180–280 萬人民幣 |

認證通常要 1–2 年，看破片率、厚度均勻性、金屬污染與長時間穩定性。材料端的相關台廠見 [[3595_山太士（興）]]。

## 相關頁面

- [[7669_碩正（興）]]
- [[6196_帆宣（市）]]
- [[7730_暉盛（市）]]
- [[6788_華景電（櫃）]] — AMC 廠務設備，受惠台積電建廠、中國記憶體廠裝機與先進封裝／面板級封裝
- [[分析_ASIC分工與過手收入的獲利驗證_日期待確認]]
- [[分析_Agent_CPU需求與Rubin成本口徑交叉檢查_20261028]]
- [[分析_先進封裝材料的功能層與量產證據_20260719]]
- [[分析_先進封裝設備的製程驗證與量產節拍_日期待確認]]
- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[分析_封裝設備驗證與OSAT價值分工_20260706]]
- [[分析_導線架成本轉嫁與重複下單驗證_20260707]]
- [[分析_玻璃基板應用邊界與TGV合格製程_20261002]]
- [[技術_半導體設備腔體耗材]]
- [[分析_2026-10-15_台積電3Q26法說與AI硬體券商更新]]
- [[分析_2027加速器供電與ASIC價值移轉_20261001]]

- [[603005.CN(crystal_optech)]]
- [[688820.SH(sj_semiconductor)]]
- [[分析_20260829-30專家紀要受訪公司辨識與追蹤]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[8028_昇陽半導體（市）]]
- [[分析_昇陽半導體再生晶圓與薄化雙引擎_20260910]]
- [[技術_大模型推理經濟學]]
- [[6643_M31（櫃）]]
- [[技術_FOPLP]]
- [[分析_CP_FT_BI_SLT測試產業與外包]]
- [[分析_晶片尺寸擴大與面板級封裝2026]]
- [[分析_聯發科AI_ASIC]]
- [[分析_先進封裝與RDL]]
- [[技術_垂直供電VPD]]
- [[技術_矽電容]]
- [[7828_創新服務（櫃）]]
- [[NVDA.US(nvidia)]]
- [[技術_HBM高頻寬記憶體]]
- [[技術_NAND快閃記憶體]]
- [[技術_混合鍵合]]（SoIC Hybrid Bonding 技術原理）
- [[技術_CPO]]（COUPE 光引擎封裝整合）
- [[技術_玻璃基板]]（Glass Substrate / CoPoS 下一步）
- [[技術_800VDC供電架構]]（Rubin Ultra/Kyber 供電需求）
- [[供應鏈_先進封裝載板]]（ABF/玻璃基板/2.3D 混合基板供應鏈）
- [[3711_日月光投控（市）]]（FOCoS 投資面：AMD Venice 合約、LEAP 產能）
- [[5234_達興材料（市）]]（TBM／RL、PSPI 與先進封裝材料）
- [[7768_頌勝科技（市）]]（[[技術_CMP]] Pad／Membrane）
- [[3455_由田（櫃）]]

## 2026-09-30／10-01：封裝面積、良率與價值含量

JPM 模型台積電／非台積電 CoWoS 類年底月產能：2027 200／60 千片、2028 225／95 千片；SoIC 2026／27／28 為 26／35／70 千片。這是券商產能估計，與 WMCM、CoW／WoS 外包與產業總量需先校準分母。

Aletheia 把 TPU v9 Humufish／Triggerfish 放在 1H28 EMIB-T；其中 Google 設計 compute、聯發科處理 I/O／其他整合，後續可能增加 HBM base die 內容值。v10 Merope／Icefish 以更多 compute、base、I/O 與 HBM 堆疊拉動 SoIC；Merope 合計約 44、Icefish 約 46 顆邏輯／HBM 元件，較 v9 約 24 顆提高整合複雜度，是研究版設計，不是官方 BOM。

2.5D 的橋接／RDL 連接與 3D hybrid bonding 可同時使用：垂直堆疊縮短訊號路徑，但測試、KGD、熱阻、翹曲、對位與重工成本更重要。良率會隨多晶粒組合、bridge 製程及封裝階段而異，不能把某次 coupon 的良率套到最終良品。

> [!warning] 良率不可直接排序
> JPM 9-30 EMIB-T **基板**約 55%–60%；Aletheia 10-01 **封裝製程**約 50%、HVM 目標 80%；國泰 Intel IR 稱已達要求但未提供同分母數值。三者並列、待確認測試車與量測階段，不以數字高低直接判定誰正確。

## 2026-09-22：GLink3D／APT 與 TK 工程邊界

[[3443_創意電子（市）]] 的 APT 把 HBM、die-on-die 3D堆疊、2.5D die-to-die互連與外部PCIe／SerDes納入共同設計。GLink3D／UCIe-3D 是垂直互連與實作IP，CoWoS／InFO 是橫向封裝與製造平台；兩者可以疊加，不能把授權IP等同晶圓代工或完整量產案。

| 工程層 | 流程／必要參數 | 瓶頸與驗證 |
|---|---|---|
| IP／互連 | PHY／controller、TX／RX大小、pitch／TSV／HB陣列與子系統整合 | 各die製程、訊號／時脈、測試協定及介面規格匹配，不能只比理論頻寬 |
| 3D前後端實作 | top／bottom die floorplan、跨die STA／power sign-off、3D DFT | 走線／bump與PDN共同收斂；KGD篩選與跨die測試可降低昂貴封裝報廢 |
| PI／SI／thermal co-design | 上下die與晶粒／封裝／系統共模擬、驗證流程 | 路徑雖縮短，垂直熱阻、電壓降、EM、翹曲／對位與散熱仍可能限制yield |
| 製造與交付 | stack／package設計、qualification item與硬體、characterization、yield／DOE | 製程移轉與量產穩定性、測試相關性及供應商驗證，不能由tape-out直接推收入 |

TK2 在客戶已交 GDSII 後，仍可負責中介層／RDL／基板、bump routing、SI／PI／熱、CP／FT與qualification；TK3承接已建立流程，仍須test correlation、良率／品質與產能管理。多晶粒架構可提高工程內容，但 Aletheia 所稱「TK3 毛利提升至low teens」為商業thesis／中低信心，不能當已公告通用定價。

![[報告_Aletheia_創意電子首次覆蓋_20260922_p005.png]]
圖說：p5 **圖7／8**呈現 APT、GLink3D與共同工程流程；同頁圖6的TPUv8變體／設計方有內部倒置，不能以它確認世代設計分工或得標。

Google Icefish、HBF與COUPE PIC／EIC後段整合仍為研究選擇權；CPO接洽不等於已取得整體Turnkey合約。完整交付邊界見 [[技術_AI推論與ASIC平台]]，現金／量產驗證見 [[分析_創意COT獲利與營運資金驗證_20260922]]。

來源：[[報告_Aletheia_創意電子首次覆蓋_20260922]]（2026-09-22，p4–5、8–14；技術轉述／中，客戶與財務thesis／中低）。

## 來源

- [[memo_Notion_AceCamp_台系晶片巨頭ASIC業務爆發_70570754_20270101]]（2027-01-01；匿名專家，EMIB／CoWoS 良率）
- [[memo_閱讀筆記_富邦_2027至2028半導體展望_20261215]]（2026-12-15）
- [[memo_閱讀筆記_PEquityResearch_中國AI算力與國產晶片專家訪談_20261221]]（2026-12-21）
- [[memo_閱讀筆記_PEquityResearch_中國先進封裝專家訪談_20261215]]（2026-12-15）
- [[報告_亞東_2027Q1展望_封測產業_20261222]]（亞東投顧，2026-12-22；CoWoS 委外分工、測試環節報酬）
- [[報告_國票_2027年電子展望_20261221]]（國票投顧，2026-12-21；台積電 2／3nm 與 CoWoS 產能、CoPoS 遞延）
- [[報告_JPM_台積電2330_CoWoS與先進封裝_20261218]] — J.P. Morgan，2026-12-18；CoWoS 需求首度下修 4%／5%／6%、OSAT 2028 年合計 10 萬片／月、SoIC 3.5／7 萬片、CoPoS 1H29。
- [[報告_兆豐_2027電子產業展望_20261204]]（兆豐投顧，2026-12-04；2027 電子產業展望）
- [[報告_國泰證期_2027先進封裝產業展望_20261209]] — 國泰證期，2026-12-09；CoWoS 2026／27 年底 14／20 萬片、日月光 oS 占比 82.5%、EMIB 良率 50–55%、翹曲管理。
- [[活動_日月光投控3711_專家會議_20261125]] — 日月光專家會議，2026-11-25；全製程工序、CoWoS US$10,000–13,000 報價與 OS +10–12% 成本轉嫁、均華／K&S／竑騰設備瓶頸、2026–2028 產能口徑。
- [[報告_Aletheia_創意電子首次覆蓋_20260922]] — Aletheia Capital，2026-09-22；GLink3D／APT原理、TK後段工程與選擇權。

- [[報告_Aletheia_2027AI加速器關鍵變化_20261001]] — Aletheia Capital，2026-10-01；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[報告_JPM_台積電擴產與財測_20260930]] — J.P. Morgan，2026-09-30；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。

- [[報告_MorganStanley_台積電3Q26預覽與聯電2027_20261005]] — Morgan Stanley，2026-10-05；CoWoS／OSAT／SoIC／CoPoS／EMIB 產能與四方案比較。
- [[memo_AceCamp_盛合晶微CoWoS-L封裝_20260820]] — AceCamp Tech 匿名專家會議，2026-08-20（中國境內 CoWoS 類封裝產能與供給瓶頸；客戶、產能與良率皆待查證）。
- [[memo_日月光_CoWoS_CPO_專家會議_20260520]] — 日月光／矽品供應鏈專家會議，2026-05-20；CoWoS TSV 孔徑 3–5 µm、深寬比約 10:1–20:1，屬專家估計、信心中
- [TSMC CoWoS® 官方技術頁](https://3dfabric.tsmc.com/english/dedicatedFoundry/technology/cowos.htm) — TSMC，2026-09-09 擷取；CoWoS-L 的 RDL-based interposer、嵌入式 LSI 與 eDTC 官方定義
- [CoWoS Architecture Evolution for Next Generation HPC on 2.5D System in Package](https://doi.org/10.1109/ECTC51909.2023.00174) — TSMC，IEEE ECTC 2023；LSI-1／LSI-2 保留 TSV，RI 使用 TIV 作垂直互連
- [[報告_DIGITIMES_AI扇出型面板級封裝_20260822]] — DIGITIMES，下載日 2026-08-21；FOPLP 面積效率、RDL、翹曲與 TGV 瓶頸
- [[報告_先進封裝技術發展方向_20260722]]（定錨産業筆記，2026-07-22；CoPoS 台股映射表、WMCM産能爬坡、EMIB-T ECTC 2026、JPM SBR 07-21 執行風險）
- [[報告_IMAPS_JohnLau_2.3D整合FOCoS綜述_20230501]] — IMAPSource Proceedings（John H. Lau，Unimicron），2023-05-01；2.3D 整合定義、FOCoS chip-first/chip-last 製程與各家（STATSChipPac/MediaTek/TSMC InFO/Amkor SWIFT/Samsung/SPIL/Shinko/Unimicron）2.3D 方案
- [[報告_JMEP_JohnLau_Chiplet水平互連綜述_20230401]] — IMAPS JMEP（John H. Lau，Unimicron），2023-04-01；矽橋全景（EMIB/DBHi/LSI/FO-EB/sFOCoS/S-connect/EFI）、sFOCoS vs FOCoS-CL 可靠度翹曲、FO-EB-T TSV 55% 電阻改善、UCIe 1.0 規格
- [[報告_IMAPS_Deca_MSeries_FOCoS_20231110]] — IMAPSource Proceedings（Deca × ASE），2023-11-10；Adaptive Patterning 無光罩 LDI、600mm 面板、5µm L/S 單層佈線 FOCoS 設計實證
- [[報告_MS_CoWoS分配NVDA_Google_TSMC_20260623]]（Morgan Stanley，Charlie Chan，2026-06-23；2027 初步 CoWoS 分配；NVIDIA 910k CoWoS-L；MediaTek 180k→3.6mn ZebraFish；Broadcom 365k→含 SunFish/Ironwood；**TriggerFish（2nm inferencing TPU）首次提及**；Vera CPU 5.75mn/Venice CPU 6.75mn；ABF/T-Glass 為 MTK 出貨 upside 的瓶頸）
- 報告_MS_AI供應鏈_CoWoS2027分配_20260708（Morgan Stanley，Charlie Chan，2026-07-08；2027 全球 CoWoS 分配 2,664k 片、Rubin 7mn 晶片/90k racks、AMD MI455/MI450、Google TPU 進度、Meta Apollo）
- [[報告_廣發香港_日月光3711_20260701]]（廣發香港，2026-07-01；ASE LEAP 容量 15/45/55kwpm（end-2026/27/28）；Amkor 10/33/45kwpm；CoWoS 外包漲價 10-20%）
- [[報告_Nomura_亞洲AI半導體_20260630]]（Nomura，2026-06-30；TSMC CoWoS 2026F 1,100kpcs→2027F 目標 2,000kpcs / 模型 1,800kpcs；WoS 瓶頸論；CoPoS 2H28 目標 700-800kpcs；SoIC 2027F 翻倍（CPO）、2028F 再翻倍（Feynman GPU-on-GPU））
- [[260702_gs_TSMC]]（高盛，2026-07-02；台積電 2027E CoWoS 含 WMCM 產能上修至 280kwpm／年 2,730k 片、2026-28 年 1,275k/2,730k/3,480k，2027E capex US$78bn；詳見 [[2330_台積電（市）]]）
- [[報告_JPM_台積電CoWoS先進封裝_20260709]]（J.P. Morgan，2026-07-09；CoWoS 客戶需求 2026/27/28E 124/238/332 萬片；TSMC 自有產能 115k/190k/225k wfpm；OSAT 15k/50k/85k wfpm；NVIDIA/AMD/Broadcom 客戶分配；TSMC FY26E Rev NT$5,342B EPS 103.97，FY27E NT$7,192B EPS 138.24，OW TP NT$3,100）
- [[報告_富邦_2027-2028半導體展望CoWoS模型_20261022]]（富邦投顧，2026-10-22；2028 年 CoWoS／FoCoS／EMIB 有效產能、BOM 與 HBM 成本、產品 TDP 與 IT 容量模型）
- [[報告_富邦_2027年半導體展望_20260728]]（富邦投顧，2026-07-28；CoWoS／FoCoS 產能、客戶配置、Rubin／Rubin Ultra 晶片產出、HBM4 成本、替代機架與 Intel EMIB）
- [[研究導引_AI硬體架構資源總覽_202607]]（自研讀書導引，2025-07 至 2026-07 文獻彙整，2026-07）
- TSMC ECTC 2025 論文：Direct-to-Silicon Liquid Cooling Integrated on CoWoS Platform（量測 0.055°C/W，>2.6kW TDP）
- JEDEC JESD270-4（HBM4 規格）；SK Hynix、Samsung、Micron 2026-06 完成 Rubin 認證
- [[活動_達興材料法說_20260814]] — 統一投顧，2026-08-14（RL／TBM、CoWoS 材料驗證與量產進度）
- [[活動_頌勝科技法說_20260814]] — 頌勝科技法說 memo，2026-08-14（CMP Pad／Membrane 與 CoWoS／SoIC 應用）

- [[分析_AgenticAI光互連與先進封裝瓶頸_20260916]]
- [[報告_國泰證期_晨會聯發科聯亞光寶科鴻海頎邦新應材ABF_20261102]]（2026-11-02）
- [[報告_國金證券_電子週報CoWoS漲價AI端側_20261101]]（2026-11-01）
- [[報告_玉山_2027AI趨勢先進封裝玻璃基板光傳輸散熱_20261102]]（2026-11-02）
- [[報告_華南投顧_第四季總經股市產業展望_20261102]]（2026-11-02）

## 2026-10-05 MS Foundry Floorplan：CoWoS、CoPoS、SoIC 與 EMIB 比較

**產能（年底月產能，12 吋約當，MS estimate）**

| 陣營 | 2023 | 2024 | 2025 | 2026E | 2027E | 2028E | 備註 |
|------|------|------|------|-------|-------|-------|------|
| 台積電 CoWoS | 13 | 32 | 70 | 130 | 200 | 260 | 2028 擴產集中 Arizona AP9／10，可能含 AP7 |
| 非台積電（Amkor／聯電／日月光） | 5 | 6 | 23 | 50 | 80 | 110 | 日月光／矽品 FoCoS＋CoWoS 30→50–60；Amkor 30→55–60（2027→2028） |
| 台積電 SoIC | — | — | — | — | 約 40 | — | — |
| 台積電 CoPoS | — | — | — | — | — | 5–10 | 2029E 10–20，取決於試產 |
| Intel EMIB-T（平均） | — | — | — | 約 5 | 15–20 | 40–45 | 多數供 [[2454_聯發科（市）]]／Google Humufish |
| Intel EMIB-M（平均） | — | — | — | 約 110 | 約 95 | 約 95 | 部分轉 EMIB-T；客戶含 Trainium3／4 與 Intel server CPU |

![[報告_MorganStanley_台積電3Q26預覽與聯電2027_20261005_006.png]]
> 台積電中介層尺寸路線：CoWoS-S 1.5→3.3 倍光罩，CoWoS-L／R 由 3.3、5.5 倍擴至 2027 年 9.7 倍（1 倍光罩約 830mm²）。9.7 倍是 MS 比較表中 CoWoS 與 CoPoS／EMIB 的分界。

**四種方案比較（MS 整理）**

| 項目 | CoWoS | CoPoS | SoIC | EMIB |
|------|-------|-------|------|------|
| 維度／層級 | 2.5D／晶圓級 | 2.5D／面板級 | 3D／晶粒堆疊 | 2.5D／基板級 |
| 頻寬 | 高 | 低 | 最高 | 低 |
| 大晶片面積效率 | 低 | 高 | NA | 高 |
| 生產甜蜜點 | 小於 9.7 倍光罩 | 大於 9.7 倍 | 大於 9.7 倍 | 大於 9.7 倍 |
| 9.7 倍光罩成本（含良率） | 高 | 理論低 | 最高 | 理論低 |
| 技術成熟度 | 高 | 低 | 中 | 低 |
| 散熱挑戰 | 中 | 理論低 | 最高 | 理論低 |
| 客戶考量 | 可靠、上市快／成本高 | 大晶片成本效率／台積電尚未供應 | 突破平面限制／高成本與散熱 | 大晶片成本效率／執行風險 |

- MS 認為未來晶片會混搭：CoWoS 做橫向整合、SoIC 做垂直堆疊。部分台積電客戶已用測試載具評估 EMIB-T，原因是大晶片、成本較低與第二供應源；台積電的顧慮在於是否把前段運算晶粒交給競爭對手 Intel 做後段封裝。
- 大晶片需求：MS 調查稱 [[2454_聯發科（市）]] 初期以約 14 倍光罩處理 TPU v10 IceFish，CoWoS 或 CoPoS 能否支援是台積電 2026-10-15 法說焦點。
- 與既有估計並列：MS 台積電 2027 年底 200 kwpm（自有）對 JPM 自有 190K、GS 含 WMCM 280 kwpm、UBS 產業總量 27 萬片；口徑不同，不直接比較高低。

來源：[[報告_MorganStanley_台積電3Q26預覽與聯電2027_20261005]]（Morgan Stanley，2026-10-05；estimate／中）。

## 2026-09-22 UBS ASIC／CPU 需求模型

- UBS 將 2027 年底 CoWoS 產業產能預估由 26 萬片/月上調至 27 萬片/月，並估 2026 年底約 16 萬片/月；上修主因是 CPU、客製 ASIC 與大封裝異質整合，而非單一 GPU 平台。
- 同一模型預期 OSAT CoW 供給加速擴張，日月光約由 2 萬片/月（2026 年底）升至 7 萬片/月（2027 年底）；Intel EMIB-T／CoPoS 仍可能與 CoWoS 並存，不能據此推斷現有 CoWoS 需求已被替代。

來源：[[報告_UBS_ASIC_CPU驅動CoWoS擴產_20260922]]（UBS，2026-09-22；券商 estimate／中信心）。
- [[5443_均豪（櫃）]] — 先進封裝 3D AOI、RDL 白光干涉量測
- [[8064_東捷（櫃）]] — 玻璃載板／玻璃核心基板雷射修、解、開、切設備

## 2026-12-04 兆豐：2027 年 CoWoS 總產能估 234 萬片，ASIC 份額上升

- **產能（兆豐 estimate／中）**：台積電 CoWoS 年產能 2026F 下修至 117 萬片、2027F 上修至 186 萬片，年底月產能由 12 萬片擴至 17 萬片；CoWoS-L 占比 2027 年升至 68%。非台積（Amkor、ASE、SPIL）2026／2027 年估 24／48 萬片，外溢客戶以 NVIDIA、AMD、Broadcom 為主；2027 年總產能約 234 萬片。
- **客戶分配（以台積出貨片數計）**：NVIDIA 2026／2027 年 587／930 千片，份額 51%／50%；聯發科 2027 年取得約 50% Google TPU 業務，份額由 1% 升至 12%；Broadcom 由 23% 降至 19%，AWS 由 11% 下降。
- **AI 晶片出貨**：兆豐估由 2025 年 1,036 萬顆增至 2027 年 2,403 萬顆（2026／27 年 YoY +39%／+67%），ASIC 2027 年 1,333 萬顆、占比由 37% 升至 55%，超越 GPU。
- 來源：[[報告_兆豐_2027電子產業展望_20261204]]
