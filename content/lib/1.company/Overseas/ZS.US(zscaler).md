---
title: "ZS.US(zscaler)"
ticker: "ZS"
market: US
exchange: NASDAQ
sector: Cybersecurity / SASE / Zero Trust / SSE
tags:
  - 公司/Zscaler
  - 產業/資安
  - 環節/SaaS平台
  - 主題/SASE
  - 主題/零信任
updated: 2026-12-30
aliases:
  - Zscaler
  - ZS
  - 零縮
  - Zscaler Internet Access
  - Zscaler Private Access
  - Zscaler Digital Experience
  - Agentic SecOps
related_companies:
  - "[[PANW.US(palo alto networks)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[OKTA.US(okta)]]"
  - "[[NET.US(cloudflare)]]"
  - "[[SAIL.US(sailpoint)]]"
  - "[[FTNT.US(fortinet)]]"
  - "[[CHKP.US(check point software)]]"
  - "[[MSFT.US(microsoft)]]"
---

# ZS.US(zscaler)

## 基本資料

Zscaler 是雲端資安公司，總部在加州聖荷西。它做的事可以想成**一座雲端檢查站**：企業員工要上網、用雲端軟體或連回公司系統時，流量先送到 Zscaler 的節點，驗證身分、檢查內容，再放行到被授權的那一個應用程式。這種「預設不信任任何人」的做法稱為零信任，網路與安全功能一起放在雲端交付，則稱為 SASE。

它和防火牆廠商的差別在架構。Palo Alto Networks、Fortinet 由實體防火牆起家，再延伸到雲端；Zscaler 從一開始就是雲端代理，主張防火牆式的架構會留下漏洞。

收入是訂閱制，以年度經常性收入（ARR）衡量。FY26（截至 2026 年 7 月）營收 33.5 億美元，期末 ARR 37.7 億美元，兩者都年增 25%。公司給的 FY27 ARR 成長目標為 16.6–17.4%，明顯放緩（[[報告_凱基_美國軟體3Q26預覽_20261015]]）。客戶以大型企業為主。

**最重要的變化是公司可能不再獨立。** CrowdStrike 於 2026 年 11 月 24 日宣布以約 439 億美元全股票收購 Zscaler，預計在 CrowdStrike FY28 下半年完成（[[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]，整理自新聞摘要）。在那之前，本頁仍以獨立公司的角度描述業務。

## 核心技術／競爭優勢

**1. 站在流量必經之路，能看也能擋。** 所有連線都經過它的節點，因此它可以在當下檢查與阻斷，不只是事後示警。公司稱每天處理 7,500 億筆零信任交易，這些紀錄也成為偵測威脅的資料來源（[[research_Okta_Zscaler_Agent防護更新_20261005]]，公司說法）。

**2. 節點規模難以複製。** 檢查站離使用者越近，延遲越低；節點越多，越撐得住攻擊與大客戶流量。公司 9 月稱有 200 多個公共資料中心，另有數千個設在客戶端的私有節點。匿名資安專家認為，零信任的競爭力主要在邊緣設施的覆蓋與規模，技術門檻則低於端點防護（[[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]，交流說法，信心低至中）。

**3. 私有應用存取的轉換成本高。** 客戶花很多時間設定「誰能連到哪個系統」的細部規則，換廠商等於重做一遍。Evercore 的通路調查指出，這塊仍是 Zscaler 最黏的產品，Palo Alto Networks 在進階情境也比較弱（[[Cybersec 260707 Evercore_Cybercheck round 1]]）。

**4. 弱點同樣明確。** 同一份調查指出，基本的網頁過濾功能已難以做出差異，客戶不易接受較高價格。產品功能多，但複雜且貴，往中型客戶推廣時阻力大。通路夥伴預期，它的定價能力在未來兩三年會被壓縮。

## 產品與應用

### 兩個核心產品

- **ZIA（Internet Access）**：保護員工上網與使用雲端軟體，過濾惡意網站並防止資料外流。
- **ZPA（Private Access）**：讓員工連到公司內部應用，用來取代 VPN。使用者只看得到被授權的應用，看不到整個內網，駭客進來後也難以橫向移動。

兩者仍占業務大宗，依使用者人數收費。約三成 ZIA 使用者還沒有採用 ZPA，這是既有客戶的加購空間。

### 不靠員工人數成長的產品

按人頭收費的上限是客戶的員工數，因此公司把計價單位延伸到設備、工作負載與資料量。

| 產品 | 保護對象 | 計價方式 |
|------|----------|----------|
| ZIA／ZPA | 員工上網與連內部應用 | 使用者數 |
| Zero Trust Branch | 分公司、工廠的設備 | 設備數 |
| Zero Trust Cloud | 雲端上運行的程式 | 工作負載數或流量 |
| Data Security | 敏感資料外流 | 部分按人、部分按資料量 |
| Security for AI | 企業使用的 AI 與 AI agent | Token 或消耗量 |

*來源：[[報告_Barclays_Zscaler_投資人日預覽_20260929]]。*

Branch 與 Cloud 合計 ARR 已達 2.5 億美元，三年複合成長 75%。投資人日揭露，Branch 客戶有四成是全新客戶，新產品也貢獻約三分之一的新客戶 ARR。

**Z-Flex 讓加購變容易。** 這是一種多年期合約，客戶可以隨時啟用或替換模組，不必重新採購。FY26 第四季合約總值超過 7.7 億美元，季增六成以上，採用客戶的平均 ARR 提升近三成。

### AI agent 防護：把檢查站從人延伸到程式

AI agent 是會自己呼叫工具、存取資料的程式。它們的連線次數遠多於人，權限又常設得太寬。Zscaler 分三個控制點處理（[[research_Zscaler_Okta_Agent防護_20261005]]）：

- **連線**：AI Broker 代理 agent 之間、以及 agent 與工具之間的通訊（MCP 與 A2A 兩種協定），並以登錄表記錄每個 agent 能存取什麼。
- **資料**：AI Access Graph 描繪身分、應用與資料的連結，找出多餘的權限。技術來自 2026 年 5 月宣布、以 1.75 億美元收購的 Symmetry Systems。
- **裝置**：Endpoint AI Security 檢查瀏覽器、外掛與本機 AI 工具。

**商業化還在早期。** FY26 期末 AI 相關 ARR 約 7,000 萬美元，僅占整體約 2%。訂單季增五成以上，七成交易同時搭售資料安全產品。發表時沒有公布新產品的價格與正式上市日，Jefferies 9 月下旬稱 agent 的零信任產品仍在搶先體驗階段（[[報告_Jefferies_Zscaler_CRO交接_20260924]]）。

**技術缺口在雲端內部流量。** Futurum 指出，Zscaler 擅長檢查進出企業的流量，但 agent 之間的呼叫常發生在同一朵雲裡，可能根本不經過它的節點。另一個前提是客戶必須先盤點並登錄 agent，這件事本身就很難。

### 資安營運：用 AI 處理警報

Agentic SOC 於 2026 年 9 月 9 日全球上市，用逾 50 個 AI agent 做警報分類、調查與回應。它結合 Zscaler 的流量紀錄與收購來的 Red Canary（代客監控與回應的服務商）經驗，並能直接在流量端隔離受害者。這讓公司切入企業的資安營運預算，但也正面碰上 CrowdStrike 與 Palo Alto Networks 的主場。

## 圖片 / 架構圖

![[報告_凱基_美國軟體3Q26預覽_20261015_Agent資安架構.png]]

*圖：AI agent 資安的五個階段與代表廠商。Zscaler 出現在盤點、存取控制、執行期防護與監控四段，缺席的是「身分與權限」，那一段由 Microsoft、Okta、SailPoint 與 Palo Alto Networks 代表。（凱基整理，2026-10-15）*

```mermaid
flowchart LR
    U["員工、分公司設備"] --> Z["Zscaler 雲端節點<br/>驗證、檢查、放行或阻擋"]
    A["AI agent、雲端程式"] --> Z
    I["身分系統<br/>Okta、Microsoft"] --> Z
    Z --> W["網際網路與雲端軟體<br/>ZIA"]
    Z --> P["公司內部應用<br/>ZPA"]
    Z --> S["資安營運<br/>Agentic SOC"]
```

*圖：Zscaler 在企業連線路徑上的位置。身分由合作廠商提供，它負責依身分執行規則。*

## 供應鏈位置

**上游與夥伴：身分交給別人，自己做執行。** 使用者登入與身分驗證由 Okta、Microsoft 等夥伴處理，Zscaler 專注在驗證之後的監控與限制。它也是 Okta 發起的 Blueprint Alliance 12 家創始成員之一，與 AWS、CrowdStrike、Google Cloud 等測試互通。Agentic SOC 使用 Anthropic 與 OpenAI 的模型。

**銷售：靠續約與加購，新客戶是短板。** 一家年銷數億美元 Zscaler 產品的經銷商說，業務大宗來自續約與加購，新客戶偏少，因為競爭變多（[[Cybersec 260707 Barclays_Security VaR Call]]）。管理層承認過度偏重加購，已調整業務員獎金以鼓勵開發新客戶，並鎖定 2,000–10,000 人的較小型企業（[[報告_BMO_資安可觀測性_20260612]]）。另一個做法是讓 AI Protect 成為不必先買 ZIA、ZPA 的入口。

**競爭：不再是大型企業的預設選擇。** Evercore 稱美國千大企業的 SASE 案子現在多半會比價測試，Zscaler 勝率正在下降。各家搶法不同：

- **Palo Alto Networks**：以大型整包合約帶入 SASE，防火牆規則也容易沿用，最直接的對手。
- **Netskope**：資料安全較強，正由中型客戶往大型企業進攻。
- **Cloudflare**：在預算有限的客戶與中低階市場成長快。Wells Fargo 7 月調查中，它的 SASE 市占動能升到第三（[[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]）。
- **Fortinet**：續約時大幅折扣，但通路認為還不適合大型企業。

歐洲一家通路夥伴則說，Zscaler 在當地大型企業仍被視為領導者，但難以打進中型市場（[[報告_UBS_PANW_4Q26Preview_20260818]]）。

**需求面有兩個推力。** 第一是防火牆漲價，促使分點眾多的企業重新評估 SASE。第二是加密標準更換：美國政府與多家科技大廠推動改用能抵抗量子電腦的加密（PQC），舊防火牆汰換需要時間，雲端代理可以先擋在前面。不過統一投顧提醒，PQC 功能不另外收費，貢獻只來自新客戶與擴大覆蓋；實際金額上，實體防火牆廠受惠更多（[[活動_統一投顧_資安產業PQC遷移_20261216]]）。

**AI 模型廠的替代壓力有限。** Evercore 認為，前沿模型近期衝擊較大的是漏洞發現與程式碼安全，而非即時阻擋流量這一層（[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]）。

- 所屬供應鏈：資料庫目前沒有資安軟體的供應鏈頁，以技術頁串接。
- 相關技術：[[技術_SASE]]、[[技術_後量子密碼PQC]]
- 相關分析：[[分析_資安十強Agent端防護比較_20261005]]、[[分析_Zscaler與Okta_Agent防護分工_20261005]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[CRWD.US(crowdstrike)]] | 收購方 | 強項在端點與資安營運，收購後補上網路與零信任；兩家業務有重疊 |
| [[PANW.US(palo alto networks)]] | 主要競爭者 | Prisma SASE 以平台合約搶大型企業 |
| [[NET.US(cloudflare)]] | 競爭者 | 中低階 SASE 動能強，自有全球網路 |
| [[FTNT.US(fortinet)]] | 競爭者 | 防火牆結合 SD-WAN，價格攻勢 |
| [[CHKP.US(check point software)]] | 競爭者 | 在歐洲中型市場維持或擴大份額（通路說法） |
| [[OKTA.US(okta)]] | 夥伴 | 提供身分驗證；agent 治理功能逐漸重疊 |
| [[MSFT.US(microsoft)]] | 夥伴、潛在競爭 | 身分驗證夥伴，也推出 agent 盤點工具 |
| [[SAIL.US(sailpoint)]] | 部分競爭 | 都主張能即時治理 agent 權限 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2026-01 | 推出 AI Protect | AI 防護產品線起點 |
| 2026-06 | 發表 AI Broker、Endpoint AI Security、AI Access Graph | 由保護員工擴到保護 agent |
| 2026-09 | Agentic SOC 全球上市 | 切入資安營運預算 |
| 2026-10-01 | 業務主管交接，Ross Tackett 接任 CRO | 新客戶策略能否延續的觀察點 |
| 2026-11-23 | CrowdStrike 宣布收購 | 由獨立公司轉為平台的一部分 |
| 2027 年上半年 | Agentic SecOps 與 agent 防護進入商業化驗證（Jefferies 估 FY27 下半年） | 檢驗 AI 訂單能否轉成收入 |
| 2027-08 至 2028-01 | 收購案預計完成（CrowdStrike FY28 下半年換算） | 需股東會與監管審查 |

→ 跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]、[[時程_2026Q3Q4_AI網通與硬體催化劑]]、[[時程_2027-2029十二月法說與券商催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **收購的不確定性**：監管、股東會與兩家重疊產品的取捨都還沒有答案。等待期間客戶可能延後大型合約，員工也可能流失。
> - **核心市場成熟**：SASE 逐漸變成汰換市場，成長更依賴新產品補位。
> - **銷售主管接連離開**：2026 年先有兩位資深主管離職，9 月再宣布 CRO 交接。內部接班降低策略轉向的機會，但離職可能擴散。
> - **Red Canary 整合**：公司 6 月提出的 FY27 初步展望，假設它成長慢於整體（BMO 轉述）。通路也反映它的賣法還不清楚。
> - **用量計價不穩定**：政府等客戶無法預估流量，未必能接受用多少付多少。

> [!warning] 資訊衝突（未裁定）
> - **AI 訂單規模**：BMO 6 月轉述 AI Protect 過去 12 個月訂單超過 1 億美元；凱基 10 月稱期末 AI ARR 約 7,000 萬美元。訂單與 ARR 是不同口徑，產品範圍也可能不同。
> - **節點數量**：公司 6 月新聞稿寫 160 多個資料中心，9 月寫 200 多個公共資料中心，未說明是擴建還是定義改變。
> - **AI 產品放量時點**：凱基寫 2H27，Jefferies 指 FY27 下半年（2027 年 2–7 月），兩者可能差半年。
> - **來源品質**：凱基投影片留有編輯註記，疑為內部草稿；收購條件來自新聞摘要，尚未回讀公告原文。

## 來源

- [[活動_統一投顧_資安產業PQC遷移_20261216]]（2026-12-16）
- [[報告_中信_AI密碼學PQC資安升級_20261215]]（2026-12-15）
- [[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]（2026-12-04）
- [[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]（2026-11-14）
- [[報告_凱基_美國軟體3Q26預覽_20261015]]（2026-10-15）
- [[報告_Barclays_Zscaler_投資人日預覽_20260929]]（2026-09-29）
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]（2026-09-29）
- [[報告_RBC_Zscaler_CRO交接_20260924]]（2026-09-24）
- [[報告_Jefferies_Zscaler_CRO交接_20260924]]（2026-09-24）
- [[報告_BNPParibas_Zscaler_CRO交接_20260924]]（2026-09-24）
- [[報告_Barclays_Zscaler_CRO交接_20260924]]（2026-09-24）
- [[報告_UBS_PANW_4Q26Preview_20260818]]（2026-08-18）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）
- [[Cybersec 260714 UBS_Positive June Q checks]]（2026-07-14）
- [[Cybersec 260710 WF_Preventive security sees temporary boost]]（2026-07-10）
- [[Cybersec 260707 Barclays_Security VaR Call]]（2026-07-07）
- [[Cybersec 260707 Evercore_Cybercheck round 1]]（2026-07-07）
- [[報告_BMO_資安可觀測性_20260612]]（2026-06-12）
- [[Cybersec 260609 UBS_Themes from Gartner security conference]]（2026-06-09）
- [[報告_UBS_Gartner資安峰會_20260609]]（2026-06-09）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[報告_Truist_MythosAndDaybreak_20260608]]（2026-06-08）
- [[報告_JPMorgan_資安_20260427]]（2026-04-27）
- [[報告_Jefferies_資安_20260416]]（2026-04-16）
- [[research_Okta_Zscaler_Agent防護更新_20261005]]（原日期未標）
- [[research_Zscaler_Okta_Agent防護_20261005]]（原日期未標）

- [[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]（2026-12-18）

## 相關頁面

- [[分析_DevSecOps_AI安全衝擊]]
- [[分析_Zscaler_CRO交接與非席次計價_20261005]]
- [[分析_AI驅動資安支出2026]]
- [[分析_Netskope_2026Q2_AI資安商業化]]
- [[DDOG.US(datadog)]]
