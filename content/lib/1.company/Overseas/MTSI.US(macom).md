---
title: "MTSI.US(macom)"
ticker: "MTSI"
market: US
exchange: NASDAQ
sector: 類比半導體 / EIC / RF / 光通訊
tags:
  - 公司/Overseas
  - 產業/光通訊
  - 環節/EIC電子IC
  - 環節/RF功率
updated: 2026-12-30
aliases:
  - MACOM
  - MTSI
  - MACOM Technology Solutions
related_companies:
  - "[[MRVL.US(marvell)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[LITE.US(lumentum)]]"
  - "[[COHR.US(coherent)]]"
  - "[[SMTC.US(semtech)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[AMZN.US(amazon)]]"
---

# MTSI.US(macom)

## 基本資料

MACOM（MACOM Technology Solutions）是美國的類比與混合訊號半導體公司。資料中心只是它三大業務之一（[[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]），另外兩塊是電信，以及工業與國防。

在 AI 供應鏈裡，它賣的是高速連接需要的兩類晶片：

- **電晶片（EIC）**：驅動器（Driver，推動雷射或調變器送出訊號）與跨阻放大器（TIA，把接收端的微弱電流放大成電壓訊號）。
- **磷化銦（InP）光晶片**：主要是光偵測器（PD，把光轉回電流），另有 CW 雷射（持續發光、供矽光子晶片調變的光源）與 EML（雷射與調變器整合晶片）。

它的特點是**自有 InP 晶圓廠，同時做類比電晶片**，PD 與 TIA 可以搭成套片。相較之下，[[SMTC.US(semtech)]] 在這個市場以類比電晶片競爭，[[MRVL.US(marvell)]] 則靠數位訊號處理器（DSP，負責補償訊號失真的主晶片）綁售 TIA。專家訪談指出，光通訊 2025 年的增量主要來自 PD（提問中稱光通訊約占公司營收 30%，非公司揭露）。（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]）

> [!note] 本頁多數份額、價格與產能數字來自匿名專家訪談，信心低至中，公司未揭露。其中 2026-11-03 紀要的部分內容仍把 2026 下半年當成未來，實際訪談日可能更早。

## 核心技術／競爭優勢

**1. 200G PD 是少數已通過認證的量產供應商。** 2026 年只有 MACOM 與 [[AVGO.US(broadcom)]] 兩家量產（[[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]）。難在世代跳升：感光區由 100G 的十幾微米縮到 7–8 微米，傳統的空間光耦合不夠用，必須在晶粒表面做晶圓級微透鏡。反觀 100G PD 有 8–10 家供應商、單價僅約 US$0.6–0.8，公司已基本退出。（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]）

**2. 自有 InP 晶圓廠，能把產能挪給最缺的產品。** 公司有超過十年的 InP 製程累積。200G PD 需求起來前，晶圓廠稼動率僅約三成；之後提高到六成以上、接近滿載交付，並暫停 100G EML 與 CW 雷射出貨，全部讓給 PD。（同上）

**3. 相干光的類比晶片是長期強項。** 相干光用光的相位與偏振傳更多資料，電晶片要另行設計。公司先做成電信級相干 Driver，再延伸到資料中心的短距相干（Coherent Lite，10–20 公里、用固定波長光源的簡化版）。（同上）

**4. 線性直驅方案提高類比晶片的門檻。** LPO（可插拔模組省掉 DSP）與 NPO（光引擎放在交換晶片附近）把原本由 DSP 做的訊號補償轉給 Driver、TIA 承擔，線性度與頻寬要求更高；申萬宏源因此把 MACOM 與 Semtech 列為受惠者（[[報告_申万宏源_光通信光電集成深度_20260630]]）。

## 產品與應用

### 200G PD

用於 1.6T 光模組（8 個接收通道，每通道 200G），每個模組需 8 顆。

| 項目 | 內容（專家估計） |
|------|------|
| 單價 | 200G 約 US$2–3，100G 約 US$0.6–0.8 |
| 2026 年需求 | 約 2 億顆（以 2,500 萬個 1.6T 模組估） |
| 2026 年供給 | MACOM 7,000 萬–8,000 萬顆；Broadcom 4,000 萬–6,000 萬顆 |
| 擴產 | 2027 年產能翻倍；設備由下單到形成產能約一年 |
| 潛在新進者 | GCS、希烽光電、濱松送樣中，最早 2026 下半年量產、2027 年取得份額 |

*來源：[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]*

兩家合計只能滿足約六成需求。瓶頸最終在 InP 基板：公司目前全部向住友採購，正在導入通美（AXT），尚未量產使用；新進者也得搶同一批基板。（同上）公司另有背照式 PIN 光偵測器的載板型產品（CoC，晶粒先裝在小載板上，可選配微透鏡），用於 100G／400G PAM4（四電平訊號）（[[research_COC_Chip_on_Carrier_20260830]]）。

### Driver 與 TIA

**800G 世代份額很低。** 單模模組的主流 DSP（Marvell、Broadcom）已內建 Driver，公司的外掛 Driver 幾乎沒有空間；又因不再主供 100G PD，單波 100G TIA 也難以搭售。穩定出貨的是多模（短距 VCSEL 雷射方案）的 TIA 加 Driver 套片，年約 400 萬–500 萬套。（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]）

**1.6T 世代有兩個切入點**（同上）：

- **Driver**：目前只搭配 [[NVDA.US(nvidia)]] 的 DSP，因為該方案需要外掛 Driver，Marvell 與 Broadcom 的 DSP 都已內建。專家估 NVIDIA 2026 年 1.6T 模組需求約 1,000 萬個，其中約四成（約 400 萬個）用自研 DSP、六成開放模組廠自選，據此推算外掛 Driver 的對應量約 400 萬個（本頁推算，專家未直接給數字）。
- **TIA**：可搭配任何需要外掛 TIA 的 DSP。已送樣，比 Semtech 晚約一個月，順利的話 2026 年底量產（5 月訪談的說法是 2026 年底或 2027 年第一季，[[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]）；新 TIA 從模組廠測試到雲端客戶驗證至少半年。

TIA 的競爭主要在價格：Marvell 把 TIA 和自家 DSP 綁售、近乎贈送，但客戶若用 Broadcom 的 DSP，單買 Marvell TIA 會很貴，這是二供的機會。專家認為合理情境是 Marvell 約六成、MACOM 與 Semtech 各約兩成，二供要靠約兩成折扣搶份額。

### 短距相干（Coherent Lite）

專家稱公司是 [[GOOGL.US(alphabet)]] 與 [[AMZN.US(amazon)]] 短距相干方案的 Driver／TIA 獨家供應商（5 月訪談對 Google 案的說法是「主要由 MACOM 負責」），Amazon 案量不大。Google 的 2.4T 案（兩組 1.2T，配合光路交換器使用）樣品預計 2026 年第四季交付、2027 下半年量產；模組端由中際旭創、Coherent、Lumentum 供應。2.4T 套片價值估一百多美元，遠高於一般 1.6T 模組約 US$20 的 TIA／Driver。（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]、[[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]）

### NPO／XPO 電晶片

XPO 是通道數更多（64 通道）的高密度可插拔規格。公司為兩者重新設計 Driver 與 TIA：面積要比現行方案小一半、功耗降三成。NPO 確定不用 DSP，XPO 是否取消仍在討論；沒有 DSP 時，Driver 要提供 8–10 dB 的可調等化（CTLE，補償高頻損耗），現行產品僅約 2–3 dB。樣品原訂 2026 年 10 月推出，驗證延續到 2027 上半年，量產看 2027 下半年；目前各家都在送樣，份額未定。（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]）

封裝上，PD 會倒裝在 TIA 上做 2.5D 封裝。若供應商 PD 份額高、TIA 又夠好，可用套片帶動 TIA 出貨；但中際旭創這類大模組廠多半分開採購、自己封裝。（同上）

### 銅纜等化晶片

ACC（主動銅纜，在銅線裡加類比晶片放大訊號、延長距離）是另一條資料中心產品線。2026 年 5 月的訪談稱 Google TPU v8 的 ACC 方案中，MACOM 與 Semtech 約各占一半，每條 1.6T 線纜用 8 顆、每顆幾美元，當時尚未量產（[[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]）。TD Cowen 2025 年的模型中，ACC 在公司資料中心營收裡遠小於光通訊電晶片（[[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]）。SemiAnalysis 認為 CPO（光引擎與交換晶片共封裝）延後有利銅互連，看好 MACOM 的銅纜曝險（[[報告_Semianalysis_CPOand800VDC_20260609]]）。

### 雷射與非資料中心業務

- **CW 雷射**：已送樣中際旭創、新易盛且回饋良好，但產能被 PD 占用，公司暫不推廣，2027 年新產能開出後才可能批量交付。
- **衛星**：依長期協議供應 SpaceX 射頻功率放大器（盒裝硬體），能做的廠商很少；公司收購了原競爭者 Wolfspeed 的相關業務。這項營收不會短期爆發。

*來源：[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]*

## 圖片 / 架構圖

![[Optical Networking 260417 GS AI scale out scale up_005.png]]

*圖：全球光通訊供應鏈地圖。MACOM 列在最上層的 EIC（電晶片）欄，同欄有 Marvell、Broadcom、Lumentum、Coherent 與中國的優迅；下方依序是 InP 基板、光元件、模組組裝與封測。（Goldman Sachs，2026-04-17）*

```mermaid
flowchart LR
    S["InP 基板<br/>住友、通美（導入中）"] --> M["MACOM<br/>InP 晶圓廠：PD／雷射"]
    F["矽鍺代工"] --> E["MACOM<br/>Driver／TIA 設計"]
    M --> D["光模組廠<br/>旭創、新易盛等"]
    E --> D
    D --> C["雲端與 GPU 客戶<br/>NVIDIA、Google、Amazon"]
```

*圖：資料中心光通訊業務的上下游。Driver、TIA 常用的矽鍺製程代工廠為格芯、意法半導體、高塔，產能充足（專家說法）。*

## 供應鏈位置

所屬供應鏈：[[供應鏈_AI光互聯]]。相關技術：[[技術_光電芯片]]、[[技術_InP磷化銦]]、[[技術_矽光子（SiPh）]]、[[技術_CPO]]、[[技術_COC光模組封裝]]。

**上游：InP 基板是硬限制。** 住友產能緊，公司需要簽長約鎖量；擴產對應的基板是否已獲住友確認，訪談中並不清楚。電晶片端則不缺產能，矽鍺流片週期約四到六個月。

**下游：中國市場全走代理。** 公司在中國透過三家非獨家代理商出貨，200G PD 主要買家是中際旭創與新易盛。缺貨時代理商端的漲幅可能遠高於原廠（2020 年電晶片缺貨時代理價漲到三至四倍，原廠僅漲兩到三成）。

**競爭：三個戰場對手不同。** PD 對 Broadcom；1.6T TIA 對 Marvell 與 Semtech；ACC 與線性直驅晶片主要對 Semtech。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[AVGO.US(broadcom)]] | 競爭／DSP 夥伴 | 200G PD 唯一另一家量產商；DSP 內建 Driver，但可搭外掛 TIA |
| [[MRVL.US(marvell)]] | 競爭 | DSP 內建 Driver，並以 TIA 綁售壓價 |
| [[SMTC.US(semtech)]] | 競爭 | TIA、ACC 等化晶片與線性直驅的直接對手 |
| [[NVDA.US(nvidia)]] | 終端客戶 | 其 1.6T DSP 方案需外掛 Driver |
| [[GOOGL.US(alphabet)]] | 終端客戶 | 短距相干套片；ACC 等化晶片 |
| [[AMZN.US(amazon)]] | 終端客戶 | 短距相干套片，量不大 |
| [[LITE.US(lumentum)]] | 下游模組廠／光晶片同業 | Google 短距相干模組供應商之一，光晶片自研 |
| [[COHR.US(coherent)]] | 下游模組廠／光晶片同業 | 同上 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2025 年 | 200G PD 率先通過客戶認證 | 1.6T 放量時已有產能可接單 |
| 2026 年第四季 | Google 2.4T 相干套片交樣 | 量產前的驗證點 |
| 2026 年底至 2027 年第一季 | 1.6T TIA 量產（預期） | 能否從 Marvell 手中分到份額 |
| 2027 年 | PD 產能翻倍、CW 雷射可能批量交付 | 取決於 InP 基板供應；同年新 PD 供應商進場 |
| 2027 上半年 | NPO 供應商份額逐漸明朗 | 無 DSP 架構下重新分配客戶 |
| 2027 下半年 | Google 2.4T 相干與 NPO／XPO 量產（預期） | 類比晶片單位價值提升的兌現點 |

## 風險與注意事項

> [!warning] 風險
> - **PD 由缺轉鬆**：新進者通過認證、基板供應改善後，單價與份額都會受壓。
> - **InP 基板**：單一供應商，擴產受上游限制。
> - **DSP 綁售**：Marvell 以套片壓價，獨立 TIA／Driver 廠的空間受限。
> - **驗證時程**：1.6T TIA、相干套片、NPO 晶片多數仍在送樣或驗證階段。
> - **資料中心占比有限**：業務分散使資料中心成長對整體的拉動被稀釋，但資料中心本身的客戶集中度可能偏高（TD Cowen 觀點）。

> [!warning] 資訊衝突（未裁定）
> - **200G PD 價格走向**：2026-07-04 的通路查核稱 MACOM 下半年 200G PD 報價將下滑，因中國放寬基板出口管制後供給可能平衡或過剩（[[memo_AI半導體硬體通路_20260704]]）；專家訪談則稱若格局與基板不改善，漲價機率高，幅度約 20–30%（[[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]、[[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]）。
> - **1.6T TIA 單價**：5 月訪談稱單顆約 US$30–40、2027 年降至 US$20–30；11 月紀要稱約 US$20，或每個 8 通道模組 US$20–30。
> - **模組需求基數**：PD 紀要用 2026 年 2,500 萬個 1.6T 模組推需求，其他紀要的預測較低（如 1,700 萬個，見 [[分析_光互連缺口到有效交付與價值分配_20261112]]），缺口幅度因此不確定。

## 來源

- [[memo_Notion_AceCamp_Macom_PD與TIA供給_70562967_20261103]]（2026-11-03）
- [[memo_AI半導體硬體通路_20260704]]（2026-07-04）
- [[報告_申万宏源_光通信光電集成深度_20260630]]（2026-06-30）
- [[報告_Semianalysis_CPOand800VDC_20260609]]（2026-06-09）
- [[memo_光电芯片调研_200G_PD_InP_Driver_TIA_acecamptech_20260522]]（2026-05-22）
- [[Optical Networking 260417 GS AI scale out scale up]]（2026-04-17）
- [[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]（2025-09-30）
- [[research_COC_Chip_on_Carrier_20260830]]（原日期未標）

## 相關頁面

- [[300308.CN(innolight)]]
