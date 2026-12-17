---
title: "PANW.US(palo alto networks)"
ticker: "PANW"
market: US
exchange: NASDAQ
sector: Cybersecurity / SASE / AI-SOC / Cloud Security
tags:
  - 公司/PANW
  - 產業/資安
  - 環節/SaaS平台
  - 主題/AI驅動資安
  - 主題/SASE
updated: 2026-12-18
aliases:
  - Palo Alto Networks
  - PANW
  - 帕洛阿爾托網路
  - Quantum Readiness Dashboard
  - Venafi
related_companies:
  - "[[CRWD.US(crowdstrike)]]"
  - "[[ZS.US(zscaler)]]"
  - "[[OKTA.US(okta)]]"
  - "[[DDOG.US(datadog)]]"
  - "[[Anthropic（未）]]"
---

# PANW.US(palo alto networks)

## 基本資料

Palo Alto Networks 是全球最大的資安平台公司，總部位於美國加州聖塔克拉拉，2005 年由 Nir Zuk 創辦，2012 年在 NASDAQ 上市。公司從次世代防火牆（NGFW）起家，歷經多輪策略性收購（Demisto、Twistlock、Expanse、Bridgecrew、Unit 42 擴張、CyberArk 2026 年收購），演化為覆蓋網路安全（PAN-OS/SASE）、雲端安全（Prisma Cloud）、AI 驅動 SOC（Cortex/XSIAM）的三平台公司。

Anthropic Project Glasswing 的 12 家創始夥伴中，PANW 是資安廠商僅有的兩席之一（另一席為 CRWD），代表 Anthropic 對其防禦資安能力的最高信任認定。

**近期財務規模**

| 指標 | 數值 | 來源 |
|---|---|---|
| 市值（2026-06-29） | $270.6B | Zacks，2026-06-30 |
| 股價（2026-06-29） | $332.00 | Zacks |
| 52 週區間 | $139.57 – $341.83 | Zacks |
| YTD 漲幅 | +80.2% | Zacks |
| Beta | 0.94 | Zacks |
| P/E TTM | 88.3x | Zacks |
| P/E F1（FY27） | 60.6x | Zacks |
| P/S TTM | 25.5x | Zacks |
| NTM EV/FCF（2026-06） | 41.7x | BMO |
| FCF Margin（CY2026E） | 37.5% | BMO |
| Revenue Growth（CY2026E） | 22.4% | BMO |

---

## 三大平台架構

### 1. Strata（網路安全 / SASE）

| 產品 | 說明 |
|---|---|
| PAN-OS NGFW | 次世代防火牆，業界市占率最高；2026 年硬體更新週期受益 |
| Prisma SASE | 單一廠商 SASE 解決方案；Jefferies VAR 調查中 PANW 連續排名 SASE 動能第一 |
| AI-powered NGFW | 結合 Precision AI 的智慧防火牆，支援超大流量（AI 訓練 / 推論場景） |

### 2. Prisma Cloud（雲端安全）

| 產品 | 說明 |
|---|---|
| Prisma AIRS（AI Security Posture Management） | AI 工作負載的安全態勢管理，含 Shadow AI 發現 |
| CSPM / CWPP | 雲端組態安全 + 工作負載防護 |
| 代碼安全 / IaC 掃描 | Bridgecrew 技術，shift-left 雲端安全 |

### 3. Cortex（AI-SOC / XDR）

| 產品 | 說明 |
|---|---|
| Cortex XSIAM | 自主 SOC 平台，整合 SIEM + SOAR + EDR；Tier 1/2 工作自動化 |
| Precision AI | PANW 品牌 AI 引擎，驅動自動威脅分類與回應 |
| Idira（AI Identity） | 跨域身份可視性平台（UBS Gartner 峰會提及） |
| Cortex Xpanse | 外部攻擊面管理（ASM），前身為 Expanse |

### CyberArk 收購（2026 年）

Jefferies VAR 調查（2026-04-16）報告顯示 PANW 已完成對 CyberArk（CYBR）的收購，CyberArk 在特權存取管理（PAM）和 Agentic Identity Security 市場中是公認的領導者（VAR 調查 Agentic Identity 得票率 44%，遠超 MSFT 32%）。此收購大幅強化 PANW 在身份安全市場的地位。

![[報告_JPMorgan_資安_20260427_006.png]]
*JPMorgan（2026-04-27）：各資安廠商在 AI 相關資安細分領域的曝光度——PANW 在 Network / Endpoint / Identity / Data / Cloud 五大領域均有廣泛覆蓋，是涵蓋最廣的平台廠商。*

---

## Agent 端防護：Prisma AIRS 3.0 + Koi + Portkey + Idira（網路搜尋補強，2026-10-05）

PANW 是十家資安廠商中唯一以併購把 agent 防護的端點、閘道、身份三層都補齊的公司；Prisma AIRS 是中心，其他元件都接到 AIRS。來源：[[research_PaloAlto_Agent防護_20261005]]（公司新聞稿 2026-03-23、2026-04-14，公司 Blog 2026-05，Futurum）。

| 元件 | 時間 | 內容 | 狀態 |
|---|---|---|---|
| Prisma AIRS 3.0 | 2026-03-23 | 盤點雲端、SaaS 與端點上的 agent、模型與連線；Agent Artifact Security 掃描 agent 架構弱點；AI Red Teaming for agents 模擬情境式攻擊並推薦 runtime 政策 | 發表；AI Agent Gateway 當時為 limited preview |
| Koi → Agentic Endpoint Security（AES） | 2026-04-14 完成 | 保護 vibe coding agent 與端點自主工具（新聞稿點名 Claude Code、OpenClaw）；整合進 AIRS，另推 Cortex XDR 新模組；Koi 仍可獨立購買、與既有 EDR 並存 | 收購完成 |
| Portkey → Prisma AIRS AI Gateway | 2026-05 完成 | 統一 LLM API、agent registry、語意路由與快取；Portkey 已服務數家財星 500 大、每月處理數兆 token，可接 3,000+ LLM／MCP server／agent；閘道內嵌 Agent Artifact 掃描、自動 Red Teaming、Runtime Security | 公司稱「will」整合 |
| Idira（前 CyberArk） | — | AI Gateway 透過 Idira 強化 Agent Identity Security，讓每個自主動作都經過認證並套用最小權限 | 整合規劃 |
| Prisma SASE | 2026-03 | 同步把 agentic 控制延伸到網路層（Futurum 引 PANW Blog） | 已更新 |

> [!warning] 資訊並列：Idira 的定位
> - 本頁既有「Cortex」表依 UBS Gartner 峰會（2026-06-09）把 Idira 寫成「跨域身份可視性平台」。
> - PANW Blog（2026-05，見 [[research_PaloAlto_Agent防護_20261005]]）寫「Idira (formerly CyberArk)」，即 CyberArk 併入後的身份品牌。
> - 狀態：兩者不互斥，以公司 Blog 為準理解為 CyberArk 改名後的身份平台；可視性功能是否為其子集待確認。

- **Futurum 反方觀點**（2026）：其調查 43.0% 的組織計畫增加資安廠商數、34.6% 計畫整併，代表「單一平台包辦 agent 安全」尚未被買方接受；Microsoft 對 Azure 上的 agent 有原生可視性，雲端大廠可能自建；且企業多半還沒定義 agent 可以做什麼，工具沒有政策可執行。
- **商業化**：AIRS 3Q FY26 季末客戶 300+ 家（見上方財報段落），但 TD（2026-08-17）稱仍處早期評估；Koi、Portkey 收購金額於本頁收購表維持「未揭露」。
- 十家公司比較見 [[分析_資安十強Agent端防護比較_20261005]]。

## Glasswing 與 AI 驅動資安定位

- **Project Glasswing 創始夥伴（2026-04-07）**：PANW 獲得 Anthropic Mythos Preview 的獨家防禦存取權，與 CRWD 並列資安廠商的最高信任地位
- **Cortex XSIAM → Agentic SOC**：部署於生產環境的 Agentic Security Workforce，完整接管 SOC Tier 1/2 自動化調查
- **平台化深化**：PANW「platformization」策略——企業整合多個安全工具至 PANW 平台，帶動 billing arrangements 和 ARR 加速

---

## 券商評等與目標價

| 報告日 | 券商 | 評等 | 目標價 | 當時股價 | 備註 |
|---|---|---|---|---|---|
| 2026-06-30 | Zacks | Neutral（自 2024-11-22；前 Outperform） | $349 | $332.00（6/29）| 21.01x fwd 12m sales；Rank 3-Hold；VGM:F |
| 2026-06-10 | BMO Capital Markets | Outperform | $335 | $279.53 | 上漲空間 19.8% |
| 2026-06-08 | Barclays | Overweight | $315 | $272.05（6/5） | IR meeting；NNARR FY27 $1.9B+；FCF 40% FY28 |
| 2026-06-08 | Truist Securities | Buy | — | $272.05 | Rise of the Models |
| 2026-04-27 | J.P. Morgan | Overweight | — | $178.54（4/24） | Glasswing 創始夥伴 |
| 2026-04-16 | Jefferies VAR | 正面 | — | — | PANW 2H26 net score 64%（全場最高） |
| 2026-08-05 | Barclays | Overweight | $370（由 $315 上調） | FY27 NGS ARR 約 $10.9B；FY28 FCF margin 40% 路徑 |
| 2026-08-17 | TD Securities | Buy | $400（由 $360 上調） | FY27 營收成長估計 21%；Prisma AIRS 仍處早期評估 |
| 2026-08-18 | UBS | Neutral | $390（由 $300 上調） | CY28 FCF margin 41%；估值已反映中高雙位數成長 |

---

## NNARR 與 FCF 路徑（Barclays，2026-06-08 IR Meeting）

Barclays（Saket Kalia）與 PANW IR Hamza Fodderwala 會後三大要點：

- **4Q26 有機 NNARR 上調 $20M+**：4Q26 NNARR 中位數 $795M（vs 前引導 $620M），增量 $175M 中 $150-160M 為 Chronosphere（frontier lab 客戶）+ CyberArk 貢獻，有機上調 ~$20M
- **FY27 NNARR 路徑 $1.9B+（→ ARR $10.8-10.9B）**：三個變數：(1) Chronosphere 因 frontier lab 大客戶 comp 趨難，FY27 NNARR 可能 YoY 下降；(2) Prisma Cloud / Expanse / XSOAR 合計 ~$600-700M ARR 不成長，FY27 headwind 收斂；(3) Mythos 在 FY27 是否有助益尚未入模型
- **NetSec 佔 70% 且加速 → 支撐 FY28 FCF 40% 路徑**：TTM 防火牆訂單 +19%（vs 11%），SASE ARR YoY +40%；NetSec 加速可縮短 billings duration 下行，疊加 CYBR 費用協同效應，強化 FY28 FCF margin 40% 目標

> 訂閱收入成長討論：軟體防火牆 rev-rec 前置比例從 30% 升至 40%（導致訂閱比例下降），加上 Prisma Cloud 拖累，是「訂閱收入減速」的機制性原因而非基本面惡化。FY27 起將改為揭露三產品族（NetSec / Identity / Cortex）及 Total Recurring Revenue，雜訊將降低。

### 財報前更新（2026-08）

本批 Barclays、TD、Deutsche Bank 與 UBS 報告共同指向：PANW F4Q26（2026-09-01 盤後）仍有防火牆刷新、平台化與大型企業 ELA 擴張支撐，但對 AI 資安需求的短期變現速度看法分歧。

| 面向 | 新資訊 | 判讀 | 信心 |
|---|---|---|---|
| F4Q26 預估 | Barclays 估 NGS NNARR 約 $795M、NGS ARR 約 $8.925B；TD 估營收 $3.35B、調整後 EPS $0.99 | 季節性與硬體刷新偏正面，屬券商 estimate | 中 |
| FY27 | Barclays 估 NGS ARR 約 $10.9B；TD 估營收 $13.8B、年增 21%；UBS 估營收 $14.059B、NGS ARR $10.978B | 新分部揭露有助拆解成長，但 ARR 與營收不會完全同步 | 中 |
| 平台與產品 | TD 指 organic platformization deals 3Q 年增 32%；AIRS 被管理層稱為歷史成長最快產品，但仍在早期評估 | 平台交叉銷售較接近近期收入，AIRS 的 ARR 仍待驗證 | 中 |
| AI 資安需求 | Barclays 通路認為 Mythos 使大型交易較容易成交；Deutsche Bank 訪談則認為客戶 AI security 需求落後供應商敘事約一年 | 安全預算改善不等同 AI SKU 立即放量，保留並列 | 中 |
| XSIAM／SIEM | UBS 通路仍看好 XSIAM，但對大規模 Splunk displacement 較保守 | XSIAM 成長可持續，全面替換既有 SIEM 的速度仍是執行風險 | 中 |

![[報告_UBS_PANW_4Q26Preview_20260818_005.png]]
*UBS（2026-08-18）估值情境：基準價 $390、上行 $550、下行 $175；上行需要更快的 Network Security、AIRS／XSIAM 交叉銷售與 CyberArk 整合。*

---

## EPS 記錄

| 年度 | 季度 | Revenue | Non-GAAP EPS | Billings | 備註 |
|------|------|---------|-------------|----------|------|
| FY25A | — | $9,222M | $3.34 | — | +15% YoY |
| FY26A | 1Q | $2,474M | $0.93 | — | Actual |
| FY26A | 2Q | $2,594M | $1.03 | — | Actual |
| FY26A | 3Q | $3,002M（+31%）| $0.85（beat $0.81+4.9%）| — | NGS ARR $8.13B +60%；RPO $18.4B +36% |

## EPS 預估

| 年度 | Q1 Rev E | Q2 Rev E | Q3 Rev E | Q4 Rev E | Annual Rev | EPS（Annual）|
|------|---------|---------|---------|---------|-----------|------------|
| FY26E | 2,474A | 2,594A | 3,002A | 3,351E | $11,359M | $3.71（Non-GAAP） |
| FY27E | 3,193E | 3,295E | 3,436E | 3,727E | $13,684M | $3.99（Non-GAAP） |

> 管理層 FY26 Guidance：Revenue $11.41-11.42B（+24%）、Non-GAAP EPS $3.77-3.79、FCF Margin 37.5%；4Q26E Rev $3.34-3.35B（+32%）、EPS $0.96-0.98

---

## 3Q FY26 財報重點（2026-06 公布）

- **Revenue $3.0B** (+31% YoY)；Non-GAAP EPS $0.85（beat 街頭 $0.81 by 4.9%）
- **NGS ARR $8.13B** (+60% YoY)，包含 CyberArk + Chronosphere；有機 NGS ARR +28%
- **RPO $18.4B** (+36% YoY)；有機 RPO +22%
- **SASE ARR $1.6B** (+40% YoY)，市場成長 2 倍速；12 個月 SASE NNARR +50%
- **Prisma AIRS**：季末客戶 300+ 家（vs 2Q 末 100 家），最快速成長產品
- **SecOps**：740 客戶，ARR $600M+，YoY +100%；多數客戶威脅回應 <10 分鐘
- **Product Revenue $594M** (+31%)；硬體佔總收入 ~10%，3Q 為十年最佳硬體季
- **Adjusted FCF $910M**（vs 去年 $578M）；TTM FCF Margin 38.5%（+430bps）
- **下季指引（4Q26E）**：Revenue $3.34-3.35B (+32%)、NGS ARR $8.90-8.95B、RPO $20.9-21.0B

> **財報日（FY4Q26 / FY26 Full Year）**：2026-08-17

---

## 近期重大收購

| 完成時間 | 收購對象 | 金額 | 戰略目的 |
|---------|---------|------|--------|
| 2026 年初 | CyberArk | $25B | PAM + Agentic Identity；首季超內部預期；1,000+ 聯合客戶接觸 |
| 2025-11 宣布→2026 完成 | Chronosphere | $3.35B | AI-driven 觀測性（Observability）；ARR $300M+，收購後幾乎翻倍 |
| 2026-05-29 | Portkey | 未揭露 | Prisma AIRS AI Gateway；監控、協調、治理 AI Agent |
| 2026-04-14 | Koi | 未揭露 | Agentic Endpoint Security；保護 AI 代理、工具與腳本 |

---

## VAR 調查關鍵數據（Jefferies，2026-04-16）

| 指標 | PANW | 說明 |
|---|---|---|
| 單一廠商 SASE 動能 | 第一（遠領先） | FTNT 16%、ZS 12% |
| 2H26 vs 1H26 加速預期（net score） | **+64%**（全場最高） | 平均 +20%；PANW 大幅領先 |
| 1Q26 performance delta（yoy比較） | -3.4%（下於平均） | 季節性軟化；2H 更看好 |
| 硬體刷新預期（2026 年） | 56% VARs 選擇 2026 | 2H26 更集中（44%） |

---

## 2026Q2 資安通路與 AI 安全更新

- Truist（2026-06-08）與 UBS（2026-06-09／07-14）將 PANW 視為平台化與 AI-SOC 受惠者；Project Glasswing 創始夥伴、Cortex XSIAM、Prisma AIRS 與既有平台整合是正面 thesis，仍須由訂單與 ARR 驗證。
- Barclays（2026-07-07）通路回饋顯示硬體刷新、Prisma Browser、Chronosphere、Prisma AIRS 與 XSIAM 可擴大企業協議金額；XSIAM 取代舊 SIEM 的案例使單筆機會增加約 30–40%，屬通路觀察。
- Evercore（2026-07-07）維持對 PANW 正面，並指出 AI 資安急迫性升高、硬體需求仍強；Wells Fargo（2026-07-20）將 CYBR／PANW 列為調查中較佳的 2Q26 表現組合，評價與後續執行仍需觀察。

## 2026-11-18 F1Q27 財報、Applied Compute 收購與訴訟（Notion 主題追蹤）

- **F1Q27（官方數字，研究頁整理自新聞摘要卡）**：營收 34.4 億美元（年增 39%）；NGS ARR 97.3 億美元（年增 66%）；FY27 營收指引 145.5 億美元，FY27 營收與 NGS ARR 財測各上修約 3%；本季新增平台化客戶約 170 個，平台化客戶 NRR 超過 120%；Prisma AIRS ARR 約 1.7 億美元（10 月約 1.2 億美元）、客戶逾 1,100 家；SASE 的 agentic traffic 年增約 9 倍。毛利率 75.2%（年減 1.7 ppt），部分防火牆訂單可能為提前採購。（fact／中）
- **收購 Applied Compute**：45 億美元全股票，FY27／FY28 營業利益率最多稀釋 100／200 bps，FY28 FCF margin 目標由 40% 以上下修至 38% 以上。（fact／中）
- **訴訟**：11-26 前區域副總裁向紐約南區聯邦法院提告，指控提前認列訂單（兩筆合計約 900 萬美元）與不當解僱；公司否認，尚未經法院認定。（fact／中）
- **身分安全護城河的反證**：AC 專家（11-24）稱 PANW 不到 10 個月完成 CyberArk 遷移，顯示 identity 遷移成本不再是堅固壁壘，對 [[OKTA.US(okta)]] 是競爭訊號。（expert thesis／中）
- **PQC 受惠位置**：研究筆記將 PANW 列為 PQC 遷移兩個環節的受惠者：盤點與憑證管理（Quantum Readiness Dashboard；CyberArk 旗下 Venafi 做憑證生命週期管理）與設備汰換（針對 PQC 運算優化的新一代防火牆）。白宮 2024 年估聯邦非國安系統 2025–2035 年遷移成本約 71 億美元，多數用於汰換舊設備；研究筆記認為 PQC 對大型資安公司是加分而非成長主引擎。12-02 PQC 消息日 PANW 僅漲 1.8%。（thesis／中）
- 來源：[[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]]、[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]。

## 相關公司

| 關係 | 公司 | 備註 |
|---|---|---|
| 主要競品（整合） | [[CRWD.US(crowdstrike)]] | 雙雄格局；均為 Glasswing 創始夥伴 |
| 主要競品（SASE） | [[ZS.US(zscaler)]] | SASE 市場直接競爭 |
| 主要競品（觀測性+安全） | [[DDOG.US(datadog)]] | Chronosphere 後衝擊 DDOG |
| 子品牌（收購） | CyberArk（已並入） | Agentic Identity、PAM 市場領導者 |
| AI 模型合作夥伴 | [[Anthropic（未）]] | Glasswing 創始夥伴；2026-11-30 格密碼論文為 PQC 遷移加速背景 |
| 收購標的 | Applied Compute（未建頁） | 2026-11 宣布 45 億美元全股票收購 |
| 相關技術 | [[技術_可觀測性]] | PANW Chronosphere vs DDOG |

---

## 時間軸

```mermaid
gantt
    title PANW 關鍵時間軸（2025–2026）
    dateFormat YYYY-MM-DD
    section 策略里程碑
    CyberArk 收購完成 :milestone, 2026-01-01, 0d
    Project Glasswing 創始夥伴（2026-04-07） :milestone, 2026-04-07, 0d
    硬體 NGFW 刷新週期（2H26 主力） :2026-07-01, 90d
    Prisma AIRS 3.0 發表 :milestone, 2026-03-23, 0d
    Koi 收購完成（Agentic Endpoint Security） :milestone, 2026-04-14, 0d
    Portkey 收購完成（AIRS AI Gateway） :milestone, 2026-05-29, 0d
    section 重要報告
    JPM Weapons of Mass Disruption :milestone, 2026-04-27, 0d
    Jefferies VAR 調查（PANW 2H net score 64%） :milestone, 2026-04-16, 0d
    Truist Rise of the Models :milestone, 2026-06-08, 0d
    BMO 評等 OP TP $335 :milestone, 2026-06-10, 0d
    Barclays IR Meeting（OW TP $315；FY27 NNARR $1.9B+；FCF 40% FY28） :milestone, 2026-06-08, 0d
    Zacks Neutral TP $349（3Q FY26 beat；FY26E $11.36B；Prisma AIRS 300+客戶） :milestone, 2026-06-30, 0d
    section 財報
    FY4Q26 / FY26 Full Year 財報發布 :milestone, 2026-08-17, 0d
    F4Q26 財報與 FY27 指引（預計 2026-09-01 盤後） :milestone, 2026-09-01, 0d
    F1Q27 財報（NGS ARR +66%） :milestone, 2026-11-18, 0d
    前主管提告（紐約南區） :milestone, 2026-11-26, 0d
    section 政策
    NSA 要求加速 PQC 遷移 :milestone, 2026-12-02, 0d
```

---

## 2026-12-16 統一投顧資安產業會議：PQC 防火牆汰換與 SASE 流量計價討論

- **實體防火牆受惠與換機進度（券商觀點＋estimate／中低）**：PQC 遷移時間軸壓縮使實體防火牆潛在實際營收受惠大於純軟體／邊緣雲代理，惟硬體占比低於 [[FTNT.US(fortinet)]]，概念排序位於其後。PANW 與 Fortinet 2022–2023 年推軟體方案、2025 年推支援硬體，依 5–7 年換機週期推估約半數客戶可能已完成支援硬體更新。
- **SASE 流量計價觀點（券商觀點／中）**：針對執行長曾提及 SASE 從席次轉流量計價，講者認為無統一標準且視客戶屬性而定（如政府客戶難以預估民眾流量且缺乏彈性預算），但可確定 **PQC 本身不會成為獨立以量計價項目**。
- 來源：[[活動_統一投顧_資安產業PQC遷移_20261216]]（統一投顧，2026-12-16）。

## 來源

- [[活動_統一投顧_資安產業PQC遷移_20261216]] — 統一投顧資安產業會議，2026-12-16；PQC 實體防火牆實際受惠、約半數客戶已換機推估、SASE 流量計價受客戶預算彈性限制。
- [[memo_Notion_資安平台化與Agent治理主題追蹤_20261204]] — Notion 主題追蹤頁，2026-12-04；F1Q27、Applied Compute 收購、訴訟與反面證據（多數為新聞摘要卡）。
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] — Notion 主題頁，2026-12-04；PQC 盤點、憑證管理與防火牆汰換受惠定位。
- [[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]] — 2026-11-14（Notion 日期），資安產業專家比較。追蹤機器身分、用量與平台續約。判讀見 [[分析_AI商業化從交付到變現的五項檢查_20261118]]。

- [[research_PaloAlto_Agent防護_20261005]] — 網路搜尋，2026-10-05 擷取：Prisma AIRS 3.0 新聞稿（2026-03-23）、Koi 收購完成新聞稿（2026-04-14）、Portkey／AI Gateway Blog（2026-05）、Futurum 評論。
- [[報告_EvercoreISI_OpenAIDevDay資安影響_20260929]] — Evercore ISI，2026-09-29；正文將本公司列為核心 runtime 防護廠商，近期直接替代風險仍較集中於上線前工作流（券商 thesis／中信心）；本次只補來源追溯，跨公司財務附表保留於 Raw。

- [[報告_JPMorgan_資安_20260427]] — J.P. Morgan，Weapons of Mass Disruption，2026-04-27
- [[報告_Truist_MythosAndDaybreak_20260608]] — Truist，Rise of the Models，2026-06-08
- [[報告_UBS_Gartner資安峰會_20260609]] — UBS，Gartner 安全峰會，2026-06-09
- [[報告_BMO_資安可觀測性_20260612]] — BMO，資安可觀測性，2026-06-12
- [[報告_Jefferies_資安_20260416]] — Jefferies VAR Survey，2026-04-16
- [[報告_Barclays_PANW_IRMeeting_20260608]] — Barclays，IR Meeting 三大要點，2026-06-08
- [[報告_Zacks_PANW_20260630]] — Zacks，Neutral TP $349，3Q FY26 beat 詳析，2026-06-30
- [[報告_Barclays_PANW_4Q26Preview_20260805]] — Barclays，F4Q26 preview，2026-08-05
- [[報告_DeutscheBank_PANW_4Q26_20260810]] — Deutsche Bank，Black Hat 2026 AI 資安觀察，2026-08-10
- [[報告_TD_PANW_4Q26Preview_20260817]] — TD Securities，F4Q26 preview，2026-08-17
- [[報告_UBS_PANW_4Q26Preview_20260818]] — UBS，F4Q26 preview，2026-08-18

### 本批新增來源

- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]] — Truist，2026-06-08
- [[Cybersec 260609 UBS_Themes from Gartner security conference]] — UBS，2026-06-09
- [[Cybersec 260707 Barclays_Security VaR Call]] — Barclays，2026-07-07
- [[Cybersec 260707 Evercore_Cybercheck round 1]] — Evercore ISI，2026-07-07
- [[Cybersec 260714 UBS_Positive June Q checks]] — UBS，2026-07-14
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]] — Wells Fargo，2026-07-20

- [[Cybersec 260710 Barclays_Another Security VaR Call]]（2026-07-10）
- [[Cybersec 260710 WF_Preventive security sees temporary boost]]（2026-07-10）

- [[報告_凱基_美國軟體3Q26預覽_20261015]]（2026-10-15）

- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）

- [[memo_FOMOSoc_KP商周專欄記憶體資安NAND_20261027]]（2026-10-27）

- [[memo_國泰證期_晨會日月光台達電譜瑞廣達AMZN_INTC_20261030]]（2026-10-30）

- [[報告_中信_AI密碼學PQC資安升級_20261215]]（2026-12-15）

## 相關頁面

- [[IBM.US(ibm)]]
- [[技術_後量子密碼PQC]]
- [[分析_RBRK_Rubrik]]
- [[時程_2026AI軟體與軍工AIoT催化劑]] — PQC 遷移與 EO 14412 期限節點
- [[時程_2026Q3Q4_AI網通與硬體催化劑]]
- [[CHKP.US(check point software)]]
- [[分析_Check Point_GTM轉型與AI資安2026]]
- [[FTNT.US(fortinet)]]
- [[NET.US(cloudflare)]]
- [[RBRK.US(rubrik)]]
- [[SAIL.US(sailpoint)]]
- [[分析_AI驅動資安支出2026]]
- [[分析_DevSecOps_AI安全衝擊]]
- [[技術_EDR與XDR]]
- [[技術_SASE]]
- [[分析_Zscaler與Okta_Agent防護分工_20261005]]
- [[分析_資安十強Agent端防護比較_20261005]]

### 2026-10-22 NVIDIA 代理安全平台

- Palo Alto 列名 NVIDIA OpenShell 平台投影片；作者列為「要觀察」：部分 runtime 監控搬到 DPU 硬體後，傳統軟體資安價值是否被壓縮。來源：[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（大叔美股筆記，2026-10-22；整理媒體報導與作者觀點，信心中）
