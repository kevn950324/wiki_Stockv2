---
title: 技術_NAND快閃記憶體
tags:
  - 技術/NAND
  - 產業/記憶體
  - 產業/AI伺服器
maturity: mature
updated: 2027-01-01
aliases:
  - G11 NAND
  - AI-class NAND
  - NAND
  - NAND Flash
  - 快閃記憶體
  - eSSD
  - QLC
  - TLC
  - SLC
  - Boot Drive
  - Super High IOPS
  - "HBF"
  - "High Bandwidth Flash"
  - "高頻寬快閃記憶體"
  - "NBM"
  - "New Business Model"
  - "HAMR"
  - "High Bandwidth HDD"
  - "Dual Pivot"
---

# 技術_NAND快閃記憶體

## 定義
NAND 快閃記憶體是非揮發性儲存的主流介質，以浮閘/電荷儲存 bit，依每 cell 存放位元數分 SLC（1）、MLC（2）、TLC（3）、QLC（4）。與 DRAM 的差別在於非揮發、容量大、速度較慢、單位成本低。

為什麼現在重要：AI 推論（inference）帶動 NAND 需求結構轉變——**KV Cache** 把原本放在昂貴 DRAM 的推論快取，改放到速度較慢但大容量的高效 NAND SSD；伺服器 SSD 由 NVIDIA 帶動。大和與 MS 均指投資人看好 NAND 更勝 DRAM（inference + KV Cache + 供給相對受限）。AI 占 NAND 需求由 2025 的 18% 升至 2027 的 41%（見 [[分析_記憶體超級循環2026]]）。

相關主線：[[供應鏈_記憶體]]、[[技術_HBM高頻寬記憶體]]。

## 3D NAND 製程路線圖（2020–2029）

![[20260521_0807_統一證to群益投信_記憶體技術概論與大廠現況分析_260520_013.png]]
*圖（統一證，2026-05-20）：主要 NAND 廠商製程推進（Ver. MN-2509-01 Simplified）。Samsung V8 236L（2025 量產）→ V9 286L → V10 4xxL；SK Hynix V8 238L → V9 321L；Kioxia/SanDisk BiCS8 218L（2025 量產）→ BiCS9 1yyL → BiCS10 332L → BiCS11 4xxL；Micron G8 232L → G9 276L；YMTC G5 Xtacking4 160L/267L（2026 紅框，加速擴張）；MXIC G1 48L → G2 92L → G3 192L。*

## 圖解

![[活動_國泰_美國參訪訪談紀要_20260914-18_p088.png]]

*圖：上圖為快閃記憶體每 GB 均價與供需充足率，均價估由 2025 年 0.07 美元升至 2026 年 0.25 美元，2027 年再升後回落。下圖為資料中心快閃記憶體位元出貨量，2025–2030 年增量約 85% 來自 AI 推論。（Bloomberg Intelligence，引自國泰美國參訪紀要 p88，2026-09）*

```mermaid
flowchart LR
    NAND[NAND 晶粒 SLC/MLC/TLC/QLC] --> CTRL[SSD 控制器]
    CTRL --> ESSD[eSSD / KV SSD]
    CTRL --> BOOT[Boot Drive 模組]
    ESSD --> AISRV[AI 伺服器 / hyperscaler]
    BOOT --> AISRV
    BUF[Buffer DRAM] --> ESSD
    classDef mem fill:#c3fae8,stroke:#0ca678,color:#111;
    classDef ctrl fill:#ffd8a8,stroke:#e8590c,color:#111;
    classDef cust fill:#fff3bf,stroke:#f08c00,color:#111;
    class NAND,ESSD,BOOT,BUF mem;
    class CTRL ctrl;
    class AISRV cust;
```
圖說：NAND 晶粒需搭 SSD 控制器（+ buffer DRAM）組成 eSSD／KV SSD 與 boot drive，供 AI 伺服器；控制器是價值與門檻關鍵環節。

## 技術原理
| 模組 | 功能 | 觀察重點 |
|------|------|----------|
| NAND cell（SLC/TLC/QLC） | 儲存位元 | QLC 位元密度較 TLC 高約 33%，改用 QLC 省 wafer |
| SSD 控制器 | 讀寫管理、韌體 | KV Cache 需高效 TLC，controller 至關重要 |
| Buffer DRAM | SSD 快取 | 缺貨時依賴南亞科等供給 |
| Boot Drive 模組 | 系統初始化、OS、log/telemetry | NVIDIA BlueField-3/4 標準化，用量提升 |

與一般消費 SSD 的差異：資料中心 eSSD 需高 IOPS/耐久/一致性；「Super High IOPS」SSD 若量產，估耗用 3x 一般 SSD 產能，進一步收緊供給。

## 關鍵參數 / 判斷指標
| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| TLC vs QLC | 效能 vs 密度 | KV Cache 要高效 TLC；大容量走 QLC eSSD |
| eSSD 每 tray 容量 | AI rack 儲存密度 | ASIC in-rack 8–16TB、外掛 16–64TB |
| 3Q26 eSSD 漲價 | 循環強度 | TLC eSSD +30% QoQ，消費級僅微升 |
| 控制器市占 | 價值卡位 | SIMO 佔 BlueField-3 boot drive 控制器 100% |

## 產業動能
- **KV Cache 帶動 eSSD**：[[大和 韓國記憶體產業電話會議摘要]]（2026-07-02）指 KV SSD 由三星、美光為主，TLC 為關鍵，大容量 QLC eSSD 快速增加。
- **容量補充 vs. 利用率提升**：[[memo_FMS2026_CXL記憶體池與光互連_日期不詳]]（日期不詳，FMS 2026 觀察）把 NAND KV Cache offload 定位為增加較低成本容量，並把 CXL memory pooling 定位為提高既有 HBM／DRAM 利用率。兩者較可能是分層互補而非互斥替代；實際配置取決於 KV Cache 熱度、延遲容忍度、IOPS、資料搬移與 TCO。此為使用者產業觀察，CXL 與系統產品細節尚待原始簡報驗證，詳見 [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]。
- **Boot Drive 標準化**：[[260702_ms_nand-industry]]（2026-07-02）指 [[SIMO.US(silicon_motion)]] 佔 BlueField-3 boot drive 控制器 100%；Vera Rubin 標準化後 BlueField-4 加入 [[8299_群聯（櫃）]]、[[2379_瑞昱（市）]]。
- **利基 SLC/MLC 緊俏**：MS 看好 [[2337_旺宏（市）]]（Top Pick，SLC/MLC）、[[2344_華邦電子（市）]]（SLC）；3Q 漲 50–60%，enterprise HDD 轉用高密度 SLC。
- **模組廠模式改變**：LTA 使記憶體高檔維持 3–5 年，低成本庫存耗盡後模組廠毛利趨穩（[[分析_記憶體超級循環2026]]）。
- **原廠產品組合遷移（渠道觀察）**：[[memo_AceCamp_NAND供需與eSSD轉型_20260820]]（2026-08-20）稱部分原廠把產能轉向 eSSD、退出小容量 SLC／eMMC；這是匿名產業訪談，不能視為任何單一公司的產品公告，須以原廠產品 EOL、LTA 與 bit shipment 交叉驗證。
- **KV Cache 分層與 PCIe 6（渠道觀察）**：[[memo_AceCamp_SiliconMotion_KVCache與PCIe6SSD_20260901]]（2026-09-01）將 SSD 定位為 warm／cold KV Cache 的溢出層；HBM 仍負責 hot cache，DRAM／CXL 可能負責中間層。其認為要降低尾延遲，需同時處理 GPU-direct I/O、分層調度、順序化寫入與 SSD 韌體的寫放大控制，不能只靠控制器規格升級。PCIe 6 控制器 2027 年下半年小量導入是匿名渠道時程，須以產品送樣、相容性認證和伺服器平台採用驗證。
- **MFlashKV 類架構改變 SSD 選型（匿名專家，thesis／低至中）**：MiniMax 的 MFlashKV 需模型的稀疏注意力與底層基礎設施配合；若 1–2 季後驗證成為中國模型標配，AI 伺服器 SSD 由常見 16／32TB 擴到至少 64TB，選型指標由容量／吞吐轉為 4KB 小區塊隨機讀取 IOPS 與低延遲，低性能 SSD 被淘汰，最快 2Q27 出現轉變。阿里另在探索把高速 SSD 劃區當 DRAM 用（落地較快），以及在 DRAM 與 HBM 之間加 HBF（仍偏實驗），未來併入雲端分層儲存產品 Tair（rumor／低；[[memo_Notion_AceCamp_MiniMax_MFlashKV技術解析_70570558_20270101]]，2027-01-01，[AceCamp](https://www.acecamptech.com/article/detail/70570558)）。
- **需求兩極化**：Edgewater（2026-12-15）估 2027 年資料中心位元需求增 60–70%，手機、PC 等其餘市場大致持平；整體需求增約 25%、供給增 22–24%，仍小幅短缺。中國雲端業者因缺 GPU 砍單，並擴散到二線客戶，目前由美國客戶吸收（[[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]，estimate）。
- **供給主要靠製程升級**：每換一代節點最多可多出約 50% 位元，因此原廠放慢升級就能控量，已有供應商提出這個選項。2027 年位元成長估計：長江存儲 35–40%（逾 250EB，產業約 1,500EB）、海力士 20% 出頭至中段、三星不到 15%（同上，estimate）。
- **跌價有先後**：這波現貨由 NAND 晶圓先跌，接著是通路企業級 SSD，再到 eMMC 與 UFS。512Gb TLC 晶圓 12 月 7 日報 US$10.069，一週跌 20%，不到高點約 US$22 的一半；元大韓國歸因於中國通路去庫存（[[報告_元大韓國_美光MU_20261223]]）。匿名中國專家稱企業級價格通常落後消費級一到兩季才跌、跌幅也較小（[[報告_PEquityResearch_上游記憶體專家訪談_20261206]]，傳聞／信心低至中；刊登該訪談的帳戶主人放空 SanDisk）。

主要買方的 NAND 需求（單位 EB，均為 Edgewater 通路估計）：

| 買方 | 2026 | 2027 | 備註 |
|---|---:|---:|---|
| [[GOOGL.US(alphabet)]] | 約 40 | 約 80 | 重新評估 QLC |
| [[MSFT.US(microsoft)]] | 逾 100 | 至多 150 | 以 TLC 為主，海力士為主要供應商 |
| [[META.US(meta)]] | 約 60 | 約 120，爭取 150 | QLC 至少 60–70，採用量最大 |
| [[AMZN.US(amazon)]] | 約 50 | 90–100 | 全用 TLC |
| [[DELL.US(dell)]] | — | 至多 100 | 年增約 3 倍，引用 neocloud 訂單 |

*2026 年 Google、Amazon 為預期到貨量，Microsoft、Meta 為需求或到貨估計，口徑不完全一致。美國超大型雲端業者 2027 年合計需求約 450EB，可分配約 400EB。OEM、neocloud 與 AI 實驗室可能為同一案子重複下單，不宜逐項加總。*

> [!warning] 資訊衝突（未裁定）
> - **2027 年企業級 SSD 規模**：Edgewater 通路估需求約 950EB、供給 820–830EB，占 NAND 供給 55–60%；匿名中國專家估約 630EB、占約 1,400EB 的 45%。兩者口徑均未說明，尚無法對齊。
> - **1Q27 價格**：Edgewater 估企業級 SSD 仍漲 5–6%、消費級持平；元大韓國引業界預估，NAND 合約價整體持平至跌 5%。專家則估 1H27 勉強持平、2H27 跌幅擴大。

### 2026-12：同一個市場，兩種價格

- **資料中心緊、消費端鬆：** 匿名專家稱 4Q26 企業級 SSD 合約約漲 15%，手機與 PC 用大致持平，混合只漲 0–5%；1Q27 預期持平。現貨約跌 30%，起因是長江存儲與三星配給中國的量偏高、外溢到公開市場，但現貨仍高於合約價（[[memo_閱讀筆記_PEquityResearch_NAND報價與長約專家訪談_20261227]]，信心低至中）。
- **看法分歧在 2027 年：** 花旗估短缺約 3.3%，企業級 SSD 需求增 52% 抵銷手機與 PC 的疲弱，2028 年回到平衡（[[memo_閱讀筆記_Citi_鎧俠長約與NAND供需_20261217]]，estimate）；富邦引 TrendForce，認為 2027 年轉為供過於求（見 [[285A.JP(kioxia)]]）。
- **現貨與合約的落差來自價格下限：** 512Gb TLC 12 月中現貨 US$10.07，比月合約 US$25.07 低近六成。部分長約只設下限、不設上限，原廠不願降合約價，改把 NAND 與缺貨的 DRAM 搭售去化庫存。國泰君安期貨估 2027 年 NAND 整體過剩 1.4%，企業級仍缺、消費級 SSD 過剩 7.9%，合約價 1Q27 起季減 2–8%（[[memo_閱讀筆記_國泰君安期貨_HBM4E與MATCH法案記憶體展望_20261229]]，estimate）。
- **觀察點：** 約六成合約量有價格下限，消費類合約價只比下限高 10–15%。再跌一段，就會測到客戶是否履約。
- **供需與長約細節（匿名原廠人士，estimate／中低；[[memo_Notion_AceCamp_頭部NAND原廠調研_70570672_20270101]]，2027-01-01，[AceCamp](https://www.acecamptech.com/article/detail/70570672)）：** 4Q26 綜合合約價季增僅 0–5%（先前預估約 20%）。美國雲端需求現有供應只能滿足約 60% 的新增需求，資料中心出貨約 80% 被 LTA 鎖定，客戶 SSD 庫存約 4–8 週，長約延伸至 2028–2030 年；中國客戶需求明顯放緩，但無主要客戶要求降價或延貨。合約價高於 LTA 底價約 10–15%。價格若續跌，預期原廠放緩製程轉換與新產能爬坡。
- **位元成長與限制（另一匿名專家，[[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570786)）：** 不靠擴晶圓，層數演進加 TLC 轉 QLC 仍可帶來約 20–25% 位元成長（estimate）。Kioxia 400 層量產由 2026 延至 2027 後，預計再延至 2028–2029 年（rumor／低至中）。NVL72 單櫃搭配約 1,187TB NAND；企業級 SSD 與 HDD 重疊的場景約占企業級 SSD 5–10%，QLC 偏貴使全面取代 HDD 受阻（estimate）。4Q26 企業級 NAND 約 US$0.38／GB，1Q27 大致持平。

> [!warning] 資訊衝突：2027 年價格方向
> 上述 1Q27 持平、消費級現貨下跌的訪談，與本庫部分偏緊供應、2027 年大幅漲價的口徑（如慧榮相關匿名專家稱 2027 年 NAND 價格可能翻倍）明顯相反，並列未裁定。

## 概念股 / 族群
| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| NAND 原廠 | [[285A.JP(kioxia)]] | 純 NAND、hybrid bonding | MS 日本 Top Pick |
| NAND 原廠 | [[SNDK.US(sandisk)]] | QLC eSSD、DC 轉型 | datacenter 占比拉升 |
| NAND 原廠 | [[MU.US(micron)]]、[[005930.KR(samsung)]] | KV SSD 主供 | ASP、eSSD 產能 |
| SSD 控制器 | [[SIMO.US(silicon_motion)]] | boot drive/eSSD 控制器 | MonTitan eSSD、BlueField |
| SSD 控制器 | [[8299_群聯（櫃）]] | 模組 + 控制器 | Kioxia dummy die 支援、3Q26 高峰 |
| 利基 NAND | [[2337_旺宏（市）]]、[[2344_華邦電子（市）]] | SLC/MLC | 資料中心/HDD 拉貨 |

> [!note] 信心水準
> Boot drive 控制器市占、SLC/MLC 緊俏、eSSD 漲價來自 MS 2026-07-02 產業報告與大和賣方會議，屬賣方研判與 channel check；個別台廠進入特定 NVIDIA 平台、MonTitan 客戶數仍待公司公告確認。台廠控制/利基股（慧榮 SIMO、群聯 8299、旺宏 2337、華邦 2344、瑞昱）本批尚未建個股頁，先整理於 [[供應鏈_記憶體]]。

## 技術瓶頸 / 風險
- **消費級觸頂**：2Q26 漲價後已見實際砍單，消費（手機/PC）pricing 恐近天花板、量能疲弱。
- **供給紀律 / YMTC**：2028 最大變數為長江存儲（YMTC）Fab4/5 擴產；若加速 greenfield，恐轉為過剩。壓力已提前出現：元大韓國的通路查核稱 YMTC 2027 年計畫再增每月 6–8 萬片裝機產能（[[報告_元大韓國_美光MU_20261223]]，estimate）；Edgewater 稱其售價比國際廠低 10% 以上，中國通路價低約 20%，並主動向直供客戶推銷更多貨量（[[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]，通路說法）。
- **控制器/buffer DRAM 瓶頸**：SSD 需 buffer DRAM，DRAM 缺貨時 SSD 供給受限；controller 為門檻環節。
- **模組廠量能受限**：原廠產能移向 CSP，模組廠 2026–27 量增受抑，須靠組合升級。

## 相關技術
- [[技術_HBM高頻寬記憶體]]
- [[技術_CoWoS與先進封裝]]
- [[技術_嵌入式非揮發性記憶體eNVM]] — 做在 SoC 內的 OTP／MTP／eFlash，與外掛 NAND 對照

## 2026-09 國泰參訪：HBF 與儲存階層邊界

SanDisk 稱基於 BiCS8 的 HBF 客製 die 已 tape-out、2027 送樣，容量目標為 HBM 的 8–16 倍；尚未納基準收入。HBF 以高並行／高頻寬設計擴大 NAND 使用場景，仍受 flash 隨機寫入、擦寫及延遲限制，不能視為 hot HBM／DRAM 的直接替代。TLC 偏效能與 KV 工作負載、QLC 偏容量；兩者需求可同時成長。

Western Digital 訪談提供另一層：HBM／DRAM 保存熱資料與即時運算，NAND SSD 提供 warm cache／近線高效能容量，HDD 保存大量較冷資料。HAMR 提高面密度與容量，**不等於頻寬提高**；High Bandwidth HDD 與 Dual Pivot 才是平行存取／IOPS 路線。HDD 上的 KV Cache 是早期冷資料情境，不取代 active cache。

| 技術 | 來源時程／目標 | 核對重點 |
|---|---|---|
| HBF | SanDisk 2027 送樣 | 介面、讀寫模式、實際延遲、客戶 qualification 與收入 |
| HAMR | WDC 44TB 1H27／50TB 2H27，100TB 2029 目標 | 容量與頻寬分開；良率、頭／碟供給、客戶認證 |
| High Bandwidth HDD | 5 客戶送樣、2x 頻寬到 2030 8x 潛力 | 特定測試與正式產品時程，非全面訂單 |
| Dual Pivot | 2028 2x I/O 目標 | 雙致動器、成本、軟體與資料配置 |

NBM 長約讓 SanDisk 資本支出與供量更可見，但 RPO、最低採購、擔保與收入需要分列；WDC HDD 長約與 SanDisk NAND 是不同公司與產品。分工／反證見 [[分析_國泰美國參訪_電力測試記憶體與太空驗證_20260914-18]]。

> [!warning] HBF 商用化的保留意見
> 匿名專家（thesis／低至中）認為 HBF 為接近 DRAM 讀取性能幾乎犧牲寫入，Coding 等高寫入應用興起後適用場景被壓縮，商用化挑戰大（[[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]）。與 SanDisk 的 2027 送樣、2028 量產目標，以及看好 KV cache 唯讀分層的觀點不同，並列保留。

## 2026-09-22：HBF 架構與 benchmark 的使用邊界

HBF 以高並行 NAND／堆疊及互連拓展容量與讀取供給，HBM則維持熱資料的高頻寬低延遲角色。來源圖提出三種設計：

| 配置 | 資料放置與功能 | 需核對的限制 |
|---|---|---|
| Prefill／decode disaggregation | Prefill用GDDR類配置、decode以HBF保存weights與KV cache | 分離造成的資料搬移、TTFT／TPOT、batch／context與cache locality |
| HBF＋HBM混合 | 同一封裝部分stack positions改成HBF，增加read-optimized容量 | 實際pin／控制器／memory scheduling、頻寬與延遲，並非直接互換所有HBM |
| HBM／HBF cached | HBM承擔分層cache、HBF保存weights與KV cache容量 | miss rate／熱資料工作集、寫入／擦寫耐久及尾延遲 |

SanDisk的來源示意比較 **4TB HBF、4 GPU** 與 **192GB HBM-only、8 GPU** 相近token輸出；容量、GPU顆數與記憶體配置同時變動，未提供完整模型、precision、sequence length、batch、cache／軟體條件。這是公司scenario／benchmark（中低信心），不能泛化為「同規格GPU性能翻倍」、所有推論GPU減半或通用TCO下降幅度。

![[報告_Aletheia_創意電子首次覆蓋_20260922_p009.png]]
圖說：p9圖11／12包含三種架構及HBM8 GPU、HBF1／4 GPU的token輸出；測試條件未完整披露，圖中的曲線非全市場性能保證。

[[3443_創意電子（市）]] 以GLink3D、die-to-die IP與APR參與 [[SNDK.US(sandisk)]]／[[000660.KR(sk_hynix)]] 堆疊，是Aletheia渠道研判，未經各公司官方確認。可觀察3D DFT、KGD、跨die STA、PI／SI／thermal與yield／qualification；量產及商業份額仍待確認。p8以8月投資人日轉述2027 tape-out／樣品、2028可能量產，與國泰9月「已tape-out、2027樣品」分別保存，不抹平日期／里程碑差異。

來源：[[報告_Aletheia_創意電子首次覆蓋_20260922]]（2026-09-22，p8–9；技術／benchmark轉述、channel_check／中低）；[[活動_國泰_美國參訪訪談紀要_20260914-18]]（2026-09-18）。驗證框架：[[分析_創意COT獲利與營運資金驗證_20260922]]。

## 本批歷史來源：NAND 長約與可售位元的分母

[[memo_Notion_AceCamp_記憶體長約與池化模型_70561341_20260426]]（2026-04-26）、[[memo_Notion_AceCamp_記憶體合約價與CSP預算_70561023_20260420]]（2026-04-20）、[[memo_Notion_AceCamp_記憶體長約價格與擴產_70562174_20260420]]（日期未標）、[[memo_Notion_AceCamp_記憶體價格與HBM4e_70560871_20260415]]（2026-04-15）、[[memo_Notion_AceCamp_記憶體CSP超額下單與擴產_70560346_20260401]]（2026-04-01）對多年固定價、年鎖量季度議價及尚未聽聞三五年長約有直接分歧。這些是不同訪談樣本，不能用最樂觀一篇認定整個產業已鎖價，更不能由長約保證未來不跌價。

| 檢核 | 技術／商業邊界 | 投資觀察 |
|---|---|---|
| Gb 與 GB | 8 倍差；每顆、每 GB 與整 SSD 另拆 | 1TB×0.25美元/Gb 約 2,000 美元，與原文 250 不符，不自行改單位建模 |
| JV 與物理晶圓廠 | Kioxia／SanDisk 可能共用廠區 | 各列公司份額相加可能重複計算物理 wpm |
| wafer 與 bit | 堆疊層數、密度、良率及產品組合改變可售位元 | 技改的 bit 增長不等投片同比增加 |
| 資料中心占比 | 收入、bit 與投片比不同 | 45%／60% 不對齊分母就不比較 |
| LTA 與收入 | 最低量、價格、預付、保固、履約分開 | 預付款或 RPO 不直接等當期收入 |

[[memo_Notion_YahooFinance_SKhynix2026Q1法說_cecc08db_日期待確認]]（會議日未標）SK hynix 逐字稿稱 321 層年底占韓國產出約一半，不等全球一半；當季 NAND bit −10%、ASP +70% 亦不能外推每品類。2027 轉鬆或更缺的相反模型與 overbooking 收斂，詳見 [[分析_記憶體長約價格與合格位元供給驗證_日期待確認]]。訪談／轉錄低至中信心，本次不採價格單位有疑點的估值。

## 來源

- [[memo_Notion_AceCamp_MiniMax_MFlashKV技術解析_70570558_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_頭部NAND原廠調研_70570672_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]（2027-01-01）
- [[memo_閱讀筆記_國泰君安期貨_HBM4E與MATCH法案記憶體展望_20261229]]（2026-12-29）
- [[memo_閱讀筆記_Citi_鎧俠長約與NAND供需_20261217]]（2026-12-17）
- [[memo_閱讀筆記_PEquityResearch_NAND報價與長約專家訪談_20261227]]（2026-12-27）
- [[報告_元大韓國_美光MU_20261223]] — 元大證券（韓國），2026-12-23；NAND 現貨與合約價、中國通路庫存、YMTC 擴產。
- [[報告_Edgewater_記憶體與儲存需求追蹤_20261215]] — Edgewater Research，2026-12-15；通路查核，2027 年供需、各買方 EB 需求與價格。
- [[報告_PEquityResearch_上游記憶體專家訪談_20261206]] — P Equity Research 刊登的匿名中國專家訪談，2026-12-06；傳聞／信心低至中。
- [[research_產業合作技術發表_2026-10-22]] — Micron 技術說明會官方簡報，2026-10-21；G11 NAND >400 層、AI-class NAND、512TB SSD。
- [[報告_Aletheia_創意電子首次覆蓋_20260922]] — Aletheia Capital，2026-09-22；HBF配置、公司benchmark與堆疊IP／APR渠道研究。

- [[活動_國泰_美國參訪訪談紀要_20260914-18]] — 國泰證期研究部，2026-09-18；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[260702_ms_nand-industry]] — 摩根士丹利，2026-07-02
- [[大和 韓國記憶體產業電話會議摘要]] — 大和，2026-07-02
- [[20260521_0807_統一證to群益投信_記憶體技術概論與大廠現況分析_260520]] — 統一證券，2026-05-20（3D NAND Roadmap Ver.MN-2509-01；廠商製程節點路線圖）
- [[memo_FMS2026_CXL記憶體池與光互連_日期不詳]] — 使用者 FMS 2026 產業觀察，日期不詳（NAND KV Cache 容量層與 CXL pooling 比較；未查證）
- [[memo_AceCamp_NAND供需與eSSD轉型_20260820]] — AceCamp Tech 匿名產業渠道訪談，2026-08-20（eSSD／消費級配貨與價格觀察；低信心）。
- [[memo_AceCamp_SiliconMotion_KVCache與PCIe6SSD_20260901]] — AceCamp Tech 匿名專家訪談，2026-09-01（KV Cache 分層、PCIe 6 與 boot-drive 合作模式；低至中信心）。
- [[活動_Kioxia_FMS2026媒體說明會_20260903]] — Kioxia FMS 2026 媒體說明會，2026-09-03
- [[活動_Micron_FY4Q26法說_20261001]] — Micron FY4Q26 法說，2026-10-01
- [[活動_群聯8299_國泰論壇_20260825]] — 群聯國泰論壇，2026-08-25
- [[memo_LINE投資人超商_產業消息與群友討論彙整_20260725-20261004]] — LINE 群組轉傳（I023 HBF、I024 三星 FMS）

## 2026Q3 法說季：AI token 推動 NAND 供需（LINE 群組 Memo）

- **Kioxia（FMS 2026）：** 估 2030 年 NAND 位元規模約 3,000 EB，DRAM 約 100 EB；CXL XL-FLASH 模組讀延遲 <5 μs，卸載 1/3 DRAM 時性能僅降約 5%；BiCS10 TLC 7 月送樣，位密度 +60%。詳見 [[285A.JP(kioxia)]]。
- **Micron FY4Q26：** NAND 營收 141 億美元，價格季增約 30%；資料中心 SSD 營收接近 100 億美元；預估 NAND 位元 2027 年成長約中 20%，仍供不應求。詳見 [[MU.US(micron)]]。
- **群聯：** AI token 帶動 NAND 需求，看不到供需平衡；與原廠長約只保量不保價，訂單滿足率約 30%；aiDAPTIV SSD 與 HBF 路線並行。詳見 [[8299_群聯（櫃）]]。
- **三星 FMS（群組轉傳）：** V10 BV-NAND 400 層，位元密度 +58%；zNAND-O 以 TSV 堆疊、延遲 <3 μs。HBF 路線見 [[技術_HBM高頻寬記憶體]]。

> [!note] 信心
> Kioxia 與 Micron 為公司公開說明，信心中高；群聯滿足率為論壇口頭說法，信心中；三星新品規格為群組轉傳媒體報導，信心中低。

## 2026-10-21 Micron G11 NAND 與 AI-class NAND

Micron 技術說明會簡報（2026-10-21，fact／高；時程為公司目標）：

- **G11 NAND**：晶圓對晶圓鍵合（wafer-on-wafer bonding）、逾 400 層、業界領先 cell pitch，2H27 量產爬坡；位元密度約 G9 的 2 倍、I/O 速度最高 1.5 倍、每位元資料傳輸能耗降逾 25%。G11 之後規劃高遷移率新材料與超高密度 cell 架構。與三星 V10 BV-NAND 400 層同屬 400 層世代，鍵合式 CMOS 與陣列分離成為主流。
- **AI-class NAND** 兩條路：(1) 高 IOPS SLC 設計，給 GPU 發起的小區塊存取（向量搜尋、KV cache）；(2) TSV 堆疊 NAND 加邏輯 base die 的高頻寬 AI-class NAND，在加速器旁放大容量層，與上方 HBF 路線概念相近。
- **SSD 規格目標**：容量最高 512TB；高 IOPS SSD 達 2,500 萬～1 億 IOPS 小區塊存取。
- 與既有資料：Micron FY4Q26 法說的「下一代節點 2H27」此處確認為 G11；上方三星 V10 數據為媒體轉傳，Micron 數據為官方簡報。

來源：[[research_產業合作技術發表_2026-10-22]]（Micron 技術說明會簡報，2026-10-21）；公司細節見 [[MU.US(micron)]]。

## 相關頁面

- [[3057_喬鼎（市）]]
- [[分析_TPU架構卸載與ASIC合約口徑_日期待確認]]
- [[分析_20260820專家會議受訪公司辨識]]
- [[分析_20260901專家紀要受訪公司辨識與驗證框架]]
- [[分析_2026Q3_NAND與高階PCB供需_20260828]]
- [[技術_大模型推理經濟學]]
- [[技術_邊緣AI]]
- [[分析_CXMT_DRAM_IPO分析]]
- [[供應鏈_記憶體]]
- [[分析_記憶體超級循環2026]]
