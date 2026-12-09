---
title: "TSEM.US(tower semiconductor)"
ticker: "TSEM"
market: US
exchange: NASDAQ
sector: 矽光子晶圓代工 / 類比特殊製程
tags:
  - 公司/TowerSemi
  - 技術/矽光子
  - 技術/CPO
  - 環節/晶圓代工
  - 產業/光通訊
updated: 2026-11-30
aliases:
  - Tower Semiconductor
  - TSEM
  - 高塔半導體
related_companies:
  - "[[2330_台積電（市）]]"
  - "[[GFS.US(globalfoundries)]]"
  - "[[LITE.US(lumentum)]]"
  - "[[COHR.US(coherent)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[MRVL.US(marvell)]]"
  - "[[SMTC.US(semtech)]]"
---

# TSEM.US(tower semiconductor)

## 基本資料

| 項目 | 內容 |
|------|------|
| 全名 | Tower Semiconductor Ltd. |
| 代號 | TSEM（Nasdaq） |
| 成立 | 1993年；總部以色列 |
| 業務定位 | 純晶圓代工（pure-play foundry），專注高附加值類比特殊製程 |
| 主要製程 | 矽光子（SiPh）、矽鍺（SiGe）、RF SOI、電源管理、影像感測 |
| 市場 TP（一致目標）| USD 307.57（2026-07-02 Bloomberg 共識）|
| 股價（2026-07-02）| USD 245.46（隱含漲幅 25.3%）|

## 圖片 / 架構圖

![[Optical Networking 260417 GS AI scale out scale up_005.png]]
*圖（Goldman Sachs，2026-04-17）：全球光通訊供應鏈地圖，Tower Semi 位列 SiPh 晶圓代工廠（與 TSMC、GF、SilTerra、UMC 並列），同時也是 InP 磊晶（SiGe RAM）平台。*

## 供應鏈位置

**矽光子晶圓代工市場的第二大玩家**（僅次 TSMC）：Tower 是全球最早商用化矽光子製程的純晶圓代工廠之一，市佔率高且已大規模驗證。與 TSMC COUPE 路線差異在於：Tower 為 foundry 開放平台，客戶可整合自有 EIC/PIC 設計，不必綁定 TSMC 生態；即使最終 CPO 封裝交由 TSMC，矽光子晶圓仍可由 Tower 供應。

主要 SiPh 客戶群：AI 資料中心（hyperscaler 光收發模組）、光通訊網路廠商。

| 製程平台 | 技術特色 |
|---------|---------|
| 矽光子（SiPh）| 成熟商用；1.6T 量產中，3.2T InP 異質整合中 |
| 矽鍺（SiGe）| 高速 ADC/DAC；RAM 擴充計畫 5× |
| RF SOI / RF SSOI | 5G / Wi-Fi 前端；200mm→300mm 世代移轉 |
| 電源管理 IC | 行動與工業 PMIC |
| 影像感測 | 高階 CMOS 影像感測器 |

## 矽光子業務關鍵數據（Yuanta，2026-07-01）

| 指標 | 數值 |
|------|------|
| 2025 Q4 SiPh 季營收 | USD $80–95M |
| 2027E 年化 SiPh 營收（5× 擴產後）| USD $1.6–1.9B |
| 2027 產能保留合約總額 | **USD $1.3B**（已收 ~20% 預付款）|
| 2028 合約 | 金額將再提高（未揭露）|
| 整體產能成長（2025–2027）| +30%（含 5× SiPh 擴充）|

**產能動態：**
- 目前整體需求高於現有產能；多數客戶仍採配額制（RF Mobile 為例外）
- 2029 年初：日本 Fab 7「鏡像廠」完工，主要承接矽光子與 SiGe 擴產；與 Novaton 協議後 Fab 11X（200mm）移交，Tower 專注 300mm
- 短期評估重啟四年前關閉的日本舊廠，填補 2029 年前缺口

## 3.2T 路線圖

Tower 在 3.2T 矽光子路線同樣領先。重點：
- 已具備完整製程；一名客戶正量產爬坡中
- InP 異質整合（IMP：InP-on-Si）技術已成熟，已發布相關新聞稿
- 與 Coherent 合作展示**無異質整合材料的純矽 3.2T 方案**
- 從多條技術途徑推進（pure silicon + InP integration + 其他材料）

> **Q4：「條條大道通台積」回應**
> CPO 封裝若走 TSMC COUPE 路線，SiPh 晶圓仍可由 Tower 供應——Tower 可保持獨立地位。CPO 複雜度極高，NPO 可能作為過渡；即使部分客戶偏好 TSMC 一站式，也有客戶不願依賴單一供應商。

## EDA / 設計生態

Latitude Design Systems（之光半導體）是 Tower SiPh 平台的 EDA 合作夥伴，提供 PIC Studio（PhotoCAD + pSim + pVerify），支援 Tower PDK 的電光共設計。設計夥伴涵蓋 Ansys、Cadence、Siemens、Synopsys、Luceda 等主流 EDA 工具鏈。

## 券商評等（2026-07-02）

| 券商 | 目標價 | 隱含漲幅 |
|------|-------|---------|
| GF Securities | USD 270 | +10% |
| Craig-Hallum | USD 325 | +32% |
| Wedbush | USD 300 | +22% |
| Citic Securities | USD 316 | +29% |
| 市場一致目標 | USD 307.57 | +25.3% |

資料來源：[[Yuanta Tower Semiconductor silicon photonics AI datacenter capacity reservation 260701]]、[[CPO 250815 Latitude silicon photonics supply chain]]、[[Optical Networking 260417 GS AI scale out scale up]]

## 時間軸

| 時間 | 事件 |
|------|------|
| 2025 Q4 | SiPh 季營收 $80–95M |
| 2026 全年 | 整體產能提升至年化 $920M 規模 |
| 2027E | 5× SiPh 擴產完成；年化 SiPh 營收 $1.6–1.9B；$1.3B 產能保留合約交貨 |
| 2028E | 產能保留合約金額再提高；3.2T 客戶量產爬坡 |
| 2029 年初 | 日本 Fab 7 鏡像廠新增產能逐步釋放 |

### 2026-08-24 研究更新

開源證券 2026-08-18 首次覆蓋報告將 Tower 的成長主軸由「矽光子擴產」進一步量化為 RF Infrastructure 業務放量與 Fab 7 權益重組：2025 年該分部營收約 4.2 億美元，2026Q2 約 2.25 億美元、占公司營收 49%；報告估 2026–2028 年營收為 18.89／31.23／54.75 億美元、歸母淨利為 3.68／7.42／14.74 億美元，均屬券商 estimate。

報告指出，截至 2028 年的規劃矽光產能逾 70% 已預訂或進入預訂流程，客戶包括 [[NVDA.US(nvidia)]]、[[MRVL.US(marvell)]]、中際旭創、[[COHR.US(coherent)]] 與 [[SMTC.US(semtech)]]；公司累計披露資本支出約 49.2 億美元，並規劃日本 300mm 矽光／矽鍺擴產。這些客戶與份額敘述為券商整理或估計，不能直接視為已確認訂單。

| 時間 | 新增催化劑 | 類型 | 資訊邊界 |
|---|---|---|---|
| 2027-04（預估） | Tower／NTCJ 交易若完成，Fab 7 權益由 51% 提升至 100% | 重組 | 券商估計，取決於交易條件 |
| 2027Q4（預估） | 日本 Arai Fab 6 改造之 300mm 矽光／先進封裝產線具備量產能力 | 量產 | 公司規劃／券商整理 |
| 2028（預估） | 矽光產能擴張與客戶預訂轉為營收 | 放量 | 券商 estimate |

來源：[[報告_開源證券_Tower半導體矽光代工_20260818]]（開源證券，2026-08-18）。

### 2026-10-24 量子曝險（PhotonCap）

PhotonCap 查核 Tower 自 2021 年以來的揭露，量子公司以合作夥伴身分出現的案例只有 Xanadu（2026-02 擴大合作），2025 年報正文未出現 quantum 一字；超導路線無公開資料。PhotonCap 將 Tower 定位為「附帶量子選項的 AI 矽光子代工」，量子曝險明顯低於 [[GFS.US(globalfoundries)]]。Xanadu 同時於 2026-10-06 宣布與 GF Malta 300mm 線多年期合作。詳見 [[技術_量子晶圓代工]]。

來源：[[memo_PhotonCap_量子晶圓代工與隔離產線_20261024]]（PhotonCap，2026-10-24）。

## 相關頁面

- [[技術_量子晶圓代工]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[供應鏈_AI光互聯]]
- [[技術_矽光子（SiPh）]]

## 2026-12-08 群益講座：TGS USA 2026 與矽光子營收目標

- 2026 Q4 矽光子年化營收目標 US$1.1bn，約 2025 年矽光子營收 5 倍；3Q26 營收 US$526mn（年增 33%），矽光子 US$240mn 占 46%，毛利率 34.0%（去年同期 23.5%）；4Q26 財測中位數 US$600mn，2027 Q1 年化營收 US$2.4bn+。
- 客戶已承諾 2027 年矽光子訂單 US$1.3bn；目標營收模型由 US$2.84bn 上調至 US$3.6bn（尚未計入 InP 雷射與 TFLN 調變器），新增 US$760mn 營收中 US$510mn 轉為毛利、US$450mn 轉為淨利。
- 矽光子投片產能 2026 年底為 3Q26 的 2 倍，2027 Q4 日本 300mm Track 1 就緒後達 3 倍，產能有客戶長約與預付款支撐，長約延到 2029。
- 平台：PH18M、PH18DA（200mm）、TPS45PHD（300mm）；10+ 家客戶打樣 NPO，InnoLight 首顆 16 通道 NPO 於 PH18M 初期量產；與 Coherent 展示 420 Gb/s 純矽 MZM；OpenLight PH18DA 晶圓級光電篩選與 burn-in 並與 Advantest 合作量產測試；SiGe H6 製程 2026 年量產，Semtech 簽美、以、日 SiGe 多年產能合約；BCD 瞄準 AI 機櫃 800V 直流供電。
- 定位：只供應光晶片，不進 CoWoS／CPO 先進邏輯封裝；2025 年全球代工市占 0.89%（第 7），GlobalFoundries 3.87%（第 5）。
- 來源：[[報告_群益講座_3.2T光電晶片測試與量產_20261208]]

## 來源

- [[報告_群益講座_3.2T光電晶片測試與量產_20261208]] — 群益講座（Latitude Design Systems），2026-12-08；矽光子年化 US$1.1bn 目標、2027 年 US$1.3bn 承諾訂單、目標模型 US$3.6bn。
- [[CPO 250815 Latitude silicon photonics supply chain]]（2025-08-15）
- [[Optical 260703 Daiwa AIDC interconnect OT NPO CPO OCS]]（2026-07-03）
- [[Optical Networking 260417 GS AI scale out scale up]]（2026-04-17）
- [[Yuanta Tower Semiconductor silicon photonics AI datacenter capacity reservation 260701]]（2026-07-01）
- [[報告_開源證券_Tower半導體矽光代工_20260818]]（2026-08-18）
- [[memo_PhotonCap_量子晶圓代工與隔離產線_20261024]]（PhotonCap，2026-10-24；量子曝險僅 Xanadu）

- [[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]] — 匿名專家訪談，日期不詳（2026-10-30 收錄；CPO 無源器件與 OCS 供應鏈，判讀見 [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]，低信心）

- [[報告_BofA_矽光子代工競爭_20261127]]（2026-11-27）

## 2026-11-27 BofA：矽光子代工之爭，Tower 維持領先（BUY，PO $310）

- 定位：BofA 認為 Tower 仍是最大的獨立（merchant）SiPho 代工廠，客戶基礎最廣、可插拔模組地位最強，具整合雷射能力與 NPO 路線，目前聚焦可插拔與 NPO，也與領先 CPO 平台合作 CPO 專案。主要客戶：中際旭創（Innolight）、新易盛（Eoptolink）、[[COHR.US(coherent)]]、[[MRVL.US(marvell)]] 等。
- 營收能見度（公司揭露／BofA 整理）：3Q26 SiPho 年化營收約 US$960mn，4Q26 目標約 US$1.1bn；2027 年已簽約營收至少 US$1.3bn，有約 US$290mn 客戶預付款支持。日本 Track 1+2 擴產使 300mm 產能增為四倍至 40k 片／月（300mm 約當）。另生產 SiGe EIC，200mm 內建雷射 SiPho 晶圓已量產。
- 競爭：BofA 預期 Tower 與 STMicro 憑高稼動、300mm 規模與單一光引擎較高的零件含量，在獨立供應商中毛利最佳；2028 年起新產能大量開出、新進者增加，商品化風險上升。
- 評等：BUY，PO US$310（18x 2028E EV/EBITDA），11-27 股價 US$121.74。
- 來源：[[報告_BofA_矽光子代工競爭_20261127]]（BofA Global Research，2026-11-27）。

> [!warning] 市占口徑並列
> 既有資料記 Tower 全球 SiPh 市占 60–70%（Latitude／Yuanta）與 2025 年約 42%（開源證券）；BofA 2026-11-27 僅稱其為最大獨立代工廠，並指出因產品範圍不同與台積電自用 CPO 模式，市占難以明確界定。三者並列，不裁定。
