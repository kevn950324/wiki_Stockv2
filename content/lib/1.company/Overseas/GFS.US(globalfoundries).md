---
title: "GFS.US(globalfoundries)"
ticker: "GFS"
market: US
exchange: NASDAQ
sector: 晶圓代工 / 矽光子
tags:
  - 公司/GlobalFoundries
  - 技術/矽光子
  - 技術/CPO
  - 環節/晶圓代工
  - 產業/光通訊
updated: 2026-12-09
aliases:
  - GlobalFoundries
  - GF
  - GF Fotonix
  - Fotonix
related_companies:
  - "[[IBM.US(ibm)]]"
  - "[[3529_力旺（市）]]"
  - "[[GLW.US(corning)]]"
  - "[[COHR.US(coherent)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[NVTS.US(navitas)]]"
image_status: "待補來源圖"
---

# GFS.US(globalfoundries)

## 基本資料

GlobalFoundries（GF）是全球第三大晶圓代工廠，以特殊製程（RF、汽車、SiPh）見長。**GF Fotonix** 是 GF 的 300mm 矽光子平台，在 CPO 可拆卸連接器領域取得重要突破——2026 年 ECTC 76th 與 Corning 合作，首次同時達成「低損耗 × 被動對位 × 耐高功率 × 可拆」四個可拆光 I/O 要求。

資料來源：[[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（2026-06-29）

## 核心技術／競爭優勢

### GF Fotonix × Corning GLASSBRIDGE 可拆連接器（ECTC 2026）

GF 與 Corning 合作把 GLASSBRIDGE 離子交換玻璃連接器整合到 Fotonix 300mm 矽光子 PIC：

| 指標 | 值 |
|------|----|
| TE 插入損耗 | **1.44 dB/facet** |
| TM 插入損耗 | 1.75 dB/facet |
| PDL | ~0.3 dB（預期真正光 I/O <0.1 dB）|
| 功率承受 | **>280 mW** |
| 對位方式 | 純被動（Z-stop + 微影 fiducial）|
| 可拆性 | MT 相容、可重工 |

**為何同時達成四個要求的關鍵**：
- **SiN SSC**（氮化矽斑點尺寸轉換器）同時解決「9 µm 模場匹配」與「高功率非線性吸收抑制」——純矽邊緣耦合在 >280 mW 下有非線性吸收，SiN 沒有
- **對位全靠晶片製程結構**：Z-stop 定垂直、微影 fiducial 定 X-Y，組裝時不需要主動光學回授

### GF Fotonix 平台特色

- 300mm 單片矽光子，支援 O-band 與 C-band
- V-groove 微影蝕刻（與 SSC 共製）
- 含機械 Z-stop 定義連接器放置高度

## 圖片 / 架構圖

![[活動_國泰_美國參訪訪談紀要_20260914-18_p069.png]]

圖說：國泰 p69：GaN 應用架構；與 Navitas 代工合作的 HVM 仍需獨立認證。

```mermaid
flowchart LR
    A[Corning GLASSBRIDGE<br/>離子交換玻璃<br/>9µm 模場] --> B[GF Fotonix PIC<br/>SiN SSC<br/>Z-stop + fiducial]
    B --> C[矽光子光路<br/>O/C-band 收發]
    
    subgraph 四個要求同時達成
        R1[低損耗 1.44 dB/facet ✅]
        R2[被動對位 無需主動 ✅]
        R3[耐高功率 >280 mW ✅]
        R4[完全可拆 MT 相容 ✅]
    end
```


`[待補來源圖]` 需官方 ECTC 2026 投影片或 GF Fotonix × Corning GLASSBRIDGE 論文截圖佐證；上方為自製技術合作示意圖。
## 產品與應用

| 產品 / 服務 | 應用 | 相關客戶 / 下游 |
|-------------|------|-----------------|
| GF Fotonix 矽光子代工 | CPO、光模組 PIC 代工 | Coherent、其他 PIC 設計廠 |
| 可拆光 I/O 方案 | CPO 可維修光連接器 | 系統整合商 |
| RF / 特殊製程 | 汽車、工業 | — |

## 供應鏈位置

- 合作夥伴：[[GLW.US(corning)]]（GLASSBRIDGE 玻璃連接器）
- 競爭對手：[[2330_台積電（市）]]（COUPE 平台）、Tower Semiconductor
- 所屬供應鏈：[[技術_矽光子（SiPh）]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[GLW.US(corning)]] | 技術合作夥伴 | GLASSBRIDGE 連接器，CPO 可拆光 I/O |
| [[COHR.US(coherent)]] | 客戶 | Coherent 使用 GF Fotonix 代工 PIC |
| [[2330_台積電（市）]] | 競爭對手 | COUPE 平台 |
- [[3529_力旺（市）]]：嵌入式非揮發性記憶體 IP 授權方；NeoMTP 首顆車用 IP 在 GlobalFoundries 0.13µm BCD Lite 通過 AEC-Q100 Grade 1，NeoFlash 於 0.11／0.18µm 平台驗證（力旺 2017–2019 Webinar，公司說法）。

## 本批來源更新（2026-10-11 入庫）

### 2026-09 國泰 Navitas 訪談：200mm GaN 合作

Navitas CEO 稱美國 200mm Gen5 GaN 首批晶圓已於 9 月完成、10 月送樣、年底客戶測試、FY27 HVM，並以此銜接原 TSMC 代工來源。這是客戶端轉述／中信心，未由 GF 官方獨立驗證；GaN 與原頁 Fotonix 矽光子是不同平台，不混成同一訂單。

供應鏈關係：[[NVTS.US(navitas)]] 為 GaN 合作／客戶端說法。時間軸：2026Q4 送樣與 qualification、FY27 量產驗證；同步 [[時程_2026-2028十月券商催化劑]]。

## 量子晶圓代工（PhotonCap，2026-10-24）

- 政府資金：美國商務部 2026-05-21 與 9 家量子公司簽 US$2.013bn 意向書，GF 獲 US$375mn、[[IBM.US(ibm)]] 獲 US$1bn，兩家合計 68%，用途是量子晶圓的製造技術開發。2026-09-08 CHIPS 獎助最高 US$375mn 定案；GF 同意以每股 US$37.85 對商務部發行 990 萬股新股，約占流通股 1.8%（PhotonCap 計算）。
- 業務：2026-05 成立 Quantum Technology Solutions，正式列為「新量子業務」。光量子：PsiQuantum 自 2019 年合作，GF 300mm 量產線已接受其 NbN 單光子偵測層，雙方 2021 年在紐約（光子晶片）與德勒斯登（控制晶片）兩座 300mm 廠裝設專屬機台；Xanadu 2026-10-06 宣布多年期合作，把偵測器與氮化矽放上 Malta 300mm 線。矽自旋：Quantum Motion 在 22FDX 上做出逾 1,000 個量子點，另有 Equal1、Diraq。離子阱：Quantinuum 2026-09-08 列 GF 為下一代 300mm 離子阱製造廠之一。
- 超導：GF 稱開發中，技術頁目前只列低溫讀取／控制晶片與超導互連，未揭露外部超導 qubit 代工實績。
- 股價脈絡：截至 2026-10-23 收盤 GF 一年約漲 30%，PhotonCap 認為主要來自矽光子與美國本土製造預期，量子影響幾乎看不出來；GF 2025 年出貨超過 234 萬片 300mm 約當晶圓，量子晶片年需求僅數十到數百片（QCR）。
- 詳見 [[技術_量子晶圓代工]]；同頁比較 [[TSEM.US(tower semiconductor)]] 量子曝險（僅 Xanadu）。

## 來源

- [[報告_群益講座_3.2T光電晶片測試與量產_20261208]] — 群益講座（Latitude Design Systems），2026-12-08；2025 年全球晶圓代工市占 3.87%（第 5 名），為 Tower 矽光子代工競爭者之一。
- [[memo_PhotonCap_量子晶圓代工與隔離產線_20261024]] — PhotonCap（Substack），2026-10-24；量子代工、商務部入股、PsiQuantum／Xanadu／Quantinuum 合作。

- [[活動_國泰_美國參訪訪談紀要_20260914-18]] — 國泰證期研究部，2026-09-18；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。

- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（GF×Corning 可拆連接器 ECTC 2026，2026-06-29）

- [[memo_OCPAPAC_CPO_NPO_XPO專家會議_20260820]]（2026-08-20）
- [[報告_開源證券_Tower半導體矽光代工_20260818]]（2026-08-18）

- [[報告_BofA_矽光子代工競爭_20261127]]（2026-11-27）
- [[video_力旺_PMIC用NVM_2017-08-30]]（力旺 Webinar，2017-08-30；與 GlobalFoundries 合作開發 BCD 製程 NeoMTP）
- [[video_力旺_BCD製程NeoMTP_2018-05-23]]（力旺 Webinar，2018-05-23；GF 0.13µm BCD Lite 車用 NeoMTP 通過 AEC-Q100 Grade 1）
- [[video_力旺_MCU電源控制器eNVM_2019-03-20]]（力旺 Webinar，2019-03-20；NeoFlash 於 GF 0.11／0.18µm 驗證）

## 相關頁面

- [[分析_國泰美國參訪_電力測試記憶體與太空驗證_20260914-18]]

- [[分析_CPO_NPO_XPO與409.6T光互連轉折]]
- [[TSEM.US(tower semiconductor)]]
- [[INTC.US(intel)]]
- [[技術_玻璃基板]]
- [[技術_量子晶圓代工]]
- [[技術_嵌入式非揮發性記憶體eNVM]] — 力旺 NeoMTP／NeoFlash 在 GF BCD 平台的驗證

## 2026-11-27 BofA 矽光子代工比較（U/P，PO $45）

- 可插拔 SiPho 主力，但營收已被 Tower 超越；客戶 Broadcom、Cisco、Lightmatter、Ranovus，服務前五大模組廠中 4 家，部分早期 CPO 客戶轉向台積電。SiPho 營收 2025 年略高於 US$200mn、2026 年約 US$500mn，目標 2027 年底年化 US$1bn；紐約與新加坡既有廠區仍有擴產空間。可單晶整合電子與光子元件，雷射依賴夥伴（2H27 提供）；已推出晶片間 CPO 平台，但 2028 年前貢獻小。BofA 評等 Underperform，PO US$45（6x CY28E EV/EBITDA）。
- 來源：[[報告_BofA_矽光子代工競爭_20261127]]（BofA，2026-11-27）。
