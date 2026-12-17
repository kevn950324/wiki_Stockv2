---
title: "AMZN.US(amazon)"
ticker: "AMZN"
market: US
exchange: NASDAQ
sector: 雲端／電子商務
tags:
  - 公司/亞馬遜
  - 產業/雲端
  - 產業/AI伺服器
  - 環節/雲端服務
updated: 2026-12-11
aliases:
  - Amazon
  - Amazon.com
  - AWS
  - Amazon Bedrock
  - AWS GovCloud
  - Nitro Sandboxes
related_companies:
  - "[[OpenAI（未）]]"
  - "[[3665_貿聯-KY（市）]]"
  - "[[3443_創意電子（市）]]"
  - "[[索爾思光電（未）]]"
  - "[[MMM.US(3m)]]"
  - "[[3406_玉晶光（市）]]"
  - "[[Anthropic（未）]]"
---

# AMZN.US(amazon)

## 基本資料
Amazon 是全球電子商務、雲端與廣告平台；AWS 為 AI 基礎設施與自研晶片需求的主要業務。富邦 2026-07-31 法說 memo 指出 2Q26 營收約 US$2,006 億、AWS 年增 37%，AI 業務與自研晶片是主要成長動能。

## 核心技術／競爭優勢
- AWS 雲端平台與既有企業客戶生態系。
- Trainium／Inferentia 自研晶片降低 AI 推論成本並增加供應鏈控制力。
- 電商、廣告與雲端現金流可支撐高資本支出。

## 產品與應用
| 產品 | 應用 | 相關下游 |
|---|---|---|
| AWS | AI 訓練、推論、企業雲端 | 企業與 AI 開發者 |
| Trainium／Inferentia | AI 加速器 | [[3443_創意電子（市）]]、伺服器供應鏈 |

## 圖片 / 架構圖

![[報告_Aletheia_創意電子首次覆蓋_20260922_p002.png]]
圖說：p2 將 AWS CPU 列為未納創意模型的選擇權；表格中的既有專案不證明 Graviton6 得標或供量。

```mermaid
flowchart LR
  Capex[AWS AI資本支出] --> Chips[Trainium／Inferentia]
  Chips --> Servers[AI伺服器與記憶體]
  Servers --> Cloud[AWS雲端服務]
  Cloud --> Cash[現金流／再投資]
```
> AWS 的 AI 資本支出透過自研晶片與伺服器供應鏈，回到雲端服務成長與再投資循環。

## 時間軸

| 時間 | 本筆記追蹤節點 | 類型 | 重要性 | 來源與限制 |
|---|---|---|---|---|
| 2027（待驗證） | CPU 供給與機房部署兌現 | 部署驗證 | ⭐⭐⭐ | 匿名筆記／低；尚無 AWS 個別量化修正，[[時程_2026-2029功率調價與AI平台驗證]] |

| 時間／窗口 | 新增觀察 | 類型 | 重要性 | 來源與追蹤 |
|---|---|---|---|---|
| 2027H2／2028年中（情境） | Graviton6 規格／可能 general availability | 設計／供給驗證 | ⭐⭐ | Aletheia 2026-09-22／中低，[[報告_Aletheia_創意電子首次覆蓋_20260922]]；[[時程_2026-2028十月券商催化劑]] |
| 2026-10-29 | 3Q26：AWS 營收 US$460 億（YoY +39.3%，連六季加速），backlog US$5,780 億；2026 CapEx 約 US$2,200 億、2027 顯著增加 | 財報／法說 | ⭐⭐⭐ |  |
| 2027 年底 | Trainium 開始對 AWS 以外銷售 | 產品 | ⭐⭐ | 公司說法 |

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026Q3 | 營收指引 US$1,970–2,020 億 | 財測 | ⭐⭐⭐ | 公司指引，來源為富邦 memo |
| 2026H2 | AWS AI 與自研晶片年化營收持續成長 | 放量 | ⭐⭐⭐ | 公司說法／券商整理 |
| 2026-10-19 | 與 3M 擴大策略商業關係，取得最多 3,162,015 股 3M 認股權證（依購買光連接等資料中心產品金額既得，累計 US$60 億全數既得） | 策略合作 | ⭐⭐ | 官方 fact（3M 8-K）；[[時程_2026Q3Q4_AI網通與硬體催化劑]] |

## 供應鏈位置
- 下游：AI 伺服器、記憶體、ASIC 設計服務；相關主題見 [[供應鏈_記憶體]]。
- 光互連採購：透過 [[MMM.US(3m)]] 擴大光連接產品採購，EBO ferrule 由 [[3406_玉晶光（市）]] 支援製造；見 [[供應鏈_AI光互聯]]。

## 相關公司
| 公司 | 關係 | 說明 |
|---|---|---|
| [[OpenAI（未）]] | AWS 算力客戶 | Bernstein 列出 380 億美元七年期及追加 1,000 億美元八年期容量協議，追加部分涉及最多 2 GW Trainium。券商轉述，實際交付待核。 |
| [[3665_貿聯-KY（市）]] | AWS 的互連供應商 | 貿聯 3Q26 會後筆記將 AWS 列為主要客戶，營收占比接近 Credo（筆記轉述） |
| [[3443_創意電子（市）]] | ASIC 設計服務 | 報告提及自研 AI 晶片供應鏈 read-through，非已確認訂單 |
| [[MMM.US(3m)]] | 光連接供應商 | 2026-10-19 擴大策略商業關係，認股權證綁定光連接等產品累計購買額 |
| [[3406_玉晶光（市）]] | 間接上游 | 3M EBO ferrule 製造夥伴，非 Amazon 直接供應商 |

> [!warning] 風險與注意事項
> - AI 資本支出回收期、電力與晶片供給限制可能壓縮報酬。
> - AWS 成長若放緩或雲端競爭加劇，估值與投資循環可能反轉。

## Aletheia 2026-09-22：創意 COT／Turnkey 研究關聯

來源轉述 [[3443_創意電子（市）]] 與 AWS CPU 專案接洽；作者依產品週期推測 Graviton6 規格約2H27、general availability 約2028年中，並以 Trainium3 的1 CPU:4 XPU 作平台情境。Graviton6 身分、合作範圍、時點與配置皆未獲 AWS 本次正式確認，屬 thesis／中低信心；本次是 **CPU 線索**，不驗證本頁既有 Trainium 設計服務關係。

AWS 不在創意基準模型，100萬顆、TK3 毛利下約增加創意年 EPS40元只為有條件敏感度。原文稱 Graviton「62-bit」疑似誤植，本頁不採該字樣為CPU規格。

來源：[[報告_Aletheia_創意電子首次覆蓋_20260922]]（2026-09-22；券商 estimate／channel_check／thesis，信心依上段）。分析：[[分析_創意COT獲利與營運資金驗證_20260922]]。

## 2026-10-23 SemiAnalysis：Trainium3 轉向訓練（TorchNeuron）

SemiAnalysis 工程團隊實測 Trainium3 機櫃數週後的評估：Trainium 已在推論驗證（[[Anthropic（未）]] 以 Trainium2／3 跑正式推論與 RL rollouts），AWS 軟體策略轉向原生 PyTorch，目標補上研究型訓練的缺口；成熟度仍遠不及 CUDA，但方向正確（第三方實測，中信心）。

- **TorchNeuron**：取代 PyTorch/XLA，支援 eager mode、torch.compile、torch.distributed 與 DTensor／SimpleFSDP／DDP，程式碼只需把 `.to("cuda")` 改成 `.to("neuron")`；AWS 延攬 Google 原生 Torch on TPU 負責人。Day 0 先做好 BF16，暫不支援 TorchAO MXFP8。已支援 Hugging Face Accelerate、TorchTitan 等生態，並投入 vLLM／SGLang 社群。
- **TorchTitan 實測**：16 顆 Trainium2（64 個 LNC=2 邏輯核）訓練 Qwen3-32B，eager 11,099 tokens/s、MFU 23.89%；compiled 14,156 tokens/s、MFU 30.47%（1.28x）。gpt-oss 20B recipe 可直接跑；MoE 通訊尚未接上 PyTorch TokenSwitch API（AWS 承諾與 Meta PyTorch 團隊修改）。
- **編譯時間是主要痛點**：首步 eager 184.6 秒、compiled 255.7 秒（平均步長 30–55 倍），gpt-oss 編譯 27 分 17 秒；新編譯後端目標將 time-to-first-step 縮短最多兩個數量級。
- **MatMul／FlexAttention**：單一 Trainium3 邏輯核 MFU 在約 1 GFLOP 起高於 GB300，100 GFLOP 後 GB300／B200 較佳，1 TFLOP 以上 Trainium3 再領先；FlexAttention 96 項測試通過 89 項（93%），7 項失敗皆為大 batch／8,192 序列的編譯逾時。
- **品質控管**：最多 80,000 個實體核用於自動化 CI，測試 10 萬以上 Hugging Face 模型的數值與效能對齊；Neuron Explorer profiler 評價優於 NVIDIA 與 AMD 工具。

來源：[[memo_SemiAnalysis_Trainium3訓練與TorchNeuron_20261024]]（SemiAnalysis，2026-10-23；實測數字為第三方 fact，路線圖為公司目標）。相關：[[技術_AI推論與ASIC平台]]。

## 2026-10 AWS「Early Rack Receipt」與 Dark GPU（轉述）

FOMOSoc 引 Business Insider（10 月中）稱 AWS 內部「早期機櫃接收」流程：一個月內向 NVIDIA 提貨約 US$5bn GB300 機櫃，預計未來每月續拿約 US$3bn；部分機櫃放在中轉倉或電力未到位的機房（「暗 GPU」）。SemiAnalysis Podcast 的「GPU 過剩」原意是晶片拿得到、但土地、電力與廠房不足，並將 2027 年全球（不含中國）新增資料中心容量上調至近 50GW（已逾 24GW 進入後期施工）。屬媒體／電子報轉述，中低信心。來源：[[memo_FOMOSoc_KP思考筆記65_SpaceX特斯拉Nebius晶片過剩_20261024]]（2026-10-24）。

## 2026-10-19 3M 光連接認股權證

[[MMM.US(3m)]] 在 2026-10-19 的 Form 8-K 揭露：與 Amazon 全資子公司擴大策略商業關係，並發給 Amazon 另一子公司認股權證，最多可認購 3,162,015 股 3M 普通股，行使價 US$164.89、期間 7 年。85% 依 Amazon 購買光連接與其他資料中心產品的付款金額分批既得，累計付款達 US$60 億全數既得；其餘 15% 依未公開的事件里程碑既得。3M 同日宣布入股 [[3406_玉晶光（市）]] 約 4.7%，支援 EBO ferrule 與 CPO 光學件製造。60 億美元是既得門檻，不是採購承諾（官方 fact；需求規模為上限條件，信心中）。

## 近期營運與研究更新

### 2026-12-11 Morgan Stanley 週五直播：Trainium3 對外銷售、2027 年量受電力與載板限制
- MS 認為 re:Invent 確認 Trainium3 對外銷售，代表 ASIC 的 TCO 足以在外部市場與 GPU 競爭；需求非常強，但受 AWS 電力與載板限制，2027 年 Trainium3 約 200 萬顆或以下，MS 已同步下修系統與零組件（含 [[6669_緯穎（市）]]），[[3661_世芯-KY（市）]] 分配量 60–70 萬顆不變。前段晶圓屬 forecast 下修而非 PO 取消。Trainium4 token 產出 10 倍、晶片成本約 2 倍，MS 推算每美元 token 約 5 倍，2028 年量大、可能 2027 年提前少量（estimate／中）。
- 來源：[[活動_MorganStanley_新經濟熱點前瞻直播_20261211]]（Morgan Stanley 直播逐字稿，2026-12-11）。

### 2026-11-17 BofA 信用研究：US$80bn 供應商融資

- Amazon 10-Q 揭露最高 US$80bn 的供應商融資貸款額度，用於 1Q27–3Q28 採購技術基礎設施資產，有擔保、5 年期，列入長期負債。BofA 估 2027 年 US$46bn、2028 年 US$35bn；設備以供應商融資取得時，PP&E 與負債同時增加，不計入資本支出與發債現金流。
- 曆年總資本支出 2026 年 US$225bn（指引 US$220bn）、2027E US$325bn、2028E US$360bn；扣供應商融資後帳列 2027E US$280bn、2028E US$326bn。BofA 財測：2026E 營收 US$829.4bn、EBITDA US$171.6bn、FCF −US$67.1bn；2027E 營收 US$962.2bn、FCF −US$31.1bn（前次 −US$46.7bn，因納入供應商融資）。
- 發債：3Q26 動用 US$17.5bn 定期貸款，原預期 4Q26 提前的發債改移至 2027 年；2026 年至今 US$116bn，2027E、2028E 各 US$60bn，累計至 2028 年上修 US$7bn（不含供應商融資）。評等 Marketweight：資產負債表與業務多元抵銷較弱的 FCF 與零售薄利，US$80bn 供應商融資可減輕長天期利差壓力。
- 來源：[[報告_BofA_超大型雲端業者債務供給與資本支出_20261117]]（10-Q 額度為 fact，其餘 estimate，信心中）。另見 Anthropic：Amazon 可轉債 US$6,203m 於 IPO 轉為 Class N（上限持股 12%），Series H 投入 US$5bn（[[報告_ShentonResearch_Anthropic上市前首評_20261027]]）。

### 2026-11-09 Bedrock 首日上架 Claude Fable 5.2、推出 Nitro Sandboxes（官方）

- [[Anthropic（未）]] 發表 Claude Fable 5.2 當天，AWS 即在 Amazon Bedrock、Claude Platform on AWS 與 AWS GovCloud (US) 上架；Mythos 5.2 在 GovCloud 只開放給經 Anthropic Cyber Verification Program 列入允許名單的機構。延續 AWS 作為 Anthropic 主要雲端與 Trainium 算力夥伴的關係。
- Nitro Sandboxes：以 Nitro 硬體隔離執行不受信任的工作負載（AI agent、LLM 產生的程式碼），支援 EKS、ECS、EC2；同日 EKS Auto Mode／Karpenter 支援 Dynamic Resource Allocation（NVIDIA GPU 與 EFA）。
- 來源：[[research_產業合作技術發表_2026-11-10_2]]（AWS What's New，fact）。

### 2026-11-01 開源證券：3Q26 AWS

- 營收 US$201.94bn（+12%），淨利 US$20.69bn（去年含 Anthropic 投資 US$9.5bn 收益）；4Q 指引 US$240–247bn；AWS US$45.98bn（+39%，近五年最快），積壓訂單 US$578bn（三位數成長），預期 2027–28 年 AWS +40%；3Q 資本支出 US$77.26bn，2026 年 US$220bn 維持、2027 再增。國泰 Good Morning：新增 US$80bn 融資工具。

來源：[[報告_開源證券_海外AI巨頭財報總結_20261101]]、[[memo_國泰_GoodMorning_Anthropic上市聯發科鴻海聯電矽光子_20261102]]。

### 2026-10-29 3Q26 財報：AWS 加速、CapEx 續增（國泰 call memo／晨會）

- **3Q26（fact）：** 營收 US$2,019 億（YoY +12%，低於預期 US$2,022.6 億），營業利益 US$281 億、營益率 13.9% 創高；EPS US$1.89（預期 US$1.97）。AWS 營收 US$460 億（YoY +39.3%）、營益率 38.7%、年化 run rate US$1,840 億；Ads US$196 億（YoY +12%，Prime Day 移至 2Q26 造成約 850bps 逆風）。
- **AI 與自研晶片：** AWS backlog US$5,780 億（YoY +186%）；約每 14 秒新增一台 AI accelerator；inference 占 AWS AI 營收逾半。Bedrock Fortune 500 支出 YoY 近 7 倍、token YoY 近 17 倍，多數工作負載跑在 Trainium；自研晶片營收 YoY 三位數，Graviton 與 Trainium revenue commitment YoY 逾 20 倍；Trainium 2027 年底開始外售。
- **展望：** AWS 2027、2028 年營收各 YoY >40%（大型客戶預訂數百 MW 至約 1GW）；2026 年 cash CapEx 約 US$2,200 億（3Q26 US$759 億），2027 年顯著增加。4Q26 營收指引 US$2,400–2,470 億、營業利益 US$285–335 億（中值低於市場）。Amazon Leo 2026 年初步商業服務。
- **台灣供應鏈：** 國泰晨會指緯穎為 Trainium 最主要組裝廠，4Q26 營收創高，台光電、台燿、智邦受惠。

> [!warning] 自由現金流口徑
> 國泰晨會寫「自由現金流轉為 −424 億美元」，國泰 Good Morning 寫「過去 12 個月自由現金流 424 億美元」，正負號相反；未取得財報原文核對，兩說並列。

來源：[[活動_AmazonAMZN_國泰CallMemo_20261030]]、[[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]、[[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]。

## 產業筆記補充（2026-11-14 收錄；原日期未提供）

來源：[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（使用者彙整，機構未具名；原始日期未知，未外部查證）。

- 筆記稱 CPU 供給不足影響 AWS 與 [[MSFT.US(microsoft)]] 資料中心部署，2027 建置預測延後主要受供給限制，亦見初步終端放緩跡象（rumor／field_observation，低至中低）。未指明 CPU 型號或供應商，不歸因 Graviton、EPYC 或 Xeon 單一平台。
- 另稱美國大型 hyperscalers 對中國以外亞洲礦場改為 GPU 推論中心有興趣（rumor／低）；未點名 AWS 或場址，不列 AWS 已簽約專案。GPU 出貨、倉儲接收與通電部署必須分開。

完整口徑與反證：[[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]；跨公司時程：[[時程_2026-2029功率調價與AI平台驗證]]。

## 來源

- [[報告_MorganStanley_Anthropic首次覆蓋_20261214]]（Morgan Stanley，2026-12-14；Anthropic 對 Amazon 算力承諾 US$110.0bn（2026-05～2036-04），MS 估 Anthropic 在 AWS 的算力 '25／'26／'27／'28 為 1.0／2.0／3.5／5.0 GW；Amazon 開源權重 Ergo 列為壓價風險，estimate／中）
- [[活動_MorganStanley_新經濟熱點前瞻直播_20261211]]（Morgan Stanley 週五直播，2026-12-11；Trainium3 對外銷售、2027 年 ≤200 萬顆、Trainium4 每美元 token 約 5 倍）
- [[報告_GF_CPO加速與個股影響_20260929]]（GF Securities (HK)，2026-09-29；Trainium 4 tape-out 能見度低，上市延到 1Q28；AWS 6.4T NPO OE 用量 2H27E／2028E 為 0／12M 個，estimate／中）
- [[報告_BofA_超大型雲端業者債務供給與資本支出_20261117]]（BofA 信用研究，2026-11-17；US$80bn 供應商融資、資本支出與發債預估）
- [[報告_ShentonResearch_Anthropic上市前首評_20261027]]（Shenton Research，2026-10-27；Amazon 對 Anthropic 可轉債與 Series H）
- [[報告_UBS_台灣CCL產業首次覆蓋_20261123]]（UBS，2026-11-23；Trainium 2/3 M8 → Trainium 4 M9）
- [[報告_UBS_台光電2383_20261123]]（UBS，2026-11-23；台光電為 Trainium CCL 主要供應商之一）
- [[報告_Bernstein_OpenAI算力承諾_20261103]] — Bernstein，2026-11-03，OpenAI 的 AWS 容量協議，券商轉述／中。

- [[活動_貿聯3665_3Q26會後_日期待確認]] — 3Q26 會後筆記，2026-11-18 收錄，AWS 客戶關係。

- [[活動_貝爾威勒7861_法說彙整_20261116]]、[[報告_凱基_貝爾威勒7861_20261116]] — 貝爾威勒上市前業績發表會，2026-11-16；自稱 Trainium 3 大電流零組件（Power、訊號 Pin、BBC Cable）主要供應商之一，2H26 導入、1Q27 起明顯放量（公司說法／中）。見 [[7861_貝爾威勒（市）]]。
- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]] — 使用者提供，原日期未提供，2026-11-14 收錄。

- [[research_產業合作技術發表_2026-11-10_2]] — AWS What's New 官方彙整，2026-11-09；Bedrock／GovCloud 上架 Claude Fable 5.2 與 Mythos 5.2、Nitro Sandboxes。
- [[research_產業合作技術發表_2026-10-24]] — 3M 新聞稿與 Form 8-K，2026-10-19；Amazon 認股權證條款、3M 入股玉晶光。
- [[memo_SemiAnalysis_Trainium3訓練與TorchNeuron_20261024]] — SemiAnalysis，2026-10-23；Trainium3 TorchNeuron／TorchTitan 實測、編譯時間、CI 與 profiler。
- [[memo_FOMOSoc_KP思考筆記65_SpaceX特斯拉Nebius晶片過剩_20261024]] — FOMO研究院 KP，2026-10-24；AWS Early Rack Receipt、SemiAnalysis「晶片過剩」原意與 2027 年 50GW。
- [[報告_Aletheia_創意電子首次覆蓋_20260922]] — Aletheia Capital，2026-09-22；創意專案、合作分工與未確認的上行情境。
- [[AMZN Q2 Earnings Call memo_Fubon 20260731]]（富邦證券，2026-07-31）

- [[20260721_歐洲半導體：全球科技網路直播—ASML管理層路演、儲存創新與蘋果AI_MS]]（2026-07-21）
- [[2480 敦陽科｜20260825｜富邦]]（2026-08-25）
- [[2Q財報驗證AI需求，資本回報成新焦點-CTBC20260805]]（2026-08-05）
- [[報告_MorganStanley_緯穎2Q26財報_20260809]]（2026-08-09）

- [[報告_UBS_ASIC_CPU驅動CoWoS擴產_20260922]]（2026-09-22）
- [[報告_統一_AmazonBedrock新聞評析_20260922]]（統一投顧，2026-09-22；Kimi K3 接入 Bedrock 與 EPS／目標價評析）
- [[memo_索爾思光電專家會議_日期不詳]]（使用者提供；來源稱 AWS 尚無送樣／出貨或明確採購需求，會議日期未提供）

- [[報告_Macquarie_世芯_20260918]]（2026-09-18）
- [[報告_UBS_智邦_20260918]]（2026-09-18）
- [[報告_UBS_緯穎_20260918]]（2026-09-18）

- [[memo_LINE_金像電定穎上游材料CCL_20261022]]（2026-10-22）

- [[報告_富邦_2027-2028半導體展望CoWoS模型_20261022]]（富邦投顧 2026-10-22 CoWoS 模型：Amazon capex 2026E／27E／28E US$220.0／346.7／448.9bn；Trainium 3 2027／2028 年 228.5 萬／104.3 萬顆、Trainium 3 Lite 51.7 萬／44.7 萬顆、Trainium 4 5.8 萬／88.1 萬顆（estimate，中））

- [[memo_大叔美股筆記_AnthropicS1七大重點_20261027]]（2026-10-27）

- [[memo_緯創緯穎_AWS客戶結構與ODM訂單機制專家觀點_日期不詳]]（ODM 端匿名專家紀要，日期不詳，2026-10-28 入庫）

- [[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]（2026-10-30）
- [[memo_國泰_美股開盤AI基建記憶體光通訊_20261029]]（2026-10-29）
- [[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]（2026-10-30）
- [[活動_AmazonAMZN_國泰CallMemo_20261030]]（2026-10-30）

- [[memo_FOMOSoc_AnthropicS1四大重點_20261031]]（2026-10-31）
- [[報告_開源證券_海外AI巨頭財報總結_20261101]]（2026-11-01）
- [[memo_國泰_GoodMorning_Anthropic上市聯發科鴻海聯電矽光子_20261102]]（2026-11-02）

- [[memo_SemiAnalysis_資料中心反彈與2028建置_20261101]]（2026-11-01）

- [[報告_MorganStanley_CloudSemis信驊瀾起與CSP資本支出_20261102]]（2026-11-02）
- [[報告_MorganStanley_美國CSP3Q26財報與台灣硬體供應鏈_20261102]]（2026-11-02）

- [[活動_富世達6805_法說彙整_20261103]]（2026-11-03）
- [[活動_是方6561_國泰CallMemo_20261103]]（2026-11-03）

- [[報告_富邦_ArmARM財報CallMemo_20261105]]（2026-11-05）

- [[報告_中信_欣興3037_20261106]]（2026-11-06）

- [[報告_BofA_緯穎6669_20261107]]（2026-11-07）
- [[報告_MorganStanley_世芯3661_20261108]]（2026-11-08）
- [[報告_MorganStanley_緯穎6669_20261108]]（2026-11-08）
- [[報告_中信_世芯3661_20261109]]（2026-11-09）
- [[報告_中信_勤誠8210_20261109]]（2026-11-09）

- [[報告_Daiwa_金像電2368_20261110]]（2026-11-10）
- [[報告_GoldmanSachs_金像電2368_20261110]]（2026-11-10）
- [[報告_凱基_臻鼎4958_20261110]]（2026-11-10）

- [[報告_BofA_金像電2368_20261110]]（2026-11-10）
- [[報告_Daiwa_緯穎6669_20261111]]（2026-11-11）
- [[報告_凱基_金像電2368_20261111]]（2026-11-11）

- [[memo_Notion_AceCamp_AI購物Agent轉化與評論_70569149_20261112]]（2026-11-12）
- [[memo_Notion_AceCamp_AWS製造服務與封裝配額_70558045_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]（原日期未標）
- [[memo_Notion_AceCamp_TPU成本折舊與現金流_70560967_20260417]]（2026-04-17）

- [[報告_國金證券_海外AI雲廠商融資現況_20261111]]（2026-11-11）

- [[報告_中信_雙鴻3324_20261119]]（2026-11-19）
- [[活動_博弘6997_法說彙整_20261118]]（2026-11-18）
- [[活動_雙鴻3324_法說彙整_20261118]]（2026-11-18）

- [[報告_兆豐_VistraVST_20261118]]（2026-11-18）

- [[報告_中信_AnthropicIPO評析_20261120]]（2026-11-20）

- [[報告_元大_雙鴻3324_20261119]]（2026-11-19）
- [[報告_台新_雙鴻3324_20261119]]（2026-11-19）
- [[報告_富邦_2027全球電力產業展望_20261119]]（2026-11-19）

- [[報告_中信_廣達2382_20261125]]（2026-11-25）
- [[活動_宏碁資訊6811_元大CallMemo_20261124]]（2026-11-24）

- [[報告_Citi_台光電2383_20261125]]（2026-11-25）

- [[活動_良維6290_國泰CallMemo_20261127]]（2026-11-27）

- [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]]（2026-11-27）

- [[報告_WilliamBlair_Anthropic首次覆蓋_20261119]]（2026-11-19）

- [[活動_OktaOKTA_國泰CallMemo_20261202]]（2026-12-02）

- [[報告_永豐投顧_2027電子產業投資展望_20261201]]（2026-12-01）

- [[報告_MorganStanley_世芯3661_20261202]]（2026-12-02）
- [[報告_中信_CredoCRDO_20261202]]（2026-12-02）

- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）

- [[活動_力成6239_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_奇鋐3017_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_貿聯3665_國泰CallMemo_20261203]]（2026-12-03）

- [[活動_創意3443_法說會重點_20261207]]（2026-12-07）

- [[報告_Citi_信邦3023_20261209]]（2026-12-09）

- [[報告_MorganStanley_AI供應鏈_20261208]]（2026-12-08）

- [[報告_玉山_信邦3023_20261217]]（2026-12-17）

## 相關頁面

- [[6290_良維（櫃）]] — 良維：AI 資料中心大電流電源線，看好 AWS AI 成長（2026-11-27）
- [[分析_Agent商業化的工作流資料與成交閉環_20261112]]
- [[分析_TPU自研成本與折舊現金流邊界_20260417]]
- [[分析_緯創緯穎專家紀要_AWS集中度與ODM訂單機制_20261028]]
- [[技術_EBO擴束連接器]] — 3M 認股權證綁定 Amazon 光連接採購（EBO）
- [[INTC.US(intel)]]
- [[2345_智邦（市）]]
- [[3661_世芯-KY（市）]]
- [[6669_緯穎（市）]]
- [[2480_敦陽科（市）]]
- [[ARM.US(arm)]]

- [[分析_2026-08記憶體_AI需求與液冷ASIC更新]]
- [[時程_2026記憶體與AI催化劑]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[供應鏈_AI光互聯]]
- [[索爾思光電（未）]]
- [[分析_索爾思光電800G與1.6T出貨追蹤]]

### 2026-09-22 Amazon Bedrock 生態更新

- 報告轉述 Kimi K3 接入 Amazon Bedrock；對 Amazon 的短期財務貢獻有限，但增加第三方模型供給與平台黏著度的可能性。
- Bedrock 若持續採用更多開放權重模型，可能提高 Token、推論、儲存、資料庫與 Agent 服務用量；這是平台商業模式推論，不是已確認收入。
- 統一投顧估 FY26／FY27 本業 EPS US$7.67／9.94、目標價 US$379，屬券商 estimate／valuation。
- [[6561_是方（櫃）]]
- [[6811_宏碁資訊（市）]]（透過宏碁智雲補強 AWS）
- [[3023_信邦（市）]] — AWS 工廠自動化專案客戶（Citi 2026-12-09）
