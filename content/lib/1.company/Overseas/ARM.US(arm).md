---
title: "ARM.US(arm)"
ticker: "ARM"
market: US
exchange: NASDAQ
sector: 處理器架構 IP 授權 / 資料中心 CPU
tags:
  - 公司/Overseas
  - 公司/Arm
  - 產業/半導體
  - 環節/IC設計
updated: 2026-12-20
image_status: "待補來源圖"
aliases:
  - Arm Holdings
  - Arm
  - ARM
  - Arm AGI CPU
  - Neoverse CSS V3
related_companies:
  - "[[META.US(meta)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AMD.US(amd)]]"
  - "[[2330_台積電（市）]]"
  - "[[MU.US(micron)]]"
  - "[[005930.KR(samsung)]]"
  - "[[000660.KR(sk_hynix)]]"
  - "[[SMCI.US(supermicro)]]"
  - "[[ORCL.US(oracle)]]"
  - "[[QCOM.US(qualcomm)]]"
  - "[[3529_力旺（市）]]"
---

# ARM.US(arm)

## 基本資料

| 項目 | 內容 |
|------|------|
| 全名 | Arm Holdings plc |
| 代號 | ARM（Nasdaq） |
| 財年 | 財年於 3 月結束；FY2Q27 對應 2026 年 7～9 月 |
| 定位 | CPU／NPU／GPU 架構與實體 IP 授權，收取授權金與權利金；2026 年起自行銷售資料中心 AGI CPU |
| 主要股東 | SoftBank（FY2Q27 授權及其他營收中 SoftBank 貢獻 US$2.09 億） |

## 核心技術／競爭優勢

- 架構授權：Cortex-X／A／R／M CPU、Ethos NPU、Immortalis／Mali GPU，以及實體 IP、安全與子系統 IP；授權模式轉向 ATA（Arm Total Access）與 CSS（Compute Subsystems），Architecture License 已少見。
- 資料中心：主要 Hyperscaler 伺服器採 Arm 架構比重由 2024 年 15% 升至 2025 年逾 50%，公司預估 2026 年底逾 60%；動能為 AWS Graviton、Google Axion、Microsoft Cobalt、NVIDIA Vera 放量，以及 AI 加速器 host CPU 由 x86 轉向 Arm。
- AGI CPU：自研資料中心 CPU（3nm），OCP 第三方測試每機櫃效能約為 AMD EPYC 9755 的 2 倍（比較對象非 AMD 最新 Venice）；與 Supermicro、Lenovo 等合作建置機櫃並部署至 OCI。

## 產品與應用

| 業務 | 內容 | FY2Q27 狀態 |
|------|------|-------------|
| 授權及其他 | ATA、CSS 授權，12～24 個月後轉為權利金 | US$7.73 億，YoY +50%；新增 3 份 ATA、4 份 CSS，ATA 有效訂閱逾 60 份 |
| 權利金：資料中心 | Graviton／Axion／Cobalt／Vera 等 | YoY 翻倍，管理層預期未來數年維持三位數成長 |
| 權利金：Physical AI | 車用、機器人、工業 | YoY +50%；成長潛力 20%～30% |
| 權利金：Edge AI | 手機、PC、IoT | 大致持平，受記憶體漲價與中低階手機疲弱影響；Armv9 滲透率逾 50% |
| AGI CPU | 自研伺服器 CPU，主要客戶 Meta | FY4Q27 開始主要商業出貨 |

## 圖片 / 架構圖

```mermaid
flowchart LR
  A[Arm 架構 IP<br/>ATA / CSS 授權] -->|12～24 個月後轉權利金| B[CSP 自研 CPU<br/>Graviton / Axion / Cobalt]
  A --> C[NVIDIA Vera<br/>AI 加速器 host CPU]
  A --> D[手機 / PC / 車用 SoC]
  E[Arm AGI CPU<br/>自研 3nm] -->|機櫃整合| F[Supermicro / Lenovo]
  F --> G[Meta / OCI 等資料中心]
  H[台積電 晶圓<br/>Micron / Samsung / SK 記憶體] --> E
```

圖說：Arm 營收由「授權 → 權利金」與「自研 AGI CPU 直接銷售」兩條路徑構成；AGI CPU 需向晶圓代工、記憶體、封裝基板與測試設備取得產能，記憶體成本是第一代產品毛利率壓力主因。本頁暫無來源圖，以 Mermaid 補位。

## EPS 記錄

| 季度 | non-GAAP EPS（US$） | YoY | 備註 |
|------|--------------------|-----|------|
| FY2Q27 | 0.52 | +33% | 營收 US$14.4 億（YoY +27%），營業利益率 44.2% |

## EPS 預估

| 季度 | 公司財測 | 來源 |
|------|----------|------|
| FY3Q27 | 營收 US$15.4 億（±US$5,000 萬，中位數 YoY +24%）；non-GAAP EPS US$0.56（±US$0.04）；營業費用 US$8.25 億 | [[報告_富邦_ArmARM財報CallMemo_20261105]] |

## 目標價與評等

富邦整理之近期投行評等（2026-07-29～11-04）：Morgan Stanley Equalwt、Evercore ISI outperform、Wells Fargo overweight、Susquehanna Positive、TD Cowen buy、Piper Sandler overweight、Bernstein outperform、Raymond James outperform、Daiwa outperform、Deutsche Bank hold、JP Morgan overweight、Jefferies buy、Citi buy、HSBC hold、Goldman Sachs sell、Barclays overweight；目標價原文未列。來源：[[報告_富邦_ArmARM財報CallMemo_20261105]]。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|------|------|------|--------|------|
| 2026-03 | Arm Everywhere 發表 AGI CPU，當時預估 FY27～FY28 累計營收逾 US$10 億 | 產品 | ⭐⭐ | 富邦 call memo 轉述 |
| 2026-11-04 | FY2Q27 財報：AGI CPU FY27～FY28 累計營收目標上修至最高 US$20 億 | 財報 | ⭐⭐⭐ | 公司指引／信心中高 |
| FY3Q27（2026-10～12） | AGI CPU 可能少量出貨，貢獻有限 | 出貨 | ⭐ | 公司說法 |
| FY4Q27（2027-01～03） | AGI CPU 主要商業出貨開始 | 放量 | ⭐⭐⭐ | 公司指引；第一代毛利率 30%～40% |
| 2028 前後 | 第二代 AGI CPU（依 18～24 個月產品週期推估） | 產品 | ⭐⭐ | 公司未公布 tape-out 時程 |

→ 跨公司節點見 [[時程_2026Q3Q4_AI網通與硬體催化劑]]。

## 供應鏈位置

- 上游：晶圓代工 [[2330_台積電（市）]]；記憶體 [[MU.US(micron)]]、[[005930.KR(samsung)]]、[[000660.KR(sk_hynix)]]；另需封裝基板與測試設備（公司稱已簽供應協議）。
- 下游：CSP 自研 CPU（[[AMZN.US(amazon)]]、[[GOOGL.US(alphabet)]]、[[MSFT.US(microsoft)]]）、[[NVDA.US(nvidia)]] Vera、手機 SoC 廠；AGI CPU 客戶 [[META.US(meta)]]，機櫃夥伴 [[SMCI.US(supermicro)]]、Lenovo，部署至 [[ORCL.US(oracle)]] OCI。
- 所屬主題：[[供應鏈_先進封裝載板]]（AGI CPU 需 ABF 載板與先進封裝產能）。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[META.US(meta)]] | AGI CPU 主要客戶 | 已有多家客戶延續至 2027 年訂單，非僅依賴 Meta |
| [[AMZN.US(amazon)]]、[[GOOGL.US(alphabet)]]、[[MSFT.US(microsoft)]] | 資料中心權利金主要來源 | Graviton、Axion、Cobalt |
| [[NVDA.US(nvidia)]] | 權利金客戶 | Vera CPU 取代 AI 加速器旁 x86 host CPU |
| [[AMD.US(amd)]] | 競爭 | x86 伺服器 CPU；AGI CPU 測試對比 EPYC 9755 |
| [[2330_台積電（市）]] | 晶圓代工 | AGI CPU 3nm，加速布局 2nm |
| [[MU.US(micron)]]、[[005930.KR(samsung)]]、[[000660.KR(sk_hynix)]] | 記憶體供應 | 記憶體漲價為 AGI CPU 毛利率主要壓力 |
| [[SMCI.US(supermicro)]] | 機櫃夥伴 | 與 Lenovo 等共同建置 AGI CPU 機櫃 |
| [[ORCL.US(oracle)]] | 部署 | AGI CPU 部署至 OCI |
| [[QCOM.US(qualcomm)]] | 訴訟 | 公司新聞：Qualcomm 訴訟陪審團裁決對 Arm 有利 |
| [[3529_力旺（市）]] | 安全 IP 供應 | PUFrt 為 Neoverse CSS RSE 硬體信任根；力旺董事稱 AGI CPU 信任根採用 PUFrt（內部人說法／中） |

## 近期營運與研究更新

### 2026-11-05 富邦 FY2Q27 財報會議紀要

- FY2Q27 營收 US$14.4 億（YoY +27%，連續 5 季成長逾 20%）；授權及其他 US$7.73 億（YoY +50%，優於預期約 US$1 億，其中 SoftBank US$2.09 億）；權利金 US$6.70 億（YoY +8%：資料中心翻倍、Physical AI +50%、Edge AI 持平）。non-GAAP 營業費用 US$7.74 億（YoY +19%），營業利益 US$6.38 億（YoY +37%），營業利益率 44.2%（YoY +3ppt），EPS US$0.52（YoY +33%）；過去 12 個月自由現金流 US$11 億；QA 前未揭露毛利率（fact）。
- FY3Q27 財測：營收 US$15.4 億（±US$5,000 萬）；授權及其他 YoY 略高於 +50%；權利金 QoQ 低雙位數、YoY 低個位數成長；營業費用 US$8.25 億；EPS US$0.56（±US$0.04）。
- AGI CPU：FY27～FY28 累計營收目標由逾 US$10 億上修至最高 US$20 億；主要客戶 Meta，另有多家客戶延續至 2027 年訂單；主要商業出貨 FY4Q27 開始，FY3Q27 貢獻有限。Agentic AI 使每個 Agent 佔用 CPU 核心，核心數需求由 128 核升至 256 核甚至 500 核以上，帶動 ASP；第一代毛利率 30%～40%（初期偏低），後續世代目標 50% 以上；記憶體漲價為主要成本壓力，公司已展現調價能力。供應面與台積電、Micron、Samsung、SK 長期合作，已簽晶圓、封裝基板、測試設備、記憶體供應協議，但規模仍不及 AMD。
- 資料中心：權利金 YoY 翻倍，主要來自 Amazon、Google、Microsoft，NVIDIA 快速成長；Hyperscaler 伺服器 Arm 占比 2026 年底預估逾 60%；資料中心占權利金前一年度接近 20%，FY27 結束前是否達三分之一不確定（市場預估 FY27 30%～35%、FY28 45%，管理層未確認）。
- 其他：Arm 架構晶片單季出貨首次破 100 億顆；Arm PC 全球出貨占比 20%；手機明年 IDC 預估出貨 YoY 約 −1%，但 CSS 滲透與下一代 CSS 較高權利金率，管理層預期手機業務至少雙位數成長。2030 年 CPU 市場原估 US$1,000 億，Agentic AI 可能使規模再擴大。網通、高效能 I/O 與連接功能在研究範圍，尚未宣布產品。
- 來源：[[報告_富邦_ArmARM財報CallMemo_20261105]]（富邦證券法人業務處，2026-11-05；非研究報告）。

### 2026-10-08 力旺董事稱 AGI CPU 信任根採用 PUFrt

- [[3529_力旺（市）]] 董事陳莉菁在 Threads 稱，Arm 與 Meta 為 AI 代理共同開發的 Arm AGI CPU，安全信任根採用力旺子公司 PUFsecurity 的 PUFrt，並稱公司取得客戶同意後發布新聞稿。外部資料顯示 AGI CPU 基於 Neoverse CSS V3、以 RSE（Runtime Security Engine）為信任根，而 PUFrt 為 Neoverse CSS RSE 的硬體信任根，推論一致；Arm 官方未直接點名，屬供應方內部人說法（信心中）。
- 來源：[[research_力旺3529_董事陳莉菁Threads貼文_2026-12-07]]（Threads @lijeng.chen，2026-10-08）。

### 2026-12-07 Neoverse CSS V3 架構定位、採用晶片與 PUFrt 整合（Web Research）

- **架構定位（fact／高）**：Neoverse CSS V3（Compute Subsystems V3）為 Arm 首款效能導向 V 系列運算子系統，針對台積電 3nm／2nm 先進製程預先整合並驗證 Neoverse V3 核心、CMN S3 互連架構與運行時安全引擎（RSE），每插槽效能較前代提升逾 50%，並支援 Chiplet 外掛 AI 加速器與 PCIe Gen 6／7、CXL 高速介面，可大幅縮短 CSP 客製化晶片上市週期。
- **採用晶片與生態系對照（fact／中）**：明確採用 Neoverse CSS V3 的代表包括 [[MSFT.US(microsoft)]] 第二代自研雲端 CPU **Azure Cobalt 200**（台積電 3nm、雙 Chiplet、132 核心，較採 CSS N2 的 Cobalt 100 效能提升最高 50%），以及透過 **Arm Total Design** 生態系開發次世代 AI 推論系統（REBEL 系列）的南韓新創 Rebellions 等客製化專案。對照組方面，AWS Graviton、Google Axion（C4A 採 Neoverse V2）與 NVIDIA Grace（客製化 V2）同屬 Neoverse 伺服器陣營，但非直接套用 CSS V3 公版子系統。
- **安全整合（fact／高）**：[[3529_力旺（市）]] 旗下 PUFsecurity 的 PUFrt 已納入 Neoverse CSS V3 的 RSE 核心組件，免工廠預注金鑰即可提供硬體綁定身分與遠端認證，支援代理式 AI 與機密運算安全需求。
- 來源：[[research_ArmNeoverseCSSV3與力旺PUFrt生態系_2026-12-07]]（Web Research，2026-12-07）。

### 2026-12-17 力旺午茶會：Arm 帶動力旺 3nm 放量

- [[3529_力旺（市）]] 董事陳莉菁稱 2026 年力旺 3nm 突然放量歸功於 Arm（雙方合作 10 年，Arm 被 SoftBank 推動自研晶片），並帶出國防與記憶體大廠訂單。Arm 用力旺 OTP 做四件事：取代 ROM、SRAM Repair（Arm 無 eFuse 歷史包袱）、類比校準加 PUF／TRNG／PQC，以及機密運算／Runtime Security，即以晶片指紋綁定運算核心與記憶體的隔離空間（稱是 Arm 賣給 Meta 的應用）。供應方內部人說法，信心中。
- 來源：[[活動_力旺3529_午茶交流會_20261217]]（2026-12-17）。

## 來源

- [[活動_力旺3529_午茶交流會_20261217]]（2026-12-17；力旺稱 Arm 帶動其 3nm 放量、OTP 四種用途）
- [[報告_MorganStanley_力旺3529_20261217]]（2026-12-17；Neoverse CSS V3 RSE 採 PUF）
- [[報告_富邦_ArmARM財報CallMemo_20261105]] — 富邦證券法人業務處，2026-11-05；FY2Q27 財報會議紀要

- [[報告_群益_台積電投資Anthropic與OpenAI_20261111]]（2026-11-11）
- [[research_力旺3529_董事陳莉菁Threads貼文_2026-12-07]]（力旺董事 Threads 發文，2026-10-08；AGI CPU 信任根採用 PUFrt）
- [[research_ArmNeoverseCSSV3與力旺PUFrt生態系_2026-12-07]]（Web Research，2026-12-07；Neoverse CSS V3 子系統定位、Azure Cobalt 200 與 Arm Total Design 採用、PUFrt 納入 RSE 核心組件）
- [[video_力旺_PUFiot安全協同處理器_2021-06-08]]（PUFsecurity Webinar，2021-06-08；PUFiot 可接 Arm TrustZone 開放式安全系統）
- [[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]（PUFsecurity Webinar，2021-09-29；稱多數客戶採 Arm 平台、PUFiot 已與 Arm CryptoCell 安全 IP 整合，早於 Neoverse CSS RSE 合作）

## 相關頁面

- [[技術_後量子密碼PQC]]
- [[分析_力旺PUF原理與SRAMPUF競爭_20261207]] — Neoverse CSS RSE 信任根採用的 PUFrt／NeoPUF 原理
- [[技術_嵌入式非揮發性記憶體eNVM]] — PUFrt／PUFcc 架構與 TrustZone／CryptoCell 整合
- [[AMD.US(amd)]]
- [[NVDA.US(nvidia)]]
- [[META.US(meta)]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[供應鏈_先進封裝載板]]
- [[3529_力旺（市）]]
