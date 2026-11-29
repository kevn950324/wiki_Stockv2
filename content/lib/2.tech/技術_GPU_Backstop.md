---
title: "技術_GPU_Backstop"
tags:
  - 技術/AI融資
  - 環節/AI基礎建設
  - 產業/資料中心
  - 產業/AI伺服器
updated: 2026-11-29
aliases:
  - GPU Backstop
  - Nvidia Backstop
  - AI Project Trinity
  - Neocloud Backstop
  - GPU租賃保底
  - asset-level financing
  - 專案融資
  - colocation credit backstop
related_companies:
  - "[[NBIS.US(nebius)]]"
  - "[[CRWV.US(coreweave)]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[ORCL.US(oracle)]]"
  - "[[META.US(meta)]]"
---

# 技術_GPU_Backstop

## 定義

**GPU Backstop（GPU 保底計畫）** 是 NVIDIA 於 2025-2026 年推出的 Neocloud 支持方案：NVIDIA 以投資等級（AA/Aa2）信用為 Neocloud 算力租賃合約提供最低收入保證（take-or-pay），解鎖 Neocloud 向貸款方融資的能力，進而讓算力供給不再只由超大算力商（Hyperscaler）主導。

## 圖解

![[nvidia-gpu-backstop_original_004.png]]
*圖（SemiAnalysis AI TCO Model, 2026-07-06）：NVIDIA Backstop 保底價格曲線示例——6 年期，平均 ~$2.36/hr/GPU，為較低端估計；Neocloud 實際租金扣除 Nvidia 收益分成後的淨收入。*

![[nvidia-gpu-backstop_original_019.png]]
*圖（SemiAnalysis, 2026-07-06）：NVIDIA 算力買家同心圓——All Buyers → Neoclouds → NCPs → NCPs with Backstop，越靠內圈 NVIDIA 收益越深（從一次性硬體利潤 → 持續性算力服務收益）。*

## AI Project Trinity

Neocloud 建設必須同時解決三個關卡：

| 關卡 | 問題 | Backstop 如何解決 |
|------|------|----------------|
| **Capital（資本）** | 貸款方要求 IG 信用擔保 | NVIDIA AA/Aa2 信用替代 Hyperscaler 保證 |
| **Offtake（租約）** | 短期租客（< 1 年）無法滿足傳統 5 年融資模板 | 保底在手，可接受多元租期客戶 |
| **Datacenter（機房）** | 機房運營商偏好 10-15 年 Hyperscaler 直租 | NVIDIA 也開始保底部分 DC 租約（最困難） |

## 原理 / 條款

### 典型結構

- **期限**：6 年
- **保底觸發**：Neocloud 無法找到足夠市場客戶時，NVIDIA 以預設價格買入算力
- **收益分成**：租金超出保底部分，NVIDIA 抽 40-60%（estimate；各 Neocloud 個別談判）
- **平均 take rate**：~18-20%（SemiAnalysis 計算，6 年期）
- **保底價格基準**：SemiAnalysis 估計 GB300 平均約 $2.36/hr（低端）；市場預期多數高於此

### IRR 情境分析（SemiAnalysis 模型）

| 情境 | IRR |
|------|-----|
| 1 年租賃（有 Backstop）| **25.4%** |
| 6 年固定（有 Backstop）| ~0%（等同保底觸發）|
| 1 年租賃（無 Backstop）| 40.7% |
| Backstop 觸發（租給 NVIDIA）| 0% 或略負 |

### 融資定價框架

- 貸款人 DSCR（債務服務覆蓋率）閾值：≥1.3x
- 貸款成數（LTV）：70-80%
- 利率參考：CoreWeave 5 年 unsecured ~10%（SOFR+600）vs 超大算力商保底 ~5.9%（SOFR+225）
- Nvidia 保底：預期初始在兩者之間（5.9% < Nvidia backstop < 10%）

## 市場背景

**為什麼需要 Backstop？**

- 2029 年 AI 債務餘額預計達 **$7T+**（超越美國 ABS 市場外的任何資產類別，僅次於 MBS $13T）
- 2024-2029 年累計 AI 資本支出：**$11.1T**
- 傳統 5 年 Hyperscaler 保底模板不可擴充——Hyperscaler 資產負債表無法保底數兆美元
- 貸款人尚未建立自己的 GPU 殘值模型、租金指數、tokenomics 理解能力

**NVIDIA 的戰略目的**：擴大買家圈（從 5-10 個 Hyperscaler → 數百個 Neocloud + 推理服務商），防止算力市場被 Hyperscaler 自製矽（AWS Trainium、Google TPU、Meta MTIA 等）壓縮需求。

## 已公告案例（截至 2026-07-06）

| Neocloud | 地點 | 規模 | GPU 數 | 保底金額 |
|---------|------|------|-------|---------|
| SharonAI | 澳洲 | 72MW → 132MW | 40k GB300（最終 55k+）| $4.88B（6 年）= ~$2.33/hr/GPU |
| Firmus | 印尼峇淡島 | 360MW | — | $25-30B 客戶收入（6 年）|

> [!note] AMD 保底計畫
> AMD 自 2025 年起亦對 AWS、OCI、Digital Ocean、Vultr、Tensorwave、Crusoe 等提供保底（換取 GPU 採購）。

## NVIDIA 財務影響

| 指標 | F1/27 | F1/29 |
|------|-------|-------|
| Cloud service agreements | $77.5B | $175.3B |
| 保底增量收入 | $1.8B | $13.9B |
| 保底算力規模 | 932MW | 3,432MW |

每 100MW 保底對應 NVIDIA 擔保金額約 $5.9B。

## 2026-11 可計費容量與融資邊界

保底租約可改善可融資性，仍不能取代接電、上架與客戶驗收。[[memo_Notion_AceCamp_NeoCloud算力與電力交付_70569079_20261112]]（2026-11-12）估GPU到貨3–6個月、部分歐美供電等待24–48個月，並區分簽約、並網與活躍容量；其折減係數與最終比例並不完全一致，不採作所有專案通用轉換率。

[[memo_Notion_AceCamp_CoreWeave融資與交付前瞻_70568985_20261110]]（2026-11-10）以新增1GW、US$20mn／MW機房成本與70%–80%貸款成本比，推算股本US$4bn–6bn，尚未計入GPU與網路設備。這是作者情境，不是[[CRWV.US(coreweave)]]財測；貸款成本比與以資產市值計算的LTV分母也可能不同。母公司無擔保債與SPV資產貸款需分開觀察，不能拿單一殖利率代表所有資金成本。

評估[[NBIS.US(nebius)]]、[[CRWV.US(coreweave)]]等公司時，應同時追蹤可計費MW、長約／spot實現租金、客戶驗收與融資後股權報酬。來源租金有幣別及換算矛盾，不改寫為統一牌價；完整衝突與反證見[[分析_Neocloud電力轉換率與融資成本驗證_20261112]]。以上為專家estimate及作者thesis，信心中低。

## 2026-11-27 信用背書退場與舊卡租約重新定價

- **信用背書**（[[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]]，匿名 Azure 專家，低）：專家認為 Neocloud 的配額與融資優勢高度依附 NVIDIA 前任 CEO，並把 Neocloud 描述為「長約 → 證券化融資 → 購買伺服器」的金融工程。新管理層資源分配趨嚴，缺乏頂級長約的中小業者貸款成數被壓縮，只能轉向自有資金或高息私募貸款，中期整併為 1–3 家。法說說法是擔保在土地、電力、廠房與融資到位後才生效（見 [[NVDA.US(nvidia)]]），兩者並列，未裁定。
- **CSP 端態度**（[[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]，匿名專家，低至中）：Microsoft 把向 Neocloud 租賃視為可替代 capex 的外部供給，但 FY27Q1 因 Neocloud 與 [[NBIS.US(nebius)]] 交付延遲而順延開支，總部轉趨收緊。可計費容量的交付風險直接影響 CSP 是否續約。
- **舊卡租約重新定價**（[[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]]，作者評論，低至中）：Anthropic 退租 SpaceX 5 萬張 H200，不可取消期在 2027 年 1 月／3 月結束後可提前 90 天通知取消。空置與重新定價風險回到出租方。這說明名義長約的 backlog 要按可取消條款折算，不能全數視為剛性收入。FUNDA 至 2026-11-25 的 H100–B300 現貨指數近兩周全數上漲，H200 預留實例約 US$5.34／卡時。

## 共置租約的信用支持

共置營運商可以由投資等級客戶直接承租，或由第三方為終端客戶提供信用支持。租約擔保的觸發條件、上限、期限和追索對象影響機房融資。GPU 保底則依合約約定提供算力承購或收入支持。兩種結構可以出現在同一專案，付款義務須按各自合約確認。

![[報告_Bernstein_AI共置租約信用與電力資產_20261116_p004.png]]

圖說：Bernstein 以 1,320 億美元樣本訂單拆解終端租戶及信用支持。其中約 85% 的合約金額來自共置。圖中待敲定的 RIOT 擔保仍屬情境，信心低。

## 相關工具（SemiAnalysis 配套）

- **GPU Rental Pricing Index**：追蹤各 SKU / 各租期雙邊合約價格
- **InferenceX**：實測各 GPU 推理吞吐，將 token 需求換算 GPU 需求
- **ClusterMAX**：Neocloud 10 維評分體系，為貸款人提供對手方信用評估
- **AI TCO Model**：全面 IRR、DSCR、GPU 殘值模型

## 來源

- [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]] — Azure 調研（二），Notion 日期 2026-11-27；Neocloud 信用背書與融資結構，匿名專家／低。
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]] — Azure 調研（三），Notion 日期 2026-11-27；CSP 租賃與第三方交付延遲，匿名專家／低至中。
- [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]] — AceCamp 評論，Notion 日期 2026-11-27；可取消長約與舊卡重新定價。
- [[報告_Bernstein_AI共置租約信用與電力資產_20261116]] — Bernstein，2026-11-16，共置租約的信用支持結構與樣本統計，信心中。

- [[memo_Notion_AceCamp_NeoCloud算力與電力交付_70569079_20261112]] — 2026-11-12，匿名專家，容量與租金口徑待核。
- [[memo_Notion_AceCamp_CoreWeave融資與交付前瞻_70568985_20261110]] — 2026-11-10，作者前瞻／情境。

- 報告_SemiAnalysis_NVIDIA_GPU_Backstop_AI_Trinity_20260706（SemiAnalysis，2026-07-06）

## 相關頁面

- [[分析_TPU自研成本與折舊現金流邊界_20260417]]
- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[技術_人形機器人]]
- [[技術_邊緣AI]]
