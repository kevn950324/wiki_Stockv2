---
title: "CRM.US(salesforce)"
ticker: "CRM"
market: US
exchange: NYSE
sector: 企業軟體/CRM
tags:
  - 公司/Salesforce
  - 環節/AI軟體平台
  - 產業/SaaS
  - 產業/AI軟體
updated: 2026-12-25
aliases:
  - Salesforce
  - salesforce.com
related_companies:
  - "[[OpenAI（未）]]"
  - "[[Anthropic（未）]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[AMZN.US(amazon)]]"
  - "[[META.US(meta)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[OKTA.US(okta)]]"
---

# CRM.US(salesforce)

## 基本資料

Salesforce 是全球領先的 CRM（客戶關係管理）軟體公司，以訂閱制的雲端服務（SaaS）協助企業管理銷售、客服、行銷、電商等面對客戶的工作。旗下另有資料整合平台 Data 360（原名 Data Cloud）、串接各系統的 MuleSoft 與 Informatica、資料分析工具 Tableau，以及企業通訊軟體 Slack。營收幾乎都來自訂閱與支援：3QFY27（會計年度第三季）營收 116 億美元，其中訂閱與支援 111 億美元（[[活動_SalesforceCRM_國泰CallMemo_20261202]]）。

它目前要回答的產業問題是：當員工改由 ChatGPT、Claude 這類 AI 介面辦事、甚至由 agent（能自行呼叫工具完成工作的 AI）代勞，傳統按人頭收費的企業軟體會不會被架空（市場稱為「SaaSpocalypse」）。公司的答案是把自己退到底層，讓任何 AI 介面都得透過它取得客戶資料、權限與業務流程，並在按人頭訂閱之外加上按用量收費。

## 核心技術／競爭優勢

**1. 企業的客戶資料與業務流程已經在它上面。** AI 模型本身不知道某家公司的客戶是誰、合約走到哪一步、誰有權限看什麼。這些累積在 CRM 裡的資料與流程，搬家成本高。公司稱 3QFY27 客戶續約連續兩季健康、合約期間拉長，2QFY27 流失率接近歷史低點（公司說法，[[活動_SalesforceCRM_國泰CallMemo_20261202]]、[[活動_Salesforce_FY2027Q2法說_20260826]]）。

**2. 信任層與權限管理。** 早期的 Agentforce 即以「Trust Layer」作為差異化：遮蔽敏感資料、控管權限，讓企業敢把內部資料交給 AI（[[報告_中信證券_Salesforce_20250618]]）。多 agent 時代延伸為 Salesforce Guardian（資料與 agent 的安全管理）、MuleSoft Agent Fabric（連接與管理不同來源的 agent），並計畫讓每個 agent 有可辨識的身分與記憶。

**3. 中立的底座，不綁定單一模型。** Headless（沒有自家畫面、只開放資料與功能的介面）讓其他 AI 工具直接執行 Salesforce 流程，主要透過 MCP（讓 AI 模型呼叫外部工具的通用協定）。其呼叫量在 2QFY27 增加六倍，3QFY27 再增加六倍。代價是使用者不再看到 Salesforce 的畫面，定價權得靠資料與流程本身維持。

**4. 銷售通路放大併購產品。** 公司有逾 5 萬人的銷售及通路組織、約 1.6 萬名銷售人員，小型併購產品掛上這套通路後，部分成長率提升至原先的 2–3 倍。Informatica 併購前營收成長僅低個位數，整合後部分季度的成長率超過原先兩倍。

（第 3、4 點見 [[活動_SalesforceCRM_國泰CallMemo_20261202]]，公司說法。）

## 產品與應用

公司把策略分成三條主軸（[[活動_SalesforceCRM_國泰CallMemo_20261202]]）。

### AI CRM：在既有應用裡放進 agent

- **Sales Cloud**：銷售管理，年營收約 100 億美元。加入併購來的 Qualified（其 AI 銷售 agent Piper 可全天回答潛在客戶、安排會議與建立商機，逾 1,000 家客戶使用）。
- **Service Cloud**：客服。Fin（AI 客服，原屬 Intercom；公司 2026 年 8 月稱數週內完成收購）在 Salesforce 自家客服網站 16 天上線、處理全部流量、解決率 76%；另同意收購 Cresta，補上複雜語音通話與即時輔助真人客服的能力。
- **Marketing、Commerce、Revenue Cloud 與 Field Service**：同意收購 Braze（依即時行為做個人化行銷）；Listen Labs 把範圍延伸到 AI 客戶訪談。Commerce 相對疲弱，Revenue Cloud 與 Field Service 維持雙位數成長。
- **往後台與 IT 擴張**：Agentforce 延伸到供應鏈、製造、財務與採購；2025 年 11 月推出的 IT 服務產品到 2026 年 8 月有逾 450 家客戶，包括由 ServiceNow 轉換者（[[活動_Salesforce_FY2027Q2法說_20260826]]）。

### Agentic Infrastructure：讓 agent 進得來、管得住

包含 Headless、Guardian、Agent Fabric，以及協助移轉舊系統的 Maestro（初期支援由 ServiceNow 移轉，逾 1,000 家參與測試，後續加入 Microsoft、Oracle、SAP，預計 2027 年初全面開放）。

Slack 在這裡的角色由聊天工具變成員工與 agent 共事的地方：歷史對話提供 agent 執行任務所需的背景。3QFY27 前十大交易都包含 Slack，新增客戶年增 41%；內建助理 Slackbot 月活躍逾 200 萬、季增 75%。Meta 於該季把 Slack 定為標準協作平台。

### Salesforce Intelligence：客戶自主掌控的模型

依客戶的流程與產業資料建立專用模型，以降低使用成本、提高可靠度。其中 Mission Force Foundry 是面向政府與受管制產業的主權 AI 平台（模型與資料由客戶自己控制）。

### 與模型公司的合作

| 產品 | 夥伴 | 現況 |
|------|------|------|
| Claude Force | [[Anthropic（未）]] | 逾 2,600 家參與 Beta，含 CrowdStrike、RH、Kawasaki |
| ChatGPT Force | [[OpenAI（未）]] | ChatGPT 內的 Salesforce plugin 進入 Beta，Tableau plugin 可用 |
| Copilot Force | [[MSFT.US(microsoft)]] | 整合進 Copilot |
| Quick Force | [[AMZN.US(amazon)]] | 已推出合作 |

*來源：[[活動_SalesforceCRM_國泰CallMemo_20261202]]、[[research_產業合作技術發表_2026-12-03]]、[[research_產業合作技術發表_2026-11-18]]。*

OpenAI 的合作是雙向的：Salesforce 也替開發者與知識工作者導入 ChatGPT Enterprise 與 Codex，Slack 語音功能採 OpenAI 模型。這些介面產品多在 Beta，公司稱 4QFY27 陸續正式推出，主要營收貢獻在 FY28。

### 收費方式與採用情形

- **代表個人的 agent**：用量包在既有訂閱內，不夠再升級到最高階的 Salesforce Max 方案（AI 功能不限量）。Max 占既有客戶基礎比重一季內由 4.4% 升至 5.7%；升級案約 80% 是為員工生產力，約 60% 涉及產品整併採購。
- **跨部門執行工作的企業 agent**：不對應單一員工帳號，以 Flex Credits（預購點數）按完成的工作量收費。
- **採用數字**：3QFY27 AI 產品訂單年增 180%，Flex Credits 用量季增近 150%。2QFY27 時 Agentforce 年化經常性收入（ARR）15 億美元（2025 年 6 月時僅逾 1 億美元），AI 與資料合計接近 40 億美元；單季 AI 訂單約一半來自客戶把用完的點數再買回來（[[活動_Salesforce_FY2027Q2法說_20260826]]、[[報告_中信證券_Salesforce_20250618]]）。

## 圖片 / 架構圖

![[報告_中信證券_Salesforce_20250618_original_003.png]]

*圖：Salesforce 平台分層。底層是平台與 MuleSoft 整合，中央是資料層 Data Cloud 與信任層，往外是各項 CRM 應用，最外圈是各職能的 Agentforce agent。圖為 2025 年版本，產品名稱與範圍之後已擴充。（中信投顧引公司資料，2025-06-18）*

```mermaid
flowchart TB
    U["使用者介面<br/>Salesforce 畫面／Slack／ChatGPT／Claude／Copilot"] --> H["Headless／MCP<br/>權限與 agent 管理"]
    H --> A["業務流程<br/>銷售、客服、行銷、IT"]
    A --> D["資料層<br/>Data 360、Informatica、MuleSoft"]
    M["模型<br/>外部模型＋自建專用模型"] --> H
```

*圖：公司的定位是讓前端介面與模型可以替換，資料與流程留在自己手上。*

## 供應鏈位置

- **上游**：模型公司（Anthropic、OpenAI）與雲端業者。雲端同時是通路，AWS Marketplace 上的累計銷售逾 80 億美元，其中近七個月增加 30 億美元（[[活動_SalesforceCRM_國泰CallMemo_20261202]]）。
- **下游**：各產業的大型與中小企業、政府。3QFY27 大型企業與小型企業優於預期，中型商業客戶壓力較大；科技與公部門表現較佳（涵蓋美國 60 個聯邦機構）；美國、歐陸、巴西訂單雙位數成長，英國、日本、加拿大合計個位數衰退（[[活動_SalesforceCRM_國泰CallMemo_20261202]]）。
- **競爭**：IT 服務管理直接搶 ServiceNow；移轉工具 Maestro 後續也鎖定 Microsoft、Oracle 與 SAP 的既有客戶。更大的變數是模型公司：2026 年 9 月一位受訪專家認為通用模型正快速削弱法律等垂直軟體的護城河，但大型客戶的 Salesforce 固定收入仍在成長，原因是既有資料、使用習慣與合規體系難以拆解（[[memo_notion_20260908_anthropic_openai_ai應用]]，專家說法）。
- **產業聯盟**：2026 年 9 月加入 [[OKTA.US(okta)]] 發起的 Blueprint Alliance，測試跨廠商的 agent 安全互通（[[分析_資安十強Agent端防護比較_20261005]]）。
- 相關技術：[[技術_大模型推理經濟學]]。本庫目前沒有對應企業軟體的供應鏈頁。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[Anthropic（未）]] | 模型夥伴／潛在替代者 | Claude Force；也是 Slack 與 Listen Labs 的客戶 |
| [[OpenAI（未）]] | 模型夥伴／潛在替代者 | ChatGPT Force、內部導入 ChatGPT Enterprise 與 Codex |
| [[MSFT.US(microsoft)]] | 夥伴兼競爭者 | Copilot Force；同時是 Maestro 規劃支援移轉的對象之一 |
| [[AMZN.US(amazon)]] | 雲端與通路夥伴 | AWS Marketplace、Quick Force |
| [[META.US(meta)]] | 客戶 | 以 Slack 為標準協作平台 |
| [[CRWD.US(crowdstrike)]] | 客戶 | Claude Force Beta 客戶 |
| [[OKTA.US(okta)]] | 資安聯盟夥伴 | Blueprint Alliance 發起者 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2025-11 | 推出 Agentforce IT 服務 | 跨入 ServiceNow 的地盤 |
| 2026-08 | 宣布 Claude Force（原訂 9 月推出，12 月時仍為 Beta） | 確立「任何 AI 介面都接得上」的路線 |
| 2026-12 | 公布 ChatGPT Force 擴大合作與用量計價 | 收費由人頭擴到工作量 |
| 4QFY27（約至 2027-01） | 各 Force 產品陸續正式推出 | 從 Beta 走向收費 |
| 2027-02 | 約 20 億美元合約到期續約（約 12 億集中在前 15 天） | 是否提前續約影響季末在手訂單數字 |
| 2027 年初 | Maestro 全面開放 | 降低從競品移轉的門檻 |
| FY28 | 營收進入 500 億美元級距 | AI 產品主要貢獻期 |
| FY30 | 公司營收目標 630 億美元 | 長期目標，12 月法說維持不變 |

→ 跨公司時程見 [[時程_2026Q3Q4_AI網通與硬體催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **介面被取代**：Headless 讓使用者在別人的 AI 工具裡工作，客戶關係與加值部分可能被模型公司拿走，Salesforce 淪為資料庫。
> - **按人頭收費的基礎**：agent 若減少員工人數，座位數會受壓。公司稱 2QFY27 銷售、客服與 Slack 座位仍年增，趨勢需持續追蹤。
> - **訂單能見度下降**：用量收費（例如 Fin 全按實際使用認列）不會反映在 cRPO（未來 12 個月內待履行的合約金額），不能只看這個指標。
> - **併購整合**：短期內連續收購多家公司，4QFY27 起 Informatica 併購滿一年，cRPO 固定匯率年增預估由 15% 降到約 10%，其中約 4 個百分點來自基期。
> - **匯率**：美元升值壓低海外營收換算，公司估 FY28 再多 2.5–3 億美元逆風。
> - **資料品質**：2QFY27 法說紀錄為 AI 轉錄生成，個別數字與人名可能有誤。

## 來源

- [[活動_SalesforceCRM_國泰CallMemo_20261202]]（2026-12-02）
- [[memo_notion_20260908_anthropic_openai_ai應用]]（2026-09-08）
- [[活動_Salesforce_FY2027Q2法說_20260826]]（2026-08-26）
- [[報告_中信證券_Salesforce_20250618]]（2025-06-18）
- [[報告_Nomura_中國AI全球生成式AI發展映射_20230917]]（2023-09-17）
- [[research_產業合作技術發表_2026-11-18]]（2026-11-18）
- [[research_產業合作技術發表_2026-12-03]]（2026-12-03）

- [[memo_Notion_AceCamp_北美頭部模型廠商_70570928_20270101]]（2027-01-01）

## 相關頁面

- [[分析_20260826_AI軟體與晶片平台法說]]
