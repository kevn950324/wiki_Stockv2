---
title: "ALAB.US(astera labs)"
ticker: "ALAB"
market: US
exchange: NASDAQ
sector: 資料中心互連晶片 / PCIe Switch / 光互連
tags:
  - 公司/Overseas
  - 公司/AsteraLabs
  - 產業/半導體
  - 技術/光互連
  - 環節/PCIe交換
  - 環節/UAL互連
updated: 2027-01-01
aliases:
  - Astera Labs
  - ALAB
related_companies:
  - "[[NVDA.US(nvidia)]]"
  - "[[MRVL.US(marvell)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[CRDO.US(credo)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[LITE.US(lumentum)]]"
  - "[[GLW.US(corning)]]"
---

# ALAB.US(astera labs)

## 基本資料

Astera Labs 2017 年成立、總部在美國加州聖克拉拉、2024 年上市，是一家做 AI 伺服器「連接晶片」的無晶圓廠公司。AI 叢集裡有大量加速器（GPU 或雲端業者自研的 XPU）、CPU、網卡與儲存要互相傳資料，它賣的就是中間這一層：讓訊號傳得遠的訊號重整晶片、把多顆加速器串起來的交換晶片，以及管理這些晶片的軟體。

起家產品是 PCIe（伺服器內部最通用的高速傳輸標準）的 retimer，也就是把衰減的訊號重新整理後再送出的晶片。現在成長重心已轉到交換晶片 Scorpio：3Q26 單季營收 5.849 億美元、季增 49%，Scorpio 成為最大產品線，自身年化營收破 10 億美元，公司整體毛利率約 72%（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。

和同業最大的差別是聚焦。Marvell 主打從交換、光學到客製晶片一應俱全；Astera 只做自認能贏的互連位置，管理層表示自己做得出 Scale-up 乙太網路交換器，但客戶目前要它專注在 PCIe（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。scale-up 指把同一叢集內的加速器緊密串接、當成一顆大晶片使用的內部網路。

## 核心技術／競爭優勢

**1. 在加速器旁邊已經卡到位置。** 公司稱部分高度整合的 AI 系統裡，Scorpio 交換晶片加訊號調節產品，每顆 XPU 可賣超過 1,000 美元，目標是每一代平台翻倍。翻倍靠三件事：下一代交換晶片本身再多一份價值、加入光通訊與記憶體晶片、叢集變大讓搭配顆數增加（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]，公司說法）。

**2. 軟體讓插槽不容易被換掉。** COSMOS 是隨晶片提供的監控與診斷軟體，TD Cowen 認為它替客戶部署增加不少價值，也讓已裝機的插槽形成累積優勢（[[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]）。公司正把它從單一元件診斷擴展成整櫃與互連網路的管理軟體（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。

**3. 交換晶片是接上光學的前提。** 管理層認為共封裝與近封裝光學（CPO／NPO，把光引擎移到交換晶片旁或同一封裝內，以縮短電訊號距離）競爭的關鍵，是手上有沒有一顆可讓光學元件掛上去的交換晶片。公司同時有電晶片、矽光子晶片，以及併購 aiXscale 取得的光耦合能力，目標是做出完整光引擎（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。

**4. 不押單一協定。** 除了 PCIe，公司同時布局 UALink（多家業者推動的開放 scale-up 標準）與 NVLink Fusion（NVIDIA 開放第三方晶片接入其互連的方案），並承接客製晶片。SerDes（高速收發電路）能買現成 IP 就買，光介面這類關鍵處才自行開發（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]，管理層說法）。

## 產品與應用

### 交換晶片 Scorpio

分兩個系列。P 系列用於 CPU、網卡、儲存與 GPU 之間的通用連接，已在兩家超大型雲端業者產生營收。X 系列專做加速器之間的 scale-up，單價與單顆 XPU 價值都更高。

- 3Q26 X 系列營收首次超越 P 系列。首批大客戶平台已量產，第二家超大型雲端業者 3Q26 開始收貨、仍在試產階段，2027 年貢獻營收。
- 超過 10 家客戶在開發或導入 X 系列，4Q26 起陸續對多家新客戶出試產品，預計 2027 上半年完成驗證、下半年開始貢獻營收。
- 320 lane（傳輸通道數）版本加入 Hypercast 與網路內運算（讓交換晶片分擔部分運算），部分集合通訊效能最高改善 2 倍。

以上出自 [[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]。客戶名稱公司未揭露；Morgan Stanley 看的是 AWS Trainium 3 scale-up 放量（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。

**UALink 交換器進度（匿名專家，estimate，信心低）**：Astera 堅持全棧 UALink 匯流排型交換晶片，已流片、除錯測試中，結果預計 1Q27 顯現；Amazon 緊密合作，單晶片最高支援 512 卡超節點。另稱 Google TPU V9 原計畫採 Astera 的純 UALink 交換器，該類交換器預計 2H27 才開始銷售（rumor）（[[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570650)，2027-01-01）。

### 訊號調節 Aries 與 Taurus

Aries 是 retimer 與內含該晶片的主動式電纜模組，Taurus 是乙太網路主動式電纜（AEC，在銅纜兩端加晶片以延長距離）模組，已有 400G 與 800G 出貨。傳輸速率每翻一倍，單顆 retimer 單價通常提高約 20–30%；公司已發表支援 PCIe 7 的 Aries 7（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。

### AWS Trainium 的用量（匿名專家訪談）

下列數字來自日期未標的訪談，非公司或 AWS 揭露，信心低（[[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]）：

- Trainium 3 沿用 PCIe 交換架構。托盤內用 144 lane 交換晶片，每兩顆 Trainium 配一顆；機櫃頂部另用 300 lane 以上的交換晶片。換算每顆 Trainium 的交換晶片價值約 500–1,000 美元。
- 每顆 Trainium 3 另固定配 4 顆 32 lane retimer，外接電纜模組至少兩條。
- 供 AWS 的交換晶片毛利率高，retimer 則很低，接近以低價換生意。
- NVLink 版本的 Trainium 4，Astera 負責高速 I/O 晶片的設計服務，由 Marvell 向台積電下單生產。

Wolfe 的估計可以對照：每顆 Trainium3 內容約 600–700 美元，約三分之二來自 Scorpio X；Trainium4 升到約 1,300 美元。Google TPU 每顆只有約 90–95 美元，主要是兩顆 PCIe Gen5 retimer。3Q26 Amazon 約占營收 55%、Google 約 15%。供給面卡在載板：2027 年供料已確保，正在爭取 2028 年（[[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]]，estimate，信心中）。

### 光互連（NPO／CPO）

- **NPO**：先供光模組裡的電晶片，即雷射驅動器與轉阻放大器（TIA，把光偵測器的微弱電流放大），4Q26 送樣、約 6 個月認證，2H27 貢獻營收，單顆 XPU 再增加數百美元。
- **CPO**：管理層估 2028–2029 年大規模導入；雷射光源仍由雲端業者向既有供應商採購，Astera 不做雷射。
- **市場**：公司聚焦 scale-up 光互連，估 2030 年市場 400 億美元，暫不主打機櫃之外的網路（以上 [[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。

管理層認為機櫃內仍以銅纜為主，許多現行鏈路不需主動晶片或只加 retimer；機櫃與機櫃之間到 400G 速率時銅線無法勝任，必須改光纖。改光後 retimer 生意會流失，但光鏈路的價值高得多（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。

### 2027 年起的新產品

| 產品 | 做什麼 | 時程（公司說法） |
|------|--------|------------------|
| Leo 2 | CXL 記憶體控制器，讓伺服器外接與共享記憶體，用於推論時暫存資料（KV cache）外移 | 已試產出貨，2027 年中放量 |
| 客製晶片 | 客製交換、記憶體控制器、I/O 小晶片，超過 10 個專案 | 2027 年底初期出貨，2028 年放量 |
| Orion | 不綁加速器品牌的整櫃參考架構，支援 8–160 顆加速器 | 2027 年經 ODM／OEM 出貨 |

Orion 單櫃最多 80 顆加速器（雙櫃可到 160），Astera 可賣超過 10 萬美元的內容，含基板、COSMOS 軟體與參考設計權利金。1.0 版採 PCIe scale-up，鎖定企業與推論客戶。這讓公司從賣晶片往賣系統設計延伸（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。

CXL 至今不如原先期待，管理層預期 2027 年開始有營收（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。另一份訪談稱未見 Google 大量採購 Astera 的 CXL 產品，目前主要與 Amazon 做客製合作（[[memo_notion_20260908_Anthropic_OpenAI_xAI_晶片]]，匿名說法）。

## 圖片 / 架構圖

![[261018_ms_OCP-takeaways_012.png]]

*圖：Astera 在 2026 年 OCP 大會展示的「PCIe over VCSEL NPO」。Scorpio 交換晶片的 PCIe 訊號改由 VCSEL（垂直共振腔面射型雷射，短距離低功耗光源）模組走光纖輸出，機箱上可見合作方 Corning 與 Lumentum。（[[261018_ms_OCP-takeaways]]，2026-10-18）*

![[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO_008.png]]

*圖：NVIDIA 與 Google 以外的 scale-up 交換晶片協定占比預估。灰色 PCIe 由 2027 年約四成五降到 2028 年約兩成，前提是假設 Amazon 改用乙太網路實體層；這是 Astera 最需要留意的情境。（TD Cowen，2025-09-30，估計）*

```mermaid
flowchart LR
    A["晶圓代工、光罩、IP 授權"] --> B["Astera Labs"]
    C["光纖與雷射夥伴<br/>Corning、Lumentum"] --> B
    B --> D["Scorpio 交換晶片"]
    B --> E["Aries／Taurus 訊號調節"]
    B --> F["NPO 電晶片與光引擎"]
    D --> G["雲端業者 AI 機櫃<br/>（Trainium 等）"]
    E --> G
    F --> G
```

*圖：Astera Labs 的上下游位置。*

## 供應鏈位置

**上游**：無晶圓廠。3Q26 研發費用增加有一部分來自晶圓、光罩與 IP 授權支出。光學展示的夥伴是 Corning（光纖）與 Lumentum（雷射）。

**下游**：超大型雲端業者、伺服器 ODM／OEM 與線纜模組客戶。中國是額外機會，因當地許多 AI 系統用插卡式加速器、天生走 PCIe，且單卡效能較弱而需要更多互連；公司不預期中國大於美國（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。

**競爭**：
- **交換晶片**：Broadcom 主推乙太網路 scale-up，TD Cowen 視為 Astera 在這塊的主要逆風（[[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]）；Marvell 的產品線涵蓋 PCIe、CXL、UALink 交換與光學。匿名訪談稱 Marvell 也為 Google 的 TPU 專案提供 CXL 與 PCIe 交換晶片（[[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]）。
- **retimer**：PCIe Gen5 的對手有中國瀾起；Gen6 則有 Broadcom、Marvell 與群聯等加入（[[memo_Notion_AceCamp_PCIe與CXL工程驗證_70561280_20260424]]，匿名說法）。
- **AEC**：Credo 是市場領導者（[[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]）。
- **客製晶片**：管理層認為 Broadcom 等 ASIC 廠仍有影響力，但雲端業者若改採自行掌握設計與投片的模式（COT），就能指定自己偏好的 scale-up 架構（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）。

所屬供應鏈：[[供應鏈_AI光互聯]]、[[供應鏈_CPO]]。相關技術：[[技術_光互連]]、[[技術_CPO]]、[[技術_AI推論與ASIC平台]]。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[AMZN.US(amazon)]] | 客戶 | Trainium 機櫃的交換晶片與 retimer；Trainium 4 的互連合作 |
| [[NVDA.US(nvidia)]] | 生態系夥伴／競爭協定 | 訪談稱供應 retimer 與 AEC；公司布局 NVLink Fusion，但 NVLink 也與 PCIe／UALink 競爭 |
| [[GOOGL.US(alphabet)]] | 潛在客戶 | 匿名訪談稱可能列為 CXL 第二或第三供應商，未見大量採購 |
| [[LITE.US(lumentum)]] | 光學合作 | PCIe over optics 展示 |
| [[GLW.US(corning)]] | 光學合作 | 同上，光纖端 |
| [[AVGO.US(broadcom)]] | 競爭 | 乙太網路 scale-up、PCIe 交換、retimer |
| [[MRVL.US(marvell)]] | 競爭兼分工 | 交換與光學競爭；Trainium 4 的 NVLink 版本分工 |
| [[CRDO.US(credo)]] | 競爭 | AEC 與短距 VCSEL 光模組 |

Trainium 4 的供應分工（SemiAnalysis 推估，信心中低）：UALink 版本以 Astera 為主要供應商，打包 I/O 小晶片、UALink 交換器與 NPO；NVLink 版本 Astera 供 I/O 小晶片，NPO 模組與交換器由 Marvell 承接（[[報告_SemiAnalysis_NPO光互連接棒_20260713]]）。

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2H26 | Trainium 3 放量 | Morgan Stanley 視為下半年主要動能；公司未點名客戶 |
| 4Q26 | 雷射驅動器、TIA 送樣 | 光通訊產品第一步 |
| 2027 年中 | Leo 2 放量 | CXL 首次實質營收 |
| 2H27 | NPO 貢獻營收；Scorpio X 新客戶量產 | 驗證客戶分散與光學內容 |
| 2027 年 | Orion 出貨；UALink 首批部署 | 跨入整櫃方案與新協定 |
| 2027 年底–2028 | 客製晶片出貨、放量；UALink 擴大部署 | 第二條成長線 |
| 2028–2029 | CPO scale-up 導入 | 決定能否守住光學時代的位置 |

UALink 的 2027 年首批部署、2028 年擴大，出自 2026 年 6 月管理層談話（[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]）；11 月法說只說配合客戶 XPU 時程開發，未給明確量產日。→ [[時程_2026Q3Q4_AI網通與硬體催化劑]]

→ 跨公司時程見 [[時程_2027-2029十二月法說與券商催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **協定轉換**：雲端業者若改用乙太網路做 scale-up，PCIe 交換晶片的內容會被 Broadcom 取代。TD Cowen 假設 Amazon 改用乙太網路實體層，推出其 2028 年 scale-up 交換營收年減（模型假設）。
> - **客戶集中與換代空窗**：市場擔心主要客戶現有平台 2027 年初建置見頂、下一代 2028 年才放量；公司不評論單一客戶，只稱 2027 年有新客戶加入。
> - **光學取代銅纜**：retimer 生意會流失，要靠 NPO／CPO 接得上。
> - **新業務尚未驗證**：Orion、客製晶片、CXL 的營收與毛利貢獻都要等出貨；Jefferies 會議紀要也認為光學引擎營收的確定性提高，但 UALink 仍不確定（[[Jefferies— 芝加哥全球半導體大會要點 Call memo_Fubon 20260901]]，原文寫作「Ewaylink」，應為 UALink 的誤記）。
> - **UALink 可能失去支持**：一位與其競爭的晶片業者專家稱 Marvell 等廠商轉向乙太網，UALink 推進停滯；若 Trainium4 全面改用乙太網，公司將失去這塊業務（[[memo_Notion_AceCamp_北美算力調研_微軟採購與TPU出貨及ScaleUp互連_70570456_20261221]]，有競爭立場，低中）。

> [!warning] 資訊衝突（未裁定）
> - **每顆 XPU 內容**：公司稱超過 1,000 美元；前述匿名訪談分項為交換晶片 500–1,000、retimer 約 800、電纜模組約 400 美元，加總明顯高於公司口徑，可能平台範圍不同。
> - **PCIe retimer 市占**：一份訪談稱 Astera 約 40–45%、Broadcom 約 30–35%（[[memo_notion_20260908_OpenAI_Anthropic_AVGO_TPU]]）；瀾起訪談稱美國市場的領導者占八至九成、未點名公司（[[memo_Notion_AceCamp_PCIe與CXL工程驗證_70561280_20260424]]）。Wolfe 12 月則估 Astera 在 PCIe 5.0／6.0 retimer 約占 95%（[[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]]）。
> - **Trainium 4 互連**：訪談稱以 UALink 版本為主，SemiAnalysis 暫以 UALink 與 NVLink 各半估算。

## 來源

- [[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_頭部CSP_70570564_20270101]]（2027-01-01）
- [[memo_閱讀筆記_PEquityResearch_12月科技與AI會議彙整_20261209]]（2026-12-09）
- [[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]]（2026-12-18）
- [[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]（2026-11-04）
- [[261018_ms_OCP-takeaways]]（2026-10-18）
- [[memo_notion_20260908_OpenAI_Anthropic_AVGO_TPU]]（2026-09-08）
- [[memo_notion_20260908_Anthropic_OpenAI_xAI_晶片]]（2026-09-08）
- [[Jefferies— 芝加哥全球半導體大會要點 Call memo_Fubon 20260901]]（2026-09-01）
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（2026-07-13）
- [[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]（2026-06-15）
- [[memo_Notion_AceCamp_PCIe與CXL工程驗證_70561280_20260424]]（2026-04-24）
- [[Optical Networking 260312 Citrini AI connectivity optics]]（2026-03-12）
- [[Datacenter Connectivity 250930 Bernstein ALAB MTSI SMTC CRDO]]（2025-09-30；檔名標 Bernstein，實為 TD Cowen 報告）
- [[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]（原日期未標）

- [[memo_Notion_AceCamp_北美算力調研_微軟採購與TPU出貨及ScaleUp互連_70570456_20261221]]（2026-12-21）

## 相關頁面

- [[技術_UALink與Scale-up互聯]]
- [[分析_記憶體介面晶片的根數世代與單價驗證_日期待確認]]
- [[SMTC.US(semtech)]]
