---
title: "VRT.US(vertiv)"
ticker: "VRT"
market: US
exchange: NYSE
sector: 資料中心電源 / 熱管理
tags:
  - 公司/Vertiv
  - 產業/AI伺服器
  - 技術/800VDC
  - 環節/電源
updated: 2026-11-13
aliases:
  - Vertiv
  - 維諦
  - VRT
  - UPS
related_companies:
  - "[[NVDA.US(nvidia)]]"
  - "[[GEV.US(ge_vernova)]]"
  - "[[6409_旭隼（市）]]"
image_status: "待補來源圖"
---

# VRT.US(vertiv)

## 基本資料

Vertiv 是資料中心電源與熱管理（含 UPS、power rack、配電、液冷）的領導廠商，是 AI 機櫃供電架構轉換（含 800VDC / HVDC sidecar）的核心受惠者之一。營收驅動來自 AI 資料中心的電力與散熱基礎設施擴張。供應鏈位置：資料中心電力鏈核心廠商，服務 hyperscaler 與 Neocloud 的機櫃級供電。資料來源：SemiAnalysis 800VDC note（2026-06-09）。

### 2026-10-21 Goldman Sachs 800VDC 入門（Buy）

- 資料中心約占營收 85%（雲端與代管客戶逾 50%）。2026 Investor Day：2025–30 年推論算力 CAGR 38%、訓練 11%、傳統 10%；資料中心市場 CAGR 約 18%–20%（雲端與代管 23%–25%）；2026–30 年累計新增 140GW、每年 20–35GW；每 MW 內容價值 US$3.25–3.75mn（較前次區間高 10%–15%）。
- 與 NVIDIA 開發 800VDC：PowerDirect 5000 sidecar（最高 900kW，釋出 8–16U 給運算）驗證中、2027 年初推出；另開發 MVDC UPS 與 SST、集中式整流器；預期 sidecar 1H27、原生 800V 2H27 開始、2028 年放量。
- 來源：[[報告_GoldmanSachs_800VDC電氣設備入門_20261021]]（Goldman Sachs，2026-10-21），信心中高。

## 核心技術／競爭優勢

- **電源機櫃 / sidecar 轉型**：無論匯流排是 400V 或單端 800V，sidecar/power rack 轉型照走，使 Vertiv 對架構選擇相對中性。
- **Computex 2026 展示 grey-space power rack**：把 PSU 與 PDU 移到 IT room 外，保留珍貴的 white space，獲 SemiAnalysis 正面評價。
- 大型 UPS 業務：800VDC 延後反而延長其壽命。

## 產品與應用

| 產品 / 服務 | 應用 | 相關客戶 / 下游 |
|-------------|------|-----------------|
| Power rack / sidecar | AI 機櫃集中供電 | hyperscaler / Neocloud（未建頁） |
| 大型 UPS | 資料中心不斷電 | 資料中心營運商 |
| 液冷 / 熱管理 | 高功率機櫃散熱 | AI 伺服器部署 |

## 圖片/架構圖

`[待補來源圖]` 需官方 IR 液冷或電源管理系統架構圖佐證，現有研究筆記不足以支撐系統示意圖。

## 供應鏈位置

- 下游客戶：AI 資料中心 / hyperscaler（含 [[NVDA.US(nvidia)]] 機櫃生態的電力配套）
- 所屬主題：[[技術_800VDC供電架構]]
- 同環節（未建頁）：台達電 2308.TW、光寶科 2301.TW（power rack 轉型）；grey-space：Legrand、Schneider、ABB、Hammond Power、Fortrend/FPS

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[NVDA.US(nvidia)]] | 下游生態 | AI 機櫃供電/散熱配套需求來源 |
| [[6409_旭隼（市）]] | 客戶／UPS與HVDC鏈 | 旭隼為 UPS／HVDC ODM，Vertiv 為其公司描述中列出的主要品牌客戶之一；來源：UBS 2026-09-15，關係仍需以公司揭露追蹤。 |

## 券商觀點與催化劑

- [[報告_Semianalysis_CPOand800VDC_20260609]]（2026-06）：800VDC 延後對 power rack 供應商（Vertiv、台達、光寶）影響**中性**——sidecar/power rack 轉型不論匯流排 400V 或單端 800V 都在發生；Vertiv 因 800V 延後**延長大型 UPS 業務壽命**而定位尤佳。報告對 Vertiv 在 Computex 後**轉趨正面**（與 Amphenol、Fortrend、Legrand、FormFactor 同組）。
- 對照：800VDC 才是寬能隙（WBG）含量真正放量點，其延後使 Wolfspeed、Navitas 等純玩家近期缺催化劑（負面）——Vertiv 屬「架構中立、轉型照走」的相對受惠方。

## 近期營運與研究更新

### 2026-10-29 3Q26 財報：有機訂單翻倍、上修全年財測（中信海外重訊）

- **3Q26（fact）：** 營收 US$43 億（YoY +61%，有機 55%），美洲 US$30 億（有機 +66%）、亞太 US$7.79 億（+48%）、EMEA US$5.45 億（+19%）；毛利率 38.1%，調整後營益率 25.2%，調整後 EPS US$2.21，調整後 FCF US$6.52 億。有機訂單 YoY 逾 100%。
- **財測：** 4Q26 營收約 US$44 億、EPS 約 US$2.25；2026 年營收上修至 US$146.5 億（+US$6.5 億，有機約 38%）、調整後營業利益 US$35 億、EPS US$7.15、FCF US$27 億。2027 年有機成長顯著高於市場，未給具體指引。
- **產能與技術：** 美洲與斯洛伐克擴建，馬來西亞柔佛新廠投運，冷水機組產能年底前倍增；交期 12–18 個月。800V 直流供電與超大規模業者及晶片商合作，2027 年客戶驗證、2028 年上市；與 NVIDIA 等合作數位孿生與模組化預製方案，設計時間縮短 90%、部署時間減半。坦承壓縮機、UPS 過熱等品質挑戰仍有改善空間。

來源：[[活動_VertivVRT_中信CallMemo_20261029]]。

### 2026-12-01 中信投顧：維持買進，TP US$321.11

- 3Q26 營收 US$43.13 億（QoQ +31.7%、YoY +61.2%），含 2Q26 遞延約 US$1～1.5 億訂單；調整後營益率 25.2%（QoQ +2.6ppts），EPS US$2.21（市場預期 US$1.82）。排除遞延因素，4Q26 財測成長率與 3Q26 相當。
- 區域：美洲 US$30 億（有機 +66%，pipeline 季增創高）、APAC US$7.79 億（有機 +48%，澳洲、印度突出，中國有復甦跡象）、EMEA US$5.45 億（有機 +19%，營益率 28%、年增 9.2ppts，專案管道年增近一倍）。
- 800V：與 hyperscaler 及晶片廠驗證機架至端到端架構，初期機架方案 2027 年貢獻營收、完整系統 2028 年上市；與 Infineon 簽三年功率半導體（矽與碳化矽）供貨協議；AC 與 DC 長期並存、漸進導入。見 [[技術_800VDC供電架構]]。
- 10 月 27 日完成收購微電網方案商 UtilityInnovation Group（UIG，控制軟體、微電網開關設備、儲能整合），延伸至電力取得與能源管理。
- 中信將目標本益比由 40 倍下修至 30 倍（FY2027）。來源：[[報告_中信投顧_VertivVRT_20261201]]。

## 來源

- [[報告_中信投顧_VertivVRT_20261201]] — 中信投顧，2026-12-01；3Q26 區域拆分、800V 時程、UIG 收購、TP US$321.11。
- [[報告_Semianalysis_CPOand800VDC_20260609]]（800VDC Pushout & CPO Delays，2026-06-09）

- [[Sinopac_電力設備]]（2026-08-23）
- [[nvidia-800-vdc-industry-alignment-white-paper]]（2026-08-20）
- [[報告_大和_Vertiv電話會議摘要_20260810]]（2026-08-10）
- [[memo_AceCamp_Vertiv北美液冷與800V專家訪談_20260828]]（AceCamp Tech 匿名專家訪談，2026-08-28；試製訂單與價值量需再驗證）
- [[報告_GoldmanSachs_800VDC電氣設備入門_20261021]] — Goldman Sachs 800VDC primer，2026-10-21（Buy）

- [[memo_國泰_美股開盤AI基建記憶體光通訊_20261029]]（2026-10-29）
- [[活動_VertivVRT_中信CallMemo_20261029]]（2026-10-29）

- [[memo_Notion_AceCamp_Rubin排產與電源液冷資格_70560355_日期待確認]]（原日期未標）

## 相關頁面

- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[CDNS.US(cadence)]]
- [[SU.FR(schneider_electric)]]
- [[分析_AI資料中心供電與電熱整合]]
- [[分析_20260820專家會議受訪公司辨識]]
- [[供應鏈_AI伺服器散熱]]
- [[時程_2026-2028十月券商催化劑]]（2026-10-27 批次新增引用）

## 2026Q2 電話會議更新（大和，2026-08-10）

Q2 北美 organic growth 為 20%，低於原 guidance 30%，主因 SmartRun／One Core 等整合系統任一 point product 缺件即延後整套出貨。公司表示 7 月已見改善，下半年北美 guidance 隱含約 40%，全年 organic growth guidance 為 30–32%（management guidance，信心：中）。

![[報告_大和_Vertiv電話會議摘要_20260810_001.png]]

*圖（大和，2026-08-10）：Vertiv 預製化基礎建設方案；多項 power／thermal point products 整合交付，使專案協調與供應鏈同步成為營收認列瓶頸。*

![[報告_大和_Vertiv電話會議摘要_20260810_002.png]]

*圖（Vertiv／大和，2026-08-10）：資料中心高壓供電需求由 rack、pod 演進至 data hall；公司預期 AC、DC sidecar 與完整 800VDC 長期並存。*

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|------|------|------|--------|------|
| 2026H2 | 北美 organic growth 修復至約 40%（guidance） | 營運修復 | ⭐⭐⭐ | 產能、供應商認證、工程與 PMO 強化 |
| 2027 | rack／pod 層級 HVDC 設計驗證 | 技術驗證 | ⭐⭐ | 放量由次世代晶片規格主導 |
| 2028+ | data hall 級 800VDC／中伏 UPS／SST | 規格升級 | ⭐⭐⭐ | 每 MW content 可能提高 |

> [!warning] 風險更新
> - 大型整合方案具「缺一件、整套延遲」特性；修復若不如 guidance，營收認列仍可能後移。
> - 800VDC、SST 與 two-phase liquid cooling 尚在驗證，實際採用由晶片功耗與客戶架構決定。

- [[報告_大和_Vertiv電話會議摘要_20260810]] — 大和 sales note，2026-08-10

- 催化劑時程：[[時程_2026記憶體與AI催化劑]]

### 2026-08 電熱整合研究更新

- 永豐投顧 2026-08-23 將 Vertiv 定位為資料中心電力、熱管理、模組化建置與服務整合度最高的純資料中心平台之一；每 MW 可服務市場估約 US$3.25–3.75M，屬券商整理與估計，信心：中。
- 研究指出 AI 機櫃功率由 140kW 走向 Vera Rubin Ultra 約 600kW，供電與散熱需作為同一系統設計；Vertiv 受惠於電熱整合，但大型專案仍有「缺一件、整套延遲」風險。
- 來源：[[Sinopac_電力設備]]（永豐投顧，2026-08-23）。

## 2026-08-28 北美液冷與 800V 專家訪談

- 匿名受訪者稱電源管理約占 Vertiv 營收 35%–40%、熱管理約 30%–33%、服務約 20%；此分部估計未由公司財報核實，不視為正式營收拆分。
- 訪談稱傳統 UPS 設備價約 US$0.15–0.18/W，高壓直流約 US$0.12–0.13/W；800V 架構的總方案價值可能因母線、機櫃配電與 Power Center 等新增組件提高。單瓦區間是受訪者渠道估值，需以實際產品組合和公司揭露驗證。
- 受訪者稱 NVIDIA 800V Power Center 有約 600 套小量試製訂單、預計 2027H1 起發貨；Meta Sidecar 首批訂單尚未消化、後續訂單未下達。試製、出貨預期與正式大量採購應分開追蹤。
- 訪談稱 SST 可能先有 10／13.8kV 試點產品，34.5kV 方向較關鍵；推出時點及 2027H2 訂單說法仍屬匿名估計。須追蹤 SiC 器件供應、客戶驗證與正式 PO。

來源：[[memo_AceCamp_Vertiv北美液冷與800V專家訪談_20260828]]（AceCamp Tech 匿名專家訪談，2026-08-28）。
