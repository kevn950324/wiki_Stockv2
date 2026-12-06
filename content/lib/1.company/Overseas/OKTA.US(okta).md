---
title: "OKTA.US(okta)"
ticker: "OKTA"
market: US
exchange: NASDAQ
sector: Cybersecurity / Identity / IAM / CIAM
tags:
  - 公司/Okta
  - 產業/資安
  - 環節/SaaS平台
  - 主題/身份安全
  - 主題/AI驅動資安
updated: 2026-12-07
aliases:
  - Okta
related_companies:
  - "[[SAIL.US(sailpoint)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[ZS.US(zscaler)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[RBRK.US(rubrik)]]"
---

# OKTA.US(okta)

## 基本資料

Okta 是全球最大的獨立身份安全（Identity）平台，總部位於美國舊金山，2009 年由 Todd McKinnon（CEO）與 Frederic Kerrest 創辦，2017 年在 NASDAQ 上市。公司從企業勞動力身份（Workforce Identity）起家，2021 年收購 Auth0 進入客戶身份（CIAM），2026 年以 Agentic AI 時代的「非人類身份（NHI）」管理為第三成長曲線。

BMO（Keith Bachman）在 2026 年初升評後，將 OKTA 列為**首選（Top Pick）**，認為其從「AI 落後者」感知走向「AI 賦能者」的多重重估支撐當前估值擴張。

**近期財務規模（2026 年 6 月市場資料）**

| 指標 | 數值 | 來源 |
|---|---|---|
| 市值（2026-06-10） | ~$20.4B | BMO |
| 股價（2026-06-10） | $117.50 | BMO |
| NTM EV/FCF（2026-06） | 20.2x（+37% YTD multiple expansion） | BMO |
| Revenue Growth（CY2026E） | 9.8% | BMO |
| Revenue Growth（CY2027E） | 11.4% | BMO |
| EV/CY27E Revenue | 5.1x | BMO |

---

## 核心平台

### 1. Workforce Identity（企業勞動力身份）

- 基礎業務，穩定成長；SSO、MFA、Lifecycle Management
- NRR 穩健，企業端留存率高

### 2. Customer Identity（Auth0 / CIAM）

- 2021 年收購 Auth0，是 OKTA 第二條成長曲線
- Auth for GenAI：讓企業將 OKTA 身份層嵌入 AI 應用，是 2026 年差異化重點

### 3. AI 驅動身份安全（第三曲線：Agentic AI 時代）

| 產品 | 說明 |
|---|---|
| Okta for AI Agents | 管理 AI 代理人的身份、存取與行為監控 |
| Auth for GenAI | 將企業身份驗證整合至 AI 應用（如 Claude Cowork、ChatGPT Enterprise） |
| Identity Governance（IGA） | 企業身份生命週期與合規管理 |
| Privileged Access（PAM） | 特權帳戶管理，傳統 CyberArk 領域的延伸 |
| ISPM（Identity Security Posture Management） | 身份安全態勢管理，含 NHI 發現與治理 |
| Machine Identity / NHI | 非人類身份（代理人、服務帳戶）的治理與監控 |

### Agent 端防護架構（網路搜尋補強，2026-10-05）

Okta 的做法是把 agent 當成身份，在「連線當下」由 IdP 決定授權，而不是在流量層檢查。來源：[[research_Zscaler_Okta_Agent防護_20261005]]（Okta 新聞稿、SiliconANGLE、Auth0 發表文）。

| 產品 | 狀態 | 做什麼（來源描述） |
|---|---|---|
| Agent SSO | 2026-08-24 GA；含在核心 SSO，不另收費 | 支援 Cross App Access 的 agent 連到企業應用或 MCP server 時，登錄為 Universal Directory 的具名身份，發短效且受身份治理的 token，取代靜態憑證；與員工同一管理介面 |
| Okta for AI Agents | 2026-05 起 GA；另購訂閱 | 發現未登錄／shadow agent（瀏覽器、端點、網路偵測）並指派人類負責人；涵蓋非 XAA agent、自訂授權伺服器、服務帳戶、機密、agent 對 agent；存取認證、核准流程、停用（kill switch）、執行期強制 |
| Auth0 for AI Agents | Auth for MCP、OBO Token Exchange 已 GA；FGA Permissions Index 為 Developer Preview；Token Vault（組織支援）、Agent as Principal 原計畫 2026-06 初（前瞻性聲明） | 開發者端：以獨立身份授權 agent、MCP 用戶端驗證、downstream token 換發、大規模權限檢查、多租戶憑證隔離 |
| Cross App Access（XAA） | 開放協定（OAuth 延伸），已列為 MCP 的 Enterprise-Managed Authorization 擴充 | 請求端 app（Claude、Cursor、VS Code、Docker、Zoom）、資源端 app（Asana、Atlassian、Datadog、Figma、Slack、Notion 等）、閘道／框架（Cloudflare、Keycloak、WorkOS、Stytch 等）；25+ 軟體商加入 |

- **動機數據**：Okta《AI Agents at Work 2026》稱僅 34% 組織對 AI agent 套用與員工相同的安全控制（公司自家調查，fact 但屬行銷口徑／中信心）；多數 agent 仍用靜態 API key、一次性 OAuth 授權（公司說法）。
- **商業模式**：Agent SSO 免費當入口，升級 Okta for AI Agents 才有新營收；Agent SSO 已登錄的 agent 升級時不必重新註冊。尚無任何來源揭露 Okta for AI Agents 的 ARR、定價或客戶數，不可推論為已貢獻收入。
- **生態擴張**：2026-05 將平台延伸到 Amazon Bedrock 並開放給對手身份廠商（SiliconANGLE）；Anthropic beta 計畫以 Okta 為 featured IdP，客戶含 Ramp、Webflow、HubSpot。
- **與 ZS 分工**：Okta 決定「agent 是誰、可拿什麼 token」；ZS 看「agent 實際流量與裝置行為」。比較見 [[分析_Zscaler與Okta_Agent防護分工_20261005]]。

#### Oktane 2026 更新：從「發 token」走到「站在執行路徑上」（2026-09-22）

Oktane 的重點是 Okta 不再只在登入時授權，而是用 Agent Gateway 直接站在 agent 與工具之間做即時執行，這讓 Okta 和 MCP 閘道類廠商（[[PANW.US(palo alto networks)]] AI Gateway、[[RBRK.US(rubrik)]] MCP Gateway、[[ZS.US(zscaler)]] AI Broker）正面重疊。來源：[[research_Okta_Zscaler_Agent防護更新_20261005]]（Okta IR 公告 PDF、SiliconANGLE 2026-09-22／09-28）。

| 產品 | 做什麼 | 上市時程（公司口徑，CY） |
|---|---|---|
| Agent Gateway | 位於 agent（如 Claude、Agentforce）與企業工具之間，彙整 MCP server、注入憑證、經 Okta 代理每次工具呼叫並即時記錄 | GA Q3 CY26 |
| Agent Gateway 型 kill switch | 停用 agent 時，閘道立即拒絕該 agent 已持有的所有 token，不必等 token 過期或下游配合；既有停用只擋新 session | GA Q4 CY26 |
| Shadow AI Agent Discovery for Endpoints | 經 [[CRWD.US(crowdstrike)]] Falcon Discover 偵測本機 agent 與 MCP server；另以 Okta Verify 掃描受管裝置 | CrowdStrike 版 EA 中、GA Q4 CY26；Okta Verify 版 EA Q4 CY26、GA Q1 CY27 |
| Agent-to-Agent Connections | 規範哪些 agent 可以呼叫哪些 agent，每次委派留存稽核鏈 | GA |
| Resource Access Certifications | 定期審查 agent 連線，抓常駐或過度權限 | GA（SiliconANGLE） |
| Configuration Designer | 以視覺圖呈現 agent 對資源的連線 | GA Q4 CY26 |
| Okta for AI Agents 延伸到 Customer Identity | 管理面向客戶的 agent | GA Q4 CY26 |
| ITDR（併入 Permiso Security） | 跨 IdP、雲端、SaaS 偵測身份威脅；可比對工具呼叫是否符合原 session 意圖、攔下異常 agent | EA Q4 CY26（美加） |
| Auth0 Agent Gateway／Auth for UCP | 開發者端集中連接 MCP server；讓 agent 以 Universal Commerce Protocol 代使用者購物結帳 | Agent Gateway EA Q1 CY27；UCP EA Q4 CY26 |

- **Blueprint Alliance（2026-09-22）**：Okta 把 2026-03 發表的 agent 安全藍圖擴成開放多廠商參考架構，12 家創始成員含 AWS、[[CRWD.US(crowdstrike)]]、Google Cloud、Wiz、Databricks、Docker、Lovable、Proofpoint、Salesforce、ServiceNow 與 [[ZS.US(zscaler)]]；以 MCP、OCSF、Shared Signals Framework 測試互通，讓一家的 runtime 偵測能觸發其他成員的控制動作。
- **Gartner 數據**（經聯盟轉述，estimate／中信心）：2028 年平均每家全球財星 500 大企業將使用 150,000+ 個 agent；只有 13% 組織認為已有合適的 agent 治理。
- SiliconANGLE 寫 Agent Gateway 與端點偵測「計畫第三季 GA」，與 PDF 一致；截至 2026-10-05 未見 GA 公告，列入待追蹤。

> [!note] 既有關係描述未獲新來源驗證
> 本頁與 ZS 頁寫的「ZS 以夥伴模式整合 Okta 作為 access layer」未出現在本次六篇來源中；新來源只顯示兩家在 agent 控制平面上並行布局。保留既有描述，待查證。
> 2026-09-22 更新：ZS 為 Okta 發起之 Blueprint Alliance 創始成員（[[research_Okta_Zscaler_Agent防護更新_20261005]]），顯示雙方至少在參考架構與訊號互通上合作，但仍不足以證實 access layer 的產品整合。

### 為何身份在 AI 時代更重要

- **IDC 數據**：企業平均每 1 個人類身份對應 >100 個機器身份（Machine Identity），Agentic AI 加速這一趨勢
- **攻擊統計**（Truist 引用）：80-90% 的資安事件來自認證資訊洩露或特權濫用，而非技術漏洞
- **AI 代理人問題**：代理人以用戶身份行動、繼承過度授權，若無 OKTA 類治理，將形成大量未受管的存取路徑

---

## 投資觀察

### BMO Top Pick 邏輯（2026 年初升評）

1. **多重重估支撐**：CY26 Revenue 估值上調僅 +0.8%，但 NTM EV/FCF 倍數 YTD 擴張 37%——說明市場正在重新定價其 AI 身份敘事（非基本面驅動）
2. **非人類身份 TAM 巨大**：Agentic AI 浪潮帶動機器身份爆發，OKTA 有現成的 IAM 基礎建設可延伸
3. **估值仍低於平台同類**：NTM EV/FCF 20.2x vs CRWD 83.5x / PANW 41.7x，若敘事持續重估有明顯上升空間

### 關鍵風險

- 成長率偏低（CY26 9.8%），被分類為「非高速成長」資安股
- 傳統 Workforce Identity 市場競爭激烈（MSFT Entra、Ping 等）
- AI 身份敘事兌現需時（Truist 認為 2027+ 才會真實物化）

---

## 券商評等與目標價

| 報告日 | 券商 | 評等 | 目標價 | 當時股價 | 備註 |
|---|---|---|---|---|---|
| 2026-06-08 | Truist Securities | Buy | — | $118.72 | AI Agents 身份敘事 |
| 2026-06-10 | BMO Capital Markets | Outperform（Top Pick） | $120 | $117.50 | 上漲空間 2.1% |

---

## 相關公司

| 關係 | 公司 | 備註 |
|---|---|---|
| 主要競品（IAM） | CyberArk → [[PANW.US(palo alto networks)]] | 特權存取 + 機器身份，已被 PANW 收購 |
| 相關（Identity Governance） | [[SAIL.US(sailpoint)]] | IGA 領域直接競品 |
| 整合夥伴 | [[ZS.US(zscaler)]] | ZS 使用 Okta 作為 access layer；ZS 自己做 governance layer |
| 競品（MSFT 原生） | MSFT Entra（未建頁） | 企業 Azure 原生身份，OKTA 最大存在性威脅 |
| 合作／整合 | [[CRWD.US(crowdstrike)]] | 端點影子 agent 偵測經 Falcon Discover；同為 Blueprint Alliance 創始成員（2026-09-22） |
| 整合方 | [[RBRK.US(rubrik)]] | Rubrik Agent Identity 整合 Okta 與 Entra ID 延伸企業身份（2026-08）；來源 [[research_Rubrik_Agent防護_20261005]] |
| 相關技術 | [[技術_可觀測性]] | 身份安全資料可觀測性 |

---

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註／來源 |
|---|---|---|---|---|
| 2026-05（約 21 日） | Auth0 for AI Agents：Auth for MCP、OBO Token Exchange GA | 產品發表 | ⭐⭐ | [[research_Zscaler_Okta_Agent防護_20261005]]，fact／高 |
| 2026-06-23 | Cross App Access 生態擴至 25+ 軟體商，成為 MCP 授權擴充 | 生態／標準 | ⭐⭐ | 同上，fact／中（SiliconANGLE 轉述） |
| 2026-08-24 | Agent SSO GA，含於核心 SSO | 產品 GA | ⭐⭐⭐ | [[research_Zscaler_Okta_Agent防護_20261005]]，fact／高 |
| 2026-09-22 | Oktane 2026：Agent Gateway、kill switch、端點影子 agent 偵測；成立 Blueprint Alliance | 產品／聯盟 | ⭐⭐⭐ | [[research_Okta_Zscaler_Agent防護更新_20261005]]，fact／高 |
| Q3 CY26 | Agent Gateway GA（公司目標） | 產品 GA | ⭐⭐⭐ | 同上，estimate／中；截至 2026-10-05 未見 GA 公告 |
| Q4 CY26 | Agent Gateway kill switch、Configuration Designer、CrowdStrike 端點偵測 GA；Permiso ITDR EA | 產品 | ⭐⭐ | 同上，estimate／中 |

---

## FY3Q27 法說（國泰 Call Memo，2026-12-02）

- **實績（fact／高）：** FY3Q27 營收 US$8.34 億、Non-GAAP 毛利率 82.00%、營益率 26.74%、EPS US$1.04；總 RPO 突破 US$50 億，ACV 逾 US$100 萬客戶數年增逾 20%；新產品占 bookings 逾 30%（OIG 最大），納入任一新產品的交易平均 ACV 約 +40%。
- **大單：** 簽下公司史上前兩大合約——Fortune 100 零售業新 workforce identity 客戶（汰換地端舊系統），以及既有 Fortune 100 客戶擴約並新增 Okta for AI Agents、ISPM，ACV 約 +60%。
- **AI 代理身分：** AI 客戶數季增逾一倍，首度拿下未以 Okta 為身分提供者的客戶；Okta for AI Agents 自 4 月 30 日上市，目前對整體業績尚不具重要性，管理層認為成為代理身分 system of record 的長期規模可能超越現有業務。Auth0 for UCP 進入 early access，並成為 Personal Agent Protocol 設計夥伴；近期納入 S&P 500。
- **通路：** 合作夥伴來源業務成長逾 130%，夥伴參與交易規模約為直銷 4 倍，前 20 大交易皆有夥伴；AWS Marketplace 累計銷售不到兩年由 US$10 億增至 US$20 億。美國聯邦前 10 大交易占 3 筆，後量子加密法規帶動舊系統升級。
- **財測（guidance／高）：** FY4Q27 營收年增 10–11%、cRPO 年增 12–13%、Non-GAAP 營益率 24–25%（重啟銷售產能擴充與研發投資）、FCF margin 28–30%；FY27 營收年增 11%、營益率 26%、FCF margin 30%。
- 來源：[[活動_OktaOKTA_國泰CallMemo_20261202]]（2026-12-02；公司說法／高）。

### 主題追蹤頁補充（Notion，2026-12-04）

- 補充數字：FY3Q27 營收年增 12%、優於預期約 2%；cRPO 26.71 億美元（年增 15%）；NRR 由 107% 升到 109%；FY27 營收成長財測上調至 11%；Okta for AI Agents 客戶數季增逾一倍。研究頁判斷「身分安全護城河的疑慮這一季沒有在數字上出現」，但 FY4Q27 non-GAAP 營業利益指引低於預期約 6%。（fact＋研究頁判讀／中）
- 反面證據：財報前 preview 稱 Okta for AI Agents 正式部署比例仍低於 5%；AC 專家（11-24）認為 PANW 不到 10 個月完成 CyberArk 遷移，identity 遷移成本不再是堅固壁壘。研究頁維持 CRWD、PANW、OKTA 為主題龍頭，OKTA 位階為「觀察」。
- 來源：[[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]。

## 來源

- [[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]] — Notion 主題追蹤頁，2026-12-04；FY3Q27 NRR、cRPO 與 Agent 產品部署比例。

- [[活動_OktaOKTA_國泰CallMemo_20261202]] — FY3Q27 法說（國泰，2026-12-02）：RPO 破 US$50 億、史上前兩大合約、AI 代理身分客戶倍增。
- [[research_Zscaler_Okta_Agent防護_20261005]] — 網路搜尋（Okta 新聞稿、SiliconANGLE、Auth0），Agent 身份與 Cross App Access，2026-10-05 擷取。
- [[research_Okta_Zscaler_Agent防護更新_20261005]] — 網路搜尋，2026-10-05 擷取：Oktane 2026 產品公告 PDF（Okta IR，2026-09）、SiliconANGLE（2026-09-22、09-28）。
- [[research_Rubrik_Agent防護_20261005]] — 網路搜尋，2026-10-05 擷取：Rubrik Agent Identity 整合 Okta（2026-08）。
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]] — Evercore ISI，2026-09-29；正文將本公司列為核心 runtime 防護廠商，近期直接替代風險仍較集中於上線前工作流（券商 thesis／中信心）；本次只補來源追溯，跨公司財務附表保留於 Raw。

- [[報告_Truist_MythosAndDaybreak_20260608]] — Truist，Rise of the Models，2026-06-08
- [[報告_UBS_Gartner資安峰會_20260609]] — UBS，Gartner 安全峰會，2026-06-09
- [[報告_BMO_資安可觀測性_20260612]] — BMO，資安可觀測性（OKTA Top Pick），2026-06-12
- [[報告_Jefferies_資安_20260416]] — Jefferies VAR Survey（Agentic Identity），2026-04-16

- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[Cybersec 260609 UBS_Themes from Gartner security conference]]（2026-06-09）
- [[Cybersec 260714 UBS_Positive June Q checks]]（2026-07-14）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）

- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）

- [[memo_國泰證期_晨會聯電台光電台燿穩懋鴻勁_20261029]]（2026-10-29）
- [[活動_ServiceNowNOW_國泰CallMemo_20261028]]（2026-10-28）

- [[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]（2026-10-30）

## 相關頁面

- [[分析_Zscaler與Okta_Agent防護分工_20261005]] — Agent 端防護的流量層 vs 身份層分工。
- [[分析_資安十強Agent端防護比較_20261005]] — 十家資安公司 agent 控制點與上市進度比較。
- [[分析_DevSecOps_AI安全衝擊]] — 2026-09-29 Evercore 的上線前／runtime 替代風險框架。

- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[時程_2026AI軟體與軍工AIoT催化劑]]
- [[分析_AI驅動資安支出2026]]

### 2026-10-22 NVIDIA 代理安全平台

- Okta 列名 NVIDIA OpenShell 平台投影片；作者認為 agent 需要身分、憑證與權限管理，身分管理需求為新增，Okta 與 CrowdStrike 偏受惠。來源：[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（大叔美股筆記，2026-10-22；整理媒體報導與作者觀點，信心中）
- [[WDAY.US(workday)]]（AI Agent 普及同受惠，國泰 2026-11-25）
