---
title: "SAIL.US(sailpoint)"
ticker: "SAIL"
market: US
exchange: NASDAQ
sector: Cybersecurity / Identity Governance / IGA / NHI
tags:
  - 公司/SailPoint
  - 產業/資安
  - 環節/SaaS平台
  - 主題/身份安全
updated: 2026-12-25
aliases:
  - SailPoint
  - SAIL
  - SailPoint Agentic Fabric
related_companies:
  - "[[OKTA.US(okta)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[ZS.US(zscaler)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[RBRK.US(rubrik)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[AMZN.US(amazon)]]"
---

# SAIL.US(sailpoint)

## 基本資料

SailPoint 總部在美國德州奧斯汀，做**身分治理**軟體（IGA，Identity Governance and Administration）。身分治理回答的問題是「誰、能存取哪些系統、為什麼可以、什麼時候該收回」：員工到職時自動開權限，調職或離職時調整、撤銷，並定期讓主管覆核，留下稽核紀錄。

它和登入服務商的差別在深度。[[OKTA.US(okta)]] 的強項是讓使用者登入（SSO 單一登入、MFA 多因子驗證）；SailPoint 的強項是大型企業裡跨大量系統的複雜權限規則，客戶以大型與受監管企業為主。通路商認為在這類複雜環境，Okta 尚未取代它（[[Cybersec 260707 Evercore_Cybercheck round 1]]）。

2026 年的重心是把治理對象從員工擴到**非人類身分**（NHI，服務帳戶、API 金鑰、憑證等機器使用的身分）與 AI agent（能自行呼叫工具、完成任務的 AI 程式）。Truist 引用 IDC 指出，企業平均每個人類身分對應超過 100 個機器身分（[[報告_Truist_MythosAndDaybreak_20260608]]）。本庫沒有它的營收結構、客戶數與經常性收入等公司揭露資料。

## 核心技術／競爭優勢

**1. 身分生命週期治理是既有本業，可直接套到 AI agent。** agent 同樣需要開通、限權、監控、撤銷。SailPoint 的做法是把每個 agent 綁到一位負責的人類擁有者，沿用對員工的權限政策，出事時找得到人（[[research_SailPoint_Agent防護_20261005]]）。

**2. 導入笨重，所以不容易被換掉。** IGA 與 PAM（特權帳號管理，控管管理員等高權限帳號）要串接大量系統、整理角色與規則，上線後替換成本很高，在受監管產業與 Fortune 1000 客戶尤其明顯（[[Cybersec 260707 Evercore_Cybercheck round 1]]）。

**3. 代價是簡單客戶可能選便宜方案。** 同一份通路調查指出，需求較單純的客戶愈來愈常評估較低價、較輕量的替代品；SailPoint 以折扣與彈性定價積極守續約（同上，2026-07）。

**4. 非人類身分起步偏晚，靠併購補。** Evercore 訪到的通路認為它在這塊落後新興廠商，Entro 收購是為了補洞，成敗看整合與交付速度（同上，早於 8 月產品全面上市）。

## 產品與應用

公司在 2026-08 把產品整合成 SailPoint Identity Security，底層平台為 Atlas，分成管人與管機器兩塊（[[research_SailPoint_Agent防護_20261005]]）。

### Human Fabric：員工與外部人員身分

由原本的雲端服務 Identity Security Cloud 演變而來，從排程式稽核改成持續即時運作：自動找出悄悄累積的多餘權限、把身分脈絡送進資安監控中心（SOC），目標是「零常駐權限」，也就是平時不給權限、需要時才臨時發放（JIT）。既有產品還包括 IdentityIQ。

### Agentic Fabric：AI agent 與機器身分

可單獨購買，也包含在整合方案內，2026-05-11 發表、08-04 全面上市。功能分三層：

- **發現**：盤點雲端、應用與端點上的 agent 和機器身分，用身分關係圖對應它們碰得到哪些敏感資料。自有的端點感測器（SEAS）與瀏覽器感測器（SBAS）用來找出未登記的 agent、憑證與 MCP server（讓 AI 連接外部工具的標準介面服務）。
- **治理**：指派人類擁有者、套用生命週期與存取政策。
- **防護**：即時授權、威脅偵測與回應、集中式緊急停用（kill switch），並在提示詞送進模型前遮蔽個資。

銷售上分兩個方案：Agentic Business 提供最小權限治理，Agentic Business Plus 加上零常駐權限與臨時授權。

後續更新：

- **AI 寫程式助理治理**（2026-11-13）：支援 Claude、OpenAI Codex、Gemini CLI、GitHub Copilot、Cursor 等端點工具；另新增外露密鑰清冊，找出協作工具與程式庫裡的明文密鑰（[[research_產業合作技術發表_2026-11-15]]）。
- **AWS 整合**（2026-12-01）：Agentic Fabric 作為 Amazon Bedrock AgentCore Gateway 的執行期政策決策點，也就是 agent 每次呼叫工具時由它判定放不放行（[[research_產業合作技術發表_2026-12-02]]）。

### Entro 收購

2026-06-15 宣布收購以色列公司 Entro，條款未揭露。Entro 不需安裝代理程式即可發現 1,000 多種非人類身分與 agent 類型、1,200 多種憑證，涵蓋 70 多個企業資料來源，並提供機器身分的異常偵測與回應（[[research_SailPoint_Agent防護_20261005]]）。公司預計在 FY2027 第三季完成（會計年度 1 月底結束，約為 2026-08 至 10 月）；本庫未收錄交割公告。

### 採用狀況

能看到的證據仍零碎。一家美國通路商 7 月表示，有客戶以 10 萬美元加購 SailPoint 的非人類身分與 agent 模組（[[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]，單一案例）。ZK Research 分析師轉述，一家 Fortune 500 企業的概念驗證找出超過 1 萬個原本不知道的 agent；公司自家研究稱 97% 的 agent 能存取敏感資料，只有 21% 的組織很有把握管得住（[[research_SailPoint_Agent防護_20261005]]，廠商數據）。

## 圖片 / 架構圖

![[報告_Jefferies_資安_20260416_013.png]]

*圖：25 家資安通路商票選誰會在代理式身分安全勝出（可複選最多三家）。2026 年第一季 CyberArk 44%、Microsoft 32%，SailPoint 16%，與 Google、IBM、Okta 同分。SailPoint 在名單上，但不是通路眼中的領先者。（Jefferies，2026-04）*

```mermaid
flowchart LR
    A["人類身分<br/>員工、外包"] --> S["SailPoint<br/>身分治理"]
    B["非人類身分<br/>服務帳戶、密鑰"] --> S
    C["AI agent"] --> S
    S --> D["企業應用、資料、雲端"]
    S --> E["AWS AgentCore<br/>執行期放行判斷"]
    S --> F["資安監控中心<br/>身分脈絡與告警"]
```

*圖：SailPoint 的治理對象與輸出位置。*

## 供應鏈位置

**定位：AI agent 安全裡的身分層。** 沙盒等隔離技術能限制 agent 做什麼，但不能回答是誰建立、誰負責、權限該留多久，這是身分系統的工作（ZK Research 觀點，[[research_SailPoint_Agent防護_20261005]]）。反面意見是 theCUBE 分析師認為 agent 治理橫跨身分、執行環境、應用、資料與監控資料，單一平台很難獨當控制中心，勝負看整合（theCUBE 為 SailPoint 年會付費媒體夥伴；[[research_SailPoint_Agent防護_20261005]]）。

**競爭：對手由四個方向靠近。**

- **登入與身分平台**：Okta 的權限治理輕量、便宜，容易賣給已用它登入的客戶；它的 agent 閘道與緊急停用功能和 SailPoint 重疊。
- **資安大平台**：[[PANW.US(palo alto networks)]] 併入 CyberArk 後同時有特權帳號與機器身分能力。
- **雲端與軟體巨頭**：[[MSFT.US(microsoft)]] 可能靠 Agent 365 掌握 agent 盤點（[[分析_Zscaler與Okta_Agent防護分工_20261005]]）。
- **端點與流量廠商**：SailPoint 自建感測器後，與 [[CRWD.US(crowdstrike)]] 的端點 agent 盤點重疊；[[ZS.US(zscaler)]] 從流量端監控並停用 agent，BMO 認為其主張和身分廠商很像，同時判斷這個市場不會贏者全拿（[[報告_BMO_資安可觀測性_20260612]]）。

Okta 在 2026-09 發起的跨廠商互通聯盟 Blueprint Alliance，創始成員不含 SailPoint（[[分析_資安十強Agent端防護比較_20261005]]）。

**前沿模型的威脅相對有限。** Evercore ISI 認為 AI 寫程式工具較直接衝擊上線前的漏洞掃描類產品，身分這類執行期防護廠商的風險判斷不變（[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]，券商觀點）。

- 本庫目前沒有資安主題的供應鏈頁，上下游關係以 [[分析_資安十強Agent端防護比較_20261005]] 為準。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[OKTA.US(okta)]] | 競爭 | 由登入延伸到權限治理與 agent 身分 |
| [[PANW.US(palo alto networks)]] | 競爭 | 併入 CyberArk，特權帳號與機器身分 |
| [[MSFT.US(microsoft)]] | 競爭 | 平台內建身分與 agent 管理 |
| [[CRWD.US(crowdstrike)]] | 重疊 | 端點 agent 盤點；2026-11 宣布收購 Zscaler（[[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]） |
| [[ZS.US(zscaler)]] | 重疊兼互補 | 管流量，SailPoint 管身分與權限 |
| [[RBRK.US(rubrik)]] | 重疊 | 同樣主打 agent 身分驗證與撤銷 |
| [[AMZN.US(amazon)]] | 合作 | AWS Bedrock AgentCore 整合 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2026-05-11 | Agentic Fabric 發表 | 治理對象擴到 AI agent |
| 2026-06-15 | 宣布收購 Entro | 補非人類身分與憑證發現能力 |
| 2026-08-04 | Agentic Fabric 全面上市、Human Fabric 推出 | agent 產品開始可收費 |
| FY2027 第三季（約 2026-08 至 10 月） | Entro 收購預計完成（本庫未見交割公告） | 整合進度是通路關注的重點 |
| 2026-11-13 | 治理端點上的 AI 寫程式助理 | 進入端點控制 |
| 2026-12-01 | 宣布與 AWS 整合 AgentCore | 治理政策進到執行當下 |
| 2026-12 | AWS IAM account access manager 整合（預計） | 雲端權限整合加深 |

→ 跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **價格競爭**：簡單場景流向較輕量方案，公司以折扣守續約。
> - **NHI 追趕與併購整合**：起步偏晚，Entro 的整合與交付速度是關鍵。
> - **平台化擠壓**：Palo Alto、Microsoft、Okta 可能把身分治理併入更大的套裝。
> - **agent 需求仍早**：通路 7 月談 Okta 時指出，代理式 AI 市場多半仍在累積商機與早期部署階段（[[Cybersec 260707 Evercore_Cybercheck round 1]]）。
> - **資料缺口**：agent 產品的客戶數、經常性收入與定價未見揭露。

## 來源

- [[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]（2026-12-04）
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]（2026-09-29）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）
- [[Cybersec 260707 Evercore_Cybercheck round 1]]（2026-07-07）
- [[報告_BMO_資安可觀測性_20260612]]（2026-06-12）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[報告_Truist_MythosAndDaybreak_20260608]]（2026-06-08）
- [[報告_Jefferies_資安_20260416]]（2026-04-16）
- [[research_產業合作技術發表_2026-11-15]]（原日期未標）
- [[research_產業合作技術發表_2026-12-02]]（原日期未標）
- [[research_SailPoint_Agent防護_20261005]]（原日期未標）

- [[memo_Notion_AceCamp_2027資安預算與AI實驗室競爭_70570562_20261221]]（2026-12-21）

## 相關頁面

- [[時程_2027-2029十二月法說與券商催化劑]]
- [[分析_DevSecOps_AI安全衝擊]]
- [[分析_RBRK_Rubrik]]
- [[分析_AI驅動資安支出2026]]
