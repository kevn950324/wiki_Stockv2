---
title: 技術_UALink與Scale-up互聯
tags:
  - 技術/UALink
  - 產業/AI伺服器
  - 環節/交換器
maturity: developing
updated: 2027-01-01
aliases:
  - UALink
  - Ultra Accelerator Link
  - UAL
  - UALink 200G
  - UALink 2.0
  - UALoE
  - UALink over Ethernet
  - UALink over ESUN
  - ESUN
  - Ethernet for Scale-Up Networking
  - SUE
  - SUE-T
  - Scale-Up Ethernet
  - Tomahawk Ultra
  - NVLink Fusion
  - NVLink
  - Scale-up 互聯
  - Scale-up 互連
  - 超節點互聯
  - ETH-X
  - UnifiedBus
  - 靈衢
---

# UALink 與 Scale-up 互聯

## 定義

Scale-up 互聯是把同一個運算域（機櫃或超節點）裡的多顆 GPU／ASIC 接在一起，讓它們以低延遲直接存取彼此記憶體的網路。Scale-out 網路則負責超節點與超節點之間的通訊。UALink（Ultra Accelerator Link）是其中的開放標準，採記憶體語意（read／write／atomic），目標是提供 [[NVDA.US(nvidia)]] NVLink 之外的多供應商選項。

現在重要的原因是開放陣營在 2026 年分成兩條線。一條是原生 UALink（專用交換晶片），另一條是用乙太網路做 scale-up（ESUN、SUE，或把 UALink 上層協定跑在乙太網路上）。[[MRVL.US(marvell)]] 停止專用 UALink 交換器、[[ALAB.US(astera labs)]] 續做原生路線，決定了交換晶片、I/O 晶粒與銅／光連接內容由誰拿走。

相關主線：[[技術_光互連]]、[[技術_CPO]]、[[技術_AI推論與ASIC平台]]、[[供應鏈_AI光互聯]]。

## 圖解

```mermaid
flowchart TB
    XPU[GPU / 客製 XPU] --> NV[NVLink / NVLink Fusion<br/>NVIDIA 主導]
    XPU --> UAL[原生 UALink<br/>專用交換晶片]
    XPU --> UOE[UALink over Ethernet / ESUN<br/>UALink 上層 + 乙太網路交換]
    XPU --> ETH[乙太網路 Scale-up<br/>ESUN / SUE / ETH-X]
    XPU --> PRIV[私有協定<br/>靈衢 / NeuronLink 等]
    NV --> NVS[NVSwitch]
    UAL --> UALS[UALink Switch]
    UOE --> ES[乙太網路交換晶片]
    ETH --> ES
    classDef prop fill:#ffd8a8,stroke:#e8590c,color:#111;
    classDef open fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef eth fill:#b2f2bb,stroke:#2f9e44,color:#111;
    class NV,NVS,PRIV prop;
    class UAL,UALS open;
    class UOE,ETH,ES eth;
```
圖說：分歧點在交換晶片。原生 UALink 需要新的專用交換器，乙太網路路線沿用既有交換矽。

![[AI硬體架構研究資源總覽_2025-2026_005.png]]

圖說：NVLink 世代與 UALink 1.0 的標稱頻寬。NVLink 是每 GPU 聚合雙向頻寬，UALink 是單一 x4 鏈路速率（可多鏈路擴展），**兩者口徑不同，不能直接比高低**（[[研究導引_AI硬體架構資源總覽_202607]] 自繪圖，2026-07）。

![[報告_SemiAnalysis_NPO光互連接棒_20260713_original_007.png]]

圖說：Trainium3 NL72x2 的交換式 scale-up 拓撲實例，機櫃內經交換器、跨櫃另有直連（[[報告_SemiAnalysis_NPO光互連接棒_20260713]]，2026-07-13，SemiAnalysis 推估）。圖中的「UALink Switch」是該報告的標示；其他來源稱 Trainium3 執行的是非標準／PCIe 基礎協定（[[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]]），不宜視為 UALink 標準已量產。

## 技術原理

| 模組 | 功能 | 觀察重點 |
|------|------|----------|
| 實體層／SerDes | 200G 級 lane 傳輸 | UALink 200G 建立在 IEEE 802.3dj 實體層基礎上；SerDes IP 能否整合進 XPU |
| 資料鏈路層 | 可靠傳輸、流控 | 原生 UALink 自定義；ESUN 用 Link Level Retry 與 Credit／Priority Flow Control |
| 傳輸／協定層 | 記憶體語意 | UALink 上層可脫離原生底層，改由乙太網路承載 |
| 交換晶片 | 全互聯轉送、網內運算 | 埠數（radix）、延遲、功耗；UALink 2.0 加入 In-Network Compute |
| I/O 晶粒 | 把 SerDes 從運算晶粒拆出 | 換 I/O 晶粒即可換協定，主晶片不必重新流片 |

### 各路線比較

| 路線 | 主導者 | 底層 | 特點 | 限制 |
|------|--------|------|------|------|
| NVLink／NVSwitch | [[NVDA.US(nvidia)]] | 專有 | 軟硬協同、已在 NVL72 量產 | 生態封閉 |
| NVLink Fusion | [[NVDA.US(nvidia)]] | 專有，開放客製 XPU／CPU 接入 | [[AMZN.US(amazon)]] Trainium4、[[2454_聯發科（市）]] 參與 | 依賴 NVIDIA 交換器與生態 |
| 原生 UALink | 聯盟（[[AMD.US(amd)]] 等） | 專用交換晶片 | 記憶體語意、規格上限 1,024 加速器 | 交換晶片尚未量產驗證 |
| UALink over Ethernet／ESUN | [[MRVL.US(marvell)]]、[[AMD.US(amd)]] Helios | 乙太網路交換 | 沿用現成交換矽，上市快 | 幀頭開銷；只能集中式交換 |
| ESUN | OCP（[[META.US(meta)]]、[[MSFT.US(microsoft)]] 主筆） | 精簡乙太網路 | 4-byte 標頭取代 IP／UDP；只定義網路端 | 端點傳輸層另行定義 |
| SUE／SUE-T | [[AVGO.US(broadcom)]] | 乙太網路 | Tomahawk Ultra 51.2T、延遲 250ns | 客戶對廠商綁定有疑慮（匿名訪談） |
| 私有／在地標準 | 華為靈衢（UnifiedBus）、阿里 ALink、ODCC ETH-X | 各異 | 中國超節點多路線並行 | 互通性 |

- **ESUN 事實**：OCP 於 2025-10-13 成立工作小組，創始成員含 AMD、Arista、Arm、Broadcom、Cisco、HPE、Marvell、Meta、Microsoft、NVIDIA、OpenAI、Oracle；1.0 規格 2026-03-10 公布（fact，高；[OCP 公告](https://www.opencompute.org/news/the-ocp-esun-10-specification-has-been-released/)）。
- **UALink 規格事實**：200G 1.0 於 2025-04-08 公布，單一 pod 最多 1,024 加速器（fact，高；[BusinessWire](https://www.businesswire.com/news/home/20250408050548/en/UALink-Consortium-Releases-the-Ultra-Accelerator-Link-200G-1.0-Specification)）。2026-04-07 發布 2.0 系列：Common Spec 2.0（網內運算）、200G DL/PL 2.0、Manageability 1.0、Chiplet 1.0；聯盟預期 2027 年前後生態（加速器、交換器、IP）到位（fact／estimate，中；[Converge Digest](https://convergedigest.com/ualink-2-0-adds-in-network-compute-chiplet-support-and-200g-performance/)）。
- **招商證券整理**（2026-12-28，中）：UALink 由 AMD 與聯盟推動；Broadcom 推 SUE；Meta、Microsoft 等推 ESUN；中國有靈衢、ETH-X、ALink（[[報告_招商證券_2027通訊產業年度策略_20261228]]）。

### 與一般乙太網路／PCIe 的差異

- 原生 UALink 類似匯流排型的仲裁交換，封包固定、開銷可預期；標準乙太網路是封包交換，交換器必須解析幀頭（匿名專家，2027-01-01，estimate／低；[[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]）。
- 同一訪談稱原生架構可讓鄰近晶片點對點直接做規約，乙太網路路線的流量全部經交換器。
- PCIe 仍保留在 CPU、網卡與記憶體擴充等用途；訪談認為 scale-up 交換會逐步轉向 UALink 等專用協定（thesis，低）。

## 關鍵參數 / 判斷指標

| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| 單 lane 速率 | UALink 200G（信號 212.5 GT/s） | 速率升級提高 SerDes、PCB 材料與線纜門檻 |
| 超節點規模 | 單一交換域可連的加速器數 | 超過單櫃後需多層交換與光／NPO，交換晶片顆數上升 |
| 交換晶片埠數 | 決定層數與顆數 | 訪談稱初期 128／256 埠、單價約 US$3,000–4,000（estimate，低） |
| 實際效能衰減點 | 超過幾卡效能下滑 | 訪談稱 UALoE／SUE 用現有交換器約 40 卡後下滑（estimate，低） |
| 延遲 | 影響同步與推理 | Tomahawk Ultra 51.2T 標稱 250ns（招商引廠商規格，2026-12-28） |
| 端點 I/O 架構 | 能否換協定 | I/O 晶粒設計讓客戶保留雙軌，降低對單一協定的押注 |
| Scale-up 市場規模 | 2024 年 US$4bn → 2029 年 US$17bn | [[Semiconductor Outlook 251217 MS AI semi ecosystem]]，MS 估計，2025-12-17，中 |

## 產業動能

- **Marvell 轉向乙太網路（fact，高）**：2026-12-02 法說稱主要客戶轉向乙太網路 scale-up，專用 UALink 交換器沒有足夠市場，團隊與 IP 移往 Ethernet，仍以 UALink over Ethernet 支援既有客戶（[[活動_MarvellMRVL_國泰CallMemo_20261202]]、[[報告_富邦_MarvellMRVL財報會議_20261202]]）。8 月時公司仍同時布局 UALink 與 ESUN（[[活動_Marvell_2QFY27法說_20260828]]）。
- **Astera Labs 續做（管理層說法，中）**：2026-11 法說稱生態系成熟中，正開發 UALink 交換器並配合客戶 XPU 時程，未給量產日（[[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]]）。
- **AMD Helios（fact／推估，中）**：72 顆 MI455X 經 12 顆 102.4T Tomahawk 6 交換，走 UALoE；原生 115.2T／57.6T UALink 交換器尚未到位（[[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]]，2026-07-24）。
- **AWS 雙軌（fact，高）**：2025-12 re:Invent 宣布 Trainium4 支援 NVLink Fusion（[NVIDIA 官方](https://blogs.nvidia.com/blog/aws-partnership-expansion-reinvent/)）；UALink 版本的占比見下方衝突。
- **Google／微軟（匿名專家，2027-01-01，estimate／低）**：TPU V8 Max／V8i Max 超節點擬用 Marvell 的 UALink over Ethernet（1Q27 交樣）；微軟 Maia（2028 產品）走 UALink over ESUN（[[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]）。
- **微軟現役晶片**：招商稱 2026-01 推出的 Maia 200 採標準乙太網路兩層 scale-up（[[報告_招商證券_2027通訊產業年度策略_20261228]]）。
- **聯發科**：同時是 NVLink Fusion 夥伴並支援 UALink（[[2454_聯發科（市）]]；[[報告_GoldmanSachs_聯發科_20260901]]，2026-09-01）。

> [!warning] 衝突：UALink 是停滯還是只換底層
> - **停滯說**：一位與其競爭的晶片業者專家稱 Marvell 等轉向乙太網路後 UALink 推進停滯、逐步淘汰（2026-12-21，rumor／低中，有競爭立場；[[memo_Notion_AceCamp_北美算力調研_微軟採購與TPU出貨及ScaleUp互連_70570456_20261221]]）。
> - **換底層說**：Marvell 放棄的是全棧原生交換器（併購 XConn 後研發未成），UALink 傳輸層仍以 ESUN／乙太網路承載（2027-01-01，estimate／低；[[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]）。
> - **公司說法**：Marvell 稱客戶轉向乙太網路、專用交換器無市場（2026-12-02）；Astera 仍在開發原生交換器（2026-11）。
> - 驗證點：Astera 測試結果（訪談稱 1Q27）、Marvell UALoE 交樣、2027 年首批部署。

> [!warning] 衝突：Trainium4 的 UALink／NVLink 比重
> - SemiAnalysis（2026-07-13，estimate）暫以各半估算，並稱最終組合高度不確定。
> - Wolfe（2026-12-18 閱讀筆記）：NVLink Fusion 版占比可能很小（[[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]]）。
> - AceCamp 專家（2027-01-01，低）：UALink 交換器可能延至 3Q27，AWS 自 3Q26 起偏向 NVLink Fusion 備案（至少 MGX 72）。
> - [[ALAB.US(astera labs)]] 頁另記有訪談稱以 UALink 版本為主。

> [!warning] 衝突：SUE 是否有客戶
> MS（2025-12-17）稱市場共識認為 Meta MTIA 與 OpenAI 會因與 Broadcom 的 ASIC 合作而用 SUE；AceCamp 專家（2027-01-01，低）稱 SUE 目前沒有實質買家、Google 因定價與協定控制權否決。兩者時間與對象不同，並存待驗證。

## 概念股 / 族群

| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| 原生 UALink 交換／I/O | [[ALAB.US(astera labs)]] | Scorpio 交換器、I/O 小晶片、retimer | 原生交換器量產與 Trainium4 內容 |
| 乙太網路／UALoE 交換 | [[MRVL.US(marvell)]] | 115／TeraLynx T100、客製 ASIC | FY28 scale-up 交換營收、TPU 導入 |
| 乙太網路交換 | [[AVGO.US(broadcom)]] | Tomahawk 6／Ultra、SUE | 客戶是否接受 SUE；ESUN 滲透 |
| 專有互聯 | [[NVDA.US(nvidia)]] | NVLink／NVSwitch／Fusion | 第三方 XPU 採用數 |
| 加速器 | [[AMD.US(amd)]] | UALink 發起者、Helios | 原生交換器何時取代 UALoE |
| 客製 ASIC 設計 | [[2454_聯發科（市）]] | NVLink Fusion 與 UALink | 第二個 CSP 客戶 |
| 交換器系統 | [[ANET.US(arista)]]、[[CSCO.US(cisco)]]、[[2345_智邦（市）]] | 乙太網路交換系統（Arista、Cisco 為 ESUN 生態或交換晶片供應者；智邦為推論關聯） | scale-up 交換托盤是否外購 |
| SerDes／Retimer／線纜 | [[CRDO.US(credo)]] | retimer、AEC | UALoE retimer 訂單能見度 |

> [!note] 信心水準
> 規格發布、Marvell 轉向、AWS 支援 NVLink Fusion 為公司或組織公開資訊。各晶片的協定配置、出貨時程、單價多為匿名訪談或研究機構推估。智邦與本技術的連結是依其交換器業務所做的推論，本次來源沒有直接訂單證據。

## 技術瓶頸 / 風險

- **原生交換晶片難度**：匯流排型 fabric switch 全球能做的團隊少，chiplet 化後各埠數組合都要分別驗證（匿名專家，低）。
- **乙太網路承載的效能代價**：幀頭開銷與集中式交換造成規模擴大後效能下滑。
- **路線分流**：NVLink Fusion、原生 UALink、UALoE、ESUN、SUE 並行，客戶用 I/O 晶粒保留切換權，單一供應商黏著度下降。
- **SerDes 缺口**：Macquarie（2025-11-13）指出 UALink 聯盟缺少 224G SerDes 供應者會增加整合難度（[[251113 Macquarie AI Networking explosive growth enablers]]，thesis／中；時點較早）。
- **時程**：交換器若延至 2027 下半年，客戶可能改走乙太網路或 NVLink Fusion。
- **地緣政治**：訪談稱 UALink 交換器尚未列入美國出口管制、中國客戶有興趣（2027-01-01，rumor／低，未查證）。

> [!warning] 訪談數字內部不一致
> 同一訪談稱每條 200G lane 成本約 US$14、1,024 埠滿配單顆約 US$28,000、4 lane 組成一個 1.6T 埠。三者單位對不起來（1.6T 埠應為 8 條 200G lane），成本推算不可直接引用。

## 相關技術

- [[技術_光互連]]
- [[技術_CPO]]
- [[技術_AI推論與ASIC平台]]
- [[技術_正交背板]]

## 來源

- [[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]] — AceCamp 匿名專家，2027-01-01（Notion 日期；原訪談日未確認；[原文](https://www.acecamptech.com/article/detail/70570650)）
- [[memo_Notion_AceCamp_北美算力調研_微軟採購與TPU出貨及ScaleUp互連_70570456_20261221]] — AceCamp，2026-12-21
- [[memo_閱讀筆記_Wolfe_AsteraLabs首次覆蓋_20261218]] — Wolfe，2026-12-18
- [[活動_MarvellMRVL_國泰CallMemo_20261202]] — 國泰，2026-12-02
- [[報告_富邦_MarvellMRVL財報會議_20261202]] — 富邦，2026-12-02
- [[活動_Marvell_2QFY27法說_20260828]] — Marvell，2026-08-28
- [[報告_富邦_AsteraLabsALAB財報CallMemo_20261104]] — 富邦，2026-11-04
- [[報告_招商證券_2027通訊產業年度策略_20261228]] — 招商證券（非官方英譯），2026-12-28
- [[報告_GoldmanSachs_聯發科_20260901]] — Goldman Sachs，2026-09-01
- [[報告_SemiAnalysis_AMD_AdvancingAI2026_20260724]] — SemiAnalysis，2026-07-24
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]] — SemiAnalysis，2026-07-13
- [[研究導引_AI硬體架構資源總覽_202607]] — 研究導引，2026-07
- [[Semiconductor Outlook 251217 MS AI semi ecosystem]] — Morgan Stanley，2025-12-17
- [[251113 Macquarie AI Networking explosive growth enablers]] — Macquarie，2025-11-13
- [UALink 200G 1.0 發布](https://www.businesswire.com/news/home/20250408050548/en/UALink-Consortium-Releases-the-Ultra-Accelerator-Link-200G-1.0-Specification) — UALink Consortium，2025-04-08
- [UALink 2.0 發布報導](https://convergedigest.com/ualink-2-0-adds-in-network-compute-chiplet-support-and-200g-performance/) — Converge Digest，2026-04
- [OCP ESUN 1.0](https://www.opencompute.org/news/the-ocp-esun-10-specification-has-been-released/) — Open Compute Project，2026-03-10
- [AWS 與 NVIDIA 合作公告](https://blogs.nvidia.com/blog/aws-partnership-expansion-reinvent/) — NVIDIA，2025-12
