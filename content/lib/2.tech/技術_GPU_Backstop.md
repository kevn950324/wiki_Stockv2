---
title: "技術_GPU_Backstop"
tags:
  - 技術/AI融資
  - 環節/AI基礎建設
  - 產業/資料中心
  - 產業/AI伺服器
updated: 2027-01-01
aliases:
  - GPU Backstop
  - Nvidia Backstop
  - AI Project Trinity
  - Neocloud Backstop
  - GPU租賃保底
  - asset-level financing
  - 專案融資
  - AI資本循環
  - 循環融資
  - 賣轉租
  - 供應商帳期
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

## AI 資本循環：誰替誰背書

保底只是 NVIDIA 信用支持的一種。中信投顧 12 月把供應商、雲端業者、模型公司與 Neocloud 之間的出資與擔保畫成一張圖，共 22 筆關係：股權投資 15 筆、擔保或兜底 5 筆、認股權證 2 筆，已揭露金額合計 US$3,978 億（[[報告_中信_AI資本循環評析_20261223]]）。

![[報告_中信_AI資本循環評析_20261223_001.png]]

圖說：箭頭由出資或擔保方指向對象，實線為股權、藍虛線為擔保、綠點線為認股權證。右側 NVIDIA 連到模型公司、Neocloud 與融資平台，左側則是 SoftBank、Microsoft、Amazon、Google 與 Broadcom。（中信投顧整理，2026-12-23）

讀這張圖要注意三件事：

1. **同一家公司身兼多角。** NVIDIA 是供應商、股東，也是擔保人。圖中列出的擔保包括俄亥俄租約上限 US$1,050 億、CoreWeave 算力兜底 US$63 億，以及與 Apollo、KKR 等的平台擔保上限 US$1,250 億。
2. **雲端業者與 ASIC 供應商也在背書。** Google 替模型公司的機房租約擔保約 US$350 億，Broadcom 替 TPU 租賃 SPV 的債務擔保約 US$310 億。
3. **「上限」不等於已承擔的負債。** 平台擔保上限與 [[NVDA.US(nvidia)]] 頁記錄的 10 月底擔保總額 US$1,180 億口徑不同，不能相加；圖中合計數的加總範圍，原文也沒有說明。

中信依出事的先後與影響範圍排序（券商觀點／中）：

| 對象 | 風險 | 為什麼 |
|------|------|--------|
| Neocloud | 最高，最可能先出事 | 先舉債再收租；上線延遲、續約降價或利率跳升都會造成流動性緊縮。[[CRWV.US(coreweave)]] 看利息與到期債務，IREN 看資金缺口與交付爬坡，[[NBIS.US(nebius)]] 看 2027 年籌資缺口 |
| 模型公司 | 高，風險源頭 | 依賴外部融資；營收追不上折舊與利息，就會縮減採購與長約 |
| NVIDIA | 系統性，牽連最廣 | 下游連環違約時，營收、擔保曝險與評價會同時重估 |
| 大型雲端業者 | 相對小 | 但五大業者 3Q26 合計自由現金流已轉負，只有 Microsoft 為正；[[ORCL.US(oracle)]] 營業現金流僅支應約 21% 資本支出 |

**需求端信用下沉推高擔保需求。** 一名匿名專家稱，投資級交易對手仍可取得低成本債務融資，但算力需求滲透到中小企業與非投資級 AI 公司後需要替代結構；[[CRWV.US(coreweave)]] 當前優先事項之一是直接與 NVIDIA 建立融資兜底／擔保結構（中低，尚無公告；[[memo_Notion_AceCamp_CoreWeave_融資條件與_GPU_租賃定價_70570748_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570748)，2027-01-01）。

**由賣斷改為出租的提案。** NVIDIA 12 月提議對海外區域型雲端業者保留 Vera Rubin 200 系統的所有權，業者須揭露最終使用者並接受實地查核。中信推估的拆帳是每 GPU 每小時租金前 US$5 歸 NVIDIA、US$5–8 歸雲端業者、超過 US$8 雙方協調（estimate，非公司公布）。中信認為主要目的是法遵，不是轉型為雲端服務商。

經濟上出租反而更划算。Bernstein 以每 GW 售價 400 億美元、五年、折現率 10% 試算，出租的現值約 521 億美元，直接銷售貢獻約 241 億，因為 NVIDIA 的取得成本低又不必借錢。代價是要自己承擔租金下跌與設備過時，並與既有雲端客戶衝突；這個結論對起始租金假設很敏感（[[memo_閱讀筆記_Bernstein_NVIDIA出租GPU經濟性_20261218]]，estimate，信心中低）。

## 帳期與墊資：資金壓力落在誰身上

保底與擔保之外，2026 年底又多了一種信用支持：供應商讓客戶晚付錢。這會把壓力往上游的晶片商與代工廠推。

**NVIDIA 對大客戶放寬帳期，對 Neocloud 沒有。** 專家稱 NVIDIA 過去給大客戶最多 30 天，近期把 Amazon 延到 364 天、Meta 延到 3 個月，用意是防止客戶轉向自研晶片（[[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]]，匿名專家／低中）。財報附註整理則顯示，延長多季付款只給特定投資級客戶；US$320 億的 Neocloud 合作承諾要等對方自籌資金並完成部署驗收才生效。NVIDIA 應收帳款九個月內由 US$385 億增到 US$810 億，周轉天數由 51 天升到 64 天（[[memo_Notion_AceCamp_新雲授信收緊與整櫃代工墊資_70570892_20261227]]，作者引 10-Q，未回查原件）。

**Neocloud 的借款成本拉開近一倍。** 有投資級客戶長約、放進獨立載體的專案約 6–7%；沒有長約或帶母公司追索權的約 9–15%。銀行還把撥款綁在通電里程碑上，機房延誤會觸發提前還本。[[CRWV.US(coreweave)]] 因此轉向設備商賒帳，餘額由年初 US$38 億增到 US$74 億，利率 9–10%。

**代工廠墊款多少，看結算方式，但不能只看損益表。**

| 結算方式 | 誰買晶片 | 帳面特徵 | 延後提貨 90 天的影響（作者試算） |
|----------|----------|----------|----------------------------------|
| 買斷（總額法） | 代工廠先付款 | 營收大、毛利率低 | 利息吃掉約 44% 營業利益 |
| 客供（淨額法） | 客戶直接付款 | 只認加工費 | 約 2.5% |
| 淨額法但代墊貨款 | 代工廠先付款 | 營收看不出來，藏在「其他應收款」 | 仍占用大量資金，緯穎即為一例 |

*試算假設：1,000 櫃 GB300、總價約 US$43 億、營業利益率 3%、融資利率 5.5%。*

作者依現金流、應付帳款對存貨的覆蓋與成品庫存排序：[[2382_廣達（市）]]、工業富聯與 [[DELL.US(dell)]] 較穩，[[6669_緯穎（市）]] 與浪潮資訊居中，[[SMCI.US(supermicro)]] 最脆弱，存貨 77% 是待提貨的成品（[[memo_Notion_AceCamp_新雲授信收緊與整櫃代工墊資_70570892_20261227]]，作者觀點／中低）。

**賣轉租會讓中小業者更難借錢。** 系統所有權留在 NVIDIA，業者就少了可抵押的資產。專家認為 [[NBIS.US(nebius)]] 較可能被視為適用的「區域型雲端業者」，CoreWeave 與 IREN 以美國業務為主，影響小；NVIDIA 沒有公布定義（[[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]]）。

## 出口管制後，被置換的 GPU 往哪裡去

11 月新規後，原本供應中國客戶的東南亞算力需要新買主。專家估約 78 萬顆 GPU 被置換，約 65% 由北美大型雲端業者吸收，90% 在 16 個月內找到去處，1H27 會有局部價格壓力，但不是全年供過於求。折價幅度由未投產配額的 3% 到二手 H100／H200 的 27%（[[memo_Notion_AceCamp_東南亞置換GPU與美國並網下修_70569970_20261204]]，匿名專家情境／低）。另一派認為這批貨涉及合規，西方業者不會碰，北美租金反而上漲（[[memo_Notion_AceCamp_NVIDIA近30日26位專家分歧彙總_70570881_20261226]]）。

接手也不快：法律、核驗、出口許可與資安整改合計需 3–6 個月，每 100MW 整改約 US$1,000 萬。現有設施只有 5% 達到 Rubin 所需的液冷與功率密度。

## 相關工具（SemiAnalysis 配套）

- **GPU Rental Pricing Index**：追蹤各 SKU / 各租期雙邊合約價格
- **InferenceX**：實測各 GPU 推理吞吐，將 token 需求換算 GPU 需求
- **ClusterMAX**：Neocloud 10 維評分體系，為貸款人提供對手方信用評估
- **AI TCO Model**：全面 IRR、DSCR、GPU 殘值模型

## 來源

- [[memo_Notion_AceCamp_CoreWeave_融資條件與_GPU_租賃定價_70570748_20270101]]（2027-01-01）
- [[memo_閱讀筆記_EvercoreISI_NVIDIA新興雲端曝險_20261213]]（2026-12-13）
- [[memo_閱讀筆記_Bernstein_NVIDIA出租GPU經濟性_20261218]]（2026-12-18）
- [[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]] — 匿名專家，2026-12-29；帳期、賣轉租適用對象。
- [[memo_Notion_AceCamp_新雲授信收緊與整櫃代工墊資_70570892_20261227]] — 作者評論，2026-12-27；Neocloud 利率、代工墊資與財報附註整理。
- [[memo_Notion_AceCamp_NVIDIA近30日26位專家分歧彙總_70570881_20261226]] — 平台彙總，2026-12-26；多方分歧對照。
- [[memo_Notion_AceCamp_東南亞置換GPU與美國並網下修_70569970_20261204]] — 匿名專家，2026-12-04；被置換 GPU 與整改成本。
- [[報告_中信_AI資本循環評析_20261223]] — 中信投顧，2026-12-23；AI 資本循環關係圖、風險排序與 NVIDIA 出租模式拆帳推估。
- [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]] — Azure 調研（二），Notion 日期 2026-11-27；Neocloud 信用背書與融資結構，匿名專家／低。
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]] — Azure 調研（三），Notion 日期 2026-11-27；CSP 租賃與第三方交付延遲，匿名專家／低至中。
- [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]] — AceCamp 評論，Notion 日期 2026-11-27；可取消長約與舊卡重新定價。
- [[報告_Bernstein_AI共置租約信用與電力資產_20261116]] — Bernstein，2026-11-16，共置租約的信用支持結構與樣本統計，信心中。

- [[memo_Notion_AceCamp_NeoCloud算力與電力交付_70569079_20261112]] — 2026-11-12，匿名專家，容量與租金口徑待核。
- [[memo_Notion_AceCamp_CoreWeave融資與交付前瞻_70568985_20261110]] — 2026-11-10，作者前瞻／情境。

- 報告_SemiAnalysis_NVIDIA_GPU_Backstop_AI_Trinity_20260706（SemiAnalysis，2026-07-06）

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
- [[分析_TPU自研成本與折舊現金流邊界_20260417]]
- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[技術_人形機器人]]
- [[技術_邊緣AI]]
