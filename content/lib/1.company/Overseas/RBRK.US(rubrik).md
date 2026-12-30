---
title: "RBRK.US(rubrik)"
ticker: "RBRK"
market: US
exchange: NYSE
sector: Cybersecurity / Data Security / Cyber Resilience
tags:
  - 公司/Rubrik
  - 產業/資安
  - 環節/SaaS平台
  - 主題/資料安全
  - 主題/AI驅動資安
updated: 2026-12-25
aliases:
  - Rubrik
  - RBRK
  - Rubrik Agent Cloud
  - Agent Rewind
related_companies:
  - "[[CRWD.US(crowdstrike)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[SAIL.US(sailpoint)]]"
  - "[[DDOG.US(datadog)]]"
  - "[[OKTA.US(okta)]]"
  - "[[Anthropic（未）]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[MSFT.US(microsoft)]]"
---

# RBRK.US(rubrik)

## 基本資料

Rubrik 是做「資料安全與網路韌性」的軟體公司。網路韌性指的是企業被攻破之後，仍能在可接受的時間內把業務救回來。它從企業備份起家，現在的主平台 Rubrik Security Cloud（RSC）保護資料中心、公有雲與 SaaS（訂閱制線上軟體）裡的資料，再往外延伸到身份保護，以及管理 AI agent（能自己呼叫工具、執行任務的 AI 程式）的 Agent Cloud。

它和防毒、防火牆廠商的差別在出發點：Rubrik 假設入侵一定會發生（assume breach），賣的是「事後能乾淨、快速地復原」。和傳統備份廠的差別，則是把備份資料拿來做敏感資料分類、存取關係分析與自動復原，接觸的決策者也因此從維運團隊擴大到資安長、資訊長，並間接觸及董事會（[[報告_BMO_資安可觀測性_20260612]]）。

營收以訂閱為主。截至 2026-04-30 的一季，營收 3.87 億美元（年增 39%），其中訂閱營收 3.74 億美元；訂閱 ARR（年化經常性收入，即現有訂閱換算成一年的金額）15.7 億美元、年增 32%；年訂閱金額 10 萬美元以上的客戶有 2,946 家、年增 24%（[Rubrik FY2027 Q1 財報新聞稿](https://ir.rubrik.com/news-events/press-releases/news-details/2026/Rubrik-Reports-First-Quarter-Fiscal-Year-2027-Financial-Results)，公司揭露；之後的季度尚未收進 wiki 原始資料）。管理層預期舊客戶遷移到 RSC 在 FY2027（至 2027-01）底大致完成，並預期未來幾季雲端版占 ARR 比重升到約九成，之後升幅趨緩（[[報告_BMO_資安可觀測性_20260612]]）。

## 核心技術／競爭優勢

**1. 手上握有乾淨的復原點。** 勒索攻擊後最難的不是「有沒有備份」，而是確認還原回去的資料不含惡意程式。Rubrik AI 的預先復原引擎（Preemptive Recovery Engine）在平時就索引、分類資料並掌握誰能存取；客戶也事先定義「最小可行業務」（MVB，維持營運非救不可的系統），出事時由 agent 執行復原、人負責監督與批准（[[報告_BMO_資安可觀測性_20260612]]）。

**2. 把時間點還原能力搬到 AI agent。** 多數廠商主打在 agent 做壞事之前攔下，Rubrik 另外提供 Agent Rewind：agent 刪錯紀錄、改壞資料後，精準撤銷那些變更。第三方評論認為這比語意治理更難被複製，因為它仰賴 Rubrik 既有的日誌、變更擷取與時間點還原底層，競爭者得自建或授權；但能否長期守住仍未證明（[[research_Rubrik_Agent防護_20261005]]，beri.net 觀點）。

**3. 跨平台。** 各大雲端與模型平台都在做內建的 agent 控管，但只管自家。Rubrik 的主張是一套控管與復原同時涵蓋多家平台，適合混用多朵雲的大型企業；只押單一雲的客戶，內建工具可能就夠用（[[research_Rubrik_Agent防護_20261005]]，第三方評論）。

**4. 通路回饋支持「韌性」定位。** 一家資安經銷商在 2026 年 7 月表示，Rubrik 與其他資料保護廠正面競爭時靠資安訴求勝出，微軟環境方案與身份韌性反應好，該經銷商的 Rubrik 生意達數千萬美元（[[Cybersec 260707 Barclays_Security VaR Call]]）。另一家生意規模僅數百萬美元的經銷商稱當季年增 26%（[[Cybersec 260710 Barclays_Another Security VaR Call]]）。兩者都是單一經銷商樣本。

## 產品與應用

### 資料保護與復原（核心業務）

涵蓋資料中心、雲端、SaaS 三種環境的備份與乾淨復原。下一步是 Autonomous Business Recovery for Cloud Applications（2026-06 為非公開預覽）：平時先盤點一個雲端應用和它依賴的網路、運算、資料，驗證乾淨的復原點並預建復原順序，出事時整套重建，而不是一個資源一個資源還原（[[research_Rubrik_Agent防護_20261005]]）。

### 資料安全與身份

- **DSPM（資料安全態勢管理）**：找出敏感資料放在哪、誰能存取、有沒有暴露。券商把 Rubrik 列在防止大型語言模型外洩敏感資料、保護訓練與推論資料這兩類的供應商之中（[[報告_Truist_MythosAndDaybreak_20260608]]）。
- **身份韌性**：攻擊者常先拿下身份系統，因此身份設定本身也要能備份與回復。BMO 指身份方案一年內做到約 5,000 萬美元（報告未寫明口徑）（[[報告_BMO_資安可觀測性_20260612]]）。2026-06 公司宣布收購 Strata 並推出身份回復功能（新聞稿標題，細節未收錄）（[[research_Rubrik_Agent防護_20261005]]）。

### Rubrik Agent Cloud（agent 治理與復原）

2025-10 首發（當時僅開放部分客戶搶先體驗），2026-08 加入 Agent Identity 後功能分四塊（[[research_Rubrik_Agent防護_20261005]]）：

- **可觀測**：自動找出企業裡有哪些 agent 和 MCP 伺服器（MCP 是讓 agent 呼叫外部工具的通用協定）、能碰什麼資料、違反過哪些政策。
- **執行期安全**：SAGE（語意 AI 治理引擎）判斷 agent「打算做什麼」，再對照政策放行或阻擋，不只比對固定規則。
- **Agent Identity**（2026-08 Black Hat 發表）：每次工具呼叫才即時發一張短效、限定範圍的通行權杖（token），agent 不再長期持有權限；與 Okta、Microsoft Entra ID 整合，沿用企業既有身份目錄。
- **Agent Rewind**：撤銷 agent 的誤動作。

平台支援方面，2026-04 支援 Google Gemini Enterprise（未公布定價與正式上市日）；2026-06-09 支援 Claude Code 與 Claude Cowork 的版本正式上市，另外持續保存 GitHub 與 Azure DevOps 程式庫的不可變快照（存在程式庫外，即使被強制覆寫歷史或刪掉所有分支也能還原），並備份、監控 CLAUDE.md、工具權限、skills 等 agent 設定是否被竄改。Cognizant、Deloitte、LTM、HCLTech、NTT Data、Wipro 六家系統整合商負責轉售與內嵌（[[research_Rubrik_Agent防護_20261005]]）。

### Annapurna（非結構化資料供 AI 使用）

在檔案原地掃描、索引數十億個檔案並產生可查詢的目錄，讓資料團隊只抽取訓練或推論需要的部分，不必整批複製。2026-06 開放給合格的企業夥伴（[[research_Rubrik_Agent防護_20261005]]）。BMO 認為仍屬早期（[[報告_BMO_資安可觀測性_20260612]]）。

## 圖片 / 架構圖

```mermaid
flowchart LR
    A[AI agent 發出 MCP 工具呼叫] --> C1[SAGE 語意評估<br/>意圖、參數、影響]
    C1 --> C2[基礎設施層<br/>存取政策]
    C2 --> C3[驗證 agent 身份<br/>發單次短效 token]
    C3 --> T[企業工具 / API]
    C1 -. 未授權寫入 .-> X[執行前阻擋]
    T -. 事後發現誤動作 .-> R[Agent Rewind 撤銷]
```

*圖：依公司 Agent Identity 新聞稿整理的三道檢查與事後撤銷（概念圖，非官方架構圖）。*

![[報告_Truist_MythosAndDaybreak_20260608_005.png]]

*圖：agent 系統的威脅分布（資料來源為 Palo Alto Networks，由 Truist 引用）。記憶、規劃、工具呼叫到多 agent 互傳每一層都有各自的攻擊面，例如記憶污染、權限被盜、工具誤用，所以只在入口防守不夠，需要執行期控管與事後復原。（[[報告_Truist_MythosAndDaybreak_20260608]]）*

## 供應鏈位置

**上游與通路。** Rubrik 是軟體平台，但地端部署要搭配備份硬體。2026 年 7 月經銷商提到，業界正在留意零組件短缺拉長備份硬體交期，該經銷商也在密切觀察，但認為到目前為止 Rubrik 對客戶仍有價值（[[Cybersec 260707 Barclays_Security VaR Call]]）。銷售靠資安經銷商與系統整合商；agent 產品另透過六家大型整合商。

**下游與需求。** AI 讓發動攻擊的成本趨近於零、入侵時間縮短，人工復原跟不上，這是券商看好備份與復原需求上升的理由（[[報告_BMO_資安可觀測性_20260612]]）。通路調查指復原與韌性預算是在 AI 專案預算之外的優先項目（[[Cybersec 260707 Evercore_Cybercheck round 1]]）。公司估 2029 年總潛在市場（TAM）1,250 億美元、年複合成長 20%，其中含 AI 相關 400 億美元（[[報告_BMO_資安可觀測性_20260612]]，公司估計）。

**競爭。**

- **備份與韌性**：主要對手是 Veeam、Commvault、Cohesity 與 Dell、IBM 等傳統廠商。Veeam 自稱是資料複寫與保護市場市占第一（IDC 分類）、ARR 21 億美元，在客戶概念驗證（PoC）中與 Rubrik 競爭時勝率 60–65%（[[報告_BMO_資安可觀測性_20260612]]，對手自述，不是 Rubrik 的勝率）。Veeam 併入 Securiti AI 取得 DSPM，也在走同一條「備份加資料治理」路線。
- **資料安全**：另一家經銷商把資料安全看成 Varonis 與某家未上市 DSPM 廠的兩強競爭（[[Cybersec 260710 Barclays_Another Security VaR Call]]），顯示 Rubrik 在這一塊並非公認領先者。
- **Agent 治理**：Google、AWS、Microsoft 的內建控管，以及 Wiz、Okta、SailPoint、Zscaler 等都在搶同一層。BMO 認為這是新品類、可能需要新的買方預算，客戶仍在評估（[[報告_BMO_資安可觀測性_20260612]]）。

wiki 目前沒有資安供應鏈頁。相關主題：[[分析_AI驅動資安支出2026]]、[[分析_資安十強Agent端防護比較_20261005]]、[[分析_RBRK_Rubrik]]、[[技術_EDR與XDR]]。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[OKTA.US(okta)]] | 身份整合夥伴／部分重疊 | Agent Identity 沿用 Okta 身份；雙方也都做 agent 權限控管 |
| [[MSFT.US(microsoft)]] | 整合平台／競爭 | Entra ID、Azure DevOps 整合；微軟環境方案需求佳；Copilot Studio 自有治理 |
| [[Anthropic（未）]] | 平台合作 | 合作推出 Claude Code／Cowork 版 Agent Cloud |
| [[GOOGL.US(alphabet)]] | 平台合作／競爭 | 支援 Gemini Enterprise 與 Cloud SQL；Google 同時自建 agent 控管 |
| [[CRWD.US(crowdstrike)]] | 合作夥伴 | 2025-09 擴大身份韌性合作 |
| [[SAIL.US(sailpoint)]] | agent／身份治理重疊 | 同樣主張管理 agent 身份與行為 |
| [[PANW.US(palo alto networks)]] | 資安平台同業 | 同受 AI 資安支出帶動；agent 防護層可能重疊 |
| [[DDOG.US(datadog)]] | 同業比較 | 僅同列資安與可觀測性研究範圍，未見直接業務關係 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2025-08 | Agent Rewind 發表 | 備份能力第一次延伸到撤銷 agent 動作 |
| 2025-09 | 與 CrowdStrike 擴大身份韌性合作 | 身份保護的通路與整合 |
| 2025-10 | Agent Cloud 首發（限量搶先體驗） | 進入 agent 治理新品類 |
| 2026-04 | 支援 Gemini Enterprise | 跨平台主張的第一步 |
| 2026-06 | Claude 版正式上市、Rubrik AI、Annapurna、六家整合商 | 從備份工具走向以 agent 操作的平台 |
| 2026-08 | Agent Identity 發表（未見正式上市日） | 由事後撤銷往事前權限控管延伸 |
| 2027-01（FY2027 底） | 雲端版遷移大致完成 | 之後訂閱 ARR 與營收成長率應趨於一致 |

→ 跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]。

## 風險與注意事項

> [!warning] 風險
> - **Agent 產品變現不確定**：新品類、可能需要新預算，供應商眾多；2026-04 支援 Gemini 的版本發表時，公司未揭露定價或採用數（[[research_Rubrik_Agent防護_20261005]]，第三方評論）。
> - **平台內建替代**：雲端與模型廠若內建撤銷功能，跨平台第三方的定價空間會縮小。
> - **備份同業走同一方向**：Veeam 等對手也在加入資料治理與 agent 控管，差異化可能縮小。
> - **硬體交期**：備份硬體缺料可能延後部署。
> - **稀釋**：股權薪酬仍偏高，公司承諾逐步把年稀釋降到低個位數（[[報告_BMO_資安可觀測性_20260612]]）。
> - **調查數據為自家發布**：Rubrik Zero Labs 稱 86% 資訊與資安主管預期 agent 一年內超出既有防護、僅 23% 能完整掌握環境中的 agent（[[research_Rubrik_Agent防護_20261005]]），屬廠商調查。

## 來源

- [[Cybersec 260710 Barclays_Another Security VaR Call]]（2026-07-10）
- [[Cybersec 260707 Barclays_Security VaR Call]]（2026-07-07）
- [[Cybersec 260707 Evercore_Cybercheck round 1]]（2026-07-07）
- [[報告_BMO_資安可觀測性_20260612]]（2026-06-12）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[報告_Truist_MythosAndDaybreak_20260608]]（2026-06-08）
- [[research_Rubrik_Agent防護_20261005]]（原日期未標）

- [[memo_Notion_AceCamp_2027資安預算與AI實驗室競爭_70570562_20261221]]（2026-12-21）
