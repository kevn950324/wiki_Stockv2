---
title: "CIEN.US(ciena)"
ticker: "CIEN"
market: US
exchange: NYSE
sector: 光網路設備 / 光通訊
tags:
  - 公司/Ciena
  - 技術/光模塊
  - 產業/光通訊
  - 環節/光纖與光通訊
updated: 2026-12-30
aliases:
  - Ciena
  - 西納
  - CIEN
  - Nubis
related_companies:
  - "[[COHR.US(coherent)]]"
  - "[[LITE.US(lumentum)]]"
  - "[[AAOI.US(applied optoelectronics)]]"
  - "[[CSCO.US(cisco)]]"
  - "[[MRVL.US(marvell)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[APH.US(amphenol)]]"
image_status: "已補來源圖"
---

# CIEN.US(ciena)

## 基本資料

Ciena 是美國的光網路設備商，主力是把不同地點的網路用光纖接起來的整套系統。AI 時代最受注意的是 DCI（資料中心互連，Data Center Interconnect）：雲端業者把運算分散在多個園區，園區之間要靠相干光傳輸（同時利用光的振幅、相位與偏振載送資料，傳得遠、頻寬高）連接。

它賣的是「系統」而不只是光模組。一套 DCI 方案包含機框、主控與管理板卡、光放大器（EDFA）、波長調度元件與相干光模組。和 [[COHR.US(coherent)]] 這類元件與模組商相比，Ciena 面對的是網路的最終使用者。客戶除了雲端業者，還有電信運營商、政府與企業。一位 Nokia 側的匿名專家稱 Ciena 約 75% 營收來自北美（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]，信心低至中）。

需求面，2026 年 6 月初公布的季度營收年增約四成（媒體轉述，[[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]）。2025 年併購 Nubis Communications 後，Ciena 的業務範圍從長距離傳輸延伸到資料中心內部的短距光引擎與銅纜晶片。

## 核心技術／競爭優勢

**1. 在北美 DCI 與開放光線路系統居領先位置。** 開放光線路系統（Open Line Systems）指放大、合波與波長調度這一層光纖基礎設施，客戶可以搭配不同廠牌的光模組。研調機構 ABI Research 2026 年 11 月的排名把 Ciena 列為資料中心 scale-across（跨園區互連）領域第一，理由是垂直整合的光學產品組合、可重構線路系統與 Hyper-Rail 架構；Nokia 與 Cisco 同列領導者（[[research_產業合作技術發表_2026-11-08]]，研調 estimate）。匿名專家估 Ciena 在北美 DCI 市占約 45–50%（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]，信心低至中）；另一份紀要也稱 Ciena 在北美 DCI 仍占主導地位（[[memo_AceCamp_DCI設備與相干光模組_20260813]]）。

**2. 有相干技術累積，可往短距離延伸。** Coherent-Lite 是簡化版相干光模組，用較輕的 DSP（訊號處理晶片）換取低功耗、低延遲與低成本。Nokia 側匿名專家認為，Nokia、Ciena 這類相干廠商可藉此進入原本由非相干模組主導的資料中心內部互連（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]）。

**3. 併購 Nubis 取得光引擎與高密度光纖耦合技術。** CPO（共同封裝光學）是把光電轉換引擎放到晶片旁，縮短高速電訊號路徑。Nubis 的做法是從矽光晶片表面垂直接入二維光纖陣列，一次接 36 芯（16 發、16 收、4 供雷射光源），不必靠分波多工就能擠出足夠通道。SemiAnalysis 指出，當時二維陣列只有 Nubis 實際出貨（[[報告_Semianalysis_CPO_20260102]]）。多排光纖的好處是不受晶片邊緣長度限制。

**4. 走標準相容、可插拔的路線。** Nubis 選用成熟、互通性好的 MZM 調變器（馬赫曾德調變器），電介面相容 IEEE／OIF 標準，讓晶片客戶不必整套綁定單一供應商。代價是 MZM 體積與功耗較大、能用的波長數較少，因此新創公司多半不採用（[[報告_Semianalysis_CPO_20260102]]）。

## 產品與應用

### DCI 系統與相干光模組

北美雲端業者 2026 年改變了採購方式。過去多由電信運營商總包再分拆，現在跳過總包商，把 DCI 系統和部分相干模組直接下給 Nokia、Ciena 等廠商（[[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]，匿名專家）。直採同時讓元件廠切進來。同一紀要對 Google 的估計是：

- **DCI 系統**：Nokia 約五成，Ciena 約三成。
- **低階板卡**：原本主要由 Ciena 供應，約一成多轉給 [[CSCO.US(cisco)]] 與 [[COHR.US(coherent)]]。
- **直採相干模組**：Coherent 約四成、Cisco 約兩成、[[AAOI.US(applied optoelectronics)]] 不到一成，其餘約三成由 Nokia、Ciena 等分食。

另一條觀察是華星光法說的整理：DCI 相干模組目前以 Marvell 與 Acacia（Cisco 旗下）為主、合計逾九成，之後 Ciena 會加入（[[活動_華星光法說_20260828]]）。

下一個變化在線路系統。匿名專家稱，新一代高密度系統只有 Ciena 與 Nokia 供應、份額相當，2027 年初開始交付；同體積可放的設備是舊系統的 16–32 倍，每套約 5–10 萬美元。800G ZR 模組則估 Cisco 占 40–50%、Ciena 約 30%，目前交付的 ZR 有八成以上用於跨區 AI 訓練（[[memo_閱讀筆記_PEquityResearch_相干光模組ZR專家訪談_20261205]]，信心低至中）。

這套系統在 Ciena 稱為 **Hyper-Rail**，2027 年 1 月上市，已有三家雲端客戶、訂單逾 5 億美元。同樣空間與耗電下，每機架最多可放 128 對光纖，傳統中繼機房通常只有 4–5 對（[[memo_閱讀筆記_EvercoreISI_Ciena管理層會議_20261220]]，公司說法）。

DSP 是相干模組的核心晶片。匿名專家稱 Ciena 有自研的 400G 相干 DSP，但效能與產量落後 Broadcom 和 Marvell；800G 世代市場首選仍是後兩者（[[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]，未經 Ciena 確認）。

### Coherent-Lite：下一個擴張場景

用途是資料中心園區內樓與樓之間的互連，距離通常 1–10 公里，超過一般數通模組，又用不到傳統長距相干（[[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]）。主要推手是 Google，用來連接其光電路交換（OCS）架構下的 TPU 叢集。Nokia 側匿名專家估 2027 年招標，2027 下半年小量部署，2028 年起放量；800G 相干模組現價約 3,500–4,500 美元，Coherent-Lite 可能低三到五成（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]，estimate）。對 Ciena 而言，這是新市場，單價也明顯較低。

### CPO／NPO 光引擎與銅纜晶片（Nubis）

- **Vesta 100**：1.6T 可插座光引擎，16 通道、每通道 100G，尺寸 6×7 mm。
- **次世代矽光晶片**：2025 年 4 月發表 16×200G 版本；並與連接器廠 Samtec 合作，預計送樣可卡入其共同封裝銅連接器的 6.4T 光模組，讓銅纜與光纖共用同一個插座位置。
- **Nitro**：線性訊號放大晶片（redriver），用在主動式銅纜上把 200G 訊號的傳輸距離拉到數公尺，由 [[APH.US(amphenol)]] 做成纜線。

以上規格見 [[報告_Semianalysis_CPO_20260102]]。

標準面，Ciena 與 Coherent、Marvell、Molex、Samtec、TeraHop 在 2026 年 3 月共同發起 Open CPX MSA，訂定 CPO／NPO（NPO 指光引擎放在晶片附近的板上、未進封裝）用光引擎規格（[[research_產業合作技術發表_2026-11-04]]）。2026 年 10 月 OCP 大會上，Ciena 展出依 CPX 規格做的 Vesta 引擎（[[261018_ms_OCP-takeaways]]）。

## 圖片 / 架構圖

![[261018_ms_OCP-takeaways_010.png]]

*圖：Ciena 在 2026 OCP 展出的 Vesta CPX。板子中央是預留給主晶片的位置，前排四個金屬模組是可插拔的光引擎，光纖由引擎直接引出。可插拔的意義是引擎故障時能單獨更換，回應 CPO 最受質疑的維修問題。（Morgan Stanley，2026-10-18）*

```mermaid
flowchart LR
    A["雷射、EDFA 泵浦、WSS<br/>Lumentum、Coherent 等"] --> C["Ciena"]
    B["相干 DSP<br/>自研 400G（匿名專家）"] --> C
    C --> D["DCI 系統與光線路系統"]
    C --> E["相干光模組"]
    C --> F["Nubis：CPX 光引擎<br/>銅纜線性晶片"]
    D --> G["雲端業者、電信運營商、政企"]
    E --> G
    F --> H["交換器與 AI 晶片系統"]
```

*圖：Ciena 的上下游位置。*

## 供應鏈位置

**上游：缺料限制出貨。** 雷射、EDFA 泵浦雷射、磷化銦（InP，高速光元件的基板材料）裸晶圓與波長選擇開關（WSS）供應緊、交期長，影響包括 Ciena 在內的整個行業（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]）。同一來源以 Google 第一季標案為例，稱 2026 年的訂單可能要約兩年才能交完，部分廠商先交主機、光模組晚三到六個月補。Ciena 的泵浦晶片來自 Coherent 與 Lumentum（[[memo_AceCamp_光庫科技泵浦雷射與海纜_20260901]]，匿名專家）；BNP Paribas 在 Lumentum 財報後的報告指出，未來數季需求可能達四倍，對 Ciena、Cisco、Marvell 是正面訊號（[[2026-08-12-LITE.OQ-BNP Paribas-LUMENTUM HOLDINGS (+)  Lighting The Way-123789795]]）。

**上游：自身產能有限，向外找代工。** 匿名紀要指 Ciena、Coherent 等廠商過去十多年削減了大量長距相關產線，DCI 系統擴產通常要兩年以上，因此開始在中國找代工（[[memo_AceCamp_德科立DCI與物料瓶頸_20260829_70566441]]，rumor／中低信心）。另一份紀要的受訪廠商稱正在替 Ciena 代工部分相干模組與 EDFA 板卡（[[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]）。前一份紀要的受訪主體高度對應德科立，該公司把 Ciena 列為主要客戶之一，並點名隔離器、法拉第旋光片、窄線寬雷射、泵浦雷射與插芯光纖短缺；這是供應商端的缺料狀況，不能直接推算 Ciena 的營收或市占。公司辨識過程見 [[分析_20260828-29專家紀要公司辨識與供給瓶頸]]。

公司 12 月的說法是，泵浦雷射與陶瓷封裝要到 2028 年才可能供需平衡，現階段營收受供給限制。它已投入約 3.6 億美元鎖料，在手訂單 109 億美元，約七成預計一年內轉為營收；也首次與客戶簽下涵蓋到 2029 年的長約，但沒有收預付款（[[memo_閱讀筆記_EvercoreISI_Ciena管理層會議_20261220]]，公司說法）。

**下游：雲端業者改為直接、分批下單。** 少了總包商，訂單不再一次下完。Google 與 Microsoft 在 2026 年 4 月底下首張 DCI 訂單，Meta 與 Amazon 到 7 月底才開始（[[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]）。雲端業者在意性能與交期、對價格較不敏感；電信運營商預算有限，設備商漲價空間小（[[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]）。

**競爭。** 系統層是 Nokia（併購 Infinera 後自有 InP 晶圓廠與封測廠）與 Cisco（併購 Acacia）。模組層則是 Coherent、Marvell、AAOI 等。匿名專家認為 Ciena 的光模組不論矽光或 InP 都依賴外部代工，產能保障不如自有工廠的 Nokia（[[memo_AceCamp_DCI設備與相干光模組_20260813]]，信心低至中）。CPO 光引擎的對手包括 [[Ayar_Labs（未）]]、Lightmatter，以及 NVIDIA、Broadcom 的自有方案。

- 所屬供應鏈：[[供應鏈_AI光互聯]]、[[供應鏈_CPO]]
- 相關技術：[[技術_光模塊]]、[[技術_光互連]]、[[技術_CPO]]、[[技術_矽光子（SiPh）]]

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[CSCO.US(cisco)]] | 競爭 | DCI 系統與相干模組（Acacia），ABI 排名同列領導者 |
| [[COHR.US(coherent)]] | 競爭／供應 | 相干模組直採的主要供應者並切入板卡；也供泵浦雷射晶片；Open CPX 共同發起 |
| [[LITE.US(lumentum)]] | 上游 | 泵浦雷射晶片供應方 |
| [[MRVL.US(marvell)]] | 競爭 | 相干 DSP 與模組平台領先者；Open CPX 共同發起 |
| [[AAOI.US(applied optoelectronics)]] | 競爭 | 雲端直採相干模組的新進者 |
| [[GOOGL.US(alphabet)]] | 客戶 | DCI 系統直採，也是 Coherent-Lite 主要推手（匿名專家） |
| [[APH.US(amphenol)]] | 合作 | 以 Nubis 的 Nitro 晶片製作主動式銅纜 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2025-04 | Nubis 發表 16×200G 矽光晶片 | 光引擎升到每通道 200G |
| 2025-09／10 | 併購 Nubis | 跨入資料中心內部互連 |
| 2026-03 | 共同發起 Open CPX MSA | 爭取可插拔光引擎的規格主導權 |
| 2026-04 起 | 雲端業者直接下 DCI 訂單 | 商業模式由經總包改為直供 |
| 2026-10 | OCP 展出 Vesta CPX | 併購技術的產品化進度 |
| 2027 下半年 | Coherent-Lite 小量部署（估） | 相干技術進入園區互連 |
| 2028 起 | Coherent-Lite 放量（估） | 決定新市場規模 |

→ 跨公司時程見 [[時程_2026-2028_SOFC與載板DCI驗證]]、[[時程_2027-2029十二月法說與券商催化劑]]

## 風險與注意事項

> [!warning] 風險
> - **缺料與交期**：訂單能否轉成出貨取決於雷射、泵浦、隔離器等元件。
> - **被拆解採購**：雲端業者直採模組與低階板卡，系統商原本整包的價值可能流向元件廠與代工廠。
> - **CPO 技術路線未定**：Nubis 使用的 MZM 在體積與功耗上不占優勢，且大客戶多有自研方案。
> - **新場景單價下降**：Coherent-Lite 價格低於傳統相干模組。
> - **資料性質**：市占、客戶與供應鏈說法多來自匿名專家，未經公司或客戶確認。

> [!warning] 資訊衝突（未裁定）
> - **scale-across 線路系統市占**：公司稱目前 100%，競爭者進場後仍可守七成以上（[[memo_閱讀筆記_EvercoreISI_Ciena管理層會議_20261220]]）；匿名專家則說新一代系統由 Ciena 與 Nokia 各約一半（[[memo_閱讀筆記_PEquityResearch_相干光模組ZR專家訪談_20261205]]）。
> - **800G 相干模組市占**：同為匿名專家，ZR 訪談估 Cisco 40–50%、Ciena 約 30%；DCI 紀要則稱 Google 直採中 Coherent 約四成、Cisco 約兩成。範圍不同（全市場與單一客戶）。
> - **市占**：一份紀要稱北美 DCI 整體 Ciena 約 45–50%、Nokia 約 30–35%；另一份稱 Google 的 DCI 系統採購中 Nokia 約 50%、Ciena 約 30%。兩者範圍不同（整體市場與單一客戶），不能直接相比。
> - **併購 Nubis 時間**：Citrini 寫 2025 年 9 月（[[Optical Networking 260312 Citrini AI connectivity optics]]），SemiAnalysis 寫 2025 年 10 月（[[報告_Semianalysis_CPO_20260102]]）。可能分別是宣布與完成時間，原文未說明。

## 來源

- [[memo_閱讀筆記_EvercoreISI_Ciena管理層會議_20261220]]（2026-12-20）
- [[memo_閱讀筆記_PEquityResearch_相干光模組ZR專家訪談_20261205]]（2026-12-05）
- [[報告_陽明交大陳智弘_OCP2026分享_20261130]]（2026-11-30）
- [[research_產業合作技術發表_2026-11-08]]（2026-11-08）
- [[research_產業合作技術發表_2026-11-04]]（2026-11-04）
- [[memo_Notion_AceCamp_北美DCI直採與相干光供給_70568395_20261023]]（2026-10-23）
- [[261018_ms_OCP-takeaways]]（2026-10-18）
- [[memo_AceCamp_Nokia_DCI與CoherentLite_20260901]]（2026-09-01）
- [[memo_AceCamp_光庫科技泵浦雷射與海纜_20260901]]（2026-09-01）
- [[memo_AceCamp_德科立DCI與物料瓶頸_20260829_70566441]]（2026-08-29）
- [[活動_華星光法說_20260828]]（2026-08-28）
- [[memo_AceCamp_DCI設備與相干光模組_20260813]]（2026-08-13）
- [[2026-08-12-LITE.OQ-BNP Paribas-LUMENTUM HOLDINGS (+)  Lighting The Way-123789795]]（2026-08-12）
- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（2026-06-29）
- [[Optical Networking 260312 Citrini AI connectivity optics]]（2026-03-12）
- [[報告_Semianalysis_CPO_20260102]]（2026-01-02）

## 相關頁面

- [[4979_華星光（櫃）]]
