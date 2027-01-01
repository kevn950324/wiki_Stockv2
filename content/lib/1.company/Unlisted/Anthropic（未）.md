---
title: "Anthropic（未）"
ticker: "ANT"
market: US
exchange: NASDAQ
sector: AI模型 / AI Lab
tags:
  - 公司/Anthropic
  - 產業/AI模型
  - 環節/AI推理
  - 環節/AI訓練
  - 環節/API服務
maturity: public
updated: 2027-01-01
aliases:
  - ANT
  - Anthropic
  - Claude
  - Anthropic PBC
  - Claude Fable 5.2
  - Claude Mythos 5.2
  - Claude Cowork
  - Cyber Verification Program
  - Anthropic Direct
  - Lake Mariner
related_companies:
  - "[[AMZN.US(amazon)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[AMD.US(amd)]]"
  - "[[META.US(meta)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[MU.US(micron)]]"
  - "[[2330_台積電（市）]]"
  - "[[OpenAI（未）]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[NET.US(cloudflare)]]"
  - "[[SPCX.US(spacex)]]"
---

# Anthropic（未）

## 基本資料

Anthropic 是美國的前沿 AI 模型公司，2021 年由 Dario Amodei、Daniela Amodei 等七位共同創辦人成立，產品是 Claude 模型系列與建立在上面的應用。它在 AI 供應鏈裡有兩個身分：對企業客戶是**模型供應商**，對晶片與雲端業者則是**最大的算力買家之一**。公司已於 2026-11-19 在 Nasdaq 掛牌（代號 ANT），本頁沿用舊檔名。

它和 OpenAI 最大的差別在客群。OpenAI 由消費者訂閱起家，2026 年企業營收占比才剛過半；Anthropic 從一開始就以企業為主（[[報告_中信_AnthropicIPO評析_20261120]]）。2026 年前九個月營收 332 億美元，79% 是用量計費（依 token 數收費，token 是模型處理文字的計量單位），21% 是訂閱；美國占 71%（[[報告_富邦_AnthropicIPO事件分析_20261116]]）。

客戶分散，但用量集中在程式開發。年付超過 10 萬美元的客戶逾 11,900 家，較 2025 年底的約 1,500 家大增；沒有單一客戶超過營收 10%，前五大合計約 25%。有使用 Claude Code（自動寫程式的代理工具）的企業，花費約是其他企業的 20 倍（[[memo_大叔美股筆記_AnthropicS1七大重點_20261027]]，整理自招股書）。

公司是德拉瓦州公共利益公司，控制權與經濟權益分離：創辦人持有 50.1% 的一般表決權，獨立的長期利益信託（Long-Term Benefit Trust）可選派過半數董事（[[報告_SEC_Anthropic_424B4最終招股書_20261119]]）。

## 核心技術／競爭優勢

**1. 程式開發能力領先，而且這個領域最願意付錢。** SemiAnalysis 自建的 GDPx 評測中，最高階模型 Fable 5.2 的軟體工程得分 24.4%，第二名 GPT-6.2 Sol 是 15.6%；晶片設計與量化交易也居首。總分則以 16.4% 排第二，落後 OpenAI 的 GPT-6.2 Astra（19.3%）。代價是貴：Fable 5.2 每項任務約 88 美元，是 Astra 的 1.9 倍（[[報告_SemiAnalysis_GDPx近期模型評測_20261126]]）。

**2. 同一套模型能在四種晶片上訓練與推論。** 四種是 AWS Trainium、Google TPU、NVIDIA GPU 與 AMD GPU。每種晶片都要自己的軟體堆疊，建置昂貴又費時，多數公司不願投入。做成之後，不同供應商、不同地點的晶片可視為同一個資源池，哪裡便宜、哪裡有貨就用哪裡。管理層稱 2026 年首次導入 AMD GPU 時，由 Claude 自行移植底層程式，三天完成，過去需數十名工程師做數個月（[[memo_Anthropic_IPO路演中文逐字稿與PM摘要_日期待確認]]，公司說法）。

**3. 用「算力乘數」把同樣的晶片變成更多產出。** 算力乘數指模型架構、訓練資料、小模型蒸餾與推論排程等改進；四倍的乘數代表原本 100 單位算力的工作只需 25 單位。結果反映在每 1 美元算力支出對應的營收：由 3Q25 的 0.68 美元升到 2Q26 的 2.08 美元，3Q26 因訓練加碼回落到 1.72 美元（富邦依招股書計算）。這項改善也混有定價與產品組合的影響，公司沒有拆分。

**4. 模型本身加快下一代模型的開發。** 公司揭露 2026 年 9 月內部程式碼逾九成由 Claude 撰寫，活躍工程師人均合併程式碼行數是 2024 年平均的 45 倍以上（中信整理）。Morgan Stanley 據此認為公司正接近「模型改進模型」的階段；這是論點，尚無法獨立驗證。

與 OpenAI 相比，它把 AI 用得更深。11 月下旬，研究員每日使用 AI 代理的牌價金額中位數為 23,000 美元，OpenAI 為 1,365 美元。兩者口徑不同：Anthropic 計入背景執行的代理，OpenAI 只算人機互動。評估機構 METR 主觀估計，Claude 在 10 月額外提速的約 80% 來自 AI 輔助研發（[[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]]，作者整理／中）。

**5. 領先期很短，必須不斷換代。** 3Q26 超過八成營收來自推出不到六個月的模型。這表示舊模型幾乎沒有長尾，也表示錯過一代的代價很高（[[報告_EvercoreISI_Anthropic首次覆蓋投資人回饋_20261211]]）。

## 產品與應用

### 模型：依能力與成本分層

| 系列 | 定位 | 典型用途 |
|------|------|----------|
| Mythos／Fable | 最高階 | 長時間自主任務、複雜程式開發、專業研究 |
| Opus | 高階推理 | 企業代理、程式開發、知識工作 |
| Sonnet | 效能與成本平衡 | 一般企業應用 |
| Haiku | 低成本、低延遲 | 高頻率、較簡單的工作 |

*來源：[[報告_富邦_AnthropicIPO事件分析_20261116]]。*

Mythos 與 Fable 是同一個底層模型的兩種發布方式。2026-11-09 發表的 5.2 版中，Fable 5.2 加上資安與生物領域的防護後開放所有用戶，Mythos 5.2 只給通過審核的機構。Fable 5.2 每百萬 token 輸入 8 美元、輸出 40 美元（[[research_產業合作技術發表_2026-11-10_2]]）。國金證券引述，它用中檔努力等級就能超過前代 Fable 5.1 的最高分，單任務成本約三成（[[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]）。

單位價格持續往下是產業常態。公司稱 Opus 5.5 使客戶每項任務成本降約 40%；3Q26 的降價與合約折扣抵銷了約 6 億美元營收成長（[[memo_M報_Anthropic_S1第三季更新_20261110]]）。成長要靠用量增加快過降價。

### 平台與應用：從 API 往工作流程延伸

- **Claude Platform**：API、代理開發套件（Agent SDK）與 MCP（讓模型連接企業資料與工具的協定）。客戶在上面開發自己的產品。
- **Claude Code**：最重要的企業入口。典型路徑是工程師先用，再擴散到知識工作與核心系統。
- **Claude Cowork**：把同樣的代理架構用在一般知識工作，可讀檔案、操作軟體。管理層稱上線後同期採用程度高於早期的 Claude Code，但付費轉換尚未揭露。
- **垂直方案**：金融、醫療、生命科學、法律與政府。

### 定價、產業別與遷移成本（匿名專家口徑）

- **收費**：token 費率之外另收代理執行時間費（每工作階段小時 0.08 美元）與網搜費（每千次 10 美元）；隨新模型每 2–4 個月調價，不逐一跟降，2Q／3Q26 降價影響營收約 6 億美元（estimate，信心中低；[[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570928)）。另一位受訪者稱公司有意提價，但受 Google 降價與中國開源模型壓制而無法上調（信心低；[[memo_Notion_AceCamp_Gemini與雲端業務調研_70571032_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571032)）。
- **產業排序**：軟體工程、金融、醫療生科、法律、資安、電商、公部門與零售。受訪者提到的大客戶關係含 Deloitte（逾 47 萬員工）、Cognizant（35 萬）、Accenture（3 萬人專組）、Salesforce、BMS、樂天與全球大型金融機構。法律領域不訓專用模型，靠通用模型加 Claude for Legal 插件與 MCP，弱點是缺集中治理與自有判例索引（同上 70570928）。
- **遷移成本**：純 API 約一小時、提示密集流程 1–2 週、RAG／agent 約 6–7 週、Claude Code 深度環境數月；淨流向是 OpenAI 客戶流向 Anthropic（同上 70570928）。
- **亞太**：布建東京、班加羅爾、首爾、雪梨、新加坡五個樞紐（同上 70570928）。
- **經 Google 通路**：Claude 在 Gemini Enterprise 的用量較上月約 3.2 倍、營收增約 26.5%（折扣與快取降價），Opus 5.5 呼叫量排第三（匿名專家，信心低；[[memo_Notion_AceCamp_Gemini_4_Neon顯著帶動Enterpr_70570684_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570684)）。

### 資安：下一個被看好的用途，也是最敏感的能力

模型找漏洞的能力大幅提升後，公司選擇先給防守方。Project Glasswing 於 2026 年 4 月啟動，讓審核過的機構用 Mythos 找出並修補漏洞，成員由約 50 家擴大到約 200 家；12 家創始夥伴中的資安公司包括 CrowdStrike 與 Palo Alto Networks（[[Cybersec 260608 Truist_The age of Mythos & Daybreak]]）。

商業貢獻仍小。廣發香港估，資安可占 Anthropic 與 OpenAI 2027 年合計營收的 6–8%（[[報告_GFHK_資安產業_20261208]]，estimate）。Evercore ISI 指出，不少資安用量會經雲端平台購買而計入 API，帳面上看不出來。

模型也開始影響密碼學。2026-11-30 公司發表四篇格密碼論文，核心結果由未公開的 Claude 模型找出。由 21 位密碼學家組成的評估小組判定不威脅現行後量子加密標準，並建議不要延後遷移；「RSA-2048 已被破解」屬誤傳（[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]）。

## 圖片 / 架構圖

![[報告_MorganStanley_Anthropic首次覆蓋_20261214_p32.png]]

*圖：主要算力合約的金額與期間。Google、Amazon、Microsoft 是 7–10 年的長約；SpaceXAI 只到 2029 年，且 2027 年初後可提前 90 天解約，用來補短期缺口。圖中未列 Broadcom 的 TPU 設備租賃。（Morgan Stanley，2026-12-14）*

![[報告_MorganStanley_Anthropic首次覆蓋_20261214_p05.png]]

*圖：年底可用算力估計。藍柱是雲端與 GPU 租賃業者提供的容量，金柱是自行租機房、租晶片的 Anthropic Direct，後者 2027 年起才明顯放大。綠線為算力與基礎設施費用。（Morgan Stanley，2026-12-14，estimate）*

```mermaid
flowchart LR
    T["台積電<br/>先進製程"] --> C["TPU／Trainium<br/>NVIDIA GPU／AMD GPU"]
    M["HBM<br/>SK 海力士、三星、美光"] --> C
    C --> H["雲端長約<br/>Google、AWS、Azure"]
    C --> N["GPU 租賃<br/>SpaceXAI、Nscale、Lambda"]
    C --> D["Anthropic Direct<br/>Broadcom TPU 租賃＋專用機房"]
    H --> A["Anthropic<br/>訓練與推論"]
    N --> A
    D --> A
    A --> E["直接銷售"]
    A --> K["雲端市集"]
    E --> U["企業與個人用戶"]
    K --> U
```

*圖：Anthropic 的算力來源與銷售通路。三大雲端業者同時出現在上游與下游。*

## 產能布局

**算力就是這家公司的產能，而且缺口決定成長速度。** 公司通常要提前 12–18 個月預訂。截至招股書更新，已簽的算力採購與租賃承諾合計 9,009 億美元：中信拆成三段：12 個月內付 707 億、之後到 2030 年底再付 4,516 億、2031–2045 年付約 3,786 億（[[報告_中信_AnthropicIPO評析_20261120]]）。

| 供應商 | 晶片／服務 | 承諾金額（億美元） | 期間 | 能否退出 |
|--------|------------|--------------------|------|----------|
| Broadcom | TPU 設備租賃 | 約 1,612 | 五年期，至 2031 年 | 不可取消 |
| Google Cloud | 雲端算力，以 TPU 為主 | 至少 1,213 | 2026/4–2033/7 | 不可取消 |
| SpaceXAI | NVIDIA GPU | 最高 1,205 | 2026/5–2029 年 | 2027 年初後 90 天通知可解約 |
| Amazon | AWS，以 Trainium 為主 | 至少 1,100 | 2026/5–2036/4 | 不可取消 |
| Microsoft | Azure，NVIDIA GPU | 472–492 | 2026/11–2033/6 | 不可取消 |
| Nscale | NVIDIA GPU | 最高 446 | 2026/8–2033 年 | 依交付付款 |
| Lambda | NVIDIA GPU | 約 413 | 2026/5–2034 年 | 其中 349 億可終止 |
| Google（額外 TPU） | TPU | 1,250–1,500 | 2028–2031 年交付 | 未定額，未計入合計 |
| AMD | Helios 機櫃 | 逾 200 | 2027 年起 | 附條件，未計入合計 |

*來源：[[報告_富邦_AnthropicIPO事件分析_20261116]]、[[報告_中信_AnthropicIPO評析_20261120]]，整理自招股書；晶片類別參考 [[報告_國票_2027年電子展望_20261221]]。*

以合約金額計，國票估 TPU 約占 42%、NVIDIA GPU 38%、Trainium 16%、AMD 3%。這是合約金額的分布，不等於已上線的算力。

**長期方向是 Anthropic Direct。** 做法是把機房與晶片分開租：先以營運租賃鎖定已供電的機房，等機房上線才開始支付晶片租金。這樣可以早早卡住電力與場地，又不必太早為折舊快的晶片付錢。首個案場是與 TeraWulf、Fluidstack 合作的紐約 Lake Mariner，3Q26 以 TPU 上線。Morgan Stanley 估 Direct 占算力支出由 2027 年約兩成升到 2031 年近一半（[[報告_MorganStanley_Anthropic首次覆蓋_20261214]]）。J.P. Morgan 估這樣比雲端長約便宜約 20%，2031 年占一半容量（[[memo_閱讀筆記_JPM_Anthropic首次覆蓋_20261214]]）；高盛估既有約 9,000 億美元承諾中約一半屬於這種模式（[[memo_閱讀筆記_GoldmanSachs_Anthropic首次覆蓋_20261214]]，estimate）。

**多數算力用在研發，不是服務客戶。** 3Q26 算力費用由前一季的 55.6 億美元跳升到 98.6 億美元，其中約 74 億美元用於訓練與內部使用（M 報推算）。Morgan Stanley 估未來仍有 75–80% 的算力用於研究與訓練。所以總算力建設不能直接當成付費推論需求。

**匿名口徑的補充。** 受訪者估 2027 年訓練端仍占 70–80% 算力，大量用於資料清洗、影片切片與對齊，Opus 占收入份額較高（信心低；[[memo_Notion_AceCamp_北美頭部模型廠商_70571074_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571074)），與招股書顯示的研發導向方向一致。另一位疑似 Nscale 人士稱 Anthropic 簽有 Nscale 美國 Monarch（460MW）容量，並承接 Microsoft 退出的德州容量，該項目受 Nscale 資金缺口影響；原文對綁定哪一州站點敘述不一致（rumor，信心低至中；[[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570839)）。資料端，受訪者稱 Anthropic 約比 Google 早 2–3 個月開始自動掃描日誌、用模型修訓練資料，個人用戶資料保留做法較 OpenAI 激進、企業資料不用於訓練（rumor，信心低；[[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570992)）。

## 供應鏈位置

**上游：晶片由少數廠商供應，自研 ASIC 還在早期。** 前沿晶片都由台積電代工，HBM（高頻寬記憶體）來自 SK 海力士、三星與美光。Broadcom 供應 TPU 機櫃並提供最高 420 億美元融資。廣發證券預期 Anthropic 會成為 Broadcom 最大的客製加速器客戶（[[報告_廣發證券_博通AVGO_20261201]]，estimate）。富邦的產業調查另稱雙方已啟動首顆自有 ASIC，2027 年中設計定案、2H28 量產（[[報告_富邦_北京上海路演ASIC_20261019]]，未經公司證實）。AMD 的首批 Helios 機櫃已在 Anthropic 上線（[[活動_AMD_國泰CallMemo_20261104]]）。

**短期 GPU 租賃正被較便宜的長約取代。** SpaceXAI 補上了 2026 年的缺口，全部交付後每月費用約 31 億美元。市場傳出 Anthropic 不再續租其中 5 萬顆 H200（上上代 GPU），SpaceX 改以每小時約 5 美元另尋客戶（[[報告_兆豐_GPU租賃價格與NeoCloud融資_20261126]]，傳聞）。AceCamp 的評論認為這是汰換舊卡與高價供應商，不是縮減總預算（[[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]]，作者觀點）。價差很大：花旗估 SpaceX 短期產能每 GW 每年約 400 億美元，合作雲約 110–140 億，自租機房約 90 億（[[memo_閱讀筆記_Citi_Anthropic首次覆蓋_20261222]]，estimate）。

**CPU 也是需求的一部分。** Akamai 於 2026-09-24 公告擴大合作，提供分散式 CPU 運算；受訪專家稱內容以推論周邊的 CPU 工作為主（[[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]]）。

**下游：近半營收經雲端市集賣出。** 2026 年前九個月，AWS、Google Cloud 與 Azure 市集占營收 44%，AWS 是最大通路。好處是企業可用既有雲端帳戶採購；壞處是這三家同時是算力供應商、股東與模型競爭者，Anthropic 的議價空間有限（[[memo_FOMOSoc_AnthropicS1四大重點_20261031]]）。

**競爭：企業市場集中到兩家。** Menlo Ventures 2026 年 11 月的調查顯示，Anthropic 與 OpenAI 合計占北美企業模型 API 支出 86%，前一年為 67%（富邦引用；Menlo 是 Anthropic 股東）。在採用家數上兩者接近：2026 年 9 月有 43.8% 的 Ramp 美國企業客戶付費使用 Anthropic，OpenAI 為 40.6%，但 OpenAI 當月增幅較大（[[報告_ShentonResearch_Anthropic上市前首評_20261027]]）。Google 居第三；開源模型則從分類、摘要等簡單任務往上侵蝕。美銀 12 月問卷中，56% 企業把 Anthropic 列為主要供應商，但 110 家受訪者全是 Claude 用戶，不能當市占率；較有參考性的是切換門檻不高，只有 45% 認為換供應商有困難（[[memo_閱讀筆記_BofA_前沿AI企業問卷_20261214]]）。

**大客戶也可能變成對手。** 市場報導稱 Meta 鼓勵員工由 Claude Code 改用自家工具（[[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]，轉述）。另一方面，SemiAnalysis 7 月曾稱 Meta 正洽談取得 Claude 私有實例（[[meta-compute-neocloud]]，獨家說法，之後未見證實）。

- 所屬供應鏈：[[供應鏈_記憶體]]、[[供應鏈_AI伺服器PCB]]、[[供應鏈_AI光互聯]]（皆為算力採購帶動的上游）
- 相關技術：[[技術_AI推論與ASIC平台]]、[[技術_大模型推理經濟學]]、[[技術_後量子密碼PQC]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[AMZN.US(amazon)]] | 算力供應、通路、股東 | Trainium 長約至 2036 年；AWS 市集是最大銷售通路 |
| [[GOOGL.US(alphabet)]] | 算力供應、通路、股東、競爭 | TPU 與 Google Cloud；自有 Gemini 模型 |
| [[MSFT.US(microsoft)]] | 算力供應、通路、股東 | Azure 長約自 2026 年 11 月起；專家稱是 Maia 300 晶片的潛在客戶 |
| [[AVGO.US(broadcom)]] | 晶片供應、融資、股東 | TPU 設備租賃，另傳合作自有 ASIC |
| [[NVDA.US(nvidia)]] | 晶片供應、股東 | GPU 主要經 SpaceXAI、Nscale、Lambda 與 Azure 取得 |
| [[AMD.US(amd)]] | 晶片供應、股東 | 第四種晶片平台，Helios 機櫃 2027 年放量 |
| [[SPCX.US(spacex)]] | 算力供應 | SpaceXAI 提供 NVIDIA GPU，屬短期可解約容量 |
| [[2330_台積電（市）]] | 晶圓代工、股東 | 代工所有前沿晶片；以不超過 5 億美元認購股份 |
| [[MU.US(micron)]] | 記憶體、股東 | HBM 三大來源之一 |
| [[OpenAI（未）]] | 競爭 | 企業 API 市場的主要對手 |
| [[META.US(meta)]] | 客戶、競爭 | 內部使用 Claude，同時推自家模型與程式工具 |
| [[CRWD.US(crowdstrike)]] | 資安夥伴 | Glasswing 創始夥伴；防護功能內建於 Claude Cowork |
| [[PANW.US(palo alto networks)]] | 資安夥伴 | Glasswing 創始夥伴 |
| [[NET.US(cloudflare)]] | 資安夥伴 | 公開參與 Glasswing；共同支持後量子加密標準 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2026-04 | Project Glasswing 啟動 | 首次把最強模型限制給防守方使用 |
| 2026-06 | 政策限制使 Fable 5 與 Mythos 5 一度停用 | 顯示監管可直接中斷產品銷售 |
| 3Q26 | Lake Mariner 以 TPU 上線 | Anthropic Direct 首個案場 |
| 2026-11 | Fable 5.2／Mythos 5.2 發表；Azure 長約開始 | 降價換用量；第三個雲端長約生效 |
| 2027-01～03 | SpaceXAI 合約的不可取消期陸續結束 | 之後可 90 天解約，短期 GPU 租金的觀察點 |
| 2027 年 | AMD Helios 機櫃導入、自建算力放大 | 降低對單一晶片與雲端的依賴 |
| 2027 年中 | 自有 ASIC 設計定案（富邦調查） | 若屬實，2H28 量產 |
| 2028–2031 年 | Google 額外 TPU 交付 | 長期算力轉向 TPU 的關鍵 |

→ 跨公司時程見 [[時程_2027-2029十二月法說與券商催化劑]]、[[時程_2026-2027高速互連與分散式算力]]、[[時程_Notion歷史訪談的2026-2031驗證窗口_20261113]]

## 風險與注意事項

> [!warning] 風險
> - **支出固定、收入變動**：約 4,400 億美元的四大合約不可取消，客戶卻多按用量付費、隨時可減量。需求轉弱會留下閒置算力；反過來，算力延遲交付又得買昂貴的短期容量，3Q26 就花了 50 億美元。
> - **模型領先易位**：評測排名數週內就會變動，2026 年 11 月總分第一已由 Opus 5.5 換成 OpenAI 的模型。
> - **降價與開源競爭**：Google、Meta 與開源模型可用本業資金壓低價格。
> - **違規用量消失**：前九個月約 5–7% 營收來自後來被認定違規的客戶，主要是蒸餾（用 Claude 的輸出訓練別的模型），執法後這部分會減少。花旗估得更高，蒸餾相關用量占 2Q26 營收約 10%、3Q26 約 7%（[[memo_閱讀筆記_Citi_Anthropic首次覆蓋_20261222]]，推估）。
> - **監管與著作權**：高階模型可能被限制發布；著作權訴訟在 15 億美元和解後仍有其他案件風險。

> [!warning] 資訊衝突（未裁定）
> - **算力規模**：2027／2028 年底，Morgan Stanley 估 10.9／23.4 GW，Evercore ISI 估 5.5／10.5 GW。前者包含雲端業者自身容量，口徑可能不同。花旗估 2026／2027／2028 年底總需求 5.2／9.8／16.7 GW，2031 年 39.4 GW，其中約一半還沒簽約（[[memo_閱讀筆記_Citi_Anthropic首次覆蓋_20261222]]，承銷關係方）。J.P. Morgan 的估計低得多，2026 年底約 3 GW、2031 年約 21.4 GW（[[memo_閱讀筆記_JPM_Anthropic首次覆蓋_20261214]]，承銷商）。
> - **Broadcom TPU 出貨**：廣發估 2027 年 5 GW 以上、2028 年 10 GW 以上；國票只提 2027 年起新增約 3.5 GW。
> - **4,516 億美元的意義**：中信寫成 2030 年底前須支付的金額；富邦寫成已簽約但尚未開始、預計 2030 年底前啟用的租賃（約 4,515 億）。
> - **算力承諾總額**：招股書更新後為 9,009 億美元；較早的整理有約 5,870 億（2026 年 6 月底，租賃加最低採購）與約 7,800–8,100 億美元（逐項加總），時點與計入項目不同。
> - **2027 年成長目標**：匿名專家稱內部基準為 2027 年 ARR 成長 4 倍、年底 4,000 億美元（外部預期 2,000–2,500 億美元，2028 年目標未定），並稱 2027 年智能無上限、2029 年末至 2030 年才趨平，瓶頸先在美國電力（2027 年約 80GW 上限）。此目標隱含 2026 年底約 1,000 億美元，高於下方 10 月底約 810–823 億美元的年化追蹤（rumor，信心低；[[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]）。
> - **SpaceXAI 延續期**：Evercore ISI 假設用到 2029 年；AceCamp 作者假設 2028 年起歸零。
> - **營收年化**：第三方追蹤機構 TickerTrends 估 2026 年 10 月底約 823 億美元，國金引招股材料為約 810 億美元（[[memo_TickerTrends_Anthropic營收年化追蹤_截至20261030]]）。

## 來源

- [[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美頭部模型廠商_70571074_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_Gemini_4_Neon顯著帶動Enterpr_70570684_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_Gemini與雲端業務調研_70571032_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_中國頭部模型調研_70570713_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_AI算力租賃調研_70570991_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_AI_大模型調研_70570568_20270101]]（2027-01-01）
- [[memo_閱讀筆記_BofA_前沿AI企業問卷_20261214]]（2026-12-14）
- [[memo_閱讀筆記_GoldmanSachs_Anthropic首次覆蓋_20261214]]（2026-12-14）
- [[memo_閱讀筆記_JPM_Anthropic首次覆蓋_20261214]]（2026-12-14）
- [[memo_閱讀筆記_MorganStanley_AI實驗室算力分配_20261217]]（2026-12-17）
- [[memo_閱讀筆記_Citi_Anthropic首次覆蓋_20261222]]（2026-12-22）
- [[報告_國票_2027年電子展望_20261221]]（2026-12-21）
- [[報告_MorganStanley_Anthropic首次覆蓋_20261214]]（2026-12-14）
- [[報告_EvercoreISI_Anthropic首次覆蓋投資人回饋_20261211]]（2026-12-11）
- [[報告_GFHK_資安產業_20261208]]（2026-12-07）
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]（2026-12-04）
- [[活動_OpenAI_UBS科技大會CFO爐邊對談_20261203]]（2026-12-03）
- [[memo_SEC_Anthropic_IPO公開申報全集與內部人交易_20261203]]（2026-12-03）
- [[報告_元大投顧_2027經濟與市場展望_20261202]]（2026-12-02）
- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）
- [[報告_廣發證券_博通AVGO_20261201]]（2026-12-01）
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]（2026-11-30）
- [[報告_元皓_光聖松川與專家JeffPu晨會_20261127]]（2026-11-27）
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（2026-11-27）
- [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]]（2026-11-27）
- [[報告_兆豐_GPU租賃價格與NeoCloud融資_20261126]]（2026-11-26）
- [[報告_SemiAnalysis_GDPx近期模型評測_20261126]]（2026-11-26）
- [[報告_SEC_Anthropic_8K交割與治理章程_20261125]]（2026-11-25）
- [[報告_國金證券_通訊週報算力管制與AnthropicIPO_20261122]]（2026-11-22）
- [[報告_中信_AnthropicIPO評析_20261120]]（2026-11-20）
- [[報告_SEC_Anthropic_424B4最終招股書_20261119]]（2026-11-19）
- [[報告_WilliamBlair_Anthropic首次覆蓋_20261119]]（2026-11-19）
- [[活動_博弘6997_法說彙整_20261118]]（2026-11-18）
- [[報告_群益_AI不確定性下Anthropic掛牌投資建議_20261118]]（2026-11-18）
- [[報告_SEC_Anthropic_S1MEF追加發行註冊_20261118]]（2026-11-18）
- [[報告_富邦_AnthropicIPO事件分析_20261116]]（2026-11-16）
- [[報告_開源證券_電子週報Anthropic衝刺IPO與黃仁勳卸任_20261115]]（2026-11-15）
- [[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]（2026-11-15）
- [[memo_Notion_AceCamp_匿名_企業AI與FDE交付_70569135_20261113]]（2026-11-13）
- [[memo_元大_Anthropic上市進展FlashCall_20261111]]（2026-11-11）
- [[報告_群益_台積電投資Anthropic與OpenAI_20261111]]（2026-11-11）
- [[memo_M報_Anthropic_S1第三季更新_20261110]]（2026-11-10）
- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]（2026-11-05）
- [[活動_AMD_國泰CallMemo_20261104]]（2026-11-04）
- [[報告_富邦_AMD財報CallMemo_20261104]]（2026-11-04）
- [[memo_FOMOSoc_AMD3Q26財報解剖_20261104]]（2026-11-04）
- [[memo_SemiAnalysis_SpaceX資料中心13GW與BESS_20261103]]（2026-11-03）
- [[memo_M報_AnthropicS1與Google微軟財報_20261103]]（2026-11-03）
- [[memo_AlexKrentsel_權重空間程式設計測試_20261102]]（2026-11-02）
- [[報告_玉山_2027AI趨勢先進封裝玻璃基板光傳輸散熱_20261102]]（2026-11-02）
- [[memo_國泰_GoodMorning_Anthropic上市聯發科鴻海聯電矽光子_20261102]]（2026-11-02）
- [[memo_艦長J快訊_CSP未上線硬體與AI債務_20261101]]（2026-11-01）
- [[memo_SemiAnalysis_GDPx前沿模型能力基準_20261101]]（2026-11-01）
- [[memo_FOMOSoc_AnthropicS1四大重點_20261031]]（2026-10-31）
- [[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]（2026-10-30）
- [[memo_國泰_GoodMorning_CSP財報與光通訊台廠_20261030]]（2026-10-30）
- [[報告_Daiwa_台達電2308_20261029]]（2026-10-29）
- [[memo_FOMOSoc_Google3Q26財報解剖_20261029]]（2026-10-29）
- [[隨手記_2026-10-27_中央社：Anthropic增長勢頭猛年化]]（2026-10-27）
- [[memo_大叔美股筆記_AnthropicS1七大重點_20261027]]（2026-10-27）
- [[報告_ShentonResearch_Anthropic上市前首評_20261027]]（2026-10-27）
- [[memo_大叔美股筆記_野村GlobalMemory_AI營收與記憶體_20261021]]（2026-10-21）
- [[報告_富邦_北京上海路演ASIC_20261019]]（2026-10-19）
- [[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]]（2026-09-30）
- [[AI_Coding_Agent_Buyi_856492_ndx]]（2026-09-02）
- [[報告_JPM_GLM5.3與DeepSeek重新定價_20260816]]（2026-08-16）
- [[報告_Daiwa_MiniMax啟動覆蓋_20260811]]（2026-08-11）
- [[報告_Daiwa_中國基礎模型產業啟動覆蓋_20260811]]（2026-08-11）
- [[報告_Jefferies_中國AI_Token支出與模型效率_20260810]]（2026-08-10）
- [[meta-msl-1yr]]（2026-07-09）
- [[meta-compute-neocloud]]（2026-07-02）
- [[token-budgeting]]（2026-06-30）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[AI_Vendor_Race_Cons_854892_ndx]]（2026-05-27）
- [[Market_Share_Analysi_854123_ndx]]（2026-05-20）
- [[Avoid_AI_Budget_Blow_846413_ndx]]（2026-05-15）
- [[memo_Anthropic_IPO路演中文逐字稿與PM摘要_日期待確認]]（原日期未標）
- [[memo_未署名_Anthropic研發自動化外推_日期待確認]]（原日期未標）
- [[memo_MS_Anthropic_IPO投資人回饋與財務預測_日期待確認]]（原日期未標）
- [[memo_TickerTrends_Anthropic營收年化追蹤_截至20261030]]（原日期未標）
- [[research_產業合作技術發表_2026-11-10_2]]（原日期未標）

- [[memo_Notion_AceCamp_東南亞置換GPU與美國並網下修_70569970_20261204]]（2026-12-04）

- [[memo_Notion_AceCamp_模型效率與MATCH法案後的中美差距_70570889_20261226]]（2026-12-26）

- [[memo_Notion_AceCamp_2027資安預算與AI實驗室競爭_70570562_20261221]]（2026-12-21）
- [[memo_Notion_AceCamp_AWS執行長Jassy訪談_資本支出與回收_70570525_20261229]]（2026-12-29）
- [[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]]（2026-12-27）
- [[memo_Notion_AceCamp_OpenAI近30日20位專家分歧彙總_70570880_20261226]]（2026-12-26）
- [[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]（2026-12-18）

- [[memo_Notion_AceCamp_ASIC調研_70571043_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_TPU調研_70571026_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美大模型調研_70570790_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美大模型調研_70571018_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美模型調研_70570712_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]（2027-01-01）

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
- [[技術_RSI遞迴自我改進]]
- [[Nscale（未）]]
- [[SNOW.US(snowflake)]]
- [[3529_力旺（櫃）]]
- [[2344_華邦電子（市）]]
- [[分析_AI驅動資安支出2026]]
- [[分析_Anthropic_IPO路演算力效率與現金流_20261118]]
- [[分析_AI商業化從交付到變現的五項檢查_20261118]]
- [[時程_2026AI軟體與軍工AIoT催化劑]]
- [[分析_資安十強Agent端防護比較_20261005]]
- [[0100.HK(minimax)]]
- [[2513.HK(z.ai)]]
- [[分析_中國基礎模型_Token經濟與算力瓶頸_20260905]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_生成式AI商業化與TokenFinOps_20260906]]
- [[分析_Gartner生成式AI模型市場與Token效率_20260906]]
- [[技術_RL訓練系統_GRPO]]
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[技術_邊緣AI]]
- [[分析_20260930專家紀要公司辨識與商業化驗證]]
- [[時程_2026-2028十月券商催化劑]]
