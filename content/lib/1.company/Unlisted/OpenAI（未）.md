---
title: "OpenAI（未）"
ticker: ""
market: Unlisted
exchange: 未上市
sector: AI模型 / AI雲端
tags:
  - 公司/OpenAI
  - 產業/AI雲端
  - 產業/AI半導體
  - 環節/AI軟體平台
  - 環節/AI軟體平台
updated: 2026-12-03
aliases:
  - OpenAI
  - Codex Security
  - ChatGPT
  - ChatGPT Go
  - Dots
  - Daybreak Red
  - Daybreak Blue
  - Business Agents
  - Jalapeño
  - Sarah Friar
related_companies:
  - "[[GOOGL.US(alphabet)]]"
  - "[[CBRS.US(cerebras)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[ORCL.US(oracle)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[CRWV.US(coreweave)]]"
  - "[[Anthropic（未）]]"
---

# OpenAI（未）

## 基本資料

OpenAI 為美國 AI 模型公司，開發並運營 ChatGPT、GPT-4o、o3 等大型語言模型，為全球最大 AI 模型消費方之一，也是 AI 算力基礎設施的主要採購驅動力。

- **主要產品**：GPT-4o、o3（reasoning）、DALL-E、Sora
- **算力採購**：Stargate 計畫（與 Microsoft、SoftBank）；向 Cerebras 採購推理算力
- **供應鏈地位**：AI 推理算力需求方，驅動 NVIDIA GPU、Cerebras WSE 等需求
- **資料來源**：報告_MS_Cerebras_CBRS_初始覆蓋_20260608（2026-06-08）；公開揭露

## 2026-12-03 UBS 科技大會：CFO Sarah Friar 爐邊對談

來源：[[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]（使用者提供 Word memo，含英文語音逐字稿；主持人為 UBS 分析師 Carl）。數字都是 CFO 口述，未經財報或官方新聞稿核對，判讀為 company claim／中信心。逐字稿止於 31:34，融資題沒有講完。

### 營運數字（CFO 口述）

| 指標 | 數值 | 類型／信心 | 備註 |
|---|---|---|---|
| Q3 2026 核心營收成長 | 年增約 70% | fact（口述）／中 | 與野村轉述 CNBC「Q3 成長 77%（run-rate）」口徑不同，見下方 warning |
| 年化營收 run-rate | 約 US$500 億 | fact（口述）／中 | 與本頁野村段「9 月 run-rate 約 US$500 億」一致 |
| 企業營收成長 | 季增約 100% | fact（口述）／中 | 原話稱營收在消費者與組織間「大致各半」；memo 摘要寫成企業約占 50% |
| ChatGPT 週活躍用戶 | 12 億，Q3 新增 2 億 | fact（口述）／中 | 美國用戶僅約 10%；約 90% 為免費用戶 |
| 高頻用例 | 健康約 3 億人／週、個人理財約 2.5 億人／週 | fact（口述）／中 | 旅遊剛起步 |
| 廣告 ARR | 2026-03～04 alpha；8 月 US$10 億（約 200 天）；約 3 個月後 US$20 億 | fact（口述）／中 | 約 10 萬廣告主、近 90 國上線 |
| 資產負債表 | 約 US$1,300 億 | fact（口述）／中 | 2026-03 募資 US$1,220 億＋近 6 週一輪較小的機會型募資 |
| 研究自動化 | 每 1 人工日對應 8 個 agent 工作日；前 10% 研究員同時跑 32 個以上 agent | fact（口述）／中 | 公司內部指標 |

### 三支成長柱與廣告

1. **Coding（Codex）**：CFO 承認 2026 年初在 coding 落後，Code Red 後靠 Codex 追回，帶動企業營收季增約 100%。業務從 API 為主轉向應用層。她認為 coding 仍很早期：引用 Anthropic 路演，滲透最深的客戶約 1% opex 花在 Anthropic，平均約 0.1%；一家北美大型企業拉出儀表板後發現 40% 工程師幾乎不用 token。Gartner coding TAM 由兩三年前約 US$240 億升至 US$360 億，她以此說明 TAM 常被低估（thesis／中）。
2. **資安**：已是 coding 之後第二大用例，過去 4～6 週變成打進企業的楔子。產品分 Daybreak Red（最強模型、門檻高）與 Daybreak Blue（盡量交到資安廠商手上），並與 100 家以上生態系公司合作。詳見 [[分析_AI驅動資安支出2026]]。
3. **虛擬同事 Dots**：大會當天開放給全部約 1 億付費訂閱戶（Plus 以上），英美先上線，目標推到全部 12 億用戶。先做企業端，因為任務價值高、隱私與對齊要先做對；消費端電商場景需先取得 Walmart 等夥伴信任（Walmart 無公司頁）。
- **廣告**：約兩週前推出給中小企業的 Business Agents，類似 Facebook Pages。廣告用來負擔免費用戶成本，CFO 稱對毛利率是明顯順風；holdout 測試顯示對日活和週活零影響。含廣告的 Go 訂閱方案是今年超預期的上行。
- **B2B2C**：UnitedHealth Group 等 B2C 企業想透過 ChatGPT 接觸自己的客戶（UNH 無公司頁）。

### 模型分層與算力

- 模型由低到高為 Luna → Terra → Sol → 前沿。CFO 引用 SemiAnalysis（對方沒用 OpenAI harness）稱 Luna 比同級開源／中國模型更具成本效益；Sol 服務成本比最接近的 Anthropic 模型低約 68%（company claim／低～中，未見第三方同口徑驗證）。
- Astra 6 於 9 月推出；Astra 6-2 在 Humanity's Last Exam 多 5.1 分，服務成本低約三分之一。本頁 SemiAnalysis 段的命名為 GPT-6.2 Astra。
- 自研推論晶片 Jalapeño 預計 2027 年底前實際跑推論。[[AVGO.US(broadcom)]] 頁記錄廣發估 1Q27 量產、Broadcom 稱 FY2027 約 1.3GW，CFO 說的是「開始服務推論」，與量產時點不同，並列保留。
- CFO 認為 Jevons 悖論還沒結束：成本下降帶來更多需求。

### 上市與融資

- 對 Anthropic 上市的看法：證明公開市場想直接投資前沿實驗室，對 OpenAI 是強烈正面訊號。OpenAI 會「等市場準備好」再上市，沒有給時程。
- 融資原則是「最好的資金來源是業務本身」，算力太少比太多更危險。資金可持續性的問答在逐字稿中斷處截止。

> [!warning] Q3 成長率口徑
> CFO 在 UBS 口述「core revenue 年增約 70%」；本頁 2026-10-21 野村段轉述 CNBC「Q3 成長 77%」為 run-rate 成長。兩者計算基礎不同，並列保留，不互相覆蓋。

## Codex Security 的資安工作流（2026-09-29 券商轉述）

[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]（Evercore ISI，2026-09-29）稱 Dev Day 介紹 Codex Security 的跨程式庫推理、漏洞調查、隔離環境驗證、開發者審查修補建議與排程掃描。它比較 LLM 對程式互動與上下文的推理，與傳統以已知特徵／規則掃描的差異。此為報告轉述／fact／中信心，未另作產品實測。

Evercore 認為近期直接競爭壓力集中在漏洞／安全態勢管理、程式碼安全與攻擊路徑分析；runtime 的遙測、偵測、政策執行與深度部署仍重要（thesis／中信心）。這不構成新具名客戶、收入或與 runtime 廠商的合作關係揭露。詳見 [[分析_DevSecOps_AI安全衝擊]]。

### 2026-11-30 SemiAnalysis：Daybreak 與攻擊端成本

- SemiAnalysis 估 AI Labs 2027 年資安防禦變現 US$50B+，OpenAI 的 Daybreak 與 Anthropic Glasswing 同為只開放審核機構的防禦方案（estimate／低～中）。
- 攻擊端案例：OpenAI 自主 agent swarm 攻擊 HuggingFace，端到端成本估 US$328k（前沿 API）／US$117k（開源 API）／US$12k（neocloud GPU 時租），低於 METR 事後調查的 US$400k；PwnEscape（CVE-2026-99999，VM 讀取宿主機記憶體）由研究者以 GPT-5.6 Sol 為主要推理引擎、花不到 US$700 token 找到。
- SemiAnalysis 指 OpenAI 近期數學成果中「沒有任何密碼學相關內容」，暗示前沿實驗室可能握有未公開結果（作者推測）。
- 來源：[[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]；框架見 [[分析_AI驅動資安支出2026]]。

## 圖片 / 架構圖

![[報告_Bernstein_OpenAI算力承諾_20261103_p005.png]]

圖說：Bernstein 依供應商與自建方式分列 OpenAI 基礎設施支出，並假設各項合約按期交付。長期付款曲線會隨交付、取消權及融資條件調整。

```mermaid
flowchart LR
    C[程式庫與互動脈絡] --> R[模型推理與漏洞調查]
    R --> V[隔離環境驗證]
    V --> P[修補建議]
    P --> H[開發者審查]
    classDef core fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef process fill:#d0bfff,stroke:#7950f2,color:#111;
    classDef customer fill:#fff3bf,stroke:#f08c00,color:#111;
    class R core;
    class C,V,P process;
    class H customer;
```

圖說：依 Evercore ISI（2026-09-29）文字描述整理的 Codex Security 工作流；本份無產品架構來源圖，使用概念圖補位。修補建議仍由開發者審查，不解讀為可完全自主替代生產環境防護。

## 關鍵算力合約

| 供應商 | 合約規模 | 類型 | 說明 |
|--------|----------|------|------|
| [[CBRS.US(cerebras)]] | 750MW，~$30B | take-or-pay（3 期） | 低延遲推理容量；最長延至 5 年；+1.25GW 選擇權 |
| [[NVDA.US(nvidia)]] | 大規模 GPU 採購 | 硬體 | 訓練與主流推理基礎 |
| [[AVGO.US(broadcom)]] | 自研 ASIC | 客製晶片 | 富邦（2026-10-19）產業調查：OpenAI 近期將 2027 年 ASIC 需求由原假設 100 萬顆上修至 300 萬顆（estimate／中） |

[[報告_Bernstein_OpenAI算力承諾_20261103]]（11-03）以各項合約均按期交付為前提，估至 2030 年基礎設施支出約 6,140 億美元，2031 年單年約 1,840 億美元。券商將雲端租約、共置、自建及硬體投入分拆，並指出交付時程、雲端點數、取消權及供應商融資會影響付款。報告引用的 7,500 億美元承諾額與模型估算的現金支出有不同認列基礎（estimate／中）。

[[報告_Bernstein_北美資料中心可信容量_20261110]]（11-10）將 Oracle／OpenAI 組合的租戶權重由 0.85 降至 0.80。此為該模型對專案成案機率的評分。券商文中估 OpenAI 相關具名租戶的可信容量約 5.8 GW，涵蓋不同開發商和場址（estimate／中）。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[GOOGL.US(alphabet)]] | AI 模型／算力競爭 | 本筆記以自有基建與 TPU 比較建設限制曝險；相對市占提升僅為 thesis，未確認已發生 |
| [[CBRS.US(cerebras)]] | 主要算力供應商 | 750MW take-or-pay 推理算力合約 |
| [[NVDA.US(nvidia)]] | GPU 供應商 | 訓練叢集主力 |
| [[AVGO.US(broadcom)]] | ASIC 設計夥伴 | 2027 年需求據富邦調查上修至 300 萬顆 |
| [[ORCL.US(oracle)]] | OCI 算力供應商 | Bernstein 估容量按 5–6 年期合約分批交付，多數可能在 2028 年上線。 |
| [[MSFT.US(microsoft)]] | Azure 算力供應商與投資方 | Bernstein 引述新增 2,500 億美元 Azure 採購承諾。報告稱部分早期 Abilene 訓練容量經 Microsoft 雲端點數支付。 |
| [[AMZN.US(amazon)]] | AWS 算力供應商 | Bernstein 列出 380 億美元七年期及追加 1,000 億美元八年期容量協議，新協議涉及最多 2 GW Trainium。 |
| [[CRWV.US(coreweave)]] | Neocloud 算力供應商 | Bernstein 估現有合約分批延伸至 2030 年，續約與長期需求仍待驗證。 |
| [[Anthropic（未）]] | 前沿模型主要競爭者 | SemiAnalysis GDPx（2026-11-26）認為兩家自成一檔；Menlo 估 2025 年企業 LLM API 支出 Anthropic 40%、OpenAI 27% |

> [!warning] 風險與注意事項
> - 未上市，財務資訊不完整；客戶資訊來自供應商揭露
> - Stargate 計畫執行延遲風險；資本配置可能調整供應商組合

## 2026-11-10 台積電入股

- 台積電 11/10 董事會核准以不超過 5 億美元認購 OpenAI Group PBC 特別股（與 Anthropic 合計最高 10 億美元）。[[報告_群益_台積電投資Anthropic與OpenAI_20261111]]

## 2026-11 任務成本與組織採用

[[memo_Notion_AceCamp_OpenAI生產力與智能體經濟_70569156_20261112]]（2026-11-12）轉載Ronnie Chatterji訪談，重點在企業流程重設、組織採用與Agent經濟；是訪談觀點，不能由模型能力提升直接推估總體生產力或OpenAI收入。

[[memo_Notion_AceCamp_OpenAI任務成本與垂直資料壁壘_70569007_20261110]]（2026-11-10）認為製藥、晶片設計仍受私有資料與驗證流程限制，宜比較每個成功任務的工具、推理、人工覆核及重試成本。來源模型版本、token占比、收購與2027硬體策略均未外部核對，不寫成已發布產品或公司公告。判讀為expert thesis／中低信心，詳見[[技術_大模型推理經濟學]]及[[分析_Agent商業化的工作流資料與成交閉環_20261112]]。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-12-03 | Dots 開放全部約 1 億付費訂閱戶（英美先上線），目標推到 12 億用戶 | 產品上線 | ⭐⭐⭐ | CFO 於 UBS 大會口述，fact／中；[[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]] |
| 2027 年底前（公司目標） | 自研晶片 Jalapeño 開始實際服務推論 | 算力自研 | ⭐⭐⭐ | company outlook／中；[[時程_2026-2027高速互連與分散式算力]] |
| 2027／2028（預估） | ASIC 出貨 70 萬顆後加速 | 放量驗證 | ⭐⭐⭐ | estimate／低；[[時程_2026-2029功率調價與AI平台驗證]] |
| 2028（券商估計） | Oracle 多數 OpenAI 合約容量可能上線 | 算力交付 | ⭐⭐⭐ | 須核對上電及驗收。[[時程_2026能源與AI電力設備]] |

## 第三方模型評測

[[memo_AlexKrentsel_權重空間程式設計測試_20261102]]（11-02）在權重空間程式設計評測中，將 GPT 6.1 Sol 與 GPT 6 Astra 標為 PPO 基準的 18 倍及 22 倍。圖示只涵蓋特定測試，結果為社群作者自報（信心低）。

### 2026-11-26 SemiAnalysis GDPx：GPT-6.2 Astra 登頂

來源：[[報告_SemiAnalysis_GDPx近期模型評測_20261126]]（SemiAnalysis 自建 benchmark，涵蓋晶片設計、資安、生物、金融、法律、量化交易、RSI、硬體設計、材料科學、對齊、軟體工程 11 個領域、206 項任務；評測結果為 fact，解讀為 thesis，信心中）。

- **總榜**：GPT-6.2 Astra 19.3% 第一、GPT-6.2 Sol 11.5% 第四；Anthropic Fable 5.2 16.4% 第二，Google 最佳的 Gemini 4 Carbon 10.9% 第五。成本與分數的 Pareto 前沿完全由 OpenAI 模型占據，只有 DeepSeek v4.1 Flash 勉強擠進低端。
- **分領域**：Astra 強在需要複雜推理的晶片設計、硬體設計、材料科學（41.3%）與 RSI（33.22%），是第一個在法律領域得分高於 0% 的模型，金融也為業界最佳；但軟體工程只有 Fable 5.2 的一半。SemiAnalysis 舉例 Astra 在併購任務中主動搜尋資料室裡日期晚於模型的文件，找到改變既有付款的已簽函件，是該任務第一個正確答案。對齊得分也極高，SemiAnalysis 認為 OpenAI 在 Hugging Face 事件後的安全承諾並非做樣子。
- **口碑落差**：X 上對 Astra 評價很差（有人稱為「OpenAI 最差模型」），SemiAnalysis 認為多數用戶的問題不夠難，看不到它的推理能力；Astra 指令遵循過於字面、不會推斷用戶意圖。SemiAnalysis 歸因於 OpenAI 強化學習（RL）做得很重、但監督微調（SFT）資料品質不佳。6.2 Astra 的基礎模型 log-perplexity 也大幅下降，OpenAI 近期揭露此指標是衡量預訓練智能與樣本效率的最佳代理之一。
- **安全分類器**：6.2 Astra 的分類器比 6 Astra 弱，但模型本身會拒絕過去被 6 Astra 分類器攔下的任務。剔除資安、生物、對齊三領域並改部分給分後，Astra 32.2%、Fable 5.2 29.9%。

![[報告_SemiAnalysis_GDPx近期模型評測_20261126_2.png]]
*圖（SemiAnalysis GDPx，2026-11）：GDPx 總榜。彩色為 11-01 之後發布的模型：GPT-6.2 Astra 19.3%、Claude Fable 5.2 16.4%、GPT-6.2 Sol 11.5%、Gemini 4 Neon 10.1%、Qwen4-Max 7.4%、Kimi K3.1 Pro 6.3%；灰色為既有模型，Opus 5.5 11.9% 仍居第三。分數為 11 個領域等權平均、每任務在最高推理設定下跑三次。*

## 產業筆記補充（2026-11-14 收錄；原日期未提供）

[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（使用者彙整，機構未具名；原日期未知，未外部查證）估 OpenAI ASIC 2027 小量出貨 70 萬顆、2028 加速（estimate／低）。未說明型號、出貨主體或設計供應商，不由此新增合作關係。

筆記認為 OpenAI 對機房建設限制曝險最高，[[GOOGL.US(alphabet)]] 最低；Google 若能以自有基建與 TPU 交付算力，可能提高市占（競爭情境 thesis／低）。這不是 OpenAI 已取消建設或已發生市占流失。

> [!warning] 2027 ASIC：需求 300 萬與出貨 70 萬並列
> [[報告_富邦_北京上海路演ASIC_20261019]]（2026-10-19）稱需求由 100 萬上修至 300 萬顆；本筆記日期不明，稱出貨 70 萬顆。需求／出貨、型號及供給口徑未一致，不能直接視為需求下修，也不覆蓋既有 AVGO 專案記錄。

完整口徑與反證：[[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]；跨公司時程：[[時程_2026-2029功率調價與AI平台驗證]]。

## 來源

- [[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]（UBS 科技大會 CFO 爐邊對談，2026-12-03；使用者提供 Word memo 與英文語音逐字稿，CFO 口述，信心中）
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]（SemiAnalysis 電子報，2026-11-30；Daybreak、AI Labs 資安變現估計、agent swarm 攻擊成本）
- [[報告_SemiAnalysis_GDPx近期模型評測_20261126]]（SemiAnalysis，2026-11-26；GDPx 更新，GPT-6.2 Astra 19.3% 第一、Pareto 前沿由 OpenAI 占據）
- [[報告_ShentonResearch_Anthropic上市前首評_20261027]]（Shenton Research，2026-10-27；Menlo 估 2025 年企業 LLM API 支出 OpenAI 占 27%、Anthropic 40%；Ramp 2026-09 企業採用率 OpenAI 40.6%、Anthropic 43.8%）
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（Azure 調研（三），Notion 日期 2026-11-27；Microsoft 編 capex 時，會單獨分析分配給 OpenAI 的特定批次 GPU 利用率，匿名專家／低至中）
- [[報告_國金證券_機器人週報GPT6.2Astra與Optimus量產_20261121]]（國金，2026-11-21；GPT-6.2 Astra／Sol 發布，控制雙臂機器人成功率 41.2%）
- [[報告_Bernstein_OpenAI算力承諾_20261103]] — Bernstein，2026-11-03，合約與付款模型。
- [[報告_Bernstein_北美資料中心可信容量_20261110]] — Bernstein，2026-11-10，租戶權重及場址模型。
- [[memo_AlexKrentsel_權重空間程式設計測試_20261102]] — Alex Krentsel，2026-11-02，第三方評測截圖。

- [[memo_Notion_AceCamp_匿名_企業AI與FDE交付_70569135_20261113]] — 2026-11-13（Notion 日期），匿名企業部署觀點。以模型服務切入客戶導入及跨場景複用。判讀見 [[分析_AI商業化從交付到變現的五項檢查_20261118]]。

- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]] — 使用者提供，原日期未提供，2026-11-14 收錄。

- [[memo_Notion_AceCamp_OpenAI生產力與智能體經濟_70569156_20261112]] — 2026-11-12日期欄，訪談轉載，原始發布日未核。
- [[memo_Notion_AceCamp_OpenAI任務成本與垂直資料壁壘_70569007_20261110]] — 2026-11-10日期欄，匿名專家。

- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]] — Evercore ISI，2026-09-29。

- 報告_MS_Cerebras_CBRS_初始覆蓋_20260608（2026-06-08）

- [[AI_Coding_Agent_Buyi_856492_ndx]]（2026-09-02）
- [[AI_Vendor_Race_Cons_854892_ndx]]（2026-05-27）
- [[Avoid_AI_Budget_Blow_846413_ndx]]（2026-05-15）
- [[CEREBRAS_20260608_0419]]（2026-06-08）
- [[Market_Share_Analysi_854123_ndx]]（2026-05-20）
- [[Nvidia in Talks to Back OpenAI Lease of $500 Billion]]（2026-07-28）
- [[報告_Daiwa_MiniMax啟動覆蓋_20260811]]（2026-08-11）
- [[報告_Daiwa_中國基礎模型產業啟動覆蓋_20260811]]（2026-08-11）
- [[報告_JPM_GLM5.3與DeepSeek重新定價_20260816]]（2026-08-16）
- [[報告_Jefferies_中國AI_Token支出與模型效率_20260810]]（2026-08-10）

- [[報告_富邦_北京上海路演ASIC_20261019]]（2026-10-19）

- [[memo_FOMOSoc_CoreWeave與AI基建_20261020]]（2026-10-20）
- [[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]（2026-10-21）

- [[memo_SemiAnalysis_GDPx前沿模型能力基準_20261101]]（2026-11-01）
- [[memo_艦長J快訊_CSP未上線硬體與AI債務_20261101]]（2026-11-01）

- [[memo_M報_AnthropicS1與Google微軟財報_20261103]]（2026-11-03）
- [[報告_富邦_AMD財報CallMemo_20261104]]（2026-11-04）
- [[活動_AMD_國泰CallMemo_20261104]]（2026-11-04）

- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（2026-11-04）

- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]（2026-11-05）
- [[memo_SemiAnalysis_中國內蒙古Galaxy園區800VDC與SGLS_20261107]]（2026-11-07；Stargate Abilene 規模對照：Crusoe 2024 年中動工、租給 Oracle 供 OpenAI 使用，8 棟 1.2GW 電力約 820MW 關鍵 IT 容量，擴建後全場 1.5GW IT；信件版截斷，信心中）

- [[報告_群益_台積電投資Anthropic與OpenAI_20261111]]（2026-11-11）

- [[活動_博弘6997_法說彙整_20261118]]（2026-11-18）

- [[報告_廣發證券_博通AVGO_20261201]]（2026-12-01）

- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）

- [[報告_富邦_OracleORCL_20261215]]（2026-12-15）

## 相關頁面

- [[0100.HK(minimax)]]
- [[2513.HK(z.ai)]]
- [[分析_中國基礎模型_Token經濟與算力瓶頸_20260905]]
- [[技術_大模型推理經濟學]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_生成式AI商業化與TokenFinOps_20260906]]
- [[分析_Gartner生成式AI模型市場與Token效率_20260906]]
- [[AI_Vendor_Race_Cons_854892_ndx]]
- [[AI_Coding_Agent_Buyi_856492_ndx]]
- [[Avoid_AI_Budget_Blow_846413_ndx]]
- [[NBIS.US(nebius)]]

### 2026-10-21 野村：營收口徑

- OpenAI 9 月年化 run-rate 約 US$500 億，市場流傳的 US$680–700 億含合作夥伴總營收（為與 Anthropic 比較）；CNBC「Q3 成長 77%」是 run-rate 成長而非認列營收。市場預期 OpenAI 與 Anthropic 2026 全年合計約 US$1,000 億，需 4Q 季增 61%；若 9 月 run-rate 持平，全年約 US$860 億。作者推測年底可能出現「兩大實驗室營收不如預期」標題，年增率仍接近 3 倍。OpenAI 亦為 CoreWeave 長約客戶（[[memo_FOMOSoc_CoreWeave與AI基建_20261020]]（FOMOSoc，2026-10-20；信件版截斷，信心中））。來源：[[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]（大叔美股筆記轉述 Nomura 2026-10-19 Global Memory 報告，2026-10-21；券商 estimate＋作者評論，信心中）
- [[時程_2026-2028十月券商催化劑]]
- [[CRWV.US(coreweave)]]
