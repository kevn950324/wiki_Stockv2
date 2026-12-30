---
title: "CRWD.US(crowdstrike)"
ticker: "CRWD"
market: US
exchange: NASDAQ
sector: Cybersecurity / EDR / XDR / AI-SOC
tags:
  - 公司/CrowdStrike
  - 產業/資安
  - 環節/SaaS平台
  - 主題/AI驅動資安
updated: 2026-12-30
aliases:
  - CrowdStrike
  - CRWD
  - Fiddler
  - Fiddler AI
  - Falcon Observe
  - Falcon Guardian
related_companies:
  - "[[Anthropic（未）]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[ZS.US(zscaler)]]"
  - "S.US(sentinelone)"
  - "[[DDOG.US(datadog)]]"
  - "[[MA.US(mastercard)]]"
  - "[[OKTA.US(okta)]]"
  - "[[7765_中華資安（市）]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[OpenAI（未）]]"
---

# CRWD.US(crowdstrike)

## 基本資料

CrowdStrike 是以端點安全起家的資安軟體公司，總部在美國德州奧斯汀，執行長 George Kurtz 是創辦人。端點指員工電腦與伺服器；公司在每台裝置裝一個輕量感測程式，把行為資料送上雲端分析，發現攻擊就阻擋。這類產品稱為 EDR（端點偵測與回應），比只比對病毒碼的傳統防毒多了行為判斷與事後追查。

它的生意模式是**一個感測程式、多個付費模組**。客戶裝好 Falcon 平台後，加買雲端、身分、日誌分析或 AI 防護，只需開通授權，不必再部署一次。截至 2026 年 7 月的會計季度，採用六個、七個、八個以上模組的訂閱客戶分別占 51%、35%、26%；營收約 65% 來自美國、35% 來自海外（[[活動_CrowdStrike_FY2027Q2法說_20260826]]，AI 逐字稿）。

和同業最大的差別在切入點。[[PANW.US(palo alto networks)]] 從防火牆往外擴，[[ZS.US(zscaler)]] 從雲端網路檢查點往外擴，CrowdStrike 則從端點往外擴，網路安全是它最明顯的缺口。2026 年 11 月 23 日，公司宣布以約 439 億美元全股票收購 Zscaler，就是要補這一塊（[[research_產業合作技術發表_2026-11-24]]，摘自官方公告）。

公司會計年度約在 1 月底結束，FY27 涵蓋 2026 年 2 月至 2027 年 1 月。下文的 ARR 指年度經常性收入，也就是手上訂閱合約換算成一年的金額。

## 核心技術／競爭優勢

**1. 端點位置本身就是資料來源。** Falcon 部署在數億台裝置上，持續產生行為與攻擊資料。管理層說公司累積約 15 年的威脅資料，並用來訓練自己的模型。AI 模型人人買得到，標註過的真實攻擊資料買不到，這是它認為前沿模型公司難以直接取代它的原因（公司說法）。

**2. 換掉端點產品的代價高，客戶很少離開。** 感測程式要在每台裝置上重新部署，企業不會輕易更換。Evercore 的一家通路夥伴表示，約 100 家企業客戶的樣本中沒有流失（[[Cybersec 260707 Evercore_Cybercheck round 1]]，單一通路說法）；Barclays 訪談的通路也說，即使對手打折，它的端點續約仍然穩固（[[Cybersec 260707 Barclays_Security VaR Call]]）。

**3. 自產資料讓日誌平台便宜又好上手。** SIEM 是把各系統日誌集中分析的平台，傳統上按資料量收費，愈用愈貴。CrowdStrike 的端點資料本來就在平台內，每個客戶都已預先啟用新一代 SIEM，只要付費開通。對自家產生的資料採不同計價，使它能用價格挑戰舊產品。

**4. Falcon Flex 降低加買門檻。** Flex 是一筆可在各模組間挪用的預付額度。客戶由一般訂閱改成 Flex，期末 ARR 平均增加 40% 以上；第一次加購平均發生在八個月後。它也有副作用：每份 Flex 合約綁定單一通路夥伴，其他夥伴想加賣模組時會受限（Evercore）。

**5. 與前沿模型公司站在合作端。** Anthropic 在 2026 年 4 月成立 Project Glasswing，讓少數審核過的組織用 Mythos 模型做防禦。CrowdStrike 與 Palo Alto Networks 都名列 12 家創始成員（[[報告_Truist_MythosAndDaybreak_20260608]]）。計畫後來由約 50 家擴大到約 200 家，因此這是早期優勢，不是獨占資格。

## 產品與應用

### 各產品線規模

| 產品線 | 解決什麼問題 | 規模與動能（FY27 第二季末） |
|--------|--------------|------------------------------|
| 端點安全 | 偵測並阻擋裝置上的攻擊 | 核心業務，成長連續四季加速；管理層稱約一半市場仍用傳統防毒 |
| 雲端安全 | 保護雲端主機與容器的執行過程 | ARR 逾 9.05 億美元，年增逾 29%；11 月底公司宣布突破 10 億美元 |
| 新一代 SIEM | 取代舊日誌平台，作為資安營運中心的底座 | ARR 逾 6.95 億美元，年增約 60% |
| 身分安全 | 控管人、程式與 agent 的權限 | ARR 逾 5.85 億美元，年增 34% |
| 曝險管理 | 找出漏洞並排定修補順序 | 曾揭露 ARR 逾 3 億美元（2025 年中，Wells Fargo 視為舊數字） |
| AIDR | 監看與阻擋 AI 工具及 agent 的風險 | 金額未揭露；ARR 一季內接近三倍 |

*來源：[[活動_CrowdStrike_FY2027Q2法說_20260826]]；曝險管理為 [[Cybersec 260710 WF_Preventive security sees temporary boost]]。各線有交叉銷售，不宜與公司總 ARR 直接相加。雲端安全突破 10 億美元見 [[research_產業合作技術發表_2026-12-01]]。*

公司總 ARR 在 FY27 第三季末為 62.61 億美元，年增 27%，成長連續五季加速；採用 Flex 的帳戶 ARR 為 27.9 億美元，約為一年前的兩倍（[[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]）；同季使用六個、八個以上模組的客戶占比升到 52%、26%（[[報告_兆豐_2027資安產業展望_20261224]]）。加速的背景是企業想導入 AI，卻卡在資安、合規與資料外洩的疑慮。

### AI agent 防護：Falcon Guardian

CrowdStrike 的主張是 agent 在端點上推理、規劃與執行，所以防護也該放在端點。Falcon Guardian 於 2026 年 9 月 1 日發表，沿用既有感測程式，延伸自 2025 年收購的 Pangea。Pangea 只檢查人輸入的提示詞，Guardian 則處理會自己行動的 agent（[[research_CrowdStrike_Agent防護_20261005]]）。

它做四件事：

- **盤點**：在 Windows 與 macOS 找出已核准與私自安裝的 agent，並記錄由誰部署。
- **看見過程**：把提示詞、身分、工具呼叫一路串到系統動作。
- **控制准入**：規定哪些 agent 可以在受管裝置上執行。
- **偵測與回應**：發現攻擊時重建執行鏈，並判斷影響範圍。

集中控管 AI 流量的 AI Gateway，以及 24 小時託管服務，新聞稿用的是「將提供」，發表時尚未上市。

AIDR 是獨立計價的模組，不取代 EDR。客戶取得固定 token 額度，超出再加購，並可從 Flex 扣抵。管理層認為這項業務有機會超過 EDR，理由是未來每人可能對應約 90 個 agent，這是公司願景而非預測數字。

2026 年 11 月 3 日又補上兩塊：

- **原生進入 Claude Cowork**：Guardian 可部署在 [[Anthropic（未）]] Claude Cowork 的執行環境內，支援 Windows 與 Mac，未給正式上市日。
- **收購 Fiddler**：Fiddler 追蹤 agent 的決策、行為漂移、幻覺與 token 用量，併入後名為 Falcon Observe。Guardian 管 agent 是否安全，Observe 管 agent 是否可信。金額未揭露，預計 FY27 第四季完成（[[research_產業合作技術發表_2026-11-10_2]]）。

### 用 AI 做防守：QuiltWorks、Charlotte AI 與 SafeMind

這組產品與 Guardian 相反，是用 AI 協助防守，不是防護 AI 本身。

- **Project QuiltWorks** 是 2026 年 4 月 23 日成立的產業聯盟，處理前沿模型大量找出的漏洞。它用「能否被實際利用」排序，不只看通用嚴重度分數，再由系統整合商協助修補。成員由 Accenture、EY、IBM、Kroll、OpenAI 等擴大到 25 家以上，6 月加入 AWS 與 Atos。8 月時合作中的案源接近 4 億美元；這是潛在合約總值，不是已簽訂單。
- **Falcon IQ** 於 8 月 31 日發表，以 50 個以上 agent 自動化 QuiltWorks 的評估、排序與修補流程，採用 [[NVDA.US(nvidia)]] 的 Nemotron 開放模型。
- **Charlotte AI** 自動調查告警，AgentWorks 讓客戶自建資安 agent。Wells Fargo 訪談的一家整合商提到，一筆合約中的 AI 部分占平台投資 10–15%（[[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]，單一案例）。
- **SafeMind** 與 NVIDIA 合作，讓攻擊模型與防守模型在模擬環境反覆對抗。公司內部測試稱，其中一個模型比領先的前沿模型更準確，成本低 99%，尚無第三方驗證。

### 曝險管理：攻進傳統漏洞掃描

感測程式除了保護裝置，也能順便盤點漏洞，並掃描附近未受管的路由器與交換器，不必另外布建硬體。Wells Fargo 因此把 CrowdStrike 列為 Tenable 最直接的威脅，並從通路得知它搭售漏洞管理時，實質折扣約五成。它的弱點是需登入系統的深度掃描、工控與實體隔離環境，高階客戶短期不易整批轉移。

另一項延伸是後量子密碼。遷移的第一步是找出哪裡還在用舊加密，CrowdStrike 於 2026 年 12 月 3 日在 Falcon for IT 推出憑證盤點與後量子整備工具，沿用既有感測程式列出端點上的加密元件，並標出 RSA、ECC 等易被量子電腦破解的演算法（[[research_產業合作技術發表_2026-12-04]]）。

## 圖片 / 架構圖

![[報告_JPMorgan_資安_20260427_006.png]]

*圖：J.P. Morgan 整理的資安八大領域與廠商。CrowdStrike 出現在端點、雲端與容器、應用程式、身分、資料、日誌與態勢管理、服務七個領域，唯獨不在右上的網路安全；Zscaler 正好在該領域。（J.P. Morgan，2026-04-27）*

```mermaid
flowchart LR
    A["模型<br/>Anthropic、OpenAI、NVIDIA Nemotron"] --> F["Falcon 平台<br/>單一感測程式＋雲端資料"]
    P["收購技術<br/>Pangea、Fiddler、XM Cyber"] --> F
    F --> M["端點、雲端、身分、SIEM、曝險、AIDR"]
    M --> C1["雲端市集<br/>AWS、Google、Microsoft"]
    M --> C2["系統整合商與託管服務商"]
    M --> C3["加值經銷商、中華資安等在地夥伴"]
    C1 --> U["企業、政府、AI 實驗室"]
    C2 --> U
    C3 --> U
    Z["Zscaler<br/>網路與零信任（收購進行中）"] -.-> F
```

*圖：CrowdStrike 的技術來源與銷售路徑。虛線代表收購尚未完成。*

## 供應鏈位置

**上游：模型公司既是夥伴，也可能分走預算。** Falcon 使用 Anthropic、OpenAI 與 NVIDIA 的模型。SemiAnalysis 估 AI 實驗室 2027 年的資安防禦收入可達 500 億美元以上（[[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]，estimate）。這筆錢若只是新增需求，雙方互補；若部分來自既有資安預算，就會變成競爭。Evercore 的看法是，近期直接受壓的多半是軟體上線前的檢查工作，CrowdStrike 的執行期防護較不受影響（[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]，券商觀點）。

**下游：通路由資安經銷商擴到雲端市集與大型整合商。** FY27 第二季經雲端市集成交逾 6 億美元，年增三成以上。大型整合商業務年增近五成，主要是 SIEM 汰換與漏洞管理。12 月 1 日與 [[AMZN.US(amazon)]] 擴大合作，雙方承諾合計達數十億美元，確切金額與年期未揭露；AWS 市集累計銷售突破 50 億美元，AWS 也是 Guardian 的設計夥伴（[[research_產業合作技術發表_2026-12-02]]）。中小企業則靠託管服務商，例如 Kroll 正把 45 萬個端點由競品遷到 Falcon，多數客戶已完成。

**需求：漏洞變多，修補卻跟不上。** 2026 年 1 月至 10 月，每月公開漏洞數增為四倍，全年累計突破 10 萬件（SemiAnalysis）。企業修不完，只能先擋住最可能被利用的部分，這推動曝險管理與執行期防護。

**競爭：Microsoft 靠搭售，Palo Alto 拚平台。**

- **Microsoft**：Evercore 的通路認為它是最難對付的對手，因為端點與身分功能已包在企業授權內。不少客戶採並用，以 CrowdStrike 補強 Microsoft。
- **Palo Alto Networks**：兩家爭奪資安營運中心的底座。Evercore 通路認為 CrowdStrike 的 SIEM 勝率較高，Palo Alto 則擅長大型轉型案，而且會在對手續約前一兩年就搶進。
- **SentinelOne**：端點的直接對手。Barclays 一家大型通路的 2026 年第二季資料中，CrowdStrike 業務年增逾 50%，SentinelOne 減少約 30%，並出現客戶轉換（[[Cybersec 260710 Barclays_Another Security VaR Call]]，單一通路）。
- **可觀測性廠商**：Falcon Observe 追蹤 agent 行為，開始與 [[DDOG.US(datadog)]] 等公司的範圍重疊（本頁判讀）。
- **NVIDIA OpenShell**：CrowdStrike 名列夥伴，但部分監控可能移到 DPU（網路處理晶片）上，長期關係仍有變數（[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]，作者觀點）。

**收購 Zscaler 後，產品線會補齊，但重疊也多。** 交易條件是每股 ZS 換 1.135 股 CRWD，預計 FY28 下半年完成，仍須 Zscaler 股東會與主管機關核准；公司估合併 ARR 逾 100 億美元（[[research_產業合作技術發表_2026-11-24]]）。專家質疑兩家業務重疊、整合難度高；ETR 調查也指出，CrowdStrike 在整合方案的競爭中失分。

- 相關技術：[[技術_EDR與XDR]]、[[技術_SASE]]、[[技術_可觀測性]]、[[技術_後量子密碼PQC]]
- 產業比較：[[分析_資安十強Agent端防護比較_20261005]]、[[分析_AI驅動資安支出2026]]
- 本庫目前沒有資安主題的供應鏈頁，上下游關係以上述技術頁與分析頁為準。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[ZS.US(zscaler)]] | 收購標的 | 補網路安全與零信任；尚待完成 |
| [[PANW.US(palo alto networks)]] | 主要競爭 | 平台化與資安營運中心的直接對手 |
| [[MSFT.US(microsoft)]] | 競爭／通路 | 以企業授權搭售端點與身分；同時提供市集通路 |
| S.US(sentinelone) | 競爭 | 端點安全直接對手，本庫未建頁 |
| [[Anthropic（未）]] | 模型夥伴 | Glasswing、QuiltWorks；Guardian 進入 Claude Cowork |
| [[OpenAI（未）]] | 模型夥伴 | QuiltWorks 成員 |
| [[NVDA.US(nvidia)]] | 技術夥伴 | Nemotron 模型、SafeMind、OpenShell |
| [[AMZN.US(amazon)]] | 通路／設計夥伴 | AWS 市集、Guardian 設計夥伴、QuiltWorks 成員 |
| [[OKTA.US(okta)]] | 整合夥伴 | Okta 透過 Falcon Discover 找出端點上的私自安裝 agent；同為 Blueprint Alliance 創始成員 |
| [[DDOG.US(datadog)]] | 邊界重疊 | agent 可觀測性可能形成競爭 |
| [[MA.US(mastercard)]] | 資料整合 | Mastercard 的攻擊面驗證服務會匯入外部工具的漏洞資料，RBC 舉 CrowdStrike 為例（[[報告_RBC_VisaMastercard加值服務_20260909]]） |
| [[7765_中華資安（市）]] | 台灣夥伴 | 2026 年起把 EDR 授權與中華電信企業寬頻綁售（[[活動_中華資安7765_國泰CallMemo_20261203]]） |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2025 | 收購 Pangea | 取得提示詞防護，是 Guardian 的前身 |
| 2026-04 | 成為 Glasswing 創始成員；QuiltWorks 成立 | 確立與模型公司的合作關係 |
| 2026-08-31 至 09-01 | Falcon IQ、SafeMind、Falcon Guardian 發表 | 產品延伸到 agent 執行期 |
| 2026-11-03 | Guardian 進入 Claude Cowork；宣布收購 Fiddler | 由防護延伸到行為觀測 |
| 2026-11-23 | 宣布收購 Zscaler | 補上網路安全缺口 |
| 2026 年第四季 | Okta 端點 agent 偵測目標正式上市 | 驗證 Falcon Discover 作為第三方資料來源 |
| FY27 第四季（2026-11 至 2027-01） | Fiddler 收購與 Falcon Observe 上市目標 | agent 可觀測性開始商業化 |
| FY27 下半年 | XM Cyber 技術資產收購預計完成 | 強化攻擊路徑分析，公司稱不帶入收入 |
| FY28 下半年（2027-08 至 2028-01） | Zscaler 收購預計完成 | 需股東會與審查 |

→ 跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]、[[時程_2026Q3Q4_AI網通與硬體催化劑]]、[[時程_2027-2029十二月法說與券商催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **Zscaler 整合**：規模大、採全股票且產品重疊。等待期間客戶可能延後決策，Palo Alto 也會趁機搶單。
> - **Microsoft 搭售**：預算緊的客戶可能接受「夠用就好」的內建功能。
> - **AI 防護仍在早期**：專家稱許多 AI 資安需求還停在敘事階段，客戶要遇到事件才願意買單。AIDR 的 ARR 金額與客戶數也未揭露。
> - **自動修補的責任**：UBS 在 Gartner 會議訪談的客戶較願意先自動化告警調查，對自動修補仍擔心驗證與中斷問題（[[報告_UBS_Gartner資安峰會_20260609]]）。單一感測程式部署面愈廣，更新出錯的影響也愈大（後句為本頁判讀）。
> - **模型公司跨界**：若前沿實驗室由程式碼檢查走到修補與執行期防護，合作可能轉為競爭。

> [!warning] 資訊衝突（未裁定）
> - **AI 預算是否為真**：Barclays 11 月通路訪談稱 2027 年資安預算最高成長 20%，大型企業已用跨部門預算支付 AI 資安；AceCamp 專家則認為多在敘事階段。
> - **平台整合方向**：Evercore 通路普遍看好 CrowdStrike 擴張；ETR 認為它在整合方案中失分。兩者樣本與口徑不同。
> - **來源品質**：FY27 第三季數字來自新聞摘要的彙整頁，尚未回讀公司財報；FY27 第二季數字來自 AI 逐字稿。

## 來源

- [[memo_閱讀筆記_JPM_資安產業雙週報_20261207]]（2026-12-07）
- [[報告_兆豐_2027資安產業展望_20261224]]（2026-12-24）
- [[報告_中信_AI密碼學PQC資安升級_20261215]]（2026-12-15）
- [[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]（2026-12-04）
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]（2026-12-04）
- [[research_產業合作技術發表_2026-12-04]]（2026-12-04）
- [[活動_中華資安7765_國泰CallMemo_20261203]]（2026-12-03）
- [[活動_OktaOKTA_國泰CallMemo_20261202]]（2026-12-02）
- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）
- [[research_產業合作技術發表_2026-12-02]]（2026-12-02）
- [[research_產業合作技術發表_2026-12-01]]（2026-12-01）
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]（2026-11-30）
- [[research_產業合作技術發表_2026-11-24]]（2026-11-24）
- [[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]（2026-11-14）
- [[research_產業合作技術發表_2026-11-10_2]]（2026-11-10）
- [[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]（2026-10-30）
- [[memo_FOMOSoc_KP商周專欄記憶體資安NAND_20261027]]（2026-10-27）
- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）
- [[報告_凱基_美國軟體3Q26預覽_20261015]]（2026-10-15）
- [[research_CrowdStrike_Agent防護_20261005]]（2026-10-05）
- [[research_Okta_Zscaler_Agent防護更新_20261005]]（2026-10-05）
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]（2026-09-29）
- [[報告_RBC_VisaMastercard加值服務_20260909]]（2026-09-09）
- [[活動_CrowdStrike_FY2027Q2法說_20260826]]（2026-08-26）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）
- [[Cybersec 260714 UBS_Positive June Q checks]]（2026-07-14）
- [[Cybersec 260710 Barclays_Another Security VaR Call]]（2026-07-10）
- [[Cybersec 260710 WF_Preventive security sees temporary boost]]（2026-07-10）
- [[Cybersec 260707 Evercore_Cybercheck round 1]]（2026-07-07）
- [[Cybersec 260707 Barclays_Security VaR Call]]（2026-07-07）
- [[報告_BMO_資安可觀測性_20260612]]（2026-06-12）
- [[Cybersec 260609 UBS_Themes from Gartner security conference]]（2026-06-09）
- [[報告_UBS_Gartner資安峰會_20260609]]（2026-06-09）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[報告_Truist_MythosAndDaybreak_20260608]]（2026-06-08）
- [[報告_Jefferies_資安_20260427]]（2026-04-27）
- [[報告_JPMorgan_資安_20260427]]（2026-04-27）
- [[報告_Jefferies_資安_20260416]]（2026-04-16）

- [[memo_Notion_AceCamp_2027資安預算與AI實驗室競爭_70570562_20261221]]（2026-12-21）
- [[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]（2026-12-18）

## 相關頁面

- [[分析_AI商業化從交付到變現的五項檢查_20261118]]
- [[IBM.US(ibm)]]
- [[分析_20260826_AI軟體與晶片平台法說]]
- [[分析_RBRK_Rubrik]]
- [[CHKP.US(check point software)]]
- [[FTNT.US(fortinet)]]
- [[NET.US(cloudflare)]]
- [[RBRK.US(rubrik)]]
- [[SAIL.US(sailpoint)]]
- [[分析_DevSecOps_AI安全衝擊]]
