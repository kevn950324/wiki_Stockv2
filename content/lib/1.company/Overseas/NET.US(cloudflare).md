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
updated: 2026-12-18
aliases:
  - Cloudflare
  - NET
related_companies:
  - "[[ZS.US(zscaler)]]"
  - "[[CRWD.US(crowdstrike)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[7765_中華資安（市）]]"
---

# NET.US(cloudflare)

## 基本資料

Cloudflare 是全球最大的邊緣網路（Edge Network）與零信任安全平台，總部位於美國舊金山，2009 年由 Matthew Prince（CEO）與 Michelle Zatlyn 創辦，2019 年在 NYSE 上市。公司最初以 CDN（內容遞送）與 DDoS 防護起家，演化為整合 SASE（Cloudflare One）、開發者邊緣平台（Workers/R2）、AI 推論（AI Gateway）的複合型基礎建設廠商。

在 Anthropic Project Glasswing 成員中，Cloudflare 與 Zscaler 均公開披露參與。

**近期財務規模（2026 年 6 月市場資料）**

| 指標 | 數值 | 來源 |
|---|---|---|
| 股價（2026-06-08） | $250.11 | Truist |
| 評等 | Buy | Truist |

---

## 核心業務

### 1. Cloudflare One（SASE / Zero Trust）

- 覆蓋 ZTNA、SWG、CASB、DLP、Email Security、Magic WAN
- 連接「零信任」與邊緣網路的自然整合平台——所有流量先過 Cloudflare 全球 300+ 網路節點
- Jefferies VAR 調查：NET 在 1Q26 是相對最佳表現的 SASE/資安廠商之一（-0.4% 季節性 delta，遠好於平均 -1.6%）
- CyberArk（PANW）收購後，NET 在 VAR 中的 Agentic Identity 關注度相對 SAIL/OKTA 稍低

### 2. Workers / R2 / AI Inference（開發者邊緣平台）

- Workers：無伺服器邊緣運算，用於 AI Agent 部署的輕量執行環境
- R2：對象儲存，兼容 AWS S3 API，無出口費用
- AI Inference（AI Gateway）：在 Cloudflare 邊緣執行 AI 模型推論，管理 AI 請求流量、設定速率限制、注入安全政策

### 3. AI Gateway & Agentic AI 安全

Truist（2026-06-08）的 Agentic Security Stack 中，NET 是「AI Gateway & Edge」類別的**唯一代表廠商**：

| 功能 | NET 的角色 |
|---|---|
| LLM 流量的全球邊緣過濾 | 在 300+ PoP 節點層攔截惡意 AI 請求 |
| AI Gateway | 管控 LLM API 流量、記錄 / 監控 / 速率限制 |
| MCP 安全 | Agentic 通訊的 MCP 協議安全（與 ZS 不同層次的防護） |
| Agentic Guardrails | 在全球邊緣為 AI 代理人通訊設定政策護欄 |

---

## 投資觀察

### Truist Buy 論點

1. **架構護城河**：全球 300+ PoP 節點構成的「connect-and-protect」架構，是 SASE 競爭中最低延遲的方案
2. **AI Edge 基礎建設**：Agentic AI 需要邊緣推論與邊緣安全，NET 是唯一兼具兩者的基礎建設廠商
3. **開發者生態系**：Workers/R2 建立的開發者生態系是中長期成長飛輪，AI 代理人的輕量部署自然選擇
4. **AI Gateway 訂閱化**：AI 請求流量管控是 SaaS 化訂閱服務，有高毛利潛力

### 主要風險

- SASE 市場與 PANW / ZS 直接競爭，NET 的企業 SASE 規模仍不及兩者
- 開發者平台業務高度依賴 AI 推論需求爆發的速度

---

## 相關公司

| 關係 | 公司 | 備註 |
|---|---|---|
| SASE 競品 | [[ZS.US(zscaler)]] | 同為 Glasswing 成員；SASE 市場競爭 |
| SASE 競品 | [[PANW.US(palo alto networks)]] | PANW Prisma SASE 市占更大 |
| AI 安全協作 | [[CRWD.US(crowdstrike)]] | QuiltWorks 生態系 |
| 在地合作夥伴 | [[7765_中華資安（市）]] | 鎖定跨國企業與海外客戶（2026-12-03 Call Memo） |

---

## 2026-11-04 零信任／WAF：需求至收入的轉換

[[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]]認為零信任與WAF可能較早取得事件驅動的安全預算，轉採購或需一至兩季；屬匿名專家estimate／低信心，不是Cloudflare訂單或公司財測。觀察新增大客戶、POC轉付費、WAF／Zero Trust加購與續約擴張，避免由漏洞新聞直接估當季收入。

既有競爭關係仍以[[ZS.US(zscaler)]]、[[PANW.US(palo alto networks)]]等平台為比較；內部AI程式碼審查與token優化不視為已新增付費產品。來源漏洞與模型名稱未有一致識別，不據此提供修補或產品規格。驗證與反證見[[分析_零信任與WAF需求到付費轉換_20261104]]、[[技術_SASE]]。

## 2026-11-30 SemiAnalysis：RSA 傳聞與憑證遷移

- SemiAnalysis 引用 Cloudflare 統計：新簽發 TLS 憑證約 **40%** 仍使用 RSA（fact，經 SemiAnalysis 轉述）。
- 市場傳聞 RSA-2048 與 NIST PQC 標準 ML-KEM／ML-DSA 可能被 AI 輔助的數學結果削弱（rumor，待驗證）。若成真，TLS 憑證、DNSSEC、DKIM 需在短期內更換，路徑為 RSA → ECC → PQC。
- 投資含義（本頁判讀，低～中信心）：Cloudflare 作為大規模 TLS 終端與 DNS 業者，可承接憑證與加密遷移的流量和服務，WAF 也受 PHP2Shell 類漏洞的緊急修補需求帶動；但倉促遷移造成當機或錯誤設定，也是邊緣平台的營運風險。
- 來源：[[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]]；框架見 [[分析_AI驅動資安支出2026]]。

## 2026-12-04 PQC 傳聞釐清與 Cloudflare 定位（研究筆記）

- **傳聞釐清**：11-30 Anthropic 發表 4 篇格密碼理論論文，核心結果是一個針對 ML-KEM／ML-DSA 背後數學的量子演算法，但要金鑰長度遠大於現行部署才比舊方法快；21 位密碼學家組成的 CIRG 判定不威脅現行標準，就算 2 的 1,000 次方次量子運算也不夠攻擊最小參數組，並建議不要因此延後遷移。週末流傳的「RSA-2048 已被破解」為誤傳。（fact／高）
- **政策**：12-02 NSA 要求國安系統「立即加速」遷移，Cloudflare 與 Amazon、[[Anthropic（未）]]、Apple、Google、Microsoft、OpenAI、Oracle 聯名支持 NIST PQC 標準；Cloudflare、Google、Microsoft 承諾 2029 年完成全面遷移。CEO Matthew Prince 稱 PQC 或許更適合叫「後 AI」標準。
- **定位**：Cloudflare 12-01 稱 73% 真人流量已使用 PQC。研究筆記認為對 CDN 與雲（Cloudflare、Akamai、AWS、Google、Microsoft），PQC 是「流量搬上來就等於完成遷移」的賣點與護城河，而非新的營收線。（thesis／中）
- 在地合作：[[7765_中華資安（市）]] 與 Cloudflare 合作鎖定跨國企業與海外客戶。

> [!warning] 本頁 2026-11-30 段落的傳聞狀態更新
> 上段 SemiAnalysis（11-30）所列「RSA-2048 與 ML-KEM／ML-DSA 可能被削弱」屬傳聞；依 [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] 引述 CIRG 評估，現行標準未被破解、ML-KEM／ML-DSA 照用，RSA-2048 被破解為誤傳。兩來源並列保留，以 CIRG 評估為較新判斷。

- 來源：[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]。

## 2026-12-03 全面 PQC 遷移目標提前至 2027 年

- GFHK 指出 Cloudflare 於 12-03 把全面 PQC 遷移目標由 2029 年提前兩年至 2027 年，並把 PQC 要求延伸到供應商（fact，中高）。上段研究筆記所記「2029 年完成」為 12-02 聯名時的承諾，本次為更新。
- GFHK 以此作為 PQC 遷移加速、拉動防火牆、ADC、HSM 等硬體汰換的訊號之一。
- 來源：[[報告_GFHK_資安產業_20261208]]

## 2026-12-16 統一投顧資安產業會議：PQC 過渡期受惠與評價觀點

- **PQC 採用數據與收費（fact＋thesis／中）**：Cloudflare 12 月前端人類流量採用 PQC 比例達 73%，9 月底源頭端採用比例約 15%；PQC 屬於免費／內建功能，不額外收費亦不獨立以量計價，營收貢獻來自過渡期新客戶導入與既有客戶擴大網路覆蓋範圍。
- **定位與評價（券商觀點／中）**：邊緣雲代理因部署快屬概念受惠（依網安營收占比排序次於 [[ZS.US(zscaler)]]），但潛在實際金額小於實體防火牆廠商；先前推薦已到價，高評價下不建議追高，主張等待拉回布局。
- 來源：[[活動_統一投顧_資安產業PQC遷移_20261216]]（統一投顧，2026-12-16）。

## 來源

- [[活動_統一投顧_資安產業PQC遷移_20261216]] — 統一投顧資安產業會議，2026-12-16；9 月底源頭端 PQC 採用 15%、PQC 免費不額外收費、已到價不追高。
- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07；Cloudflare PQC 遷移目標提前至 2027 年。

- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] — Notion 主題頁，2026-12-04；CIRG 評估、NSA／8 巨頭聲明、73% 真人流量已用 PQC。

- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]] — SemiAnalysis 電子報，2026-11-30；新 TLS 憑證約 40% 為 RSA、RSA／PQC 傳聞與遷移風險。

- [[memo_Notion_AceCamp_匿名_Agent資安零信任與用量收費_70569192_20261114]] — 2026-11-14（Notion 日期），資安產業專家比較。多雲邊緣防護與實際合約消耗仍待驗證。判讀見 [[分析_AI商業化從交付到變現的五項檢查_20261118]]。

- [[memo_Notion_AceCamp_零信任WAF與Agent安全_70568810_20261104]] — 2026-11-04日期欄，匿名專家，原訪談日未核。

- [[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]] — AceCamp Tech匿名專家訪談，2026-09-30；主體為Akamai，Cloudflare僅為競品比較，能力與份額說法未經確認。

- [[報告_Truist_MythosAndDaybreak_20260608]] — Truist，Rise of the Models（Cloudflare Buy），2026-06-08
- [[報告_Jefferies_資安_20260416]] — Jefferies VAR Survey（NET 相對強勁），2026-04-16

- [[Cybersec 260608 Truist_The age of Mythos & Daybreak]]（2026-06-08）
- [[Cybersec 260710 WF_Preventive security sees temporary boost]]（2026-07-10）
- [[Cybersec 260720 WF_2Q26 on-cycle security reseller survey]]（2026-07-20）

- [[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（2026-10-22）

- [[活動_中華資安7765_國泰CallMemo_20261203]]（2026-12-03）

- [[報告_中信_AI密碼學PQC資安升級_20261215]]（2026-12-15）

## 相關頁面

- [[技術_後量子密碼PQC]]
- [[時程_2026AI軟體與軍工AIoT催化劑]] — 2026-12-02 NSA／8 巨頭 PQC 聲明節點
- [[8932_智通（櫃）]]
- [[分析_AI驅動資安支出2026]]
- [[技術_SASE]]

- [[技術_邊緣AI]]
- [[分析_20260930專家紀要公司辨識與商業化驗證]]

## 2026-09-30 Akamai訪談中的競品比較

[[memo_AceCamp_Akamai_CPU算力與MaaS_20260930]] 的主體高度指向Akamai（AKAM，未建頁），不是Cloudflare或Zscaler訪談。受訪者將Akamai的GPU VM／核心計算定位與Cloudflare的邊緣推論比較，偏好前者的底層算力需求；這是expert thesis，不是Cloudflare經營事實。

> [!warning] 競品資料的適用邊界
> 「未聽說Cloudflare銷售新GPU」不等同沒有GPU服務或未投資；「WAF份額平分」未定義地區、客群與市場分母，不能填入市占率。訪談列安全收入70%–80%／20%–30%及低個位數增速屬受訪主體口徑，不寫成Cloudflare財務。

## 圖片 / 架構圖

```mermaid
flowchart LR
    A[應用與AI請求] --> W[Workers／邊緣推論]
    A --> G[AI Gateway／流量管理]
    A --> Z[零信任與安全政策]
    classDef customer fill:#fff3bf,stroke:#f08c00,color:#111;
    classDef core fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    class A customer;
    class W,G,Z core;
```

圖說：Cloudflare的開發者執行、AI流量管理與安全政策是不同服務層；不能把這些能力直接等同出租整台GPU VM。本次來源無圖，使用功能示意。

### 2026-10-22 NVIDIA 代理安全平台

- Cloudflare 未列在 NVIDIA 投影片，但報導指雙方分工：NVIDIA 管主機層行為、Cloudflare 管網路對外連線。來源：[[memo_大叔美股筆記_NVIDIA_OpenShell代理安全_20261022]]（大叔美股筆記，2026-10-22；整理媒體報導與作者觀點，信心中）
