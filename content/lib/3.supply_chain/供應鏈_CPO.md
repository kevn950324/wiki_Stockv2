---
title: "供應鏈_CPO"
anchor: NVIDIA
tags:
  - 供應鏈/CPO
  - 技術/CPO
  - 產業/AI伺服器
  - 環節/光通訊
updated: 2026-12-30
---

# 供應鏈_CPO

## 供應鏈主軸

> 以 **Nvidia CPO 生態**為主軸的供應鏈地圖（來源：SemiAnalysis CPO Book Part 5）。涵蓋光引擎、外部雷射源（ELS）、FAU、光纖 shuffle box、MPO 連接器、MT ferrule、晶圓代工／封測、E/O 測試。

NVIDIA 2025-08-26 官方 Blog 進一步把平台拆成 Micro Ring Modulator、COUPE 光引擎、光纖／封裝／連接器與 ELS；Quantum-X 與 Spectrum-X 的公開規格可作為觀察 CPO 供應鏈由元件走向系統整合的基準，但合作夥伴的實際供應份額仍未由該文逐一揭露。

## 供應鏈結構圖

```mermaid
flowchart TD
    CSP["終端：hyperscaler<br/>AWS / Google / OpenAI / Meta"]
    NV["核心：NVIDIA<br/>Quantum-X / Spectrum-X"]
    AVGO["核心：Broadcom"]
    MRVL["核心：Marvell"]
    FAB["OE 代工：TSMC COUPE<br/>(GF / Tower)"]
    OSAT["封測 OSAT：ASE/SPIL<br/>Amkor / Shunsin / Fabrinet"]
    ELS["外部雷射源 ELS<br/>Lumentum / Coherent / Furukawa"]
    FAU["FAU 光纖耦合<br/>TFC / Senko / 上詮"]
    SHF["Shuffle Box / MT Ferrule<br/>T&S / US Conec / Corning"]
    EQ["耦合、E/O 測試與 AOI／量測設備<br/>FiconTEC / 萬潤 / 致茂 / 旺矽 / Teradyne / Keysight"]

    NV --> CSP
    AVGO --> CSP
    MRVL --> CSP
    FAB --> NV
    OSAT --> NV
    ELS --> FAB
    FAU --> OSAT
    SHF --> FAU
    EQ -. 設備 .-> OSAT
    EQ -. 設備 .-> FAU

    classDef core fill:#a5d8ff,stroke:#333
    classDef proc fill:#d0bfff,stroke:#333
    classDef mat fill:#ffd8a8,stroke:#333
    classDef equip fill:#ffc9c9,stroke:#333
    classDef cust fill:#fff3bf,stroke:#333
    class NV,AVGO,MRVL core
    class FAB,OSAT proc
    class ELS,FAU,SHF mat
    class EQ equip
    class CSP cust
```

## 供應鏈整合演進圖

![[web_semicon_taiwan_2026_siph_summit_20260831_07.png]]
圖說：（Simple Tech Trend，2026-08-31）CPO 從晶圓到系統的四道測試插入點與失效成本階梯，凸顯量產瓶頸由「能否做出」轉向測試、良率與失效成本控制。

![[報告_金正禾論壇_CPO光電共封裝_20260325_024.png]]
圖說：（金正禾論壇，2026-03-25）Scale-Up CPO 供應鏈全景——左側為系統整合路徑（Switch ASIC → OE module → ODM → End User），中間為 Hybrid-bond 設備 / 測試設備 / 耦合設備分工，右側為 FAU（ASP $50）→ E/PIC pair → OE module（ASP $1,000）的元件價值層次，以及 TSMC/GlobalFoundries/Intel 代工與 ASE/SPIL/Amkor OSAT 位置。

## 各環節廠商

### 平台 / 交換器 ASIC（核心）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[NVDA.US(nvidia)]] | 主導 | Quantum-X（115.2T，72→36 OE）、Spectrum-X（102.4/409.6T） |
| [[AVGO.US(broadcom)]] | CPO 老將 | Humboldt→Bailly→Davisson（TH6，16×6.4T OE） |
| [[MRVL.US(marvell)]] | 切入中 | 收購 Celestial AI，主攻 scale-up 光互連 |

### OE 晶圓代工 / 封裝整合（製程）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[2330_台積電（市）]] | 首選 | COUPE：PIC N65 + EIC N7，SoIC 混合鍵合，逾 23× 頻寬密度 |

代工（未建頁）：GlobalFoundries（Fotonix）、Tower——具 SiPho 但缺先進 CMOS 與先進封裝。

### 封測 OSAT（製程）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[AMKR.US(amkor)]] | 主要 OSAT | OE 封裝/測試/系統組裝 |

OSAT（未建頁）：ASE/SPIL（3711.TW，Nvidia 供應鏈關鍵，含未來 Rubin-rack CPO）、Shunsin（6451.TW，與 Broadcom 緊密）、Fabrinet（FN，Nvidia 模組老夥伴）、Foxconn（2354.TW）、Micas、Celestica。

### 外部雷射源 ELS（外部材料）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[LITE.US(lumentum)]] | 首批主供 | Nvidia 初期 CPO ELS 預期唯一供應商（June note 因 CPO 延後轉保守） |
| [[4908_前鼎（櫃）]] | 台廠小量出貨 | 20dBm 8ch ELSFP 與 16ch DWDM 客製化 ELS 已過客戶樣品驗證、少量出貨；23dBm UHP ELSFP 原訂 2026Q3 完成驗證；客戶未揭露，非已確認 NVIDIA 供應商（[[報告_前鼎_2026法說簡報_20260417]]，2026-04-17，company outlook／中信心） |

ELS（未建頁）：Coherent（COHR，估 2026 下半進入第二供應）、Furukawa、Broadcom 自供、源傑 Yuanjie（中）、仕佳 Shijia（中）。CW DFB 每顆 ~350mW；高功率雷射仍有護城河。

### ELS-COS（待查證架構）

[[memo_光通_CPO_ELS_COS_20260901]] 轉述 SemiAnalysis 將 ELS-COS 描述為介於傳統 ELSFP 與 ILS 之間、更靠近 OE 但仍位於 ASIC 封裝之外的方案。若此路線成立，CoS／COS 封裝可能成為外部雷射與 OE 之間的關鍵製造環節；[[3450_聯鈞（市）]] 的切入仍須以 design-in、客戶驗證與量產資料確認，不能由架構描述直接推導為訂單。

> [!warning] ELS 中系供應商技術門檻
> Scale-Up CPO ELS 目前最低需 **100mW DFB @1310nm**；中系廠商在此規格下勉強達標。若升至 200mW/DFB 或 400mW/DFB，或引入 CWDM 多波長規格（1270/1290/1310/1330/1350nm），中系廠商在輸出功率與多波長均勻性上暫時無法滿足，技術護城河短期支撐 Lumentum/Coherent 地位。（來源：[[報告_金正禾論壇_CPO光電共封裝_20260325]]，2026-03-25）

### FAU / 光纖耦合（外部材料）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[3363_上詮（櫃）]] | 台廠 FAU | 光纖被動元件；CPO FAU/耦合相關追蹤 |
| [[7772_耀穎光電（櫃）]] | FAU 端面鍍膜代工 | 光纖端面 18–34 層超低反射膜、M-Lens 約 64 層；做 NVIDIA 系統、與 [[6271_同欣電（市）]] 合作，不做對位；2026 年 CPO 營收成長三倍但金額小，2027 年可能成長最大（公司說法，[[活動_耀穎光電7772_法說會後交流Memo_20261016]]） |

FAU（未建頁）：TFC Optical（300394.SH，與 Nvidia 合作 3-4 年、Q3450 FAU 主供，蘇州擴產）、Senko（9069.JP，SEAT 可拆式 FAU、與 GFS 合作 edge coupling）、Sumitomo、AFR（近 Broadcom）。耦合/對位設備（未建頁）：FiconTEC（德，>$300k/台）、All Ring Tech（台）、GMT Global（台）。

> ⚠️ **GlassBridge 顛覆風險（2026-06-24 Corning 正式發布）**：Corning GlassBridge 是 Fiber-to-PIC 直接耦合平台，將光纖直接連到 PIC，無需傳統 FAU 中間組裝。特性：wafer-based、被動對位、高密度、可插拔。MS 評估（2026-06-28）：CPO 開發中 **FAU 廠商面臨顛覆風險**，AI 收發模組廠商近 1-2 年影響有限（NPO 應用或可抵消 CPO 風險）。商業量產時程仍不確定；康寧已將 GlassBridge 納入 Analyst Day US$10bn Photonics 目標中。來源：[[GlassBridge_Fiber-to-PIC_光收發模組_MS260628]]

### Shuffle Box / MPO / MT Ferrule（外部材料）
| 環節 | 廠商（未建頁） | 備註 |
|------|------|------|
| Shuffle Box | [[300570.CN(t&s communications)\|T&S Communications]]（300570.SZ）、Molex | T&S 主供、自動對位專利；Corning 分包給 T&S |
| MPO 連接器 | US Conec、T&S、Senko、Broadex、Optec | X800-Q3450 需 144 個 |
| MT Ferrule | US Conec、Fukushima、Senko、FOCI、Sumitomo、TFC、T&S | US Conec 三十年經驗，Q3450 主供之一 |

### CPO 光學鏡頭（光學元件）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[3008_大立光（市）]] | 積極擴張中 | 全球手機鏡頭龍頭切入 CPO 光學元件；GS Buy TP NT$6,231，2026-07-01；CPO 鏡頭帶動估值重估（re-rating），TP PE 從 17.9x 上調至 29.5x |

CPO 鏡頭廠商利用精密光學製造優勢切入 OE 模組所需鏡頭，為 AI 伺服器供應鏈提供多元化。

- **Nomura 2026-07-09 補充**：大立光已取得 1 家客戶的單排光柵耦合（GC）FA，2026-09 前 pilot run、最快 2027 年中量產；其他客戶多為下一代 PoC。公司認為 GC 為主流、不受 [[GLW.US(corning)]] EC GlassBridge 影響，PMLA（模造玻璃）優先度低於 FA。Nomura 維持 Buy、TP NT$6,000（25x 2028F EPS）。均為券商轉述／estimate，信心中；詳見 [[技術_FAU]]、來源 [[報告_Nomura_大立光CPO光纖陣列_20260709]]。

### 光耦合設備（上游設備）
| 廠商 | 地位 | 備註 |
|------|------|------|
| ficonTEC（德，未上市）| 實質壟斷 | 精度 < 0.3µm，單台 ~$500 萬 USD，交期 9-12 個月；2026 SEMICON 稱過去 25 年累計約 2,000 台，未來 12–18 個月需出貨 1,000 台 |
| [[6187_萬潤（櫃）]] | 封測整線＋高自製耦合 | 「黏光的人」：先進封裝整線背景、自製點膠（±5 nL）與固化補償，擁 CN120686403A 等光耦合專利家族；2026-09-01 獲矽品 NT$10.36 億設備重訊（[[報告_CPO耦光對位設備三強比較_萬潤高明鐵惠特_20260902]]） |
| [[4573_高明鐵（興）]] | 光模組廠六軸對位整機 | 「對光的人」：6 款對位整機＋次系統模組，公開週期 180–310 秒／顆，點膠／固化／量測採標準件整合（[[報告_CPO耦光對位設備三強比較_萬潤高明鐵惠特_20260902]]）；2026-09 閉門法說稱耦光整機 700 萬～1,400 萬元、2026 年出貨約 10 台、2027 年保守 50 台，RCP 貼合機 2026-12 進台積電量產線測試、每小時 120 顆，主要對手為韓商 ADST（[[活動_高明鐵4573_參訪電訪SEMICON閉門Memo_20260915]]） |
| [[6706_惠特（市）]] | 元件級測試機＋耦光貼合 | 「測光的人」：三強中唯一元件測試機＋代工雙軌，另具 FAS Series 耦光貼合機（[[報告_CPO耦光對位設備三強比較_萬潤高明鐵惠特_20260902]]） |

耦合設備（未建頁）：ADS Tech（韓，外資點名既有供應商）、駿河精機（日）、Physik Instrumente（德）、ASMPT／AMICRA；台廠新進含東佑達（7942）、元利盛精密、久元電子（6261）、[[4576_大銀微系統（市）]]（上游定位平台）；[[3008_大立光（市）]] 自研對位與測試設備為客戶自製替代案例。

### E/O 測試設備（上游設備）
| 廠商 | 地位 | 備註 |
|------|------|------|
| [[2360_致茂（市）]] | Insertion 3/4 主導 | Insertion 1 ATE 驗證中；Insertion 3 ATE + 光學對準切入確認；Insertion 4 FT/SLT 核心強項（高功耗 3,000W 能力）|
| [[6515_穎崴（市）]] | 全環節卡位 | CPO 測試三環節：① Die Level 探針卡、② Package Level 獨家 Double Sided Probing System、③ Module Level HyperSocket；公司認為 2028 年是 CPO 確定量產年；CTBC TP NT$10,000（2026-07-01）|
| [[6223_旺矽（櫃）]] | Insertion 1-3 探針台 | Insertion 1 驗證中、Insertion 2 雙面探針台認證中、Insertion 3 確認；MS 2026-08-04 稱 Insertion 3 預計 4Q26 出貨、Insertion 2 可能 2027 年中開始；「CPO 不論誰贏，旺矽都受益」 |
| [[6830_汎銓（市）]] | Insertion 3 光通量檢測 | IR-OM 光損偵測裝置（漏光偵測與精準定位）；與光焱科技並列 |

測試設備（未建頁）：Keysight（高速測試龍頭）、Teradyne（NVDA 認證領先、ficonTEC 夥伴）、FormFactor（晶圓探針，光學對準模組）、Advantest、Anritsu、Multilane、Hon Precision 鴻勁（AI/HPC 終測 handler）、光焱科技（Insertion 3 光通量，未建頁）。

## 競爭格局

- **光源、材料與被動件需協同交付**：[[報告_Omdia_CIOE展會回顧_202609]]（2026-09，pp.8、12、18–22、30–31）把供給限制延伸至 InP 原料／基板、矽光 SOI、耦合與可拆連接器。長飛 CopackAlign 的配對光纖幾何控制與 Suna 的微米級重定位，反映被動件正向系統平台協同設計；不由展會產品介紹推導特定 NVIDIA 供應份額。
- **異質光源平台另成一路**：[[INTC.US(intel)]] 的 InP-on-SOI 展示對應晶圓級光源整合與測試，並非本頁 NVIDIA 主鏈中的已確認供應關係；技術比較見 [[技術_矽光子（SiPh）]]。
- **TSMC COUPE 形成綁定**：採 COUPE 即綁定 TSMC 製 PIC，是供應鏈最關鍵的卡位。
- **雷射 ELS 短期由 Lumentum 主導**，Coherent 第二、中系廠商伺機切入標準化品項。
- **FAU/被動件**：精密對位與技術人力是門檻；台廠（上詮、FOCI）與中、日（TFC、Senko）並進。
- **測試是 picks-and-shovels**：系統整合良率是 CPO 最大瓶頸，測試需求領先量產。
- **NPO／Pluggable CPO 成為分流路線**：[[報告_SemiAnalysis_NPO光互連接棒_20260713]] 認為，將可更換 OE 置於 ASIC 鄰近的 NPO 可降低 attach yield、維修與供應商鎖定風險；相對地，它仍需處理約 150 mm 電通道、socket 與 OE 量產可靠度。AWS、Meta、NVIDIA 等個別平台採用敘述皆屬該報告模型，須以客戶設計定案與實際驗證為準。

## 觀察重點（投資視角）

1. **CPO 量產時程下修風險**（見 [[技術_CPO]] 衝突 callout）：scale-out 2026/2027 出貨可能不如預期。
2. Lumentum 對 CPO 量的曝險使其在 June note 轉保守——ELS 供應地位與時程下修的拉鋸。
3. 良率（attach yield → 系統良率）是放量的硬門檻，利多測試與設備端先行。
5. **LTA 與訂單去重**：Omdia 第 8 頁提醒上游重複下單與終端交付落差；觀察原料／光源交期時，同時核對良品出貨、庫存與客戶實際部署，避免把所有 backlog 當成淨新增需求。
6. **不同 fabric 保留不同產品池**：同報告 pp.27–28 認為跨資料中心 GPU 協作仍拉動 400G／800G 相干可插拔，往 1.6T／coherent lite 演進；不能把這類 scale-across 需求直接併入 NPO／CPO 交換器量。InP 泵浦雷射也可能限制光放大器交付。

## 相關頁面

- [[300570.CN(t&s communications)]]
- [[供應鏈_FAU.canvas]] — FAU 子鏈圖譜：零組件 → FAU 成品 → 貼上 PIC（2026-11-07）
- [[Ayar_Labs（未）]]
- [[3406_玉晶光（市）]]
- [[INTC.US(intel)]]
- [[技術_矽光子（SiPh）]]
- [[分析_Omdia_CIOE2026_NPO部署與InP供給風險]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[分析_光通訊產業2026]]
- [[HIMX.US(himax)]]
- [[分析_Himax車用顯示_CPO微光學與AI眼鏡_20260916]]
- [[分析_2026-08_AI算力CPO與高階PCB報告更新]]
- [[分析_20260828-31_欣興矽力京元與設備金融更新]]
- [[分析_SEMICON_Taiwan_2026矽光子量產瓶頸]]
- [[4979_華星光（櫃）]]
- [[4755_三福化（市）]]
- [[供應鏈_AI光互聯]]
- [[6442_光聖（市）]]
- [[7769_鴻勁精密（市）]]
- [[7856_漢測（櫃）]]
- [[供應鏈_AI伺服器散熱]]
- [[供應鏈_光測試設備]]
- [[供應鏈_半導體測試設備]]
- [[6706_惠特（市）]]
- [[技術_InP磷化銦]]
- [[技術_光互連]]
- [[3008_大立光（市）]]（CPO 鏡頭）
- [[6187_萬潤（櫃）]]（CPO 光耦合 + FAU 貼合設備）
- [[6515_穎崴（市）]]（CPO 全環節測試）
- [[6223_旺矽（櫃）]]（Insertion 1-3 探針台）
- [[6830_汎銓（市）]]（Insertion 3 光通量檢測）
- [[2455_全新（市）]]
- [[3081_LandMark光電（櫃）]]
- [[3105_穩懋（櫃）]]
- [[3450_聯鈞（市）]]
- [[分析_光通_CPO與ELS-COS_20260901]]
- [[分析_大量與聯鈞_2Q26法說_20260818]]
- [[3711_日月光投控（市）]]
- [[APH.US(amphenol)]]
- 技術：[[技術_CPO]]
- 對照供應鏈：[[供應鏈_先進封裝載板]]、[[供應鏈_AI伺服器PCB]]
- [[AXTI.US(axt)]]
- [[6271_同欣電（市）]]（2026-11-02 批次新增引用）
- [[7772_耀穎光電（櫃）]]（FAU 端面鍍膜）

## 來源

- [[報告_GF_CPO加速與個股影響_20260929]] — GF Securities (HK)，2026-09-29（NVIDIA CPO 交換器 2027 年 100k 台；台積電加裝 Insertion 2／3 測試設備；scale-up NPO OE 2027E／2028E 下修為 6.5M／42M；看好 LITE／貿聯／波若威／Semtech，不看好大立光）。
- [[活動_光聖6442_台新論壇與會後Memo_20261126]] — 光聖台新論壇與會後訪談筆記，2026-11-26（切入 Scale-up CPO-ELS 開發、客戶與 Scale-out 不同、2027 設備與無塵室投入、預期 2H27–2028 趕上市場需求）。
- [[活動_耀穎光電7772_法說會後交流Memo_20261016]] — 耀穎光電法說與會後交流 memo，2026-10-16（FAU 端面超低反射鍍膜、NVIDIA 系統與同欣電合作、發言人稱台積電到輝達 CPO 良率約兩成多〔rumor／低〕、NPO 先於 CPO）。
- [[活動_高明鐵4573_參訪電訪SEMICON閉門Memo_20260915]] — 高明鐵參訪／國票閉門法說 memo，2026-09-15（耦光設備單價與出貨台數、RCP 貼合機進台積電、ADST／日商／萬潤比較、CPO／NPO 2027Q3–Q4 放量判斷）。
- [[活動_日月光投控3711_專家會議_20261125]] — 日月光專家會議，2026-11-25（日月光 CPO 試驗線提供 NVIDIA OE 測試與主動式光耦合、探討承接台積電 OE 貼裝基板外包、點名台灣光學對位落後中國大陸與 AMD MI600 導入 CPO OE）。
- [[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]] — 永豐證券／智璞產業趨勢研究所，2026-09-21（NVIDIA US$6.5B 光通訊策略投資、輝達 vs 博通 CPO 供應鏈對照、CPO 四大環節產值占比與 FCC HBOM／SBOM 提案）。
- [[報告_CPO耦光對位設備三強比較_萬潤高明鐵惠特_20260902]] — 獨立設備供應鏈比較研究，2026-09-02（萬潤／高明鐵／惠特與國際耦光設備全景、矽品 NT$10.36 億採購重訊與大立光自製設備案例）。
- [[報告_招商證券_FAU與MPO在ScaleUp時代的價值通脹_20261013]] — 招商證券，2026-10-13（CPO 配套 FAU／Shuffle 市場規模、FAU 價值通脹、NVIDIA CPO FAU 官方夥伴、中國 FAU 廠進度；券商 estimate，信心中）。
- [[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]] — 匿名專家訪談，日期不詳（2026-10-30 收錄；ELS／FAU／Shuffle Box／PMF 第二層供應商與單價，低至中低信心）。
- [[報告_Omdia_CIOE展會回顧_202609]] — Omdia／Mingyang Lyu，2026-09（僅揭露月份；pp.8、12、18–22、27–31）。
- [[報告_Broadcom_Bailly_51.2T_CPO_20240314]] — Broadcom 公司公告，2024-03-14（Bailly 51.2T CPO 與 remote laser module）
- [[web_NVIDIA_CPO_industry_collaboration_20250826]] — NVIDIA Technical Blog，2025-08-26

- [[web_SEMICON_Taiwan_2026_矽光子國際論壇_20260831]] — Simple Tech Trend，2026-08-31

- [[memo_OCPAPAC_CPO_NPO_XPO專家會議_20260820]]（OCP APAC panel，2026-08-20；CPO／NPO／XPO 路線分化、409.6T forcing function、25.6T+ CPO 標準化）
- [[報告_金正禾論壇_InP晶圓代工CPO_20260130]] — 金正禾論壇（CPO 供應鏈前段圖），2026-01-30
- [[報告_金正禾論壇_CPO光電共封裝_20260325]] — 金正禾論壇（供應鏈整合演進、ELS 門檻），2026-03-25
- [[報告_Semianalysis_CPO_20260102]]（CPO Book Part 5：Nvidia CPO 供應鏈，2026-01-02）
- [[報告_Semianalysis_CPOand800VDC_20260609]]（CPO 個股 read-across，2026-06-09）
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（SemiAnalysis，2026-07-13；NPO／Pluggable CPO 的架構取捨與平台情境）
- [[memo_光通_CPO_ELS_COS_20260901]]（使用者提供筆記，2026-09-01；NVIDIA manual／Q3450-LD 與 ELS-COS 待查證觀察）
- [[報告_GS_大立光3008_20260701]]（GS，大立光 CPO 鏡頭擴張，2026-07-01）
- [[報告_Nomura_大立光CPO光纖陣列_20260709]]（Nomura，大立光 GC FA 客戶與量產時點、PMLA，2026-07-09）
- [[報告_MS_測試耗材_旺矽6223_穎崴6515_20260630]]（MS，測試耗材 OW，旺矽/穎崴 CPO 測試布局，2026-06-30）
- [[報告_CTBC_穎崴6515_20260701]]（CTBC，穎崴 CPO 三環節卡位，TP NT$10,000，2026-07-01）
- [[報告_GoldmanSachs_旺矽6223_20260727]]（Goldman Sachs，旺矽 MEMS 擴產與 CPO 展望，2026-07-27）
- [[報告_MorganStanley_測試耗材_旺矽6223_穎崴6515_20260804]]（Morgan Stanley，CPO insertion 測試進度，2026-08-04）
- [[光測試期中產業報告]]（SRS，Insertion 1-4 流程、設備廠商、萬潤/致茂/旺矽/汎銓台廠布局，2026-07-01）
- [[SEMICON參展評析-260904]]（中信投顧，2026-09-04；TSMC COUPE GC/EC、ASEH FOCoS-Bridge 與 CPO 測試瓶頸）

## 本次 ingest 更新

- [[CPO時代來臨，AI_高速互連中長期技術演進與挑戰_DIGITIMES]]（DIGITIMES，2026-08-21）補充 51.2T CPO、3.2T 光引擎、800G／1.6T 交換器升速，以及封裝、熱管理、陣列測試與標準化的量產瓶頸。
- [[Scale全棧式方案成形，伺服器連網晶片業者競爭升級_DIGITIMES]]（DIGITIMES，2026-08-21）將 AI Fabric 供應鏈從 GPU／交換器 ASIC 擴展至 SerDes、DSP、CPO、客製 ASIC 與跨機櫃光互連；平台採用仍屬研究整理。
- [[分析_富世達_Lumentum_Rubin_20260901]]：補充 UHP／ELS／COS、OCS 與 Rubin 平台時程的交叉觀察；使用者轉述部分保留低至中信心。

## 2026-09-18 光焱測試設備補充

- [[7728_光焱（櫃）]]以 NightJar／NightJar-H、FireFox 與 ProbeInsight 切入 PIC 晶圓級與 CPO 光電轉換測試，對應 CPO Insertion 1／1.5 等早期測試節點；HVM 與客戶驗證時程仍待出貨確認。
- 來源：[[報告_CTBC_光焱_20260918]]（中信投顧，2026-09-18）。

## Citi 2026-09-20 供應鏈觀察

- CPO 的近期主線可拆為交換器級先行、compute package 級較晚；外部雷射、光纖／FAU 供給、耦合對位與測試是由技術驗證走向量產的主要瓶頸。
- Citi 點名 Lumentum、Corning 的擴產反映外部雷射與光纖需求，並認為大立光的高精度自動化可切入光纖陣列對位；以上為供應鏈判斷，不能直接推導為已確認訂單或市占。

來源：[[報告_Citi_US市場回饋_AI硬體_20260920]]（Citi，2026-09-20；券商觀點／信心中）。

## 2026Q3 法說季：測試、對位與外部雷射（LINE 群組 Memo）

- **測試與分析：** [[3587_閎康（櫃）]] 稱矽光子晶圓測試時間由一般 IC 的 10 分鐘至數小時拉長到 16 小時以上，材料分析與故障分析需求隨 CPO 驗證增加。元大論壇講者則把 Insertion 4 的 16 通道光纖對準列為產能瓶頸。
- **對位與自動化：** [[4573_高明鐵（興）]] 以精密定位平台切入光通訊對位設備；[[6187_萬潤（櫃）]] 在 SEMICON IR 快問中稱 CPO 已過認證，今年貢獻仍低。
- **外部雷射：** [[SMTC.US(semtech)]] 稱高功率 CW laser 送樣 5–6 家模組廠，FY28 上半年貢獻營收；NPO 已有 10–15 個專案。[[LITE.US(lumentum)]] 與 [[4971_IET-KY（櫃）]] 的 InP 供給口徑見 [[技術_InP磷化銦]]。
- **時程：** 多數台廠與華星光判斷 NPO 為 2027–29 年主架構、CPO 在 2030 年後放大，與交換器 CPO 先行的論點並列；整理見 [[技術_CPO]] 與 [[分析_2026Q3法說季_AI供應鏈瓶頸與擴產節奏_LINE彙整]]。

來源：[[活動_閎康3587_元大論壇Memo_20260909]]、[[活動_高明鐵4573_導覽Memo_20260903]]、[[活動_元大投資論壇_設備CPO與CoPoS產業Memo_20260909]]、[[活動_SEMICON_Taiwan_2026_矽光子論壇與展會Memo_20260831]]、[[活動_Semtech_FY2Q27法說_20260826]]、[[活動_華星光4979_國泰CallMemo_20260828]]。

## 2026-10-20～21 官方發表：矽品光引擎擴產、APC 規格、緯穎 CPO 展示

- **矽品光引擎（NVIDIA 官方，fact／高）：** NVIDIA 2026-10-21 供應鏈擴產新聞稿點名 [[3711_日月光投控（市）]] 旗下矽品在台擴大 CPO 光引擎製造，目標 2027 年中產能 15 倍、2028 年底前再翻倍。這是 NVIDIA 首度官方確認 CPO 光引擎封裝夥伴；基期未揭露。對下游 FAU、對位與光測試（[[技術_FAU]]、[[供應鏈_光測試設備]]）是需求放大訊號，但 15 倍不等於各環節同倍數成長。
- **Advanced Photonics Coalition 規格（2026-10-20，fact）：** 約 60 家會員組織發布五份文件：CPO 系統級架構概覽、CPO 建議實務、CPO 用矽光子建議測試實務、4 芯多芯光纖（MCF）纜線／連接器／FAU 規格、矽光子製造規格，並著手機櫃級 OCS 需求。共同測試與 FAU 規格有助台系光測試與 FAU 廠導入量產流程；新聞稿未列會員名單。
- **緯穎 OCP 回顧（2026-10-20，fact）：** [[6669_緯穎（市）]] 與 Ayar Labs、[[3443_創意電子（市）]] 展示機櫃級 CPO（創意多晶片封裝＋Ayar TeraPHY 光引擎），即時遙測確認光鏈路運作，熱與波長漂移下訊號穩定。
- 媒體所稱上詮、波若威跟進擴產仍以 [[research_每日產業新聞_2026-10-22]] 的報導口徑保留，未見官方原文。

來源：[[research_產業合作技術發表_2026-10-22]]（NVIDIA 新聞稿 2026-10-21、APC 新聞稿 2026-10-20、緯穎新聞稿 2026-10-20）。

## 2026-10-30 專家訪談：ELS、FAU、Shuffle Box 與 PMF 的供應商分工

[[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]]（匿名，日期不詳；原文「公司」判讀為 [[COHR.US(coherent)]]）把 CPO 被動件拆到第二層供應商。以下為 channel estimate，信心低至中低；中國廠商均未建頁。

| 環節 | 單價／規模 | 主要供應商 | 備註 |
|---|---|---|---|
| ELS 模組 | US$500–600 → US$400–450 | 第一代：天孚；第二代：Coherent > 天孚 > 旭創、新易盛、[[LITE.US(lumentum)]] | 自產 CW 是份額關鍵 |
| CW 雷射 | 約 US$30／顆 | Coherent、Lumentum | 天孚、旭創、新易盛向 Lumentum 採購 |
| 透鏡 | 每路 US$1.25–1.5 | 蝕刻矽透鏡：蘇納（60%–70%）、炬光、東田微、邁時；模壓玻璃：騰景、炬光、藍特 | 矽透鏡有成本優勢 |
| 雙極隔離器 | US$6–7 | 光隆、昂納、鑫宇、無限光、東莞翔通（中航光電） | 天孚、東田微也能做，但非龍頭 |
| PMF | US$4／m 以上 | [[GLW.US(corning)]]、長飛、[[5803.JP(fujikura)]]、Nufern | Corning 約 1 萬芯公里、需求十倍以上；接洽長盈通、烽火、長飛代工 |
| 保偏 FA | — | 天孚、蘅東光、光庫、雍邑 | 天孚能力最強 |
| DFAU（Coherent 鏈） | 售價最高 US$300，目標 US$150–200 | 光庫 > 工業富聯 > 蘅東光，Coherent 自製 PMLA | 供應商交 FAU，Coherent 組 DFAU |
| DFAU（Corning 鏈） | 同上 | 蘅東光、仕佳、工業富聯（[[2317_鴻海（市）]] 集團） | 供應商組完整 DFAU |
| V-Groove | US$5–6 | 炬光（供工業富聯等） | 傳已鎖定部分產能 |
| Shuffle Box | US$3,000–3,500 → 約 US$2,500 | Corning 約 70%（全交太辰光代工）、波若威、[[3363_上詮（櫃）]]；天孚計畫切入；Molex 表現不佳 | 內含 1,152＋128 根光纖，人工密集 |
| MMC | 12 芯 US$6–8 | US Conec（授權＋約 3 個月培訓）、Senko（夥伴致尚） | 一個 MPO 位置可放 3 個 MMC |
| CPO 製程 | — | PIC 流片 [[TSEM.US(tower semiconductor)]] → 封裝 [[2330_台積電（市）]] → 測試 [[3711_日月光投控（市）]] | NVIDIA 設計 PIC |

- **與既有表格的關係**：上方「ELS（外部材料）」表把 Lumentum 列為首批主供，指雷射晶片；本訪談的「天孚主導第一代」指 ELS 模組封裝，兩者可並存。Shuffle Box「Corning 分包給 T&S（太辰光）」與既有表一致，本次補上 Corning 約 70% 份額。
- **Broadcom 鏈**：光庫部分參與、長飛可能客製光纖；Broadcom 也在找 FA 供應商（天孚、雍邑），FAU 為 40 芯、方案 3.6T，出貨預期較少。
- **放量節點**：2027Q2 小量、2027Q3～Q4 NPO／CPO 每月數十萬至數百萬個；無源器件淨利率除天孚外約 8%–15%，代工 3%–5%。

判讀見 [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]。

## 2026-10-13 招商證券：FAU／Shuffle 市場規模與 NVIDIA CPO 被動件夥伴

[[報告_招商證券_FAU與MPO在ScaleUp時代的價值通脹_20261013]]（招商證券，2026-10；券商 estimate／整理，信心中）補上市場規模與官方夥伴口徑：

| 項目 | 招商口徑 | 與本頁既有資料的關係 |
|---|---|---|
| CPO 配套 FAU 市場 | 2027E 12 億 → 2028E 51 億 → 2030E 213 億元人民幣 | 首次有 FAU 單項市場估算；2028 年是招商認定的 scale-up 起量年 |
| CPO 配套 Shuffle 市場 | 2027E 10 億 → 2028E 32 億 → 2030E 160 億元人民幣 | 與上方 Shuffle Box US$2,500–3,500 單價互相支撐，量的假設未揭露 |
| 6.4T NPO 光引擎 FAU 價值 | US$280（OE 端 US$240＋ELS 端 US$40），為 1.6T 模組 US$20 的 14 倍 | 低於專家口徑 DFAU US$150–300／個，見 [[技術_FAU]] 衝突並列 |
| 雙級隔離器 | 每顆 CW 配 1 個，6.4T OE 合計 US$48，為 1.6T 模組的 12 倍 | 與上表「雙極隔離器 US$6–7」單價一致（8 顆 CW × US$6） |
| NVIDIA CPO 矽光生態官方 FAU 夥伴 | [[GLW.US(corning)]]、SENKO、波若威（3163，未建頁）、天孚 | 上方表的 TFC Optical 即天孚；上詮、連訊 AOPT 被列為切入高通道 FAU 的其他台廠 |
| FAU 外包趨勢 | Corning、SENKO 等方案商傾向把 FAU 製造外包給中國廠 | 與上方「Corning 鏈：蘅東光、仕佳、工業富聯代工」一致 |

另：致尚科技（中國，未建頁）配合 SENKO 開發的 MPC 已過客戶認證，招商預估 2026Q4 投產、2027 年爬坡；這是 SENKO 可拆卸 FAU 路線的量產時點。

## 2026-09-21 智璞專家分享會：輝達 vs 博通陣營對照與地緣政治觀察

- **NVIDIA US$6.5B（65 億美元）光通訊策略鎖鏈（2026H1）**：[[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]]（p8）彙整 NVIDIA 對 [[LITE.US(lumentum)]]（2026-03-02，US$2B，光源層）、[[COHR.US(coherent)]]（2026-03-02，US$2B，矽光子平台層）、[[MRVL.US(marvell)]]（2026-03-31，US$2B，NVLink Fusion／互連架構層）與 [[Ayar_Labs（未）]]（US$0.5B，技術整合）之垂直布局。
- **雙陣營共同底座與台廠中立受惠（p52）**：NVIDIA 與 Broadcom 在 OE／PIC 均依賴 [[2330_台積電（市）]] COUPE（並共含 [[TSEM.US(tower semiconductor)]]），封測共同仰賴 [[3711_日月光投控（市）]]（含矽品）與 [[AMKR.US(amkor)]]；分流處在雷射（輝達偏 [[LITE.US(lumentum)]]／中際旭創／新易盛，博通偏自供／眾達-KY／[[2455_全新（市）]]）與模組組裝（輝達偏 Fabrinet／矽品，博通偏 Micas／[[ANET.US(arista)]]／Cisco／訊芯-KY）。台廠於封測、耦合與被動件具跨陣營中立受惠特性。
- **FCC 供應鏈原產地提案（p53，fact）**：2026-08-07 聯邦公報刊登 FCC 供應鏈安全審查提案，擬將光收發模組納入 HBOM／SBOM 揭露並研議美國來源零組件占比 65%（2029 後 75%）門檻，使第三地組裝不再足以規避，有利具可追溯性之非中供應鏈，但 InP 基板集中度仍為共同風險。

![[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921_p52.png]]
*圖（智璞 2026-09-21 整理 p52）：輝達與博通兩大 CPO 陣營六大環節供應鏈對照——琥珀色標示雙陣營共同受惠者（台積電、Senko、Corning、日月光、Amkor 等），分歧點在外部雷射與模組組裝。*

## 2026-11-25 日月光專家會議：OSAT 試驗線進度、光學對位瓶頸與 AMD MI600

- **日月光 CPO 進展**：[[3711_日月光投控（市）]] 已建立 CPO 試驗產線，為 [[NVDA.US(nvidia)]] 提供少量 OE（光引擎）測試與主動式光耦合（Active Alignment）服務，並正探討為 [[2330_台積電（市）]] 提供 OE 貼裝至基板之外包服務。
- **台灣光學與對位成熟度評估**：專家指出台灣本土封測與設備商對光學領域的熟悉度、成熟度與活力整體仍落後中國大陸；主動式光耦合機台雖有 [[3363_上詮（櫃）]]、波若威（未建頁）、[[4573_高明鐵（興）]]、[[6187_萬潤（櫃）]] 等開始涉足，OSAT 整體仍欠缺經驗，現階段須跟隨台積電研發成功後借鑑量產（同 CoWoS 演進路徑）。
- **AMD GPU CPO 路線**：[[AMD.US(amd)]] 未來 2–3 年內 **MI600** 系列 GPU 可能導入 CPO 光引擎方案，封裝基板尺寸同步擴大至 120×170mm～150×240mm（estimate／信心中）。
- 來源：[[活動_日月光投控3711_專家會議_20261125]]（2026-11-25）。

## 2026-11-26 光聖台新論壇：切入 Scale-up CPO-ELS 前期投入

- [[6442_光聖（市）]] 揭露光主動產線自 2026 年起由 FTTH 轉型投入矽光子 CPO-ELS（外部雷射光源共同封裝光學）模組開發，鎖定 Scale-up 降低 GPU 功耗與提速需求，且明確指出 **Scale-up 客戶與既有 Scale-out 客戶不同**。
- 產線與時程：CPO 需另覓無塵室新點並全數新購設備（交期至少 6–12 個月），將是光聖 2027 年 Capex 增加主因；公司判斷 CPO 在 2027 年不會快速爆發，現階段規劃可於 2H27 或 2028 年大致趕上市場需求。目前仍屬前期開發，未揭露驗證與量產訂單（company outlook／信心中）。
- 來源：[[活動_光聖6442_台新論壇與會後Memo_20261126]]（2026-11-26）。

## 相關頁面

- [[300308.CN(innolight)]]
- [[分析_FAU與MPO在ScaleUp時代的價值通脹_招商證券_20261030]]
- [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]

- [[MMM.US(3m)]]
- [[ANET.US(arista)]] — 交換器品牌商，走 XPO／NPO 可插拔路線，與 CPO 交換器路線競爭。
