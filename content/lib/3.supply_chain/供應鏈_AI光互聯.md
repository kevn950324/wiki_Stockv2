---
title: "供應鏈_AI光互聯"
anchor: GS
tags:
  - 供應鏈/光互聯
  - 技術/CPO
  - 技術/光互連
  - 技術/矽光子（SiPh）
  - 產業/AI伺服器
  - 環節/光通訊
updated: 2027-01-01
---

# 供應鏈_AI光互聯

## 元件後段、測試與精密定位的不同受惠位置

| 環節 | 公司 | 本批來源觀察 | 驗證邊界 |
|---|---|---|---|
| 光通訊元件金凸塊 | [[6147_頎邦（櫃）]] | 2026E 光通訊收入 14–16 億元，2027E 占比 15%–20%；測試／切割設備投入 | 凱基 estimate／中；不能把元件金凸塊服務等同前段 PIC 製造 |
| 分階段光電測試 | [[6257_矽格（市）]] | 台星科 Bumping、EIC／PIC 晶圓、雙面光電與光引擎晶粒測試整合 | 宏遠轉述／中；光纖耦合、定位與客製標準是吞吐瓶頸 |
| 短距光源候選 | [[3234_光環（櫃）]] | 1060nm VCSEL 預計 2026 年底送樣 | 第一金轉述／中；未確認設計導入，與既有代工回流分開 |
| 設備內精密定位 | [[4576_大銀微系統（市）]] | 六軸光耦合、光功率回授、點膠／固化補償的應用機會 | 統一 thesis／中；未披露對矽格或光環的供貨，不能畫直接公司箭頭 |

```mermaid
flowchart LR
    A[光電元件] --> B[金凸塊 / 後段加工]
    B --> C[光電測試 / 光引擎驗證]
    C --> D[光互連系統]
    E[多軸定位平台] -.設備能力支援.-> C
    V[短距 VCSEL 候選] -.待設計驗證.-> D
    classDef process fill:#d0bfff,stroke:#7048e8,color:#111;
    classDef equipment fill:#ffc9c9,stroke:#e03131,color:#111;
    classDef customer fill:#fff3bf,stroke:#f08c00,color:#111;
    class A,B,C,V process;
    class E equipment;
    class D customer;
```

圖說：以製程／能力位置表達受惠鏈，虛線為應用或驗證機會，不代表上述公司已建立直接買賣關係。

詳見 [[技術_矽光子（SiPh）]]、[[技術_TFLN]]、[[技術_光互連]]、[[供應鏈_工業自動化]]、[[時程_2026-2028十月券商催化劑]]。

來源：[[報告_凱基_頎邦光通訊與韓系轉單_20261007]]、[[報告_宏遠_矽格矽光子測試與擴產_20261007]]（2026-10-07）、[[報告_第一金_光環光通訊與VCSEL_20261005]]（2026-10-05）、[[報告_統一_大銀微系統精密定位_20261007]]（2026-10-07）。

## 2026-09-24 光子磊晶前段補充

[[3016_嘉晶（市）]] 的 Ge 磊晶位於 [[技術_矽光子（SiPh）]] 光偵測元件前段。國泰調研流程為「嘉晶 → 未具名客戶 → 聯電代工 → 未具名網通大廠」，不等同嘉晶直接供貨聯電，亦未能辨識最終品牌或 CPO 平台。光子年產能估由 2026 年 2,700 片升至 2027 年 13,500 片、2027 營收占比估 8%，屬券商 estimate／中信心；客戶關係屬 rumor／中低信心。

來源：[[報告_國泰_嘉晶_20260924]] — 國泰證期研究部，2026-09-24。材料原理與驗證邊界見 [[技術_矽光子（SiPh）]]，擴產追蹤見 [[時程_2026Q3Q4_AI網通與硬體催化劑]]。

AI 光互聯泛指資料中心 GPU 叢集的光學連接層，包含 Scale-out（跨機架）與 Scale-up（機架內 GPU 間）兩大維度。Scale-up 的 CPO 化是本供應鏈最大的 TAM 成長驅動力；Scale-out 的光模塊升級（800G→1.6T→3.2T）是近期主要獲利來源。

## 2026-08-11 網通升速更新

Goldman Sachs 2026-08-11 仍將 800G／1.6T 升速與 AI networking 視為主要需求驅動；Morgan Stanley 2026-08-05 由 Celestica read-across 指出 1.6T 已開始初始出貨，並預期 2027 年持續成長。這支持 [[2345_智邦（市）]] 等大型交換器 ODM 的供應商集中優勢，但元件供應緊張仍是短期限制。[[260811_gs_optical-networking]] [[260805_ms_accton]]

```mermaid
flowchart LR
    CSP[AI CSP / 資料中心] --> S800[800G 交換器]
    CSP --> S16[1.6T 交換器]
    S800 --> CPO[CPO / NPO 過渡]
    S16 --> CPO
    CPO --> LITE[[LITE.US(lumentum)]]
    S800 --> ACCTON[[2345_智邦（市）]]
```

## 投資論述全景

從 Citrini（2026-03）的架構：「瓶頸逐層上移」——
1. **第一波**（已驗證）：可插拔光模塊（COHR / LITE / Innolight），TAM $10B+ 並持續成長
2. **第二波**（現況）：上游材料設備（SiPh 代工 TSEM、MOCVD 設備 AIXTRON、SOI/InP 基板、NIL 微光學 HIMX）
3. **第三波**（2027-28）：CPO Scale-up（TSMC COUPE 封裝、FOCI FAU、ELS 供應鏈）

## GS TAM 模型（2026-04-17）

Goldman Sachs「The next mega trend in AI infrastructure」預測 AI 光互聯 TAM 9× 升級：

### 機架美元含量升級路徑

| 機型 | 出貨期 | Scale-up | Scale-out | 網路成本/架 |
|------|-------|---------|---------|----------|
| GB300 NVL72 | 2H25-2026 | 銅纜 | 光模塊 1.6T | $315K |
| Vera Rubin NVL72 | 2H26-2027 | 銅纜 | 光模塊 1.6T | $489K |
| Vera Rubin NVL72（25% CPO） | 2H26-2027 | 銅纜 | CPO TOR + 光模塊 | $504K |
| Rubin Ultra NVL144（29% CPO） | 2H27-2028 | PCB 中板 | CPO TOR + 光模塊 | $1,113K |
| **Rubin Ultra NVL576**（29% CPO） | 2H27-2028 | 銅纜 + CPO | CPO TOR + 光模塊 | **$1,169K/架**（8架合計 ~$9.4M） |

> GB300 48K racks → TAM **$15B**；Rubin Ultra 132K racks（16.5K computing units）→ TAM **$154B**（Scale-up 佔 69%，CPO 佔 59%）

### CPO TAM 逐年（高端 Spec B）

| 年度 | CPO TAM | Optical Engine & FAU | ELS | Fiber + Shuffle |
|------|---------|---------------------|-----|----------------|
| 2026E | **$1.0B** | $0.9B | $0.1B | ~$0.05B |
| 2027E | **$24.8B** | $16.3B | $2.8B | $5.8B |
| 2028E | **$70.9B** | $43.9B | $8.0B | $19.1B |

> 低端（Spec A）：2026 $0 / 2027 $3.6B / 2028 $12.1B——差距在 CPO scale-out 滲透率假設（5-29% vs 0-27%）。

## 供應鏈全圖

```mermaid
flowchart TD
    CSP["hyperscaler\nAWS / Google / Meta / OpenAI"]
    NV["NVIDIA\nQuantum-X Photonics / Spectrum-X"]
    AVGO["Broadcom\nTomahawk 5/6 CPO"]
    MRVL["Marvell\nscale-up optics #1 merchant"]

    subgraph CPO封裝["CPO 封裝平台"]
        TSMC["TSMC COUPE\nPIC N65 + EIC N7\nSoIC 混合鍵合"]
        SPIL["矽品SPIL\nTSMC CPO 外包"]
    end

    subgraph SIPHBE["SiPh 元件後段"]
        CHIPBOND["頎邦 (6147)\nTIA / PD / Driver / Modulator\nGold Bump"]
    end

    subgraph ELS["外部雷射源 ELS"]
        LITE["Lumentum (LITE)\n初批主供"]
        COHR["Coherent (COHR)\n2H26 第二供"]
    end

    subgraph FAU["FAU 光纖耦合單元"]
        HIMX["Himax (HIMX)\nNIL 光學塊\n(微透鏡+稜鏡+V-groove)"]
        FOCI["FOCI 上詮 (3363)\nNVIDIA Scale-Up FAU\n組裝 HIMX 光學塊"]
        TFC["TFC Optical\nNVIDIA Scale-Out FAU\n(X800-Q3450)"]
        SENKO["Senko\nSpectrum-X / AVGO FAU"]
    end

    subgraph SHUFFLE["Shuffle Box"]
        BROWAVE["Browave\n主供"]
        GLW["Corning\n設計→T&S生產"]
    end

    subgraph EQUIP["設備與測試"]
        AIXT["AIXTRON (AIXA.GR)\nMOCVD 70-90% 份額\n光子訂單 +100% 2026E"]
        TSEM["Tower Semi (TSEM)\nSiPh 晶圓代工\n5× 擴產 2026"]
        WANR["萬潤 (6187)\nFAU 光耦合設備"]
        ZIMED["致茂 (2360)\nCPO ATE + 光對準"]
    end

    NV --> CSP
    AVGO --> CSP
    MRVL --> CSP
    CPO封裝 --> NV
    CPO封裝 --> AVGO
    MRVL --> CHIPBOND
    CHIPBOND -. Gold Bump .-> CPO封裝
    ELS --> CPO封裝
    FAU --> CPO封裝
    HIMX --> FOCI
    SHUFFLE --> CPO封裝
    AIXT -. MOCVD .-> ELS
    TSEM -. SiPh晶圓 .-> CPO封裝
    EQUIP -. 設備 .-> FAU
    EQUIP -. 設備 .-> CPO封裝

    classDef core fill:#a5d8ff,stroke:#333
    classDef fab fill:#d0bfff,stroke:#333
    classDef mat fill:#ffd8a8,stroke:#333
    classDef equip fill:#ffc9c9,stroke:#333
    class NV,AVGO,MRVL core
    class TSMC,SPIL,CHIPBOND fab
    class LITE,COHR,HIMX,FOCI,TFC,SENKO,BROWAVE,GLW mat
    class AIXT,TSEM,WANR,ZIMED equip
```

## 關鍵廠商一覽

| 環節 | 廠商 | 核心角色 | 上市地 |
|------|------|---------|-------|
| **CPO 封裝（COUPE）** | [[2330_台積電（市）]] | PIC N65 + EIC N7；SoIC 混合鍵合 | TW |
| **ELS 主供** | [[LITE.US(lumentum)]] | NVIDIA CPO 初批主供；AIXTRON MOCVD 下游 | US |
| **ELS 第二供** | [[COHR.US(coherent)]] | 2H26 進入；德州 InP 廠；NVIDIA $20B 入股 | US |
| **高速可插拔光模組／NPO** | [[300308.CN(innolight)]] | 800G／1.6T 龍頭，自研矽光晶片；NPO、CPO 用 ELS／FAU、2.4T 2027 下半年起出貨（公司說法） | CN |
| **高速可插拔光模組／EML** | [[索爾思光電（未）]] | 800G／1.6T 模組與 EML 路線；1.6T 於 2026-09 小量生產為匿名專家說法 | 未上市 |
| **FAU 光學塊 NIL** | [[HIMX.US(himax)]] | NIL 奈米壓印製程；微透鏡 + 稜鏡 + V-groove；TSMC COUPE 供應鏈 | US/TW |
| **FAU 組裝（Scale-Up）** | [[3363_上詮（櫃）]]（FOCI） | 組裝 HIMX 光學塊為 FAU；NVIDIA Scale-Up 主供 | TW |
| **FAU 主供（Scale-Out）** | TFC Optical（300394.SH） | X800-Q3450 主供；亦供 ELS 模組 | CN |
| **FAU（Spectrum-X / AVGO）** | Senko（9069.JP） | SEAT 可拆 FAU；Spectrum-X / Tomahawk6 | JP |
| **Shuffle Box** | Browave（3. 深交所） | NVIDIA COUPE shuffle 主供 | CN |
| **MOCVD 設備** | AIXTRON（AIXA.GR） | 70-90% 市場份額；光子訂單 2026E >+100% | DE |
| **SiPh 代工** | [[TSEM.US(tower semiconductor)]] | SiPh 5× 擴產；$1.3B 2027 合約；3.2T 路線圖；專家估 12 吋產能約 65% 給中際旭創與新易盛 | US/IL |
| **SiPh 元件 Gold Bump** | [[6147_頎邦（櫃）]] | TIA／PD／Driver／Modulator 短距離互連；2026-05-27 時 [[MRVL.US(marvell)]] 已大量下單，Testing／Dicing 延伸待驗證 | TW |
| **OSAT（Nvidia Rubin-rack）** | [[3711_日月光投控（市）]] | Rubin-rack CPO 核心 OSAT | TW |
| **FAU 光耦合設備** | [[6187_萬潤（櫃）]] | FAU 貼合 + 光耦合機台；CPO 3Q26 首現業績 | TW |
| **CPO ATE + 光對準** | [[2360_致茂（市）]] | Insertion 3 ATE + 光對準；Insertion 4 FT/SLT | TW |
| **SiPh 材料（SOI）** | Soitec（SOI.FP） | SOI 晶圓；Nomura Buy TP €250 | FR |
| **資料中心互連使用方** | [[2412_中華電（市）]] | 投資 IOWN 全光網路，串接 AI 資料中心、海纜與陸纜（[[報告_國泰_中華電2412CallMemo_20261013]]） | TW |
| **矽晶圓（BPD/SiPh）** | [[6488_環球晶（櫃）]] | BPD/SiPh SOI 12"需求受益；LTA 重啟 | TW |

### 中國光模組廠 2026 年出貨口徑與 xAI 採購方式（匿名專家）

| 廠商 | 800G 出貨 | 1.6T 出貨 |
|---|---|---|
| [[索爾思光電（未）]]（母公司東山精密） | 約 400 萬只 | 30–50 萬只 |
| 劍橋科技 | 500–650 萬只 | 約 50 萬只 |
| 聯特科技 | 約 200 萬只 | 約 15 萬只 |
| 立訊精密 | 數十萬只 | 數萬只 |

xAI 此前多經 NVIDIA、Google 或整合廠間接取得光模組，2027 年起開始直接向主流模組廠小批量採購；仍以伺服器廠配套為主，直接訂購短期內放量有限。來源：[[memo_Notion_AceCamp_光模組產業調研_70570652_20270101]]（[AceCamp](https://www.acecamptech.com/article/detail/70570652)，2027-01-01，匿名專家 estimate，信心低）。

## NPO 供應鏈：誰設計、誰封裝、誰供料

NPO（近封裝光學）由光模組廠主導，不像 CPO 綁在晶圓廠與封測廠。[[NVDA.US(nvidia)]] 對各家的要求相同，都是 3.2T、同一介面、內建光源，差別在矽光晶片由誰設計。

| 供應商 | 矽光晶片來源 | 2027 年實際出貨估計 | NVIDIA 長期份額估計 |
|---|---|---|---|
| [[300308.CN(innolight)]] | 自行設計，[[TSEM.US(tower semiconductor)]] 代工 | 約 300 萬個 | 約 50%（早期最高 70%） |
| 新易盛（未建頁） | NVIDIA 設計，另向羲禾外購 | 不超過 100 萬個 | 最高 30% |
| [[COHR.US(coherent)]] | — | 50–70 萬個 | — |
| 天孚通信、Fabrinet（未建頁） | NVIDIA（Mellanox）設計，代工光引擎 | 天孚可能沒有完整 NPO 出貨 | 天孚最高 15% |

*來源：[[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]（estimate，信心低至中；訪談日 2026-11-26）。NVIDIA 的訂單尚未明確分配給各供應商。*

- **天孚的角色在變**：過去代工光引擎，交給 Fabrinet 組成模組；NPO 直接使用光引擎，天孚有機會繞過 Fabrinet 直接供 NVIDIA，同時賣 FAU 給 Fabrinet。弱點是主動封裝的能力與產能小。
- **瓶頸**：NPO 封裝與矽光晶圓。Tower 2027 年 12 吋產能估約 7–8 萬片，中際旭創約四成、新易盛 20–25%。
- **時程**：中際旭創確認 NPO、CPO 相關產品 2027 下半年開始量產出貨，並稱至少兩家客戶調高需求（[[報告_PEquityResearch_中際旭創法說紀要_20261223]]，公司說法）。各客戶需求與實際部署的差距見 [[技術_CPO]]。

### 第二代 CPO 供應鏈打開：三段分工，天孚份額下降

第一代 CPO 的光學零件主要由天孚、[[3363_上詮（櫃）]]、波若威供應。第二代改用可拆式 FAU 後拆成三段：光通訊廠做 DFAU、半導體廠做光引擎封裝、模組廠做外部光源（ELS）（[[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]]，訪談日 2026-12-27，estimate，信心低至中）。

- **天孚**：第一代 DFAU 份額約 70–80%，第二代難以維持，因此往光引擎封測延伸，與矽品合作。2027 年 800G 光引擎幾乎歸零，因為 NVIDIA 賣交換器時只再搭售 1.6T。NPO 的 FAU 送樣與 1H27 小量供貨主要由天孚負責。
- **關鍵料**：200G EML 仍偏緊，100G 尚可；專家稱 Mellanox 出面協調後，天孚 2027 年不缺 EML。DSP 已預付備料。
- **各家 DFAU 路線與代工**：見 [[技術_FAU]]。

### 光纖重排盒（Shuffle）：只在 NPO／CPO 交換器出現的零件

光引擎移到晶片旁後，機箱內光纖變得密集，進出又不是一對一，需要一個盒子把光纖交叉重排並分配到多個平面。傳統光模組沒有這個零件，所以是純增量。

- **用量**：與 CPO 交換器大致 1:1，每個約 2,500 美元。以 2027 年出貨約 10 萬台估，市場約 2.5 億美元（[[memo_閱讀筆記_開源證券_Shuffle與NPO被動元件_20261217]]，estimate；為推介性電話會議，且另有專家稱 NVIDIA 的 CPO 已延後，出貨假設偏樂觀）。
- **供應**：中國的杰普特與太辰光已出貨。台廠 [[3665_貿聯-KY（市）]] 的進度各方說法不一，見該頁。

### 中國 NPO 鏈：由系統廠自己定規格

NVIDIA 的 NPO 由它統一規格、分給模組廠做；中國則由華為（自研 Hi-ONE 光引擎）與阿里雲（SNPO）各自主導。光迅的 3.2T 矽光 NPO 模組已在一家中國雲端業者完成系統驗證；新易盛預計 2027 年量產出貨、2028 年放大。技術細節見 [[技術_CPO]]（[[報告_招商證券_2027通訊產業年度策略_20261228]]，券商整理公司說法）。

### 2027 年 NPO 需求：客戶喊多少，和能出多少

匿名模組業者專家稱，NVIDIA 因 CPO 延後而加單，NPO 需求由 150–200 萬支上修到 450–550 萬支；全產業 2027 年約 1,000 萬支。報價 3.2T 約 1,300–1,400 美元、6.4T 約 1,700 美元（[[memo_閱讀筆記_PEquityResearch_EML與NPO需求專家訪談_20261218]]，信心低至中）。Stifel 較保守，認為 2027 年仍是設計導入與認證年，出貨九成以上還是可插拔（[[memo_閱讀筆記_Stifel_2027年半導體與光通訊趨勢_20261220]]）；Barclays 訪查亞洲供應鏈，也認為目前 NPO 比 CPO 受青睞（[[memo_閱讀筆記_Barclays_亞洲供應鏈訪查_20261221]]）。

## OCS 供應鏈：Google 需求超過 5 萬台，能出貨破萬台的只有兩家

OCS（光路交換機）直接切換光路，省去光電轉換。專家估 Google 2027 年需求超過 5 萬台，並計畫逐步停用自製機型、轉向外購，供給因此偏緊（[[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]，estimate，信心低至中）。

| 供應來源 | 2027 年可出貨估計 | 現況 |
|---|---|---|
| [[LITE.US(lumentum)]] | 1.5–2 萬台，目標占 Google 約 40% | 最近一季約 1,600 台 |
| Google 自製（128 埠） | 約 1.4 萬台（2026 年約 1 萬台） | 不再升級，未來兩年可能停止自製 |
| [[COHR.US(coherent)]] | 至少約 5,000 台 | 最近一季數百台 |
| 德科立（未建頁） | 3,000–4,000 台 | 爭取導入 |
| Calient（未建頁），光庫科技代工 | 未估 | 320 埠機型已展出，尚未正式進入 Google |

以上可列數字合計約 3.7–4.3 萬台，仍低於 5 萬台，差額要靠其他認證中的供應商。NVIDIA 2027 年只採購約 2,000 台原型，2028 年 Feynman 才是第二個大需求；原文代稱的「H 公司」（判讀為華為）960 超節點已開始招標，Oracle、Meta、字節與阿里仍在評估。

**中國 OCS 仍在試點。** 華為的 OCS800（MEMS、256×256 埠）處於小批量樣機交付，出貨體量遠低於 Google；2027 年初超節點機櫃內仍以 UB Switch 直連為主，OCS 只用於跨櫃且屬試驗性質（[[memo_Notion_AceCamp_OCS調研_70571083_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70571083)，2027-01-01，匿名專家，信心中低）。

> [!warning] 專家數字前後不一（未裁定）
> - **Google 叢集配比**：專家稱 14 萬卡叢集用約 256 台、比例約 700:1，但相除約為 550:1。
> - **NVIDIA 首年部署**：以 Feynman 150–200 萬顆、每 36 顆一台計算約 4.2–5.6 萬台，低於專家說的 6–7 萬台。
> - **NVIDIA 2027 年採購**：本專家稱約 2,000 台，[[技術_光互連]] 引述的另一位專家稱約 300 台。

## Nomura 大中華半導體復興選股（2026-05-20）

Nomura 在「Greater China Semi Renaissance」Anchor Report 中提出的光互聯相關材料選股：

| 公司 | 評等 | TP | 邏輯 |
|------|------|----|----|
| Soitec（SOI FP） | Buy | €250 | SOI 晶圓供應 SiPh 代工；SiPh CAGR >30% 2026-30F |
| Besi（BESI NA） | Buy | €340 | 先進封裝設備；Hybrid bonding for CPO |
| 環球晶（6488 TW） | Buy | NT$850（後升 NT$1,200） | BPD/SiPh 帶動 12" 需求 |

## Citrini 重點選股（2026-03-12）

| 公司 | 論點 | 關鍵數字 |
|------|------|---------|
| **HIMX US** | CPO FAU 光學塊隱形龍頭；NIL 製程競爭壁壘；Apple 智慧眼鏡第二催化 | 2026 年非驅動業務約 20% 營收 → 2028F ~50%；CPO 早期量產 annualized $100M+ |
| **AIXA GR** | MOCVD 壟斷；轉型從 SiC EV → 光子 AI；GaN 800V 第二催化 | 光子業務 2025 ~€120M → 2026F >+100% YoY，預計成最大業務 |
| **TSEM US** | SiPh 代工 5× 擴產；已建頁詳見 [[TSEM.US(tower semiconductor)]] | 2027F 收入 $1.6-1.9B；$1.3B 合約在手 |

## GlassBridge 監控（Corning，2026-06-24）

> [!warning] 長期 FAU 顛覆風險
> Corning 正式發表 GlassBridge fiber-to-PIC 連接器平台，繞過傳統 FAU 直接將光纖耦合 PIC。
> - 短期（1-2年）影響極有限，技術商業落地時程不確定
> - 中長期若量產，對 TFC / FOCI / Senko 等傳統 FAU 廠商構成結構性挑戰
> - 監控點：Corning 2026-27 技術驗證進度、客戶採用情況

## 時間軸

| 時間 | 事件 | 重要性 |
|------|------|--------|
| 2026-06-24 | Corning GlassBridge fiber-to-PIC 正式發表（首爾研討會） | ⭐⭐ |
| 2026-06-15 | MS bus tour：MRVL scale-up optics #1 目標；ALAB NPO 2027 / CPO 2028+ | ⭐⭐⭐ |
| 2026-04-17 | GS「The next mega trend」：TAM $15B→$154B；CPO 2028 $70.9B（高端） | ⭐⭐⭐ |
| 2026-03-12 | Citrini：HIMX / AIXTRON 光子供應鏈深度研究；HIMX 2026 小量出貨 | ⭐⭐⭐ |
| 2026-03（GTC） | NVIDIA 發表 Vera Rubin + Feynman CPO 路線圖；$2B 入股 LITE + $2B 入股 COHR | ⭐⭐⭐ |
| 2026-02 | AIXTRON FY26 管理層指引：光子訂單 >+100% YoY，GaN 800V 加速 | ⭐⭐ |
| 2026-01 | Marvell 完成 Celestial AI 收購（EAM CPO Scale-up） | ⭐⭐⭐ |
| 2026-03-12 | Marvell 發表 Ara T／Ara X／Petra／Aquila M 3nm 1.6T DSP；四款產品自 2026Q1 起送樣 | ⭐⭐⭐ |

## 相關頁面

- [[供應鏈_中國AI超節點]]
- [[技術_UALink與Scale-up互聯]]
- [[300570.CN(t&s communications)]]
- [[6568_宏觀（櫃）]] — PAM4 Driver／TIA（LPO／NPO）開發中
- [[6278_台表科（市）]] — 光收發模組 SMT 代工（Daiwa 2026-12-17）
- [[分析_TPU架構卸載與ASIC合約口徑_日期待確認]]
- [[分析_光互連架構選擇與驗證良率瓶頸_20261030]]
- [[分析_光互連缺口到有效交付與價值分配_20261112]]
- [[分析_光纖佈線價值量與空心光纖交付驗證_日期待確認]]
- [[3406_玉晶光（市）]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[分析_光通訊產業2026]]
- [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]
- [[分析_貿聯-KY_2026Q2法說_AI基礎設施內容升級_20260821]]
- [[分析_SEMICON_Taiwan_2026矽光子量產瓶頸]]
- [[4979_華星光（櫃）]]
- [[4908_前鼎（櫃）]]
- [[分析_20260827_NVIDIA供應鏈與AI伺服器]]
- [[3702_大聯大（市）]]
- [[4966_譜瑞-KY（櫃）]]
- [[6526_達發（市）]]
- [[5803.JP(fujikura)]]
- [[7917_源傑科技（興）]]
- [[技術_CPO]]
- [[技術_矽光子（SiPh）]]
- [[供應鏈_CPO]]
- [[供應鏈_光測試設備]]
- [[300308.CN(innolight)]]
- [[TSEM.US(tower semiconductor)]]
- [[LITE.US(lumentum)]]
- [[COHR.US(coherent)]]
- [[3363_上詮（櫃）]]
- [[6488_環球晶（櫃）]]
- [[6147_頎邦（櫃）]]
- [[分析_頎邦矽光GoldBump與營運轉型2026]]
- [[分析_索爾思光電800G與1.6T出貨追蹤]]
- HIMX.US(himax)
- [[AXTI.US(axt)]]
- [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]
- [[6271_同欣電（市）]]（2026-11-02 批次新增引用）
- [[6205_詮欣（市）]]

## 來源

- [[memo_Notion_AceCamp_光模組產業調研_70570652_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_OCS調研_70571083_20270101]]（2027-01-01）
- [[報告_招商證券_2027通訊產業年度策略_20261228]]（2026-12-28）
- [[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]]（2026-12-30）
- [[memo_閱讀筆記_Stifel_2027年半導體與光通訊趨勢_20261220]]（2026-12-20）
- [[memo_閱讀筆記_開源證券_Shuffle與NPO被動元件_20261217]]（2026-12-17）
- [[memo_閱讀筆記_PEquityResearch_EML與NPO需求專家訪談_20261218]]（2026-12-18）
- [[報告_PEquityResearch_中際旭創法說紀要_20261223]] — 中際旭創法說，2026-12-23（AI 中譯英紀要；新品 2H27 出貨、材料供給、2028 年指引）。
- [[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]] — 匿名專家訪談，2026-12-11 發布、訪談日 2026-11-26（NPO 供應商份額、OCS 供給；信心低至中）。
- [[報告_兆豐_2027電子產業展望_20261204]]（兆豐投顧，2026-12-04；2027 電子產業展望）
- [[活動_光聖6442_台新論壇與會後Memo_20261126]] — 光聖台新論壇與會後訪談筆記，2026-11-26；高芯數 Scale-out 光纜、大客戶協調藤倉配料、Scale-up CPO-ELS 布局。
- [[報告_元大_光通訊產業_20260921]] — 元大投顧，2026-09-21；光收發模組零件供應商表、九檔個股 TP／EPS。
- [[memo_SemiAnalysis_EBO擴束連接器_20261024]] — SemiAnalysis X 串文，2026-10-23；EBO vs MMC 取捨、Senko XBO 光背板。
- [[research_產業合作技術發表_2026-10-24]] — 官方發表彙整，2026-10-19～23；3M×Amazon 認股權證、3M 入股玉晶光（EBO）。
- [[research_產業合作技術發表_2026-10-23]] — 官方發表彙整，2026-10-20～22；Palomino GaN MicroLED 光互連 PO、正文×Starman 美國光收發模組廠。
- [[web_SEMICON_Taiwan_2026_矽光子國際論壇_20260831]] — Simple Tech Trend，2026-08-31

- [[Optical Networking 260417 GS AI scale out scale up]]（Goldman Sachs，2026-04-17；TAM $15B→$154B；CPO TAM 逐年；BoM breakdown；Scale-up 佔 69%）
- [[Optical Networking 260312 Citrini AI connectivity optics]]（Citrini Research，2026-03-12；HIMX NIL 光學塊、FOCI 組裝、AIXTRON MOCVD；光子供應鏈深度分析）
- [[AI optical GlassBridge Fiber-to-PIC implications 260629 MS]]（Morgan Stanley，2026-06-28；GlassBridge 風險評估）
- [[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]（Morgan Stanley，2026-06-15；MRVL / ALAB 光互連策略更新）
- [[報告_Nomura_環球晶_大中華半導體_20260520]]（Nomura，2026-05-20；大中華半導體復興；光互聯相關材料選股）
- [[CRWV.US(coreweave)]]
- [[分析_2026-08_AI網通與硬體報告更新]]
- [[活動_JPM_頎邦訪談_20260527]]（J.P. Morgan NDR 訪談，2026-05-27；Gold Bump 客戶驗證、短距離互連、Testing／Dicing 延伸）
- [[web_Marvell_1.6T光學DSP_20260312]]（Marvell 官方新聞稿，2026-03-12；1.6T DSP、SerDes 與端到端互連平台）
## 2026-08-20 更新

- [[260820_GS_WNC 啟碁(6285)]] 補充啟碁在高速網通與 AI networking 的觀察；800G 以上規格的驗證、出貨與客戶集中度仍需追蹤。
- [[260820_MS_MPI 旺矽(6223)]] 將 CPO 測試設備與探針卡列為長期成長方向，但短期 EPS 下修反映營收落地速度風險。
- [[260820_BroadcomAVGO_JPM_FY26_AI營收上看560億美元,_TPU設計贏單藍圖不變（非完整報告）]] 對 Broadcom AI ASIC／TPU 設計贏單提供方向性補充；因來源不完整，信心水準：中低。
## 本次 ingest 更新（2026-08-22）

- DIGITIMES 新報告指出，矽光子晶片業者的競爭焦點逐步由單點元件移向光電整合與平台協作；這是產業策略觀察，尚不等於個別公司訂單確認。
- 來源：[[矽光子晶片業者的競合策略 - DIGITIMES]]。

## 2026-08-23 新增來源觀察

- 小馬光學演講將光互連路線整理為 Pluggable → LPO → XPO → NPO → CPO，並把 FAU／coupling、矽光子與玻璃平台列為量產關鍵；屬產業演講觀點，非個別公司訂單。
- AMD Helios 的 800G Volcano NIC、Scale-up／Scale-out 混合網路，與 Google TPU／Axion 全棧擴張，支持 AI 光互聯需求延續；產品路線與券商 read-across 仍需以客戶部署驗證。

![[2026-08-04-AI 時代光纖到晶片的新賽局-群益證劵-83_006.png]]

圖說：來源演講展示電子伺服器走向光子電子整合伺服器，對應 AI 資料中心降低互連距離、功耗與佈線密度的供應鏈方向。

來源：[[2026-08-04-AI 時代光纖到晶片的新賽局-群益證劵-83]]、[[事件分析_AMD Advancing AI Day_20260727]]、[[260723_ms_google-results-implication]]。

## 2026-08-23 申萬宏源光電整合補充

### 2026-08-27 NVIDIA 供應鏈與光互聯延伸

- [[260827_citi_nvda-implication]] 指出 AI factory 的瓶頸已由晶片擴大至 rack integration、電力與實體資料中心容量，光元件、網通、液冷與電力管理因此成為同一部署週期的延伸受惠環節。
- [[260827_ms_NVDA-implication]] 估 NVIDIA 2027 年 CoWoS-L 消耗約 910k wafers、年增約 40%；光互聯需求仍與 Rubin rack 出貨、HBM／先進封裝與整機同步，屬券商 estimate，信心：中。

- [[報告_申万宏源_光通信光電集成深度_20260630]] 將 AI 光互聯的價值量上移歸納為三條路線：EML 向矽光子 PIC 遷移、單通道速率提升，以及 CPO／NPO 的光電整合；2027 年 400G 以上光模組／光引擎需求 1.55 億支、TAM 超過 700 億美元為券商估計，信心中。
- 供應鏈觀察由交換晶片／SerDes 鏈主（[[AVGO.US(broadcom)]]、[[MRVL.US(marvell)]]）延伸至 CW 光源（[[LITE.US(lumentum)]]、[[COHR.US(coherent)]]、[[7917_源傑科技（興）]]）及光電封裝（[[3450_聯鈞（市）]]）；個別客戶份額仍須驗證。

## 2026-09-16 NVL576 官方交換骨架基準

[[video_NVIDIA_GTC2026_AI平台與NVL576_202603]]（GTC 2026，44:42–45:54）提供了 NVL576 的第一手架構邊界：NVIDIA 以 GB200 建立多 rack 原型，rack 內 NVSwitch 走銅、rack 間以光纖直接連到其他 rack 的交換器，形成完整 576-GPU scale-up system；當時已運行的實體原型為 288-GPU，用來提前驗證 Vera Rubin Ultra 的大規模訓練工作負載。

這項官方資訊提高「跨機櫃 optical scale-up 必須落地」的信心，但並未確認光引擎封裝位置。因此供應鏈判讀應拆成兩層：

| 判讀層級 | 已知內容 | 信心 |
|---|---|---|
| 官方架構方向 | rack 內銅、rack 間光；多 rack 合成單一 NVLink scale-up domain | 高 |
| 封裝／BOM | NPO、CPO、ELS、FAU、交換 ASIC 數量及供應商份額 | 尚待確認 |

## 2026-08-27 Rubin Ultra NVL576 架構補充（研究模型）

[[報告_SemiAnalysis_RubinUltraNVL576_20260810]] 描述 NVL576 將 expandable scale-up switch 增至每架 72 顆 ASIC，並在 NPO／CPO 兩種方案間並行開發；報告判斷 NPO 因 socketed form factor 成熟度較高，較可能先上市。這使短期光互聯觀察重點由「CPO 是否立即量產」轉為「NPO 是否先承接跨機櫃 scale-up」，但來源仍註明 Rubin Ultra 規格尚在變動。

| 路線 | NVL576 角色 | 近期觀察 |
|---|---|---|
| NPO | socketed optical module，較可能先上市 | 光模組、FAU、PCB socket 與測試驗證 |
| CPO | 每顆 switch ASIC 配 4 個不可更換 optical engine | attach 良率、維修性與量產時程 |

來源：[[報告_SemiAnalysis_RubinUltraNVL576_20260810]]（SemiAnalysis，2026-08-10）。其 rack 間光互連方向與 NVIDIA 官方原型一致；NPO／CPO 選擇及元件數量仍為研究模型。

## 2026-08-27 Lumentum 券商交叉驗證

五份 2026-08-11～12 券商報告共同確認近期主線仍是 800G／1.6T、EML／CW／pump laser 與 OCS；差異集中在 NPO／CPO 時程與毛利 mix。Jefferies、Barclays、BNP Paribas 與 JPMorgan 對 NPO／ELS 的增量機會較正面，TD Cowen 則提醒 CW 擴產與中國 InP 供給可能帶來週期性供過於求。

| 環節 | 觀察公司 | 本批來源結論 | 信心 |
|---|---|---|---|
| EML／CW／pump laser | [[LITE.US(lumentum)]]、[[COHR.US(coherent)]] | EML 需求仍超過供給 30% 以上；pump laser 未來數季可能增至約 4 倍，但 CW／InP 擴產需防供給反轉 | 中 |
| 800G／1.6T transceiver | [[LITE.US(lumentum)]] | 800G 出貨創高、1.6T 已開始出貨，FY27 Q1 起加速；1.6T 可能提高 CW／矽光子占比 | 中高 |
| OCS | [[LITE.US(lumentum)]]、[[GOOGL.US(alphabet)]] | FY26 下半年收入目標 USD 400m 以上，首個 triple-digit quarter 進入驗證；客戶與 port-count 擴展仍待追蹤 | 中 |
| NPO／CPO／ELS | [[LITE.US(lumentum)]]、[[NVDA.US(nvidia)]] | NPO 客戶興趣較廣，CPO 基準為 2H27 出貨／2028 部署；ELS 首張訂單與超高功率雷射出貨仍屬展望 | 中 |

來源：[[2026-08-11-LITE.OQ-Jefferies-Delivering on Multiple Growth Vectors, NPO a New Leg to Scal...-123789110]]、[[2026-08-11-LITE.OQ-TD Cowen-Continued Strong Execution, But Cycle Questions Linger-123788973]]、[[2026-08-12-LITE.OQ-Barclays-Lumentum Holdings Inc. Several Moving Pieces, All in Right ...-123789088]]、[[2026-08-12-LITE.OQ-BNP Paribas-LUMENTUM HOLDINGS (+)  Lighting The Way-123789795]]、[[2026-08-12-LITE.OQ-JPMorgan-Lumentum F4Q26 Review Executing Ahead of Plan With Incremen...-123791452]]。

## 貿聯 3Q26 會後：跳線與光學組裝

| 環節 | 業務位置 | 驗證項目 |
|---|---|---|
| [[技術_MPO|MPO／MTP 跳線]] | [[3665_貿聯-KY（市）]] 旗下新富生組裝，既有客戶含 [[GLW.US(corning)]]，另有未具名美系客戶加單 | 台南廠試產後的客戶選廠及實際出貨，光纖重排盒另看排產 |
| [[技術_光互連|microVCSEL ALC]] | [[CRDO.US(credo)]] 產品與貿聯精密組裝，筆記記錄台灣打樣 | 客戶認證、潔淨製程與高精度耦合，2H27 為潛在量產窗口 |

來源為 [[活動_貿聯3665_3Q26會後_日期待確認]]（原日期未載，2026-11-18 收錄）。客戶加單與打樣為筆記轉述，量產為 estimate／中低信心。[[分析_貿聯-KY_3Q26會後_電源與光互連放量_20261118]]。

## 2026-09-06 貿聯法說補充

[[3665_貿聯-KY（市）]] 在 2026-08-21 法說將光纖組件／線束、XFS 與光學連接列為 AI 基礎設施內容升級方向，並強調銅與光互連依部署條件共存。此為公司策略說法，尚不等同特定客戶新增訂單；後續應追蹤光互連出貨與毛利率。來源：[[活動_貿聯-KY_2026Q2法說_20260821]]。

Semtech（[[SMTC.US(semtech)]]）以 AEC SerDes、1.6T CopperEdge／FiberEdge TIA 與 LPO／NPO design win 參與此供應鏈；其 FY2Q27 量產出貨與供給瓶頸詳見 [[報告_GoldmanSachs_Semtech_20260827]]（2026-08-28）。

## 2026-09-13～14 CIOE 與產業參訪更新

- Morgan Stanley 指向 3.2T NPO 已進入中國 scale-up 部署節奏：Tencent 規劃 1Q27 導入 512-accelerator supernode，Alibaba 目標 4Q26 量產 3.2T NPO、約 2027 年中量產 6.4T UPO；均為會展／券商轉述的 roadmap，信心中。
- GS 產業參訪認為 800G 以上模組需求與 1.6T 升級持續強勁，但 DSP、雷射與 PCB 供給仍可能限制 2027 年出貨；其對 2027E／2028E 的 800G 以上需求估計為 1.44 億／1.71 億支，屬 estimate。
- NPO／CPO 的近期受惠環節仍偏向 PIC 耦合與測試設備；高功率 CW 雷射散熱、光學引擎 warpage 與 optical-port contamination 是下一階段量產瓶頸。ASMPT 的 fluxless TCB／AOR 是可能的製程解法，仍待量產驗證。

來源：[[報告_MorganStanley_CIOE光通訊展重點_20260913]]、[[報告_GoldmanSachs_中國光通訊產業參訪_20260914]]。

## 2026-09-22 新聞評析補充

- [[3665_貿聯-KY（市）]] 與 ams OSRAM 的 microVCSEL／multi-core fiber 合作，先列為 AI scale-up 光學互連的技術驗證觀察；未把展示方案寫成已確認客戶訂單。
- [[4979_華星光（櫃）]] 的 800G ZR／ZR+ 委外訂單與 Marvell 關係，保留為媒體／供應鏈訪查轉述；應追蹤 EML、雷射晶粒產能與實際出貨。

來源：[[報告_統一_貿聯KY新聞評析_20260922]]、[[報告_統一_華星光新聞評析_20260922]]（統一投顧，2026-09-22）。

## 2026-09 索爾思光電產能與客戶驗證觀察

[[索爾思光電（未）]] 的匿名專家會議稱，其 1.6T EML 光模組於 2026 年 9 月開始小量生產，首月約 1–2 萬只；瓶頸被描述為訂單量而非光電晶片供給。來源另稱 [[ORCL.US(oracle)]] 首批訂單預定 2026Q4 交付，而 [[AMZN.US(amazon)]] 尚無送樣或出貨、[[NVDA.US(nvidia)]] 專案暫停。這使「客戶驗證／PO 轉換」成為與元件供給並列的觀察軸，不能以單一供應商的晶片供應充足推導全產業無缺料。

> [!warning] 數據邊界
> 同一來源對 2026Q3 800G 出貨給出至少 280 萬只與 400–870 萬只兩種說法，且泰國產能口徑亦未一致；本頁僅保留方向性觀察，不採用該等數字推估市場規模。

來源：[[memo_索爾思光電專家會議_日期不詳]]（使用者提供；會議日期未提供，2026-09-29 收錄）。

## 2026-09-29～30 OCS 液晶模組與光模組 PCB 補充

- **OCS 光路核心**：[[memo_AceCamp_Coherent液晶OCS模組_20260929]] 判讀為 [[COHR.US(coherent)]] 液晶 OCS，Google 320×320 方案共 28 層液晶、4 個模組，合計價值量約 US$6,000–7,000；液晶 OCS 的上游增量是 ITO coating 與每層一片的釩酸釔 wedge，屬光學晶體／薄膜環節，與 MEMS 微鏡鏈不同。
- **光模組 PCB**：[[memo_AceCamp_紅板科技光模組PCB與mSAP_20260930]] 稱 1.6T mSAP 板交期 8 週、良率 70%–75%，M7 以上材料採購期逾 4.5 個月；PCB 占光模組成本不到 5%，頭部客戶優先看品質與技術而非價格。詳見 [[技術_mSAP]]。
- 兩份皆為匿名渠道估計，公司辨識與數字信心分開；見 [[分析_20260929-30專家紀要受訪公司辨識與供給驗證]]。

## 2026Q3 法說季：時脈元件、機構件與需求上修（LINE 群組 Memo）

- **需求上修：** Semtech 稱 800G 需求由年初 5,000 萬顆上修至 8,000–9,000 萬顆；華星光引用 800G 2026 年 70KK（原 35KK）。兩者口徑不同，並列於 [[技術_光模塊]]。
- **時脈元件：** [[3042_晶技（市）]] 光模組 156.25／312.5 MHz 振盪器市占約 20%，1.6T 產品通過客戶認證；[[3221_台嘉碩（櫃）]] 625 MHz 送樣、導入 1.6T，光通訊占營收約 5%。
- **機構件：** [[8431_匯鑽科（櫃）]] 1.6T 光模組鋁合金外殼全自動線 11–12M26 量產，泰國 800G 鋅合金線運作中、泰國新廠 1.6T 線 2027 年。
- **雷射與晶片：** [[2301_光寶科（市）]] 旗下 DenseLight 做 InP CW DFB／ELS；聯亞、華星光、IET-KY 的 InP 擴產與供給口徑見 [[技術_InP磷化銦]]。

來源：[[活動_Semtech_FY2Q27法說_20260826]]、[[活動_華星光4979_國泰CallMemo_20260828]]、[[活動_晶技3042_法說與論壇Memo_20260819]]、[[活動_台嘉碩3221_CallMemo_20260806]]、[[活動_匯鑽科8431_元大論壇Memo_20260915]]、[[活動_光寶科2301_元大論壇Memo_20260909]]。

## 2026-10-20～22 官方發表：MicroLED 光互連首張 PO、台廠美國光模組產地

- **MicroLED 光互連路線（fact；小型公司自述）**：Palomino Laboratories（OTCQB: PALX，未建頁）2026-10-22 宣布取得未具名超大規模雲端業者首張採購單並附 SOW，交付 AI 光互連用 GaN MicroLED 晶片；SOW 是提高輸出功率與光纖耦合效率，公司稱其餘參數已符合客戶目標。2026-07 已送出第一代 MicroLED 光引擎原型，客戶實測頻寬高於原設計。未揭露金額、波長、頻寬與功耗。
- **路線定位**：MicroLED 光互連以大量平行、低速率的 LED 通道取代雷射＋高速調變，主攻機櫃內短距離、低功耗連結，與 CPO／LPO 的雷射路線並行；同類業者另有 Avicena（Palomino 10-K 點名，未建頁）。目前仍是開發合約，對台灣雷射、矽光子與光模組廠短期影響有限（thesis／低）。
- **台廠美國產地**：[[4906_正文（市）]] 與 Starman New Photonics（未建頁）2026-10-20 宣布在美國新澤西州合作生產 800G／1.6T 光收發模組，計畫投資 1.5 億美元、獲州稅抵免最高 3,750 萬美元；投產日與產能未揭露。這是光模組「非中國產地」需求延伸到美國本土製造的案例。

來源：[[research_產業合作技術發表_2026-10-23]]（Palomino GlobeNewswire 新聞稿 2026-10-22；Starman 新聞稿 2026-10-20）。

## 2026-10-19 3M EBO：Amazon 採購綁定與玉晶光製造

- **需求端（fact）**：[[MMM.US(3m)]] 與 [[AMZN.US(amazon)]] 擴大策略商業關係，認股權證最多 3,162,015 股，85% 依 Amazon 購買光連接等資料中心產品的付款金額既得，累計 US$60 億全數既得。這是 EBO 擴束光學連接器繼 [[MSFT.US(microsoft)]] Azure 部署後，第二家具名超大規模業者以財務條款綁定採購。
- **製造端（fact）**：3M 預計取得 [[3406_玉晶光（市）]] 約 4.7% 股權（2026Q4 交割），玉晶光精密光學製造支援 EBO ferrule、CPO 方案與相關光互連應用的量產準備。
- **解讀（thesis／中）**：EBO 以擴束透鏡放大光束、降低光纖端面污染與對準敏感度（一般技術原理，3M 新聞稿未說明規格），屬可插拔連接器環節，與 CPO 的 FAU、[[GLW.US(corning)]] GlassBridge 等 fiber-to-PIC 方案並行。60 億美元是既得門檻而非採購承諾，且涵蓋「其他資料中心產品」，不能全數視為 EBO 營收。

來源：[[research_產業合作技術發表_2026-10-24]]（3M PR Newswire 新聞稿與 Form 8-K，2026-10-19）。

## 2026-10-23 SemiAnalysis：EBO 與 MMC 並存，光背板是新場景

- **定位（thesis／中）**：EBO 以擴束光跨空氣間隙對接、不接觸光纖端面，灰塵敏感度低、插拔力低，最大價值在維運（維修快、停機短）；但插入損耗高於 MMC、目前也較貴。SemiAnalysis 預期兩者依密度、可維修性與光預算並存，不是全面替代。
- **營收時點（thesis／中）**：佈線省工不一定讓算力更早產生營收，機櫃分批到貨與上線調校仍是瓶頸；EBO 對 CSP 的價值以長期維運成本為主。
- **光背板（fact＋thesis）**：Senko（未建頁）在 ECOC 2026 展示以 EBO 為基礎的 XBO 光背板連接器，可自動斷開與重新對接；光背板內部難以清潔，是 EBO 的天然場景，但採用仍待系統設計與驗證。
- **對 [[MMM.US(3m)]]／[[3406_玉晶光（市）]] 的含義**：EBO ferrule 需求較可能隨維運密集位置與光背板逐步滲透，不宜假設取代 MMC 的全部用量。原理圖與比較表見 [[技術_EBO擴束連接器]]、[[技術_MPO]]。

來源：[[memo_SemiAnalysis_EBO擴束連接器_20261024]]（SemiAnalysis X 串文，2026-10-23）。

## 2026-09-21 元大：光收發模組零件供應鏈與首選

元大判斷光收發模組的「數量」與「規格」同時提升：400G 以上 2027 年約 1.46 億個、2027–2029 年以 800G 為主流；NPO／CPO 同期僅 320 萬個 3.2T 等效 OE，但需搭配 ELSFP（數量與架構細節見 [[技術_光模塊]]、[[技術_CPO]]）。零件端供需最緊為**光晶片、PCB、DSP**，石英元件具機會。

**光收發模組零件供應商（元大圖 12，產業整理／信心中）**：

| 零件 | 台灣 | 國外 |
|---|---|---|
| DSP | [[6526_達發（市）]]、[[2330_台積電（市）]]（代工） | [[AVGO.US(broadcom)]]、[[MRVL.US(marvell)]]、[[CRDO.US(credo)]] |
| 石英／MEMS 振盪器 | [[3042_晶技（市）]]、泰藝 | Epson、NDK、SiTime |
| PCB（mSAP） | [[3037_欣興（市）]]、[[4958_臻鼎（市）]]、[[2313_華通（市）]] | 勝宏、景旺、深南、鵬鼎、滬士電 |
| PCBA 及其他 | 大眾控、台表科、[[6271_同欣電（市）]]、詮欣、崴寶 | — |
| Driver | — | Broadcom、Semtech、TI（原文作 Smetech，判讀為 Semtech 筆誤） |
| TIA | 達發、同欣電 | Marvell、[[SMTC.US(semtech)]]、[[MTSI.US(macom)]]、ADI、Coherent、Renesas |
| PIC／Optical PHY | [[2303_聯電（市）]]、[[2379_瑞昱（市）]] | HyperLight |
| FAU | [[3363_上詮（櫃）]]、波若威 | [[GLW.US(corning)]]、Coherent、Fujikura、Sumitomo、Orbray |
| 散熱 | [[3017_奇鋐（市）]]、毅嘉、[[2486_一詮（市）]] | TE、Molex、[[APH.US(amphenol)]] |
| Transceiver | [[7917_源傑科技（興）]]、威世波、連訊 | 中際旭創、新易盛、Acacia（Cisco）、光迅、[[LITE.US(lumentum)]]、[[COHR.US(coherent)]]、Sumitomo、[[AAOI.US(applied optoelectronics)]]、Fujikura、Jabil、TE、Molex、Amphenol、鴻騰 |

光晶片上游（基板、磊晶、晶粒、TOSA／ROSA 封測）的分工表見 [[技術_InP磷化銦]]。

**元大個股（2026-09-21，皆為買進；EPS 單位：元，estimate）**：

| 公司 | TP | 2026E EPS | 2027E EPS | 元大重點 |
|---|---|---|---|---|
| [[2455_全新（市）]] | 430 | 5.6 | 8.6 | MOCVD 5→7 台；光電子占比 2027 年 51% |
| [[3081_LandMark光電（櫃）]] | 3,200 | 19.3 | 47.1 | 1.6T CW 出貨；2027 年底產能 +150% |
| [[4991_環宇-KY（櫃）]] | 600 | 5.60 | 15.10 | 800G 用 100G PD 市占約 70%；70mW CW 認證 |
| [[3042_晶技（市）]] | 230 | 6.4 | 8.1 | 312MHz 合格供應商個位數；2027 年 AI 占 22% |
| [[4958_臻鼎（市）]] | 680 | 11.1 | 27.3 | 伺服器＋光模組＋載板 2027 年占 37% |
| [[3037_欣興（市）]] | 1,010 | 24.6 | 36.4 | AI ASIC 載板市占約 70%；capex 上修 57% |
| [[2313_華通（市）]] | 256 | 6.8 | 14.2 | 光模組占比 8%→18%；V3 衛星 |
| [[2303_聯電（市）]] | 125 | 8.2 | 7.8 | 12 吋 TFLN 調變器；新加坡 P4 PIC 產能 |
| [[6526_達發（市）]] | 750 | 24.4 | 30.1 | 2H26 100G DSP＋TIA；2027 光通訊營收 3 倍 |

整體首選為晶技、達發、環宇、聯亞。報告日早於 10 月底 3Q26 法說季，多數個股的 TP 與 EPS 之後已被其他券商調整，個股頁有並列。

來源：[[報告_元大_光通訊產業_20260921]]（元大投顧，2026-09-21）。

## 2026-11-18 國票：統新薄膜濾光片與 Scale Across

- [[6426_統新（市）]] 為台灣光通訊薄膜濾光片廠，3Q26 營收 2.2 億元（YoY +60.6%），連續 8 季新高。2027 年需求來自二大美系雷射客戶的 Scale Out TOSA／ROSA 濾光片、NPO／CPO 超高功率雷射濾光片，以及 Scale Across 與電信 WDM 濾光片（DWDM／BWDM 約 200–250 層）。
- Scale Out 濾光片主力規格預期 2H27 由 800G 轉向 1.6T；2027 年新增 10 條產線（23→33 條）。國票首次評等區間操作、TP 268 元（estimate／中）。
- 來源：[[報告_國票_統新6426_20261118]]。

## 2026-11-26 光聖台新論壇：高芯數 Scale-out 佈線與光纖料況補充

- **高芯數 Scale-out 佈線**：[[6442_光聖（市）]] 指出 2025–2026 年高芯數主力為 6,912 與 3,456 芯（機房約 7 成高芯數＋3 成低芯數搭配；Amazon、Microsoft 最高規格僅至 3,456 芯），Torpedo 光纜長 50–300+ 公尺且要求 non-China 供應鏈；13,824 芯將於 2027 年開始出貨但價值量不大，不排除 2027 年同業切入 6,912 芯。
- **上游光纖配料機制**：2026 年初高芯數光纖極緊，2H26 略緩係因美系大客戶直接出面說動 [[5803.JP(fujikura)]]（藤倉）調整供貨優先順序（採市價交易，不轉 consign）；光聖已簽訂 2 年（2027–2028）原料長約，並稱 2027 年供應商擴產後料況較穩。
- **Scale-up 延伸**：光聖正開發矽光子 CPO-ELS 模組，且明確表示 Scale-up 客戶與 Scale-out 不同；2027 年為 CPO 另覓無塵室與新購交期 6–12 個月設備，預期 2H27–2028 趕上市場需求（company outlook／信心中）。
- 來源：[[活動_光聖6442_台新論壇與會後Memo_20261126]]（2026-11-26）。

## 相關頁面

- [[6146_耕興（櫃）]]
- [[6442_光聖（市）]] — 美系 CSP 高芯數 Scale-out 光纜與配線盒主力供應商，切入 Scale-up CPO-ELS 開發。

- [[分析_20260901-08專家紀要受訪公司辨識與供給觀察]]
- [[分析_20260918-29專家紀要公司辨識與光互連供給觀察]]
- [[分析_20260929-30專家紀要受訪公司辨識與供給驗證]]
- [[ANET.US(arista)]] — 乙太網交換器品牌商；XPO MSA 主導、1.6T 交換器 2H26 試量產，光模組廠須通過其平台驗證。
- [[CSCO.US(cisco)]] — 企業與資料中心網通龍頭；Silicon One、與 NVIDIA 共同發表 400G/lane USFP 可插拔光模組外型，並透過 Acacia 切入相干光模組。
- [[技術_EBO擴束連接器]] — EBO 擴束連接器原理、參數、概念股與 MMC 並存判斷

## 2026-12-04 兆豐：1.6T 為 2027 年主力，InP 基板仍吃緊

- **市場（TrendForce，estimate）**：2027 年 AI 網通與互連市場產值 2,798 億美元（2024–27 CAGR 95%），可插拔光模組 841 億美元（YoY +76%），1.6T 約占可插拔營收 56%；Scale-up 占比由 2024 年 11% 升至 2027 年 24%。
- **出貨量（兆豐 estimate）**：800G 維持約 4,500–4,900 萬顆，占 800G 以上比重由 2026 年 58% 降至 2028 年 28%；1.6T 2027 年約 7,100 萬顆；3.2T 自 2027 年起量（約 2,300 萬顆），2028 年約 6,800 萬顆。800G 以上總出貨由 2026 年約 7,800 萬顆增至 2028 年約 1.7 億顆。
- **InP 基板（fact／中高）**：AXT 3Q26 法說稱未交付訂單逾 5 億美元、客戶全面配額、部分交期逾 9 個月；住友電工把 InP 產能目標提高至 2029 年達 2024 年 4.5 倍，JX 金屬 4 年投入約 1,500 億日圓、長期產能 7–10 倍，AXT 2026 年底產能約 2025 年底 2.75–3 倍、2027 年再倍增。
- **CPO**：光學引擎良率、SiPh 晶圓與先進封裝產能是擴產瓶頸；矽品規劃 2027 年中產能提升至初期 15 倍。
- 來源：[[報告_兆豐_2027電子產業展望_20261204]]
