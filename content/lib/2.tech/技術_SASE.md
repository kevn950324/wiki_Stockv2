---
title: "技術_SASE"
tags:
  - 技術/SASE
  - 技術/零信任
  - 產業/資安
updated: 2026-11-13
image_status: "待補來源圖"
aliases:
  - SASE
  - Secure Access Service Edge
  - 安全存取服務邊緣
  - SSE
  - Security Service Edge
  - ZTNA
  - Zero Trust Network Access
  - SWG
  - Secure Web Gateway
  - CASB
  - Cloud Access Security Broker
  - Zero Trust Branch
  - Zero Trust Cloud
  - Zero Trust for Agents
  - 零信任
  - WAF
  - Web Application Firewall
---

# 技術_SASE

## 定義與架構

**SASE（Secure Access Service Edge，安全存取服務邊緣）** 是 Gartner 2019 年提出的雲端安全架構框架，將網路（SD-WAN）與安全（SSE）功能整合至單一雲端交付平台。核心理念是：安全功能不再在企業資料中心執行，而是在靠近用戶與資料的邊緣節點（PoP）執行。

### SASE 的組成

| 類別                  | 代表技術                         | 說明                        |
| ------------------- | ---------------------------- | ------------------------- |
| **SD-WAN**          | 軟體定義廣域網路                     | 替代 MPLS，動態路由企業流量          |
| **ZTNA**            | Zero Trust Network Access    | 取代 VPN 的零信任遠端存取；最小化存取原則   |
| **SWG**             | Secure Web Gateway           | 過濾網路流量中的惡意軟體、釣魚、DLP       |
| **CASB**            | Cloud Access Security Broker | 管控員工對 SaaS 應用的存取行為        |
| **FWaaS**           | Firewall-as-a-Service        | 雲端防火牆，跨分支與遠端用戶一致執行        |
| **CSPM / DSPM（延伸）** | 雲端 / 資料安全態勢管理                | 新增雲端工作負載可視性（部分廠商延伸入 SASE） |

### SSE（Security Service Edge）

SSE 是 SASE 的安全子集（不含 SD-WAN），由 Gartner 2022 年正式命名：

```
SASE = SD-WAN（網路）+ SSE（安全）
SSE  = ZTNA + SWG + CASB（+ 選配：CASB, DLP, RBI, FWaaS）
```

---

## 圖解

```mermaid
flowchart LR
    S[員工、裝置與工作負載] --> E[雲端安全服務邊緣 SSE]
    E --> I[網際網路與 SaaS]
    E --> P[私有應用]
    E --> C[存取驗證、流量檢查與資料政策]
    N[SD-WAN 網路層] --- E
    classDef core fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef customer fill:#fff3bf,stroke:#f08c00,color:#111;
    classDef process fill:#d0bfff,stroke:#7950f2,color:#111;
    class E core;
    class S,I,P customer;
    class C,N process;
```

圖說：SSE 是安全控制層，結合 SD-WAN 才構成完整 SASE；依本頁定義與 RBC（2026-09-24）零信任存取描述整理。本批來源僅有文字、財務表與股價圖，無適合說明 SASE 原理的來源圖，因此以概念圖補位。

## 市場現況（2026 年 Q1-Q2）

### Jefferies VAR 調查（2026-04-16，N=25 增值經銷商）

| 廠商                    | 2H26 vs 1H26 net score（加速預期） | 1Q26 performance delta（yoy vs 平均） |
| --------------------- | ---------------------------- | --------------------------------- |
| **PANW**（Prisma SASE） | **+64%**（全場最高）               | -3.4%（低於平均）                       |
| ZS                    | +12%                         | -1.8%                             |
| NET（Cloudflare One）   | —                            | **-0.4%**（最佳，即最接近平均）              |
| FTNT（Fortinet）        | +16%                         | -1.2%                             |
| 平均                    | +20%                         | -1.6%                             |

**解讀**：PANW 雖然 1Q26 偏弱（季節性），但 VARs 對其 2H26 的恢復信心最高，驗證了「短期慢、長期快」的 SASE 整合策略。

### 為何 SASE 仍是最大資安支出驅動

1. **VPN 終結浪潮**：ZTNA 取代 VPN 的採用仍在早期（企業 VPN 存量巨大）
2. **混合辦公固化**：疫情後的混合辦公成為常態，SASE 的邊緣安全架構更適配
3. **AI Agent 新需求**：AI 代理人需要「非人類身份」的安全存取路徑，SASE 是最自然的控制層
4. **Branch 到 Cloud 整合**：取代分支辦公室的傳統防火牆 + MPLS 架構，單一廠商 SASE 降低複雜度

---

## AI 時代的 SASE 延伸：Agentic 安全

### Check Point 的 AI Defense Plane 整合

Check Point 在 2026-07-30 法說發布 AI Network Firewall，並表示 AI Defense Plane 將嵌入網路、私有／公有雲與 SASE。其定位不是另立一套孤立的 AI gateway，而是把 AI app、agent、prompt 與 model interaction 的可視性、存取控制與資料保護放進既有 firewall／hybrid mesh 管理架構；公司表示 SASE 已準備擴展至企業級，正整合至 unified management。這是公司產品路線與管理層展望，尚待客戶採用與 ARR／billings 驗證。

2026 年的新需求：AI 代理人在企業中以非人類身份存取大量系統，SASE 廠商開始延伸為 AI 代理人提供流量過濾與治理功能：

| 廠商       | AI Agent 相關 SASE 功能                                      |
| -------- | -------------------------------------------------------- |
| **ZS**   | AI Broker（MCP 通訊安全）、ZAgent Framework、Symmetry（身份-資料連結圖譜） |
| **NET**  | AI Gateway（LLM 流量管控）、Workers（邊緣 AI 執行環境）、MCP 安全          |
| **PANW** | Cortex AISPM（AI Shadow IT 發現）、Precision AI（AI 流量分類）      |
| **CRWD** | Falcon Exposure Management（AI 攻擊面）、Charlotte AI（AI-SOC）  |
| **CHKP** | AI Network Firewall、AI Defense Plane；將 AI agent／LLM 流量與既有 firewall、cloud 與 SASE 管理整合 |

---

## 主要廠商定位

| 廠商 | 市場定位 | 差異化 |
|---|---|---|
| [[PANW.US(palo alto networks)]] | **單一廠商 SASE 市占第一**（VAR 數據） | PAN-OS 硬體刷新 + 軟體 SASE 整合；Cortex XSIAM 延伸至 SOC |
| [[ZS.US(zscaler)]] | **純 SSE / 零信任專家**，最大 SSE 市占 | 150+ PoP 節點最廣；Zenith Live 26 AI 新品；估值最便宜 |
| [[NET.US(cloudflare)]] | **邊緣網路 + SASE 整合**（全球 300+ PoP） | AI Gateway 兼具 LLM 安全；Workers 開發者生態；最低延遲 |
| FTNT（Fortinet） | **硬體防火牆 + SASE 混合** | ASIC 硬體優勢；SMB 市場強；對 AI 敘事貢獻少 |

---

## 競爭格局觀察

### 單一廠商 SASE vs 最佳個案（Best-of-Breed）

- **單一廠商 SASE**（PANW）：整合 SD-WAN + SSE + SIEM + SOAR，管理複雜度低但鎖定效應深
- **SSE 純粹廠商**（ZS）：不含 SD-WAN，聚焦零信任存取；需搭配第三方 SD-WAN（Meraki / Aruba）
- **邊緣混合型**（NET）：CDN + DDoS + Zero Trust + AI Gateway，定位介於網路基礎建設與 SASE 之間

### Jefferies 2026 年 VAR 的 SASE 硬體刷新觀察

- 56% VARs 預期 PANW 的網路安全設備刷新集中在 2026 年（44% 特別集中在 2H26）
- 刷新週期每 5-7 年一次，2026 年是重要催化劑——屬於 PANW 獨家的周期性利多

---

## 相關技術

- [[技術_可觀測性]] — SASE + 可觀測性整合（DDOG 安全模組在 SASE 架構中的位置）
- [[技術_EDR與XDR]] — SASE 的流量保護與 EDR 的終端保護形成互補防線

## 2026Q2–Q3 AI 安全與通路觀察

- UBS（2026-06-09／07-14）與 Truist（2026-06-08）指出，SASE／Zero Trust 是 AI agent 存取控制、資料外洩防護與影子 AI 治理的重要控制點，但企業多先評估既有平台，尚未全面啟動獨立 AI 安全採購。
- Barclays（2026-07-07）觀察 ZS 大型交易管線仍在，但以既有客戶續約／加購為主；Wells Fargo（2026-07-20）則觀察 Cloudflare 在 SASE／SSE 動能排名上升，競爭加劇。
- 技術驗證重點由「是否採用 SASE」轉向 AI 流量可視性、代理身份政策、資料／提示防護與跨平台整合；新 logo、加購率與折扣紀律是商業化驗證點。

## 2026-09 商業化：安全控制點與計價維度

Barclays（2026-09-29）的 [[報告_Barclays_Zscaler_投資人日預覽_20260929]] 指出 [[ZS.US(zscaler)]] 從員工 ZIA／ZPA 席次，延伸至 Branch 裝置、Cloud 工作負載或流量、部分 Data Security 的資料量與 Security for AI 的 Token／消耗量；這是該公司的產品描述，不推定其他 SASE 廠商使用相同計價方式。

| 模組／控制點 | 原理與流程 | 判斷指標／投資觀察 |
|---|---|---|
| ZTNA／私有應用存取 | 驗證身份與政策後連接授權應用；RBC 描述 inside-out 連接，未授權者看不到應用 | 替換 VPN、應用覆蓋率、連線延遲與留存；流量增加不等於使用者席次增加 |
| Branch／Cloud | 將零信任政策延伸到裝置及工作負載的連線 | 裝置／工作負載部署量、可收費流量、新客戶取得與產品占比 |
| AI 流量與資料防護 | 檢查 agent／AI 使用脈絡與資料政策，連接既有控制點 | Token／流量定價、加購率、單位防護成本與續約紀律 |

與只做上線前程式碼掃描的工具相比，SASE／SSE 需處理生產環境連線與政策執行。Evercore ISI（2026-09-29）認為此嵌入式控制層的直接替代風險較低，屬 thesis／中信心；AI 同時改善漏洞發現與攻擊能力，不能解讀為 SASE 永久免疫。來源：[[報告_RBC_Zscaler_CRO交接_20260924]]、[[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]]。

**瓶頸與風險**：身份／資料政策整合須符合客戶既有環境；裝置與流量擴張可能增加基礎設施成本；多產品綁售、替代競爭與折扣可能抵銷新增用量的收入。應以 [[分析_Zscaler_CRO交接與非席次計價_20261005]] 的 NNARR／新客戶／用量收入驗證框架追蹤。

## 2026-11 事件需求與付費轉換

[[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]]（Notion日期2026-11-04）認為漏洞事件後零信任與WAF較早取得預算，採購可能落後一至兩季，屬匿名專家estimate／低信心。WAF主要保護Web應用請求，ZTNA管理身份至應用的存取，兩者控制點不同；同一供應商可同時提供，不能由WAF事件需求直接推估SASE席次。

商業驗證依序看事件諮詢、試用／POC、正式部署、模組加購與續約擴張。內部AI程式碼審查不等於對外安全產品收入；該來源未附一致的漏洞識別及官方公告，因此不採其名稱作修補依據。[[NET.US(cloudflare)]]等廠商的增量需求仍需付費合約支持。框架見[[分析_零信任與WAF需求到付費轉換_20261104]]。

## 相關公司

- [[PANW.US(palo alto networks)]]
- [[ZS.US(zscaler)]]
- [[NET.US(cloudflare)]]
- [[CRWD.US(crowdstrike)]]
- [[DDOG.US(datadog)]]

## 來源

- [[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]] — AceCamp匿名專家，2026-11-04日期欄；事件至採購時間估計，未外部查證。

- [[報告_Barclays_Zscaler_投資人日預覽_20260929]] — Barclays，2026-09-29。
- [[報告_RBC_Zscaler_CRO交接_20260924]] — RBC Capital Markets，2026-09-24。
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]] — Evercore ISI，2026-09-29。

- [[報告_Jefferies_資安_20260416]] — Jefferies VAR Survey（SASE 最大催化劑），2026-04-16
- [[報告_JPMorgan_資安_20260427]] — JPM，AI 時代資安，2026-04-27
- [[報告_BMO_資安可觀測性_20260612]] — BMO，資安可觀測性（Zenith Live 26 ZS SASE 新品），2026-06-12
- [[報告_Truist_MythosAndDaybreak_20260608]] — Truist，Agentic Security Stack，2026-06-08

## 相關頁面

- [[技術_後量子密碼PQC]]
- [[分析_Fortinet硬體成長到服務認列的驗證_20260507]]
- [[分析_資安十強Agent端防護比較_20261005]]
- [[分析_Check Point_GTM轉型與AI資安2026]]
- [[FTNT.US(fortinet)]]
- [[CHKP.US(check point software)]]
- [[CHKP_2Q26_Earnings_Presentation]] — Check Point，2026-07-30
- [[Check Point Software Technologies Ltd Earnings Call 2026730 DN000000003114523854 (1)]] — Bloomberg transcript，2026-07-30
- [[分析_DevSecOps_AI安全衝擊]]
- [[分析_Zscaler與Okta_Agent防護分工_20261005]]
