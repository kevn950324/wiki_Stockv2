---
title: "NBIS.US(nebius)"
ticker: "NBIS"
market: US
exchange: NASDAQ
sector: AI雲端基礎設施
tags:
  - 公司/Nebius
  - 產業/AI雲端
  - 產業/AI伺服器
  - 環節/GPU雲端
updated: 2027-01-01
aliases:
  - Nebius
  - Nebius Group
related_companies:
  - "[[NET.US(cloudflare)]]"
  - "[[OpenAI（未）]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[BE.US(bloom_energy)]]"
  - "[[MSFT.US(microsoft)]]"
  - "[[META.US(meta)]]"
  - "[[CRWV.US(coreweave)]]"
  - "[[DELL.US(dell)]]"
---

# NBIS.US(nebius)

## 基本資料

Nebius 是總部在荷蘭、於 NASDAQ 掛牌的 AI 雲端公司，屬於 Neocloud（專做 GPU 算力出租的新興雲，有別於 AWS、Azure 這類全能型雲端業者）。它由原俄羅斯搜尋公司 Yandex 的國際業務重組而來，業務是取得電力與機房、裝上 NVIDIA GPU，再連同儲存、排程與推論平台租給 AI 模型公司、雲端大廠與企業。[[Nebius（NBIS US）0813]]

AI Cloud 占營收約 98%（2Q26）。集團另有自駕車 Avride、線上教育 TripleTen，以及資料庫公司 ClickHouse 與資料標註公司 Toloka 的股權。3Q26 營收 9.81 億美元、年增 571%；公司首次給出 2027 年營收 120–130 億美元的指引。[[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]

和同業的差別在於它賣的是整套雲端平台而非只出租裸機，GPU 客群同時有雲端大廠的長約和企業、新創的分散客戶；弱點同所有 Neocloud，要先借錢蓋機房、再靠租金回收。

## 核心技術／競爭優勢

**1. 電力與機房的取得速度。** AI 雲的瓶頸正從 GPU 轉向電力與資料中心。公司的 2026 年底簽約電力目標一路由 4GW 上調到 5GW，實際併網目標是 0.8–1GW（2026 年初為 220MW），2027 年起每年部署超過 1GW。簽約、併網、開始計費是三個不同階段，不能混為一談。[[報告_國泰_Nebius2Q26財報_20260813]]、[[報告_Daiwa_技嘉2376_20261113]]、[[2026-07-20-NBIS.OQ-BofA Global Research-Nebius Group N.V. 2Q26 Preview focus is on capacity, capex...-123251711]]

**2. 軟體平台。** 提供 Nebius AI Cloud（叢集、儲存、排程）與 Token Factory（按用量計費的模型推論服務，2Q26 工作量成長三倍以上），並收購 Eigen AI 與 Clarifai 團隊補推論最佳化能力。Goldman Sachs 認為反應速度、直接接觸工程團隊與彈性合約是它和只租裸機業者的差異。[[Nebius（NBIS US）0813]]、[[報告_GS_Nebius_2Q26前瞻_20260810]] 不過匿名 Azure 專家認為併購團隊整合效果有限，原因是營收仍靠三年期長約（原文寫作 Nebula，研判指 Nebius）。[[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]]（thesis）

**3. NVIDIA 的支持。** NVIDIA 投資 20 億美元，雙方約定 2030 年前部署超過 5GW。[[報告_Nomura_亞洲AI半導體_20260630]] Nebius 取得 NVIDIA 的雲端效能認證（Exemplar Cloud，涵蓋 B300、H200、GB300），也是首批拿到下一代 Vera Rubin NVL72 整櫃系統做客戶驗證的業者。[[research_產業合作技術發表_2026-12-02]]、[[Nebius（NBIS US）0813]]

**4. 預付款降低資金壓力。** 客戶為了鎖定產能願意先付錢。3Q26 股東信稱新簽合約價值逾九成附預付款，當季協議的預付款已超過相關資本支出，預付款加融資可支應 2027 年資本支出的 75–85%。[[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]（公司說法）

## 產品與應用

### 長約 GPU 雲

2Q26 簽下四筆平均總合約值超過 10 億美元的大單，客戶包括 AI 模型公司 Reflection 與 Cohere、一家美國 AI 實驗室和大型量化交易機構。每 MW 合約收入提高到 2,000–2,500 萬美元，投資回收期由 2–3 年縮短到 1 年 10 個月。[[Nebius（NBIS US）0813]]

雲端大廠是另一塊。Dell 通路專家指 Nebius 的需求主要來自 [[MSFT.US(microsoft)]]，有明確的 2027 年交付時程。[[memo_AceCamp_Dell_Rubin與Neocloud出貨_20260829]]（expert）[[META.US(meta)]] 也向它租算力，匿名專家稱它是合作的 Neocloud 中唯一按時交付年初承諾容量的一家，但創辦團隊的俄羅斯背景可能影響後續合作。[[memo_notion_20260908_AI_Lab_CSP_商業化]]（expert）

匿名專家另稱（均為信心中低）：

- 長約租金大客戶（Microsoft、Meta）約 2,000 萬美元／MW／年，一般客戶 2,300–2,400 萬，4Q26 新簽 2,500 萬起（[[memo_Notion_AceCamp_北美頭部NeoCloud_70570626_20270101]]）。
- Reflection、Cohere 簽多年專用算力，Databricks、Palantir 由平台試用轉專屬叢集；少於 3 年稱中期長約，南卡以 2 年約為主；歐洲主權需求約 60% 為推理（[[memo_Notion_AceCamp_北美AI_Cloud電力上線符合預期_70570773_20270101]]）。
- 客戶測試 Google TPU v5e／v5p；Anysphere、Revolut 因 SDK 已適配而測 Trainium 2，固定模型推理上 Trainium 3 性價比優於 Trainium 2，GB300 仍為主力（70570773）。
- 與 Cloudflare 合作打包邊緣網路、安全與推理鏈路，短期偏產品能力，2027 上半年前不易帶來大單（70570773）。

### 短期租用與現貨價

3Q26 起導入容量拍賣，短期交易最高到每 MW 4,000–5,000 萬美元。[[Nebius（NBIS US）0813]] 10 月公司把 GPU 即時租金公開在官網，呈現兩種行情：[[memo_FOMOSoc_KP思考筆記65_SpaceX特斯拉Nebius晶片過剩_20261024]]

- 美國機房的 B300 spot（可被收回的閒置算力）由約 5.5 美元升到一度 9.0–9.4 美元／GPU 小時，貼近 9.5 美元的上限。
- 芬蘭機房的 H100 spot 停在 0.79 美元下限，約為隨選牌價 4.50 美元的兩成，只貼近折舊成本區間（電子報估 0.71–1.40 美元，不含電費與利息）。

H100 若大多已被長約鎖住，低現貨價只是剩餘產能；否則代表舊世代晶片會壓低毛利。兩者的比例公司沒有揭露。

### 企業通路與推論

12 月宣布透過 TD SYNNEX、CDW、World Wide Technology 等通路轉售容量。[[research_產業合作技術發表_2026-12-02]] 另有「輕資產」模式：2026 年 7 月起讓夥伴在自己的機房部署 Nebius 的整套雲端軟體，公司收軟體與服務費、少投資本。[[報告_GS_Nebius_2Q26前瞻_20260810]]

## 圖片 / 架構圖

![[half-2026-datacenter-canceled_original_010.png]]

*圖：Nebius 紐澤西旗艦園區（開發商 DataOne，全案 300MW）的衛星影像，2026-04-15。廠房外殼蓋得很快，機電與冷卻設備安裝才是時程瓶頸。（SemiAnalysis）*

```mermaid
flowchart LR
    P["電力與機房<br/>自建、DataOne、BE 燃料電池"] --> N["Nebius<br/>AI Cloud、Token Factory"]
    G["NVIDIA GPU<br/>Dell 等整機廠"] --> N
    F["客戶預付款、債與股"] --> N
    N --> A["雲端大廠長約<br/>Microsoft、Meta"]
    N --> B["AI 模型公司<br/>Reflection、Cohere"]
    N --> C["企業與通路"]
```

*圖：Nebius 的上下游。*

## 產能布局

機房分布在芬蘭、英國、愛沙尼亞、以色列與美國等地。

- **紐澤西 300MW**：開發商 2025 年 3 月宣布首期 50MW 約四個月交付，SemiAnalysis 估實際花了約 10–11 個月；原因是供應商交貨晚與機電測試比預期久。SemiAnalysis 仍認為這個速度相對業界很快，但 6 月時指延誤尚未解決。[[half-2026-datacenter-canceled]]
- **以色列**：已簽約超過 200MW，將部署數萬顆 Blackwell 與 Rubin GPU。[[research_產業合作技術發表_2026-12-01]]
- **現場發電**：[[BE.US(bloom_energy)]] 供應約 300MW 燃料電池，按區塊交付，Bloom 稱電力不會是瓶頸。[[報告_永豐_BloomEnergy3Q26財報_20261023]]（供應商說法）
- **年底容量估計**：GFHK 估 2025／2026／2027 年底實際容量約 0.3／0.9／2.1GW，NVL72 整櫃出貨 2026、2027 年約 2,500、4,000 櫃。[[報告_GFHK_VR200展望_20261026]]（estimate）

**匿名專家口徑（受訪者身分為推測，信心低至中）：**

- 紐澤西託管站點延遲：開發商 DataOne 無許可運轉近 50 台天然氣發電機，遭罰約 110 萬美元並提前撤掉臨時供電，Bloom 燃料電池仍在爬坡；受訪者估 2026 年底 Active Power 僅約 550–600MW、4Q 增量不足 100MW，2027 年目標逾 1GW（[[memo_Notion_AceCamp_北美頭部NeoCloud_70570626_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570626)）。
- 另一位稱 Vineland 改用 Bloom 燃料電池，Microsoft 剩餘容量年底前交付過半、其餘 2027Q2；卡點為社區訴訟與空氣許可，Block 3 尚未送件（[[memo_Notion_AceCamp_北美AI_Cloud電力上線符合預期_70570773_20270101]]，[原文](https://www.acecamptech.com/article/detail/70570773)）。
- 密蘇里 Independence 規劃 1.2GW，首批 250MW 約 2027 年 9–10 月投運、1Q28 滿載；賓州 Hybrid 首批 260MW 約 2027 年 10 月投運、1Q28 滿載；阿拉巴馬 2027 年約貢獻 100MW；過渡電力只撐到 11 月，電廠延期有斷檔風險（70570626）。
- 歐美其他：英國 Surrey 2027 年 70MW、上下半年各半；法國 Q1 上線 100MW、其餘 140MW 按季均分；愛沙尼亞 45MW 約 Q2；堪薩斯城 40MW 無法年內全上線（70570773）。
- 北美 2027 年可接通電力估不超過 25GW，瓶頸是通電而非 GPU（thesis，70570626）。

資本支出擴張很快：2026 年指引上調到約 270 億美元，2027 年 400–450 億美元，預計 2027 年底稅前損益兩平。[[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]

## 供應鏈位置

**上游：GPU、電力、機房。** GPU 依賴 NVIDIA，網路採 InfiniBand 與 Spectrum-X，整機來自 [[DELL.US(dell)]] 等廠。Dell 專家稱 2026 年受機房交付能力限制，Nebius 拿到的量約幾百櫃。[[memo_AceCamp_Dell_Rubin與Neocloud出貨_20260829]] 業界專家估 GPU 到貨 3–6 個月，但部分歐美地區等電要 24–48 個月，電力比晶片更難拿。[[memo_Notion_AceCamp_NeoCloud算力與電力交付_70569079_20261112]]（expert，低至中信心）

**下游：大客戶的態度在變。** Microsoft 向 Nebius 紐澤西專案派駐人員盯進度，並退出部分他家 Neocloud 專案（媒體報導經券商引述）。[[報告_國金證券_海外AI雲廠商融資現況_20261111]] Azure 專家稱 FY27Q1 資本支出未達目標的主因之一是 Neocloud（含原文所寫的 Nebulus）交付延遲，公司寧可遞延也不高價臨時補算力，總部對 Neocloud 合作轉趨收緊，中期將整併。[[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（匿名專家，低至中信心）

**競爭：** [[CRWV.US(coreweave)]] 是最直接的 Neocloud 對手；SpaceX 大幅擴建、Meta 傳出轉售多餘算力，引發供給過剩疑慮。BofA 認為需求遠超供給，瓶頸是誰能接上電，而不是客戶選誰。[[2026-07-20-NBIS.OQ-BofA Global Research-Nebius Group N.V. 2Q26 Preview focus is on capacity, capex...-123251711]]（2026-07 觀點）

- 所屬供應鏈：[[供應鏈_AI雲算力租賃與AIDC電力]]
- 相關主題：[[技術_GPU_Backstop]]、[[分析_Neocloud電力轉換率與融資成本驗證_20261112]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[NVDA.US(nvidia)]] | 上游 GPU、股東 | 投資 20 億美元、5GW 部署合作 |
| [[DELL.US(dell)]] | 上游整機 | 2026 年起新增的客戶關係 |
| [[BE.US(bloom_energy)]] | 上游供電 | 約 300MW 燃料電池 |
| [[MSFT.US(microsoft)]] | 客戶 | 主要大單來源之一，盯交付進度 |
| [[META.US(meta)]] | 客戶 | 租用第三方算力 |
| [[CRWV.US(coreweave)]] | 同業 | 同為 Neocloud |
| [[NET.US(cloudflare)]] | 合作夥伴 | 邊緣網路、安全與推理鏈路打包（匿名專家說法） |
| [[OpenAI（未）]] | 待查證 | 既有關聯保留；本頁來源未見雙方直接合約 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2026-07 | 推出夥伴機房軟體模式 | 降低資本密度 |
| 2026 年底 | 簽約電力 5GW、併網 0.8–1GW | 能否如期決定 2027 年營收 |
| 2027-02 | 年化營收（ARR）70 億美元以上的目標時點 | 原目標是 2026-12 前達 70–90 億美元，已下修並延後 |
| 2027 年起 | 每年部署超過 1GW | 取決於接電與施工 |
| 2027 年底 | 公司預計稅前損益兩平 | 檢驗商業模式 |
| 2030 | 與 NVIDIA 的 5GW 以上部署 | 長期規模上限 |

→ 跨公司時程見 [[時程_2026記憶體與AI催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **交付延遲**：機房或電力晚到，營收遞延，大客戶可能轉單。
> - **融資**：自由現金流長期為負；中信把 2027 年籌資缺口列為 Nebius 的主要風險，Neocloud 整體被列為 AI 資本循環中最脆弱的一環。[[報告_中信_AI資本循環評析_20261223]]
> - **算力過剩與舊卡跌價**：短約與現貨價格最先反映。
> - **出口管制**：NVIDIA 要求非美國 Neocloud 導入可驗證 GPU 身分與位置的工具。[[research_產業合作技術發表_2026-12-01]]
> - **可能適用 NVIDIA 賣轉租**：匿名專家認為其跨區域、中小客戶多的特性符合「區域型雲端業者」，新一代 Rubin 可能無法取得所有權來抵押借款（[[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]]，推論，NVIDIA 未公布定義）。

> [!warning] 資訊衝突（未裁定）
> - **交付表現**：Meta 端的匿名專家稱 Nebius 是唯一按時交付年初承諾容量的 Neocloud；SemiAnalysis 記錄紐澤西多次延後，Azure 專家稱其交付延遲影響 Microsoft 開支。三者可能針對不同客戶與專案。
> - **2026 年底併網量**：公司目標 0.8–1GW，匿名專家稱僅約 550–600MW（[[memo_Notion_AceCamp_北美頭部NeoCloud_70570626_20270101]]）；Active Power 與併網口徑可能不同，待公司揭露核對。
> - **預付款比例**：2Q26 券商稱約 70% 新約附預付款、覆蓋 50–60% 資本支出；3Q26 股東信稱新簽合約價值逾 90% 附預付款、覆蓋超過 100%。時點與口徑（合約數或合約價值）都可能不同，後者較新。
> - **券商來源重複**：[[Nebius（NBIS US）0813]] 與 [[報告_國泰_Nebius2Q26財報_20260813]] 兩份原文內容相同但署名不同，只能算一個來源。

## 來源

- [[memo_Notion_AceCamp_北美頭部NeoCloud_70570626_20270101]]（2027-01-01；[原文](https://www.acecamptech.com/article/detail/70570626)）
- [[memo_Notion_AceCamp_北美AI_Cloud電力上線符合預期_70570773_20270101]]（2027-01-01；[原文](https://www.acecamptech.com/article/detail/70570773)）
- [[memo_閱讀筆記_EvercoreISI_NVIDIA新興雲端曝險_20261213]]（2026-12-13）
- [[memo_閱讀筆記_MorganStanley_2027軟體展望_20261217]]（2026-12-17）
- [[報告_中信_AI資本循環評析_20261223]]（2026-12-23）
- [[memo_Notion_AceCamp_Microsoft_AI對SaaS與Neocloud融資_70569695_20261127]]（2026-11-27）
- [[memo_Notion_AceCamp_Microsoft_FY27資本支出與Maia300_70569696_20261127]]（2026-11-27）
- [[報告_國金證券_通訊週報Anthropic路演與平頭哥分拆_20261115]]（2026-11-15）
- [[報告_Daiwa_技嘉2376_20261113]]（2026-11-13）
- [[memo_Notion_AceCamp_NeoCloud算力與電力交付_70569079_20261112]]（2026-11-12）
- [[報告_國金證券_海外AI雲廠商融資現況_20261111]]（2026-11-11）
- [[報告_GFHK_VR200展望_20261026]]（2026-10-26）
- [[memo_FOMOSoc_KP思考筆記65_SpaceX特斯拉Nebius晶片過剩_20261024]]（2026-10-24）
- [[報告_永豐_BloomEnergy3Q26財報_20261023]]（2026-10-23）
- [[memo_notion_20260908_AI_Lab_CSP_商業化]]（2026-09-08）
- [[memo_AceCamp_Dell_Rubin與Neocloud出貨_20260829]]（2026-08-29）
- [[報告_國泰_Nebius2Q26財報_20260813]]（2026-08-13）
- [[Nebius（NBIS US）0813]]（2026-08-13）
- [[報告_GS_Nebius_2Q26前瞻_20260810]]（2026-08-10）
- [[2026-07-20-NBIS.OQ-BofA Global Research-Nebius Group N.V. 2Q26 Preview focus is on capacity, capex...-123251711]]（2026-07-20）
- [[報告_Nomura_亞洲AI半導體_20260630]]（2026-06-30）
- [[half-2026-datacenter-canceled]]（2026-06-18）
- [[research_產業合作技術發表_2026-12-01]]（2026-12-01）
- [[research_產業合作技術發表_2026-12-02]]（2026-12-02）

- [[memo_Notion_AceCamp_NVIDIA延長帳期與賣轉租_MI455與Trainium3SR_70570620_20261229]]（2026-12-29）
- [[memo_Notion_AceCamp_新雲授信收緊與整櫃代工墊資_70570892_20261227]]（2026-12-27）
- [[memo_Notion_AceCamp_東南亞置換GPU與美國並網下修_70569970_20261204]]（2026-12-04）

- [[memo_Notion_AceCamp_CoreWeave_融資條件與_GPU_租賃定價_70570748_20270101]]（2027-01-01）

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
