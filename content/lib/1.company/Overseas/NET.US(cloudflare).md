---
title: "NET.US(cloudflare)"
ticker: "NET"
market: US
exchange: NYSE
sector: Cybersecurity / Edge Network / SASE / AI Infrastructure
tags:
  - 公司/Cloudflare
  - 產業/資安
  - 環節/基礎建設
  - 主題/SASE
  - 主題/AI基礎建設
updated: 2027-01-01
aliases:
  - Cloudflare
  - NET
related_companies:
  - "[[ZS.US(zscaler)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[7765_中華資安（市）]]"
  - "[[FTNT.US(fortinet)]]"
  - "[[NVDA.US(nvidia)]]"
---

# NET.US(cloudflare)

## 基本資料

Cloudflare 經營一張遍布全球的邊緣網路（在各地機房就近處理流量的節點），網站與企業的流量先經過它再到源頭伺服器，它在這個位置上賣加速、防護與運算。起家業務是 CDN（內容遞送，把網頁內容快取在離使用者近的地方）和抗 DDoS（癱瘓式流量攻擊），之後擴展到三塊：企業零信任與 SASE（產品名 Cloudflare One）、開發者運算平台（Workers、R2），以及 AI 流量管理與邊緣推論。和純資安公司的差別是它自己擁有網路，和雲端大廠的差別是算力分散在大量節點上，而不是集中在大型資料中心。

客戶結構是長尾加大客戶。匿名產業專家估約 80% 是中小客戶與免費用戶，約兩成企業客戶貢獻八成收入；月費低於約 200–300 美元的用戶幾乎不帶來獲利。同一訪談稱它覆蓋超過 20% 的網際網路，在反向代理（替網站擋在前面轉接流量）的流量中占 80% 以上。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]（expert estimate，原訪談日期未核）

## 核心技術／競爭優勢

**1. 同一套網路上跑所有服務。** CDN、WAF（網站應用防火牆）、抗 DDoS、零信任、邊緣運算都在同一平台，客戶不用串接多家產品，權限政策也能一處設定。匿名專家認為若客戶同時要零信任與 AI 安全，Cloudflare 可能是唯一能整合提供的廠商。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]、[[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]]（expert thesis）

**2. 流量規模讓它更早看到攻擊、更快下規則。** 重大漏洞的防護規則多半部署在全網，免費與付費用戶都受保護。11 月的例子：追蹤到超過 50 個 AI 驅動的自動化滲透框架，每日請求量自 10-01 起成長約 30 倍；Java 解碼器漏洞 Java4Shell 揭露後一天內推出 WAF 規則（付費方案先上，免費方案當時仍在開發）。[[research_產業合作技術發表_2026-11-14]]、[[research_產業合作技術發表_2026-11-19]]（公司公告）

**3. 加值服務幾乎吃閒置資源。** CDN 伺服器的 CPU、記憶體通常跑不滿，Workers 這類服務用虛擬化複用空閒資源，利潤率高；安全產品除研發人力外幾乎沒有額外硬體成本。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]（expert estimate）

**限制：** 單就 CDN，主要廠商技術差異不大，大客戶搬得走；CDN 客戶也不會自動買它的零信任產品，兩者可以分開採購。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]

## 產品與應用

### 網路應用防護（WAF、API、機器人管理）

這是 CDN 客戶幾乎都會一起買的部分。中信整理的 2025 年應用程式防護與反詐欺市占，Akamai 20% 居首、Cloudflare 8% 第二。[[報告_中信_AI密碼學PQC資安升級_20261215]]

漏洞事件提高預算急迫性，但不等於立即營收。匿名專家指出，PHP2Shell 漏洞的防護規則連免費用戶都套用，效果是擴大用戶池，轉成付費企業客戶可能要一至兩季；較可能增加的是 WAF、機器人管理與 API 防護的加購。[[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]]（expert estimate／低信心）

### Cloudflare One（SASE／零信任）

SASE 把企業網路連線與安全檢查合成一個雲端服務；零信任指每次存取都重新驗證身分，用來取代傳統 VPN。匿名專家稱它是進階安全產品中最主要的收入來源，客單價高，主要對手是 [[ZS.US(zscaler)]]。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]（expert estimate）

通路調查顯示動能轉強，但規模仍落在 Palo Alto 之後：

- Wells Fargo 2Q26 代理商調查：業績高於計畫的代理商扣掉低於計畫者為 62%，是該調查追蹤以來最高，大型代理商更達 85%。SASE 市占變化方面，54% 受訪者認為 Cloudflare 在搶份額，Palo Alto 66%、Zscaler 34%。動能集中在較低階市場。[[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]
- 同一調查中，有代理商成交一筆獨立 SKU 的 Cloudflare AI 安全加購（限制員工可送進大型語言模型的內容），約 6.5 萬美元。
- Jefferies 1Q26 代理商調查：43% 高於計畫、43% 持平、14% 低於，淨值由前一季 48% 降到 29%，仍優於多數同業；SASE 領先者仍是 Palo Alto。[[報告_Jefferies_資安_20260416]]

Cloudflare 另推出 Cloudflare One Stack，用 AI 代理協助客戶把 Zscaler、Netskope 等既有設定轉換過來，降低遷移門檻。[[memo_notion_20260908_Kimi_智譜_AI_Infra]]（expert）

### Workers、Workers AI 與 AI Gateway

- **Workers**：不用自己管伺服器的邊緣運算。超過九成企業大客戶有用，但在公司營收占比很小。
- **R2**：物件儲存，相容 AWS S3 介面、不收資料流出費。
- **Workers AI**：在邊緣節點跑模型。匿名專家估超過 80% 節點已裝 GPU（中國等地受合規限制），用中低階卡切成小單位共享，擅長小模型；直接 AI 收入很少，目前多半不獲利。內部使用的開源模型經硬體最佳化後可省 30–40% 資源。
- **AI Gateway**：企業呼叫外部大型語言模型的中繼站，可記錄、限速、防資料外洩、設定不保留資料。

來源：[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]、[[memo_notion_20260908_Kimi_智譜_AI_Infra]]、[[報告_Truist_MythosAndDaybreak_20260608]]。

邊緣推論的商業需求還沒成形。可行場景是語意快取（問法不同、意思相同的問題共用答案）、簡單請求分流到小模型，以免每次都呼叫大模型。Akamai 走集中大型 GPU 叢集的重資產路線，Cloudflare 則隨需求線性擴充。面向 AI 代理的開發框架仍在預覽階段，團隊級正式使用估要半年到一年（9 月時點）。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]、[[memo_notion_20260908_Kimi_智譜_AI_Infra]]

匿名專家稱 Cloudflare 與 Nebius 合作，把全球邊緣節點、AI Gateway 與安全功能打包給推論客戶，做就近探測與故障切換，短期營收貢獻有限（[[memo_Notion_AceCamp_北美AI_Cloud電力上線符合預期_70570773_20270101]]，中低）。

**大型算力合約讓公司變重。** 兆豐整理，公司簽下 86 億美元的大型合約，須先投入 23 億美元資本支出，硬體驗收後才開始計算 84 個月付款承諾，並採照付不議（不用也要付）。風險由「產能閒置」轉為「單一客戶履約」：該客戶 2028 年估占營收約兩成。每 1 美元資本支出對應 3.4 美元合約收入，高於 Akamai 同類合約的 2.1 美元（[[報告_兆豐_2027資安產業展望_20261224]]，estimate）。

### AI 代理帶來的新入口

- 11 月推出 Search for Agents，網站開啟後自動建立索引，供 AI 代理直接查詢。[[research_產業合作技術發表_2026-11-26]]
- 收購 Human Native 團隊做新型機器人管理：網站主可選擇擋掉、放行或向爬取內容的 AI 收費。[[memo_notion_20260908_Kimi_智譜_AI_Infra]]（expert）
- 12-02 收購開源密鑰管理工具 Varlock。[[research_產業合作技術發表_2026-12-03]]
- NVIDIA 的代理安全平台，報導指由 NVIDIA 管主機上代理的行為、Cloudflare 管對外網路連線。[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（媒體轉述，中）
- Truist 把它列為代理安全架構中「AI Gateway 與邊緣」類的代表廠商，並指 Cloudflare 與 Zscaler 已公開揭露參與 Anthropic 的 Project Glasswing（限定對象用 AI 模型做防禦性找漏洞的計畫）。[[報告_Truist_MythosAndDaybreak_20260608]]

### 後量子密碼（PQC）

PQC 是能抵擋未來量子電腦破解的新加密法。Cloudflare 2022 年起對網站與 API 預設啟用，12 月時經它的人類瀏覽器流量 73% 已採用，9 月底它到客戶源頭伺服器那一段約 15%。12-03 把全面完成目標由 2029 年提前到 2027 年，2027 年初推出後量子版憑證機制，並要求關鍵供應商跟進。[[research_產業合作技術發表_2026-12-04]]、[[活動_統一投顧_資安產業PQC遷移_20261216]]、[[報告_GFHK_資安產業_20261208]]

這個功能不另收費。好處是客戶舊系統改不動時，可先讓流量走 Cloudflare 完成對外加密，帶進新客戶或讓舊客戶擴大覆蓋範圍；實際金額上，要汰換硬體的防火牆廠受惠較大。[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]、[[活動_統一投顧_資安產業PQC遷移_20261216]]（thesis）

背景：11 月底市場傳言 AI 研究已動搖 RSA 與新標準 ML-KEM／ML-DSA（當時新簽發的網站憑證仍有約 40% 用 RSA）。其後密碼學界評估現行標準未被破解，RSA 遭破解是誤傳；Cloudflare 說明該攻擊需要遠超現況的量子硬體。[[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]、[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]、[[research_產業合作技術發表_2026-12-01]]

## 圖片 / 架構圖

![[Cybersec 260720 WF_2Q26 on-cycle security reseller survey_042.png]]

*圖：Wells Fargo 代理商調查，各廠 SASE／SSE 份額變化（深紫為搶得份額、深紅為流失）。Cloudflare（NET）54% 認為在增加、11% 認為在流失，僅次於 Palo Alto。（2026-07）*

```mermaid
flowchart LR
    U["使用者、員工、AI 代理"] --> E["Cloudflare 邊緣節點"]
    E --> S["WAF、抗 DDoS、零信任"]
    E --> D["Workers、Workers AI、AI Gateway"]
    S --> O["客戶網站與內部系統"]
    D --> M["外部大型語言模型"]
    D --> O
```

*圖：Cloudflare 在流量路徑上的位置。功能示意。*

## 供應鏈位置

**上游：頻寬與硬體。** 頻寬成本來自電信業者（ISP）。匿名專家指 AI 使流量大增、ISP 成本上升；基礎雲廠把資源轉向利潤更高的 AI 而調高 CDN 價格，軟體服務型業者則在 ISP 成本傳導後才跟進。Akamai 訪談稱 CDN 在 2026 上半年漲價約 3%，Cloudflare 也有不同形式的調整。[[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]、[[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]]（expert）

**下游：網站、企業與開發者。** 大企業常透過代理商或系統整合商採購；[[7765_中華資安（市）]] 與 Cloudflare 合作鎖定跨國企業與海外客戶。[[活動_中華資安7765_國泰CallMemo_20261203]]

**競爭分三條線：**

- CDN 與 WAF：Akamai 為主要對手，Akamai 受訪者稱雙方在雲端 WAF 大致平分（未定義市場範圍，不能當市占）。
- SASE：Zscaler、Palo Alto、Netskope、Fortinet。身分安全等專業領域仍由傳統資安廠主導。[[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]
- 代理執行環境：雲端大廠與模型公司。Anthropic 推出代管代理服務後，匿名專家認為若代理都跑在模型公司機房，Cloudflare 會退化成只提供頻寬；但企業多模型部署與資料在地合規又支撐中介層的價值。[[memo_notion_20260908_Claude_Managed_Agents_GPT]]（expert thesis）

- 相關主題：[[技術_SASE]]、[[技術_後量子密碼PQC]]、[[技術_邊緣AI]]、[[分析_AI驅動資安支出2026]]、[[分析_零信任與WAF需求到付費轉換_20261104]]
- 供應鏈頁：本庫尚無資安或邊緣網路的供應鏈頁。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[ZS.US(zscaler)]] | SASE 主要競爭者 | 雲原生零信任專業廠，節點投入較少 |
| [[PANW.US(palo alto networks)]] | SASE 競爭者 | 大型企業市場領先 |
| [[FTNT.US(fortinet)]] | SASE 競爭者 | WF 調查指 Cloudflare 在 SASE 份額動能上升、超越 Fortinet |
| [[CRWD.US(crowdstrike)]] | 資安平台同業 | 身分與端點安全由這類專業廠主導 |
| [[NVDA.US(nvidia)]] | 代理安全分工 | NVIDIA 管主機、Cloudflare 管對外連線 |
| [[7765_中華資安（市）]] | 在地合作夥伴 | 跨國企業與海外客戶 |
| Akamai | CDN／WAF 競爭者 | 無公司頁 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|---|---|---|
| 2022 | 網站與 API 預設啟用後量子加密 | PQC 流量基礎的起點 |
| 2026-11 | Search for Agents | 切入 AI 代理讀取網站的入口 |
| 2026-12-02 | 併 Varlock | 補開發者平台的密鑰管理 |
| 2027 年初 | 推出後量子版憑證機制 | 憑證體系遷移的第一步 |
| 2027 | 全產品完成 PQC | 比原承諾早兩年 |

→ 跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **中介層被繞過**：代理若整套代管在模型公司或雲端大廠，邊緣平台的價值縮小。
> - **AI 投入回收慢**：邊緣 GPU 需新增投資，付費意願低。
> - **大型企業 SASE 競爭**：Palo Alto 與 Zscaler 仍主導大案。
> - **服務中斷**：2025 年 Cloudflare 與其他大廠都發生過中斷，大客戶會保留備援供應商。[[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]（expert）
> - **加密遷移失誤**：倉促更換憑證造成設定錯誤，對 TLS 終端業者是營運風險。
> - **資料性質**：本頁客戶結構、GPU 部署、收入組成來自匿名專家訪談，非公司揭露。

## 來源

- [[memo_Notion_AceCamp_北美AI_Cloud電力上線符合預期_70570773_20270101]]（匿名訪談，日期欄 2027-01-01；https://www.acecamptech.com/article/detail/70570773）
- [[報告_兆豐_2027資安產業展望_20261224]]（2026-12-24）
- [[報告_康和_矽智財PUF市場擴張_20261223]]（2026-12-23）
- [[活動_統一投顧_資安產業PQC遷移_20261216]]（2026-12-16）
- [[報告_中信_AI密碼學PQC資安升級_20261215]]（2026-12-15）
- [[報告_GFHK_資安產業_20261208]]（2026-12-07）
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]（2026-12-04）
- [[活動_中華資安7765_國泰CallMemo_20261203]]（2026-12-03）
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]（2026-11-30）
- [[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]]（2026-11-14）
- [[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]]（2026-11-04）
- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）
- [[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]]（2026-09-30）
- [[memo_notion_20260908_LLM_Agent_邊緣AI_CDN]]（2026-09-08）
- [[memo_notion_20260908_Kimi_智譜_AI_Infra]]（2026-09-08）
- [[memo_notion_20260908_Claude_Managed_Agents_GPT]]（2026-09-08）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）
- [[Cybersec 260710 WF_Preventive security sees temporary boost]]（2026-07-10）
- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[報告_Truist_MythosAndDaybreak_20260608]]（2026-06-08）
- [[報告_Jefferies_資安_20260416]]（2026-04-16）
- [[research_產業合作技術發表_2026-12-04]]（2026-12-04）
- [[research_產業合作技術發表_2026-12-03]]（2026-12-03）
- [[research_產業合作技術發表_2026-11-14]]（2026-11-14）
- [[research_產業合作技術發表_2026-12-01]]（2026-12-01）
- [[research_產業合作技術發表_2026-11-26]]（2026-11-26）
- [[research_產業合作技術發表_2026-11-19]]（2026-11-19）

- [[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]（2026-12-18）

## 相關頁面

- [[NBIS.US(nebius)]]
- [[Anthropic（未）]]
- [[分析_AI商業化從交付到變現的五項檢查_20261118]]
- [[8932_智通（櫃）]]
- [[分析_20260930專家紀要公司辨識與商業化驗證]]
