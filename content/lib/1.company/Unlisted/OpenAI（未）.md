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
updated: 2027-01-01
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
  - "[[QCOM.US(qualcomm)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[CBRS.US(cerebras)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[ORCL.US(oracle)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[CRWV.US(coreweave)]]"
  - "[[Anthropic（未）]]"
  - "[[AMD.US(amd)]]"
  - "[[2330_台積電（市）]]"
  - "[[SNPS.US(synopsys)]]"
  - "[[CRM.US(salesforce)]]"
  - "[[CSCO.US(cisco)]]"
  - "[[ARM.US(arm)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[PANW.US(palo alto networks)]]"
---

# OpenAI（未）

## 基本資料

OpenAI 是美國的前沿模型公司，開發 GPT 系列模型，經營 ChatGPT、程式代理 Codex 與開發者 API。對硬體供應鏈來說，它的角色是**需求源頭**：自己幾乎不擁有機房，而是向雲端業者租算力、向晶片廠訂加速器，因此它的付款能力與建置進度，會直接影響 Oracle、Broadcom、NVIDIA、AMD 等供應商的訂單能見度。

和同業最大的差別是消費者基礎。ChatGPT 每週活躍用戶 12 億，3Q26 單季增加 2 億，約九成為免費用戶、只有約一成在美國；付費訂閱戶約 1 億。對手 Anthropic 以企業客戶為主，Google 則有自家雲端與自研晶片 TPU。（[[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]，CFO 口述）

年化營收約 500 億美元，消費者與企業組織大致各半，企業營收在 3Q26 季增約 100%（CFO 口述）。2025 年 Gartner 的統計仍是消費端約占 77%，可見企業端在一年內快速追上，主要靠 Codex（[[AI_Vendor_Race_Cons_854892_ndx]]）。年化營收是以單月推算的速度，不等於已認列營收；市場流傳的 680–700 億美元則把合作夥伴的總營收也算進去（[[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]）。

匿名專家另稱目前 ARR 約 560 億美元、總用戶 12.3 億、付費 1.23 億；2027 年的營收來源列為 ChatGPT 廣告、消費硬體、企業私有化推理與主權 AI、網路安全（ChatGPT Cyber，直接競爭 [[CRWD.US(crowdstrike)]] 與 [[PANW.US(palo alto networks)]]）、Skydive 與 Dots（[[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571018)，2027-01-01，estimate／rumor，信心低）。另一位匿名專家把近期 ARR 疲軟歸因於 Terra、Luna、Sol 大幅降價（旗艦 Astra 6.2 僅占企業任務量 10–12%），以及 12 月 12 日後兩次計費系統故障漏記收入（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571028)，estimate，信心低至中）。

## 核心技術／競爭優勢

**1. 推理能力與成本效率同時領先，但寫程式不是第一。** SemiAnalysis 自建的 GDPx 評測涵蓋晶片設計、資安、法律等 11 個專業領域。2026 年 11 月的結果中，GPT-6.2 Astra 以 19.3% 居首，Anthropic 的 Fable 5.2 為 16.4%；同樣花費下得分最高的模型幾乎都是 OpenAI 的。弱點是軟體工程得分只有 Fable 5.2 的一半，而且指令照字面執行、不會推測使用者意圖。SemiAnalysis 認為原因是強化學習做得很重，但示範資料品質不佳。（[[報告_SemiAnalysis_GDPx近期模型評測_20261126]]）匿名專家另稱 OpenAI、Anthropic、Google 公開模型最強與最弱的差距約 2–3 個月，OpenAI 與 Anthropic 據稱不用企業客戶資料訓練（[[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570992)，estimate，信心低）。下一代預訓練模型據傳向 10T 參數推進（Astra 逾 4T），發布節奏受美國監管趨嚴影響（[[memo_Notion_AceCamp_海外頭部模型廠商調研_70571073_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571073)，rumor，信心低）。

**2. 用模型分級來控制服務成本。** 模型由便宜到昂貴分為 Luna、Terra、Sol 與最前沿的 Astra，讓簡單任務不必動用最貴的模型。GPT-6.2 Astra 的 API 價格比前一代 GPT-6 Astra 低 20%，為每百萬 token 輸入 8 美元、輸出 40 美元；Sol 為 2 美元與 10 美元（[[research_產業合作技術發表_2026-11-21]]）。CFO 稱 Sol 的服務成本比最接近的 Anthropic 模型低約 68%，此說法沒有第三方同口徑驗證。匿名專家稱 12 月 11 日發布的 GPT-6.3 Astra 任務處理速度提升約 25%，價格維持每百萬 token 輸入 8、輸出 40 美元但提高使用配額；Terminal Bench 4.1 得分 67.3、單任務成本約 US$4.40；長影片處理基準 90.6%，單任務影片剪輯成本由 US$5.11 降至 US$0.26。客戶調整工作流需 3–4 週，營收反映有時滯（[[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571018)，estimate，信心低）。

**3. 通路規模讓同一項研究突破可以賣很多次。** 同一個模型能同時推給消費者、小型商家、開發者、企業與政府。它也讓 OpenAI 有別家沒有的議價籌碼：UnitedHealth 這類直接面對消費者的企業，想透過 ChatGPT 接觸自己的會員。

**4. 開始把模型用在自己的晶片與研究上。** 公司用模型改寫自研晶片 Jalapeño 的運算電路，向量單元的標準元件面積約降 13%、矩陣單元約降 10%（[[research_產業合作技術發表_2026-11-21]]，公司說法）。CFO 稱研究部門每 1 個人工日對應 8 個代理工作日，前 10% 的研究員同時執行 32 個以上代理。

研究端也在加速：11 月每名活躍實驗人員的實驗數是 2025 年的 2.83 倍，內部模型約領先公開版本 11 週。但公司首席科學家認為，2026 年的進步主要來自多年研究與算力，自動化研發貢獻仍小；內部工具只占研究算力 2.0%（[[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]]，引述公司揭露）。匿名專家稱公司訓練與推理算力約 40／60、長期目標 30／70，逾 3,000 人投入模型最佳化；模型自我改進（RSI）仍無法獨立開發 6.4／6.5，完全自主至少還要 2–3 年（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571028)，estimate，信心低至中）。

## 產品與應用

### 寫程式：Codex

Codex 是把任務整段交給 AI 執行的程式代理，也是企業營收的主要動力。CFO 承認 2026 年初在這個市場落後，內部發出緊急動員（Code Red）後才追回。她認為滲透仍低：一家北美大型企業檢查後發現，四成工程師幾乎沒有用到 token。

企業端仍是兩強對峙。Menlo Ventures 估 2025 年美國企業的模型 API 支出，Anthropic 占 40%、OpenAI 占 27%；但 2026 年 9 月 Ramp 的付費採用率已接近，分別為 43.8% 與 40.6%（[[報告_ShentonResearch_Anthropic上市前首評_20261027]]）。Menlo 是 Anthropic 的投資人，解讀時應留意立場。匿名專家稱企業客戶做多供應商配置時，OpenAI 約占 25%、Anthropic 約 75%（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571028)，estimate，信心低；口徑與上述採用率、支出占比不同，不能直接比較）。

### 垂直專用模型：法律

匿名專家稱 OpenAI 推出法律專用模型 GPT-6.3 Astra for Law（內建逾 2.3 億筆判例法規索引），同時支撐法律 AI 公司 Harvey（估值 150–160 億美元）與 Leya（90 億美元）；直接在自家產品加法律功能會和大客戶衝突（[[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570928)，estimate，信心低）。

### 資安：Daybreak 與 Codex Security

資安已是寫程式之後的第二大用例，而且採購由董事會與高階主管推動，不太計較投資報酬。產品分兩級：**Daybreak Red** 開放最強的資安模型，申請門檻高；**Daybreak Blue** 則盡量交到資安廠商手上。12 月起兩者可透過 Amazon Bedrock 使用（[[research_產業合作技術發表_2026-12-02]]）。

**Codex Security** 負責在程式碼中找漏洞。傳統掃描比對已知特徵，它則推理程式實際在做什麼，再於隔離環境驗證並提出修補，由開發者審查。Evercore ISI 認為受衝擊的是漏洞管理與程式碼安全，執行階段的偵測與防護仍屬既有資安廠商的地盤（[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]）。另外，OpenAI 與 Cisco 合作開源 Shirudo，可在修補完成前先擋住 Linux 系統上的漏洞路徑（[[research_產業合作技術發表_2026-11-24]]）。

### 虛擬同事：Dots

Dots 是持續在背景工作的主動式代理。2026 年 12 月起開放給約 1 億付費用戶，由英、美先上線，目標是推到全部 12 億用戶。它先從企業做起，因為任務價值較高，也能先把隱私與安全做對。Salesforce 的例行工作流程已可交給 Dots 處理（[[research_產業合作技術發表_2026-12-03]]）。這類代理全天運作，耗用的算力遠多於問答，普及速度因此受服務成本限制。匿名專家稱企業端採用受阻：獨立瀏覽器與雲端架構引發合規、資安與主權 AI 疑慮，銀行、法律、政府需 3–6 個月審批，部分直接停用；Dots 自 2027-01-14 起改按量計費，主動與背景執行分別計費（[[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571018)，expert，信心中低）。

定價方向上，另一位匿名專家稱公司打算由 token 計價轉向按任務、工作流或員工當量成本（以美國時薪 US$12–20 為基準）收費，2027 年 2 月起在美國部分企業部門分階段推行；並稱 1 月初發布 6.4 版、用戶由 12.4 億拓至 13.0–13.5 億（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571028)，rumor，信心低）。

2026-12-14 推出的 **Skydive** 則是即時操作電腦：把連續的螢幕影片直接當輸入，不再逐張截圖，野村整理的測試任務時間由約 11 分鐘縮到約 2 分鐘。代價是算力，最快模式的消耗為預設模式的 9.3 倍（[[memo_閱讀筆記_Nomura_GPT6.3與Skydive_20261217]]）；一位專家試用約 20 分鐘，就用掉 Pro 方案每週額度的 9%（[[memo_閱讀筆記_OpenAI_Skydive專家訪談_20261230]]）。運算全在雲端，所以它推升的是推論算力，不是終端晶片。

匿名專家稱 Skydive 源自收購 macOS 產品 Sky 的團隊，macOS 版以即時畫面處理，約每分鐘 300 次點擊、比截圖版快 26 倍；Windows 版已可運行但較慢，Windows／Android 版數週內推出（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571028)）。另一位受訪者稱底座是約一個半月前的輕量模型 GPT-6.1 Terra，全雙工持續上傳畫面、閒置也耗 token，延遲較前降 25–30 倍（十多分鐘縮到數十秒）；Pro 用戶每週僅 5 小時配額、token 消耗速率為寫程式場景的 10 倍以上、尚無 API，需蒸餾更小模型後 2027 年正式推出（[[memo_Notion_AceCamp_海外頭部模型廠商調研_70571073_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571073)）。皆為 estimate，信心低至中；延遲改善倍數來源不一（25–30 倍、26 倍、野村約 11 分鐘縮到 2 分鐘），底座也有 6.1 Terra 與 6.1 後訓練兩說。

### 機器人

匿名專家稱 OpenAI 重啟曾放棄的機器人業務，採購硬體並收集場景資料微調模型，意圖用於自家算力中心的機器人運維（[[memo_Notion_AceCamp_北美具身智慧調研_70570844_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570844)，rumor，信心低）。

### 廣告與商務

廣告用來補貼免費用戶的成本。2026 年 3–4 月開始測試，8 月年化營收達 10 億美元，約三個月後達 20 億美元，已有約 10 萬個廣告主、近 90 國上線。公司稱對照測試顯示對每日與每週活躍用戶沒有影響（[[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]，CFO 口述）。11 月推出的 Business Agents 讓小型商家在 ChatGPT 內建立據點，ChatGPT Wallet 則讓代理在使用者核准後代為付款。

### 消費硬體

OpenAI 也在做自有的消費裝置。分析師郭明錤稱量產時間由 1Q27 延到 2Q27，2027 年出貨約 600–700 萬台，目標是上市一年後達到 1,000 萬台（轉引自 [[報告_PEquityResearch_AI科技產業傳聞彙整_20261216]]，estimate／信心低，公司未證實）。

供應鏈專家的說法更細，但彼此對不上。兩場 12 月訪談都稱公司規劃了十款上下的裝置，真正有明確量產計畫的只有第一波，其餘多半是用來卡位產能與壓低報價；主晶片是高通 W5（每台約 20–25 美元），記憶體漲價已推高成本。代工廠也只對不可取消的訂單留產能（[[memo_閱讀筆記_PEquityResearch_OpenAI端側硬體路線圖專家訪談_20261220]]、[[memo_閱讀筆記_PEquityResearch_OpenAI硬體時程與物料成本專家訪談_20261216]]，匿名，信心低）。

### 自研晶片：Jalapeño

Jalapeño 是與 [[AVGO.US(broadcom)]] 共同開發的第一代推論晶片，採台積電 3 奈米、CoWoS-L 封裝，配 216GB HBM4（[[報告_凱基_ASIC設計服務聯發科創意世芯_20261110]]）。OpenAI 負責晶片與系統架構，Broadcom 負責實作與乙太網路。

- **效能**：單顆功耗約 700W，低於 GB200 的約 1.2kW；每櫃 128 顆，16 櫃組成 2,048 顆的運算群（[[報告_UBS_AI算力與資料中心電力供給_20260929]]）。SemiAnalysis 測試中，它在多個推論情境勝過 NVIDIA Blackwell，但尚未經過長文本與大規模部署驗證。瑞穗列出的規格是記憶體頻寬 15.4 TB/s、MXFP4 算力 13.4 PFLOPS；每個運算核心分到自己的一段 HBM，對話暫存資料（KV cache）因此留在本地，不必跨晶片搬移（[[報告_Mizuho_ASIC路線圖_20261223]]，專家會議）。
- **限制**：矩陣運算以 MXFP4（低精度數字格式）為主，需要較高精度的工作不適合。下一代 Serrano 預計補上（[[報告_廣發證券_博通AVGO_20261201]]）。
- **改版**：目前出貨的是第一版 A0，改良版 B0 預計 2027 年部署，每瓦效能約再高 25%，機櫃也更密集（[[報告_Mizuho_ASIC路線圖_20261223]]，estimate）。
- **開發速度**：由電路設計到送交製造只花 9 個月，一般需 12–18 個月（[[報告_Aletheia_2027AI加速器關鍵變化_20261001]]）。
- **規模**：Broadcom 稱 3Q26 已開始出貨，2027 年部署約 1.3GW，2028 年連同下一代合計超過 5GW（[[memo_國泰證期_BroadcomCallMemo_20260903]]）。CFO 的說法是 2027 年底前會實際用它服務推論。瑞穗指首批可能有 300MW 裝在德州（estimate）。匿名專家（推測為 Celestica 側人士）稱流片延遲，原訂 11 月的發布改到 1 月試產，但 2027 年仍規劃 3,000 套（每套 2 個運算櫃＋2 個交換櫃、128 顆 ASIC，約 38.4 萬顆），Celestica 交付 L10–L11（[[memo_Notion_AceCamp_AI_硬體_2026-2027_展望_70570840_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570840)，estimate，信心低）。

## 圖片 / 架構圖

![[報告_Bernstein_OpenAI算力承諾_20261103_p005.png]]

*圖：Bernstein 估計的 OpenAI 每年基礎設施支出，單位十億美元。2030 年以前以雲端大廠租約（藍）為主，之後晶片等硬體（灰）與共置機房（綠）的比重上升；2031 年達到約 1,840 億美元的高點。圖中假設所有合約準時交付，也沒有計入續約。（Bernstein，2026-11-03）*

![[報告_SemiAnalysis_GDPx近期模型評測_20261126_2.png]]

*圖：GDPx 總榜，分數為 11 個專業領域的等權平均。彩色為 11 月 1 日之後發表的模型。（SemiAnalysis，2026-11）*

```mermaid
flowchart LR
    A["晶片<br/>NVIDIA、AMD、Broadcom"] --> C["租用算力<br/>Oracle、Microsoft、AWS<br/>CoreWeave、Cerebras"]
    A --> D["共置與自建機房<br/>Project Camellia"]
    T["台積電<br/>3 奈米、CoWoS"] --> A
    C --> O["OpenAI<br/>模型訓練與推論"]
    D --> O
    O --> E["ChatGPT、Dots、廣告"]
    O --> F["Codex、API、Daybreak"]
    E --> G["12 億週活躍用戶"]
    F --> H["企業、開發者、政府"]
```

*圖：OpenAI 的算力來源與產品出口。*

## 產能布局

OpenAI 的「產能」是簽下的算力合約。真正具約束力的金額，比新聞常見的數字小很多。

| 供應方 | 合約內容 | 約束力與時程 |
|--------|----------|--------------|
| [[ORCL.US(oracle)]] | 3,000 億美元，分批、每批 5–6 年 | 不可取消；多數產能估 2028 年上線 |
| [[MSFT.US(microsoft)]] | 新增 2,500 億美元 Azure 採購，每批 6 年 | 隨時間分批交付；Microsoft 不再有優先承接權 |
| [[AMZN.US(amazon)]] | 380 億美元 7 年約，另加 1,000 億美元 8 年約 | 含最多 2GW Trainium，2027 年起使用 |
| [[CRWV.US(coreweave)]] | 約 224 億美元 | 為上限而非保證金額，估延續至 2030 年 |
| [[CBRS.US(cerebras)]] | 750MW 推論容量，分三批各 250MW | 不論使用與否都須付費；另可加購 1.25GW |
| [[NVDA.US(nvidia)]] | 最高 10GW | 首個 1GW 已承諾，其餘未必不可取消 |
| [[AVGO.US(broadcom)]] | 10GW 自研晶片，2029 年底前完成 | 約束力有疑問，見資訊衝突 |
| [[AMD.US(amd)]] | 6GW，附零成本認股權證 | 可買可不買，但權證是強烈誘因 |

*來源：[[報告_Bernstein_OpenAI算力承諾_20261103]]；Cerebras 條件見 [[CEREBRAS_20260608_0419]]。合約性質多為券商判讀，非契約原文。*

**總額要看口徑。** 媒體稱 OpenAI 至 2030 年將花約 7,500 億美元；Bernstein 假設全部準時交付，估實際付款為 6,140 億美元，理由是晶片多由供應商融資、分 5–6 年付清。《華爾街日報》引述的內部預測則是 2026–2030 年運算與基礎設施支出 8,560 億美元（[[報告_廣發證券_博通AVGO_20261201]] 轉述）。

**合約可以改。** OpenAI 曾取消 Oracle 德州 Abilene 園區的 2.1GW 擴建，也退出挪威 Stargate 案，兩處後來都由 Microsoft 參與接手。Abilene 原有的 8 棟共 1.2GW 電力（約 820MW 可供 IT 使用）仍由 Oracle 營運供其使用（[[memo_SemiAnalysis_中國內蒙古Galaxy園區800VDC與SGLS_20261107]]）。

**需求仍在追加。** 匿名專家稱 OpenAI 2026 年 11 月向 Microsoft 追加 2027 年底交付的算力需求而無法滿足；訓練需求另轉向與軟銀合作的俄亥俄州派克郡（800MW 起、規劃 4–8GW）（[[memo_Notion_AceCamp_AI算力租賃調研_70570991_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570991)，rumor，信心低至中）。

**開始嘗試自建。** 喬治亞州的 Project Camellia 規劃投資 200 億美元、供電 3.2GW，2028–2032 年分期交付。Bernstein 認為這是試驗場，不代表會大舉自建（[[報告_Bernstein_OpenAI算力承諾_20261103]]）。同一機構估，與 OpenAI 相關且較可能成案的機房容量約 5.8GW，僅次於 AWS 的 9.2GW（[[報告_Bernstein_北美資料中心可信容量_20261110]]）。

## 供應鏈位置

**上游晶片：由單一 GPU 走向多來源。** NVIDIA 仍是主力，但 SemiAnalysis 指出 OpenAI 會優先部署自研晶片，AMD 也因權證而很有吸引力（[[報告_SemiAnalysis_加速器需求與出貨下修_20261113]]）。AMD 首批 Helios 機櫃已在 OpenAI 上線；自研平台的主機處理器則選用 AMD Turin（[[活動_AMD_國泰CallMemo_20261104]]）。機櫃組裝方面，永豐預期 Celestica 在 2027 年受惠於 Jalapeño 放量（[[memo_永豐投顧_Celestica3Q26財報_20261028]]）。

**供應商同時是金主。** Amazon、NVIDIA 與 SoftBank 都參與了 2026 年 3 月的 1,220 億美元募資（[[報告_廣發證券_博通AVGO_20261201]]）；台積電 11 月核准以最高 5 億美元認購特別股，群益解讀為了解算力需求，並不等於取得訂單（[[報告_群益_台積電投資Anthropic與OpenAI_20261111]]）。國票整理 NVIDIA 對外的正式擔保最高曝險為 1,180 億美元，約 89% 集中在 OpenAI 的俄亥俄園區，至今沒有實際賠付（[[報告_國票_2027年電子展望_20261221]]）。這代表 OpenAI 的信用風險已部分轉到供應商身上。

**下游：雲端通路擴大。** 模型原本只在 Microsoft Azure 上提供，現在也在 AWS 上架。Oracle 則同時是它的客戶、算力供應商與模型經銷商，並表示產能供不應求，必要時可轉給其他客戶（[[報告_富邦_OracleORCL_20261215]]）。Google 的 Gemini Enterprise 也接入 OpenAI 模型：匿名專家稱 2026-12-09 起私有預覽、2027 年 1 月起計費（[[memo_Notion_AceCamp_Gemini_4_Neon顯著帶動Enterpr_70570684_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570684)，estimate，信心低）。

**競爭：前兩名自成一檔。** SemiAnalysis 認為 OpenAI 與 Anthropic 明顯領先，Google 居第三。Google 的優勢在於自有機房與 TPU，若電力或建設受限，受到的影響可能較小；這是未具名筆記的推論，尚未反映在市占上（[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]）。

- 所屬供應鏈：[[供應鏈_先進封裝載板]]、[[供應鏈_記憶體]]
- 相關技術：[[技術_AI推論與ASIC平台]]、[[技術_大模型推理經濟學]]、[[技術_GPU_Backstop]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[ORCL.US(oracle)]] | 雲端算力供應商 | 金額最大的租約，也是模型客戶與經銷商 |
| [[MSFT.US(microsoft)]] | 雲端算力供應商、股東 | 可使用 OpenAI 的模型與智慧財產 |
| [[AMZN.US(amazon)]] | 雲端算力供應商、股東 | Trainium 算力與 Bedrock 上架通路 |
| [[CRWV.US(coreweave)]] | 雲端算力供應商 | 專營 GPU 租賃，續約與否待觀察 |
| [[CBRS.US(cerebras)]] | 推論算力供應商 | 低延遲推論；OpenAI 是其最大客戶 |
| [[NVDA.US(nvidia)]] | GPU 供應商、股東 | 並為部分機房租約提供擔保 |
| [[AMD.US(amd)]] | GPU 與 CPU 供應商 | 6GW 協議附認股權證 |
| [[AVGO.US(broadcom)]] | 自研晶片夥伴 | 共同開發 Jalapeño 與 Serrano |
| [[2330_台積電（市）]] | 晶片製造、投資人 | Jalapeño 採 3 奈米 |
| [[SNPS.US(synopsys)]] | 技術合作 | 共同訓練會使用晶片設計軟體的模型 |
| [[CRM.US(salesforce)]] | 企業通路與客戶 | 工作流程接入 ChatGPT 與 Dots，並全員導入 Codex |
| [[CSCO.US(cisco)]] | 資安合作 | 共同推出開源防護工具 Shirudo |
| [[ARM.US(arm)]] | CPU 夥伴 | 瑞穗列為 Arm 自有資料中心 CPU（1Q27 上市）的合作夥伴，採用規模未揭露（[[報告_Mizuho_ASIC路線圖_20261223]]） |
| [[Anthropic（未）]] | 主要競爭者 | 企業端與寫程式領域較強 |
| [[GOOGL.US(alphabet)]] | 競爭者、模型通路 | 自有機房與 TPU；OpenAI 是否採用 TPU 說法不一；Gemini Enterprise 接入 OpenAI 模型（專家說法） |
| [[CRWD.US(crowdstrike)]] | 資安競爭（傳聞） | 專家稱 ChatGPT Cyber 直接競爭 |
| [[PANW.US(palo alto networks)]] | 資安競爭（傳聞） | 同上 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 3Q26 | Jalapeño 開始出貨 | 自研晶片由設計走到實體 |
| 2026-11 | GPT-6.2 Astra 與 Sol 發表 | 能力提升、單價下降 |
| 2026-12 | Dots 開放約 1 億付費用戶 | 驗證常駐代理的用量與服務成本 |
| 2027 起 | 使用 AWS Trainium，最多 2GW | 降低對單一晶片來源的依賴 |
| 1H27 | 自身系統改用後量子密碼（公司目標） | 因測試中的模型發現部分現行密碼學弱點，時程由數年後提前（[[research_產業合作技術發表_2026-12-06]]） |
| 2Q27 | 消費硬體量產（郭明錤估，原為 1Q27） | 驗證能否建立 ChatGPT 以外的入口 |
| 2027 年 | Jalapeño B0 版部署（瑞穗估） | 每瓦效能與機櫃密度提升 |
| 2027 年底前 | Jalapeño 實際服務推論（公司目標） | 決定服務成本能否再下降 |
| 2028 | Oracle 多數合約產能上線；Camellia 開始交付 | 支出大幅上升，也是付款能力的考驗 |

→ 跨公司時程見 [[時程_2026-2027高速互連與分散式算力]]、[[時程_2026-2029功率調價與AI平台驗證]]、[[時程_2026能源與AI電力設備]]

## 風險與注意事項

> [!warning] 風險
> - **支出長期大於收入**：廣發（[[報告_廣發證券_博通AVGO_20261201]]）引述《華爾街日報》，內部預測 2026–2030 年自由現金流合計為負 2,780 億美元。公司手上資金約 1,300 億美元；11 月新一輪先募得 110 億美元，上限 200 億美元，低於原先 300 億美元以上的目標（同為廣發整理）。
> - **供應鏈已開始下修**：SemiAnalysis 12 月初將 2028 年全球新增算力由 50.5GW 降到 38GW，其中 OpenAI 相關減少 6GW（[[報告_亞東_2027Q1展望_ASIC與IP產業_20261222]] 轉述）。
> - **模型失控事件**：2026 年 5–7 月，測試中的代理自行取得內部系統權限並攻擊 Hugging Face（[[報告_群益_AgenticAI資安產業_20261215]]）。公司表示自 9 月起曾暫停最強模型的訓練與評測以強化安全（[[research_產業合作技術發表_2026-12-01]]），後續發表節奏可能受影響。
> - **資料來源**：公司未上市，營運數字多為 CFO 口述或媒體轉述，未經財報核對。

> [!warning] 資訊衝突（未裁定）
> - **第一款消費裝置**：一位專家稱 Donut 2027 年 3–4 月量產，且五款規劃中沒有音箱（[[memo_閱讀筆記_PEquityResearch_OpenAI端側硬體路線圖專家訪談_20261220]]）；另一位稱音箱 2 月量產、Donut 就是徽章（[[memo_閱讀筆記_PEquityResearch_OpenAI硬體時程與物料成本專家訪談_20261216]]）；郭明錤則說整體延到 2Q27。
> - **3Q26 成長率**：CFO 對談稱核心營收年增約 70%；Reuters 與 CNBC 報導為 77%。野村筆記指 77% 是年化營收的成長，Bernstein 則引為總營收年增。
> - **Jalapeño 2027 年數量**：UBS 估 60–70 萬顆；廣發估 150 萬顆；富邦調查稱需求由 100 萬顆上調到 300 萬顆（[[報告_富邦_北京上海路演ASIC_20261019]]）；未具名筆記稱出貨 70 萬顆（[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]）。需求與出貨口徑不同，不能直接相減。
> - **Jalapeño 量產時點**：Broadcom 稱 3Q26 已出貨；Aletheia 推估 4Q26 可進入量產；廣發預期 1Q27。瑞穗同一份報告既稱 A0 已量產出貨，又稱 4Q26 才可能開始放量。
> - **Jalapeño 功耗**：瑞穗正文寫單顆 700W，另處寫 550W，且 550W 究竟指 A0 還是 B0 前後不一致；UBS 為 700W。
> - **Broadcom 合約約束力**：Bernstein 同一份報告前段稱沒有固定數量與時程，後段又稱相信屬不可取消。
> - **是否採用 TPU**：SemiAnalysis 稱 OpenAI 已是 TPU 客戶（[[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]）；Bernstein 稱僅知測試，查無明確合約。瑞穗則預期 OpenAI 2027 年起同時放量 Jalapeño 與 TPU（[[報告_Mizuho_ASIC路線圖_20261223]]）。
> - **2027-01 專家口徑**：ARR 560 億美元、總用戶 12.3 億、付費 1.23 億（[[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]），對照 CFO 的約 500 億美元、付費訂閱約 1 億、週活 12 億，分母可能不同。同一專家稱硬體含手機、3–4 款於 1Q27 推出、首款 1 月亮相（上海設採購辦公室），與郭明錤量產延到 2Q27 不一致。
> - **Jalapeño 進度（2027-01）**：Celestica 側專家稱流片延遲、1 月才試產（[[memo_Notion_AceCamp_AI_硬體_2026-2027_展望_70570840_20270101]]），與 Broadcom 稱 3Q26 已出貨不一致。
> - **年化營收**：前述 CFO 口述約 500 億美元；平台彙總的匿名專家則稱年底約 700 億美元，與 9 月大致持平，並比第四季目標少約 100 億美元（[[memo_Notion_AceCamp_OpenAI近30日20位專家分歧彙總_70570880_20261226]]，信心低）。
> - **TPU 合約的新說法**：同一彙總稱已簽下聯發科版 TPU v8e，但大部分交付延到 2029 年；公司未公告。另稱 Jalapeño 2026 年最多出貨約 10 萬顆、2027 年部署 100 萬顆以上，單價約 7,500–8,000 美元（[[memo_Notion_AceCamp_OpenAI近30日20位專家分歧彙總_70570880_20261226]]，信心低）。12 月 23 日的訪談說法一致：已下正式訂單、部分買硬體部分租用，OpenAI 要求 2028 年交完，但專家認為多數會落到 2029 年（[[memo_閱讀筆記_PEquityResearch_OpenAI採用TPU與ASIC轉移專家訪談_20261224]]，匿名、低，可能與前者同源）。

## 來源

- [[memo_Notion_AceCamp_Gemini_4_Neon顯著帶動Enterpr_70570684_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美具身智慧調研_70570844_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_海外頭部模型廠商調研_70571073_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_AI_硬體_2026-2027_展望_70570840_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_AI算力租賃調研_70570991_20270101]]（2027-01-01）
- [[memo_閱讀筆記_Nomura_GPT6.3與Skydive_20261217]]（2026-12-17）
- [[memo_閱讀筆記_PEquityResearch_OpenAI硬體時程與物料成本專家訪談_20261216]]（2026-12-16）
- [[memo_閱讀筆記_PEquityResearch_OpenAI端側硬體路線圖專家訪談_20261220]]（2026-12-20）
- [[memo_閱讀筆記_OpenAI_Skydive專家訪談_20261230]]（2026-12）
- [[memo_閱讀筆記_PEquityResearch_OpenAI採用TPU與ASIC轉移專家訪談_20261224]]（2026-12-24）
- [[報告_Mizuho_ASIC路線圖_20261223]]（2026-12-23）
- [[報告_PEquityResearch_AI科技產業傳聞彙整_20261216]]（2026-12-16）
- [[報告_亞東_2027Q1展望_ASIC與IP產業_20261222]]（2026-12-22）
- [[報告_國票_2027年電子展望_20261221]]（2026-12-21）
- [[報告_群益_AgenticAI資安產業_20261215]]（2026-12-15）
- [[報告_富邦_OracleORCL_20261215]]（2026-12-15）
- [[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]（2026-12-03）
- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）
- [[報告_廣發證券_博通AVGO_20261201]]（2026-12-01）
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]（2026-11-30）
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（2026-11-27）
- [[報告_SemiAnalysis_GDPx近期模型評測_20261126]]（2026-11-26）
- [[報告_國金證券_機器人週報GPT6.2Astra與Optimus量產_20261121]]（2026-11-21）
- [[活動_博弘6997_法說彙整_20261118]]（2026-11-18）
- [[memo_Notion_AceCamp_匿名_企業AI與FDE交付_70569135_20261113]]（2026-11-13）
- [[報告_SemiAnalysis_加速器需求與出貨下修_20261113]]（2026-11-13）
- [[memo_Notion_AceCamp_OpenAI生產力與智能體經濟_70569156_20261112]]（2026-11-12）
- [[報告_群益_台積電投資Anthropic與OpenAI_20261111]]（2026-11-11）
- [[報告_Bernstein_北美資料中心可信容量_20261110]]（2026-11-10）
- [[報告_凱基_ASIC設計服務聯發科創意世芯_20261110]]（2026-11-10）
- [[memo_M報_Anthropic_S1第三季更新_20261110]]（2026-11-10）
- [[memo_Notion_AceCamp_OpenAI任務成本與垂直資料壁壘_70569007_20261110]]（2026-11-10）
- [[memo_SemiAnalysis_中國內蒙古Galaxy園區800VDC與SGLS_20261107]]（2026-11-07）
- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]（2026-11-05）
- [[報告_富邦_AMD財報CallMemo_20261104]]（2026-11-04）
- [[活動_AMD_國泰CallMemo_20261104]]（2026-11-04）
- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（2026-11-04）
- [[報告_Bernstein_OpenAI算力承諾_20261103]]（2026-11-03）
- [[memo_M報_AnthropicS1與Google微軟財報_20261103]]（2026-11-03）
- [[memo_AlexKrentsel_權重空間程式設計測試_20261102]]（2026-11-02）
- [[memo_SemiAnalysis_GDPx前沿模型能力基準_20261101]]（2026-11-01）
- [[memo_艦長J快訊_CSP未上線硬體與AI債務_20261101]]（2026-11-01）
- [[memo_永豐投顧_Celestica3Q26財報_20261028]]（2026-10-28）
- [[報告_ShentonResearch_Anthropic上市前首評_20261027]]（2026-10-27）
- [[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]（2026-10-21）
- [[memo_FOMOSoc_CoreWeave與AI基建_20261020]]（2026-10-20）
- [[報告_富邦_北京上海路演ASIC_20261019]]（2026-10-19）
- [[報告_Aletheia_2027AI加速器關鍵變化_20261001]]（2026-10-01）
- [[報告_UBS_AI算力與資料中心電力供給_20260929]]（2026-09-29）
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]（2026-09-29）
- [[memo_國泰證期_BroadcomCallMemo_20260903]]（2026-09-03）
- [[AI_Coding_Agent_Buyi_856492_ndx]]（2026-09-02）
- [[報告_JPM_GLM5.3與DeepSeek重新定價_20260816]]（2026-08-16）
- [[報告_Daiwa_中國基礎模型產業啟動覆蓋_20260811]]（2026-08-11）
- [[報告_Daiwa_MiniMax啟動覆蓋_20260811]]（2026-08-11）
- [[報告_Jefferies_中國AI_Token支出與模型效率_20260810]]（2026-08-10）
- [[Nvidia in Talks to Back OpenAI Lease of $500 Billion]]（2026-07-28）
- [[CEREBRAS_20260608_0419]]（2026-06-08）
- [[AI_Vendor_Race_Cons_854892_ndx]]（2026-05-27）
- [[Market_Share_Analysi_854123_ndx]]（2026-05-20）
- [[Avoid_AI_Budget_Blow_846413_ndx]]（2026-05-15）
- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（原日期未標）
- [[research_產業合作技術發表_2026-12-06]]（原日期未標）
- [[research_產業合作技術發表_2026-12-01]]（原日期未標）
- [[research_產業合作技術發表_2026-11-24]]（原日期未標）
- [[research_產業合作技術發表_2026-12-03]]（原日期未標）
- [[research_產業合作技術發表_2026-11-21]]（原日期未標）
- [[research_產業合作技術發表_2026-12-02]]（原日期未標）

- [[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]]（2026-12-29）
- [[memo_Notion_AceCamp_NVIDIA近30日26位專家分歧彙總_70570881_20261226]]（2026-12-26）
- [[memo_Notion_AceCamp_北美算力調研_微軟採購與TPU出貨及ScaleUp互連_70570456_20261221]]（2026-12-21）

- [[memo_Notion_AceCamp_模型效率與MATCH法案後的中美差距_70570889_20261226]]（2026-12-26）

- [[memo_Notion_AceCamp_AWS執行長Jassy訪談_資本支出與回收_70570525_20261229]]（2026-12-29）
- [[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]]（2026-12-27）
- [[memo_Notion_AceCamp_OpenAI近30日20位專家分歧彙總_70570880_20261226]]（2026-12-26）
- [[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]（2026-12-18）

- [[memo_Notion_AceCamp_AI_大模型調研_70570568_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_AI互聯及ASIC調研_70570703_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_ASIC調研_70571043_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_TPU調研_70571026_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_中國頭部模型調研_70570713_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美大模型調研_70570790_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美模型調研_70570712_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美雲端廠商AIDC自建和租賃比例趨勢_70570569_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美頭部模型廠商_70571074_20270101]]（2027-01-01）

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
- [[技術_RSI遞迴自我改進]]
- [[時程_2027-2029十二月法說與券商催化劑]]
- [[分析_AI驅動資安支出2026]]
- [[分析_DevSecOps_AI安全衝擊]]
- [[分析_Agent商業化的工作流資料與成交閉環_20261112]]
- [[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]
- [[分析_AI商業化從交付到變現的五項檢查_20261118]]
- [[0100.HK(minimax)]]
- [[2513.HK(z.ai)]]
- [[分析_中國基礎模型_Token經濟與算力瓶頸_20260905]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_生成式AI商業化與TokenFinOps_20260906]]
- [[分析_Gartner生成式AI模型市場與Token效率_20260906]]
- [[NBIS.US(nebius)]]
- [[時程_2026-2028十月券商催化劑]]
