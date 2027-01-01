---
title: 技術_HBM高頻寬記憶體
tags:
  - 技術/HBM
  - 技術/DRAM
  - 產業/記憶體
  - 產業/AI伺服器
maturity: developing
updated: 2027-01-01
aliases:
  - HBM
  - High Bandwidth Memory
  - 高頻寬記憶體
  - HBM3e
  - HBM4
  - HBM4E
  - HBM5
  - HBM5E
  - HBM6
  - 客製HBM
  - Custom HBM
  - cHBM
  - vHBM
  - Vertical HBM
  - 垂直HBM
  - vEIM
  - Low Contact Force MEMS Probe Card
  - 低接觸力MEMS探針卡
  - microbump probing
  - cHBM測試
---

# 技術_HBM高頻寬記憶體

## 定義
HBM（High Bandwidth Memory，高頻寬記憶體）是把多顆 DRAM die 垂直堆疊、透過 TSV（矽穿孔）與底部 logic die 連接的 3D 記憶體，提供 AI GPU/加速器所需的超高頻寬。與標準型 DRAM 的差別在於「以堆疊 + 先進封裝換頻寬」，單位 wafer 產出的 bit 少、消耗產能高。

為什麼現在重要：AI 訓練/推論對記憶體頻寬的需求，使 HBM 成為 DRAM 廠獲利與產能配置的核心。HBM 消耗 wafer 多，DRAM→HBM 的 trade ratio 約 3:1，等於排擠標準型 DRAM 供給、放大整體記憶體循環（見 [[分析_記憶體超級循環2026]]）。HBM 需與 [[技術_CoWoS與先進封裝]] 整合上 GPU 載板。

相關主線：[[供應鏈_記憶體]]、標準型 DRAM、[[技術_CoWoS與先進封裝]]。

## AI 晶片 HBM 採用路線圖（2025–2028）

![[20260521_0807_統一證to群益投信_記憶體技術概論與大廠現況分析_260520_019.png]]
*圖（統一證，2026-05-20）：主要 AI 晶片廠商 HBM 採用進程（品牌、代工夥伴、晶片名稱、製程、HBM 世代、HBM 容量、CoWoS 封裝、季度時間軸 2025-2028）。覆蓋 NVIDIA（H20/H200/GB200/GB300/VR200/VR300/Feynman）、AMD（MI300X～MI500X）、Intel（Gaudi3）、Google（TPU v6e～v8p，MTK/Broadcom）、Amazon（Trainium，Marvell）、Microsoft（Maia，Marvell）、Meta（Athena/Iris/Arke，Broadcom/MTK）、ByteDance（Gen1-3，Broadcom）、OpenAI（Titan1/2，Broadcom）、Apple（Balta）、SoftBank/ARM、Huawei（910B/C/920）。*

## DRAM 製程路線圖（2020–2029）

![[20260521_0807_統一證to群益投信_記憶體技術概論與大廠現況分析_260520_004.png]]
*圖（統一證，2026-05-20）：DRAM 廠商製程推進（Ver. MD-2509-01 Simplified）。Samsung 1a/1b/1c/1d；SK Hynix 1b（2026 量產）→ 1c（2027 EUV，紅框）；Micron 1β（2026）→ 1γ EUV（2027，紅框）；CXMT G3/G4/G5（追趕中）；Nanya 1B（2027，紅框）→ 1C；Winbond 20nm（2026-27）→ 16nm（2028）；JHIOC 25nm→20nm。*

## 圖解

![[2026-11-06 SWTest Day2_4.png]]
圖說：SWTest Day2現場照片說明細pitch微凸塊的低接觸力需求；45→35µm與約1 gram force屬講者案例，非本頁所有HBM世代的通用規格。

![[報告_高盛_三星HBM與獲利預估_20260930_p04.png]]
圖說：高盛 2026-09-30 的三星 HBM 營收及 DRAM／NAND OPM 模型；位元量、每 Gb 定價和 HBM 占 DRAM 收入比是三個不同指標。

```mermaid
flowchart TB
    subgraph HBM堆疊
      D1[DRAM die] --- D2[DRAM die]
      D2 --- D3[DRAM die]
      D3 --- LOG[Logic die N4/N12/N3]
    end
    LOG -->|TSV / hybrid bonding| INT[中介層 CoWoS]
    INT --> GPU[AI GPU]
    classDef mem fill:#c3fae8,stroke:#0ca678,color:#111;
    classDef pkg fill:#d0bfff,stroke:#7048e8,color:#111;
    classDef cust fill:#fff3bf,stroke:#f08c00,color:#111;
    class D1,D2,D3,LOG mem;
    class INT pkg;
    class GPU cust;
```
圖說：HBM 由多層 DRAM die 堆疊並接 logic die，經 TSV／hybrid bonding 與 CoWoS 中介層整合到 AI GPU；logic die 製程（N4/N12/N3）是各廠差異化關鍵。

## 技術原理
| 模組 | 功能 | 觀察重點 |
|------|------|----------|
| DRAM die 堆疊 | 提供容量與頻寬（8H/12H/16H） | 堆疊層數、die size；HBM4E 16H 客製化 |
| Logic die（base die） | I/O 與控制，可客製 | 製程世代：三星 N4、Hynix 可能 N12、美光 N3 |
| TSV / Hybrid bonding | die 間垂直連接 | 良率、精度；美光／三星導入 hybrid bonding（BESI） |
| 與 CoWoS 整合 | 上中介層與 GPU 共封裝 | 封裝產能連動 [[技術_CoWoS與先進封裝]] |

與一般 DRAM 的差異：HBM 技術難度高、GM 顯著高於標準型 DRAM；HBM4E 時 trade ratio 更高（24→32GB，content +30%，die size 與 lead time 增加）。

### HBM4 關鍵規格升級

| 指標 | HBM3e | HBM4 | HBM4E（預估）|
|------|-------|------|------------|
| 介面寬度 | 1,024-bit | **2,048-bit（2×）** | 2,048-bit |
| 堆疊層數 | 12-Hi | 12-Hi→**16-Hi** | 16-Hi |
| 頻寬/顆 | ~1.6 TB/s | ~4+ TB/s | ~4.1 TB/s（cHBM 含邏輯）|
| 中介層 CoWoS 層數需求 | 基準 | **+5× 中介層複雜度** | 更高 |
| 功耗 | 基準 | ~**5.6× HBM4E 估** | — |
| Logic die 製程 | DDR PHY 標準 | N4→**客製化 base die** | 邏輯功能可能擴展 |

> **中介層層數需求 5×** 指 HBM4 的 2,048-bit 介面使 CoWoS 中介層 routing 複雜度大幅上升（TSV 數量、RDL 層數均倍增），是 2027 年之後 CoWoS 産能壓力的結構性來源。

### cHBM（Custom HBM / Computational HBM）

**測試介面補充（SWTest，2026-11-06）**：[[活動_SWTest_Day2光電測試與cHBM_20261106]] 指cHBM探針卡須同時涵蓋logic／memory，並在小pitch微凸塊上限制contact force。低力接觸可降低凸塊損傷，但仍須維持接觸電阻、訊號完整性、針尖壽命與測試涵蓋率；這是測試需求，不代表特定設備商已拿到客製HBM訂單。判讀見 [[分析_SWTest_INS2翹曲與cHBM探針門檻_20261106]]。

**cHBM** 是在 HBM base die 上增加邏輯運算功能（near-memory computing），由 Marvell 等客製 ASIC 廠商主導開發：

- **Marvell cHBM 規格**：base die 採邏輯製程（非純記憶體製程），host PHY 面積節省 **60%**，頻寬 **4.1 TB/s**
- **NVIDIA Feynman 已確認採用 cHBM**（2026-07 報告確認），是 cHBM 首個大型量産客戶
- cHBM 代表 HBM 從「純儲存」走向「儲存 + 運算」的結構性升級，長期改變 AI 晶片的 memory hierarchy

**SK Hynix + TSMC One-Team**：
- SK Hynix 和 TSMC 建立 「One-Team」 深度整合協作，確保 HBM4 和 cHBM 的 base die 製程（TSMC 先進製程）與 DRAM die 的整合良率
- 此模式使 SK Hynix + TSMC 組合佔 NVIDIA Vera Rubin 世代 HBM 供應約 **~70%**

### Rubin Ultra 容量分級更新（廣發，2026-08-14）

廣發海外電子通信月會的供應鏈口徑指 Rubin Ultra 已準備四種 HBM 組態，核心目的為依訓練／推論 workload 分級並控制成本：

| 堆疊 | HBM 世代 | 單顆容量 | 廣發研判用途 |
|------|----------|----------|--------------|
| 8-Hi | HBM4 | 192GB | 推論主流 |
| 8-Hi | HBM4E | 256GB | 推論／較高容量 |
| 12-Hi | HBM4 | 288GB | 高容量選項 |
| 12-Hi | HBM4E | 384GB | 訓練場景 |

同份來源並稱 Meta 客製 AMD MI450 採 8-Hi 144GB，部分非 NVIDIA CSP AI 晶片可能採 4-Hi，顯示「容量分級」可能是整體產業的成本優化方向，而非單一平台事件。

> [!warning] 資訊衝突：Rubin Ultra SKU 是否定案
> - [[報告_MS_AI供應鏈_20260810]]（2026-08-10）：NVIDIA 預計 2026Q3 末前才決定 HBM4／HBM4E 分級 SKU。
> - [[memo_廣發海外電子通信月度電話會議_20260814]]（2026-08-14）：稱 8-Hi 路線已在韓國主要 HBM 供應商完成設計定案，並列出四種可選容量。
> - [[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]（2026-12-15）：稱規格到 1H27 才可能定案，選項為 HBM4 12Gbps 或 HBM4E 14Gbps、8-Hi 或 12-Hi；單顆 GPU 容量傾向下修到約 256GB，也可能推出 192GB 的 HBM4 8-Hi 版，賣點改為速度。
> - [[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]（2027-01-01，匿名原廠專家）：只列兩版本，標準版 HBM4E 12-Hi 384GB 占出貨 80% 以上，Light 版 HBM4 8-Hi 192GB 不足 20%（Light 降容量是因搭配跨櫃 CPO／NPO 互聯）。與上列「192GB 推論主流、傾向下修到約 256GB」相反。
> - 狀態：較新 channel check 支持 8-Hi 降配方向，但占比說法分歧，正式產品規格仍待 NVIDIA／供應商公告；信心中低。

### 為什麼回到 8 層：晶圓不夠時，層數愈少、出貨愈多

HBM 要在晶粒上打穿矽通孔、再多層堆疊，每 GB 耗用的矽面積在 HBM3E 約為一般 DRAM 的 3 倍，HBM4 接近 4 倍。在晶圓有限、HBM 已占旗艦 AI 晶片物料成本一半以上的情況下，把 12 層降為 8 層，同樣晶圓可多支撐約五成的 AI 卡出貨，代價是單卡容量下降。[[000660.KR(sk_hynix)]] 在 2026-12-27 宣布 8 層 32GB HBM4E 提前量產，是這條路線第一個量產訊號（[[memo_閱讀筆記_國泰君安期貨_HBM4E與MATCH法案記憶體展望_20261229]] 引述，倍數為 estimate）。

## 關鍵參數 / 判斷指標
| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| DRAM→HBM trade ratio | 生產 HBM 排擠標準 DRAM 的倍率 | 約 3:1，HBM4E 更高 → 放大 DRAM 缺口；匿名專家稱 2.0–3.0 倍（量產初期約 3、成熟約 2，中樞 2.5，[[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]）；[[CXMT（未）]] 因良率低估約 8:1（[[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]，estimate） |
| Logic die 製程 | base die 效能／良率 | N3 難取得者（如 Hynix）競爭力受限 |
| HBM4E 定價 | 次世代 ASP | 大和估 2027 HBM 價格顯著上漲，HBM4 價約前代 2x |
| NVIDIA 供應占比 | 綁定最大買方 | 三星目標 HBM4 供應占比 > 50% |

## 產業動能
- **三星 HBM 量價同升模型：** [[報告_高盛_三星HBM與獲利預估_20260930]]（2026-09-30）估 [[005930.KR(samsung)]] 2027 HBM 位元約 210 億 Gb（年增逾 60%）、ASP 約 US$3.6/Gb（+130%），對應營收約 US$74bn（+274%），占三星 DRAM 營收約 19%（2026 約 8%）。均為 estimate／中信心；不是全產業 HBM TAM，也不能把 Gb 當成 GB。
- **產品配置牽動一般 DRAM：** 同份高盛報告認為 HBM 集中投入會壓縮一般 DRAM 可供量，ASP 與位元供給需共同驗證；Google TPU 等 ASIC 與 NVIDIA HBM4 份額改善為渠道判讀，沒有新增確定份額。
- **HBM 市占重排**：[[大和 韓國記憶體產業電話會議摘要]]（2026-07-02）估至 2027 [[005930.KR(samsung)]] 重返第一（~50%）、[[MU.US(micron)]] ~20%，[[000660.KR(sk_hynix)]] 市占由偏高回落。
- **2027 為 HBM 漲價年**：HBM 2025.9 一年一約、2026 價格偏弱，2027.9 改約後大和預期顯著上漲。2026 年底已可驗證：美光稱 2027 年的量與價全數談定並售罄，新價自 1 月 1 日生效（[[報告_元大韓國_美光MU_20261223]]，公司說法）；通路稱部分合約價約為前一年的 2 倍，追加量另收高溢價（[[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]，estimate）。
- **漲價是補漲，不是常態**：匿名中國專家稱即使簽五年長約，HBM 價格也只鎖一年，2028 年價格要到 2027 年第三、四季才談；同一世代產品正常每年降價約 20%，平均單價靠換代拉高。2027 年上漲是因為 2026 年一般 DRAM 大漲、HBM 沒跟上（[[報告_PEquityResearch_上游記憶體專家訪談_20261206]]，傳聞／信心低至中）。
- **2027 年供需與買方結構**：Edgewater 估全球 HBM 供給由 2026 年 360–370 億 Gb 增至 2027 年約 550 億 Gb（年增逾 40%），仍會被需求用完；NVIDIA 的需求由 310–320 億 Gb 下修到不到 300 億 Gb，部分改用 HBM3E、減少 HBM4E（estimate）。NVIDIA 2026 年約占 HBM 需求或供給的 55–60%，Edgewater 與上述專家的數字一致。專家並推測，NVIDIA 高層異動後供應商可能把其 2027 年配額再減約一成、轉給其他客戶（推測，需求本身尚未改變）。
- **2027 年價格預期鬆動（匿名專家，2027-01-01，estimate／低）**：HBM3E 價格穩定；CSP 削減 Vera Rubin 訂單預期釋出約 7–10% 供給，HBM4E 可能轉弱；2027 年 HBM4 16-Hi 預期由近 1,800 美元降到 1,500–1,550、12-Hi 約 1,150–1,175；Samsung 與 SK 海力士基準價差 15–20%。Google 目前可見的 HBM4E 供應僅 30 萬顆，估 2027 年末 Samsung 可供 680–810 萬顆、Micron 上限 380–400 萬顆（[[memo_Notion_AceCamp_TPU調研_70571026_20270101]]）。

> [!warning] 資訊衝突：HBM4E 價格走向
> - [[memo_閱讀筆記_PEquityResearch_OpenAI採用TPU與ASIC轉移專家訪談_20261224]]：HBM4E 缺貨，三星新產線 2027 年 3 月中開出時可能搶標漲價。
> - [[memo_Notion_AceCamp_TPU調研_70571026_20270101]]：HBM4E 可能走軟、HBM4 16-Hi 漲價預期難實現。
> - 狀態：均為匿名專家，並列未裁定。

- **Broadcom 平台與晶圓配置（匿名原廠專家，研判為三星；estimate／中低）**：TPU v7／v8 與 Trainium 3／4 均用 HBM3E，Broadcom 2027 年主力仍是 HBM3E；TPU v9 改用 HBM4、量產由 2027 延至 2028。受訪原廠未通過 NVIDIA 的 HBM3E 認證，對 NVIDIA 主供 HBM4／HBM4E，對 Broadcom 已導入 HBM3E 與 HBM4。原廠新增晶圓至少一半給 HBM，使 DRAM 整體位元成長僅約 25%；單片晶圓產值 2026 年價格下 HBM 僅 DDR 的 40–50%，2027 年 HBM 提價後可達 80% 以上（[[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]）。
- **中國 HBM 瓶頸（匿名專家，estimate／低至中）**：國產 GPU 2025–2026 年交付約 400–450 萬片（原文未分清是合計或單年）、2027 年約 500 萬片出頭，瓶頸是 HBM；[[CXMT（未）]] 的 HBM3E 最快 2027 下半年至 4Q27 放量，中芯／華虹擴產到 2028 年才明顯貢獻（[[memo_Notion_AceCamp_中國國產卡叢集利用率和27年出貨更新_70570662_20270101]]）。昇騰因 HBM 受限而降規（950DT 由 144GB 降到 96GB、950PR 部分改 DDR），字節可能透過三星取得部分 HBM3E 配額，長鑫 HBM3E 儲備有限，2027 年仍難解（[[memo_Notion_AceCamp_國產AI伺服器調研_70570948_20270101]]）。
- **HBM4E 樣品競賽**：三星 HBM4E 用 1C DRAM + N4 logic die、效能 +20%；Hynix 樣品已出但 logic die 受限；美光可能用 N3（見各公司頁）。
- **Hybrid bonding 導入**：三星、美光已採 hybrid bonding，設備商 BESI 受惠（[[供應鏈_記憶體]]）。
- **容量分級而非單一路線**：Rubin Ultra 可能以 192／256GB 支援主流推論、288／384GB 支援高容量或訓練，單機 HBM content 需按 workload 拆分觀察。

## 概念股 / 族群
| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| HBM 供應 | [[005930.KR(samsung)]] | HBM4E 1C+N4，目標 NV >50% | 良率、NV 認證 |
| HBM 供應 | [[000660.KR(sk_hynix)]] | 現任龍頭，市占回落 | logic die 製程 N12→N3 |
| HBM 供應 | [[MU.US(micron)]] | HBM4 ~$1b 優預期 | 產能與 N3 base die |
| GPU 客戶 | [[NVDA.US(nvidia)]] | HBM 最大買方 | HBM4/HBM4E 拉貨 |

> [!note] 信心水準
> HBM 市占重排與 HBM4E 規格差異來自大和 2026-07-02 賣方會議與 MS 記憶體報告，屬賣方研判；各廠實際良率／NVIDIA 認證進度仍待公告確認。

## 技術瓶頸 / 風險
- **產能瓶頸**：HBM trade ratio 高，是 DRAM 產能主要瓶頸；擴 capex ≠ 大幅擴產（多用於新技術/製程升級）。
- **Logic die 製程門檻**：先進 base die（N3）取得難度高，落後者競爭力受壓。速度目標會推高這個門檻：HBM4 為達 NVIDIA 原訂的 11.5Gbps，已出現認證延誤與低良率，2H27 若要 12Gbps 以上，部分供應商的 base die 可能得換到下一個製程節點（[[報告_Edgewater_記憶體與儲存需求追蹤_20261215]]，estimate）。
- **基底晶粒外包侵蝕利潤**：HBM4 起，最底層的控制晶粒要用先進邏輯製程，SK 海力士交給台積電。作者模型估，單顆基底成本由自製的 US$4.5，升到 12 奈米約 US$15、5 奈米約 US$46、3 奈米約 US$60；若 16 層產品或客製 HBM4E 無法漲價轉嫁，單品營業利益率會由近八成降到 68–73%（[[memo_Notion_AceCamp_SK海力士AI基金與HBM4基底晶粒成本_70570883_20261226]]，作者推算／低中，非公司揭露）。
- **散熱限制堆疊高度**：設備商專家稱 12 層以上的熱難以靠外部散熱片帶走，解法是混合鍵合或在內部加入高導熱材料如 SiC（[[memo_Notion_AceCamp_CoWoS與SiC散熱及CPU封裝增量_70570884_20261226]]，中低）。
- **定價循環**：HBM 一年一約，2026 價格偏弱，短期 rate of change 可能於 4Q26 觸頂。
- **封裝連動**：HBM 需 CoWoS 產能同步，任一環節卡關即限制出貨。

> [!warning] Qualcomm HBC（HBM-in-Compute）替代警訊
> Qualcomm 提出 **HBC（HBM-in-Compute）** 替代架構——以多層堆疊 LPDDR 取代 HBM，宣稱可達 **133 TB/s** 總頻寬，且不需 CoWoS 封裝（直接整合在 SoC 上）。
> - 若 HBC 商業化成功，代表部分 AI 推論晶片可能繞過 HBM + CoWoS 整個價值鏈
> - 目前 HBC 處於概念階段，量産路線和實際性能需驗証
> - 短期影響有限（HBM 已深度整合 NVIDIA AI 訓練平台），但中長期需追蹤
>
> （來源：[[報告_先進封裝技術發展方向_20260722]]，定錨，2026-07-22）

## 相關技術
- [[技術_CoWoS與先進封裝]]
- [[技術_NAND快閃記憶體]]
- [[技術_嵌入式非揮發性記憶體eNVM]] — AI 晶片 SRAM 修復改用 OTP
- [[技術_CCL]]

## 近期營運與研究更新

### 2026-10-29 國泰講座與三星 3Q26：HBM4 堆疊與 Hybrid Bonding

- HBM3E 以前封裝高度限 720 微米（12-Hi 共 13 層、單層約 40 微米），HBM4 16-Hi 共 17 層、單層約 35 微米，JEDEC 放寬至 775 微米；Hybrid Bonding 可使 16 層堆疊厚度由 755 降至 595 微米（約 −20%），電極間距 20→10 微米、通道密度 2,500→10,000／mm²。主講人提及三星新世代 HBM Logic Die 可能委由台積電代工；HBM4 三星、美光、海力士皆通過 NVIDIA 認證（[[memo_國泰證期_先進封裝HBM矽光子技術解析講座_20261029]]，講者觀點）。
- 三星 3Q26：HBM4 收入 QoQ 約 3 倍、占 HBM 約 60%；2027 年量價談定並售罄，HBM4E 1H27 量產（[[memo_廣發海外_三星電子3Q26業績紀要_20261029]]）。
- 傳 Rubin Ultra 改採 8 層 HBM4／HBM4E 混合方案（[[memo_國泰_美股開盤AI基建記憶體光通訊_20261029]]，傳聞）。
  > [!warning] 更正（2026-10-31）：國泰原文把頻寬 22→19.2 TB/s 歸在 Rubin Ultra；依 NVIDIA 產品頁與官方聲明，這是**現行 Vera Rubin** 的修正規格，見下一節。

### 2026-10-30 Vera Rubin HBM4 頻寬官方下修

- NVIDIA 約於 2026-09 上旬修改產品頁：Vera Rubin 每 GPU HBM4 頻寬 22→19.2 TB/s（約 −13%），每 pin 速率約 11.7→9.6 Gbps；NVL72 機櫃 1,580→1,400 TB/s，HGX NVL8 176→130 TB/s；每 GPU 容量 288GB 不變（fact／官方產品頁，信心高）。
- 降速原因有兩種說法：TechPowerUp 認為問題在 NVIDIA 端介面，Wccftech 轉述是供應商難達原速度 bin（皆為 estimate，低）。對 HBM 的含義是位元需求不變，但速度 bin 門檻降低、高速 bin 的溢價可能被稀釋（inference，中低）。詳見 [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]。

## 本批歷史來源：合格位元、長約與模型誤差

[[memo_Notion_AceCamp_HBM4認證階段與設備_70561237_20260304]]（2026-03-04）、[[memo_Notion_AceCamp_記憶體價格與HBM4e_70560871_20260415]]（2026-04-15）、[[memo_Notion_AceCamp_DRAM與NAND投片位元模型_70560822_20260414]]（2026-04-14）對美光／三星／海力士 HBM4 的 MP、速度 bin、改版與客戶驗證說法不同。按日期、產品版本及客戶分開，不把通過某速度等同全部 SKU 合格，更不覆蓋本頁較晚官方路線。

| 指標 | 正確使用邊界 | 投資觀察 |
|---|---|---|
| 晶圓／die／stack／GB／Gb | 製程及容量單位分開，GB＝8Gb | 同一 wpm 不保同一可售容量 |
| KGD 與堆疊良率 | 已篩選 die 的條件良率不同於原始 die 良率 | 不能重複乘良率或無條件用 0.95 的層數次方 |
| HBM 與一般 DRAM trade ratio | 常指等效位元或晶圓使用效率，需定義 | 1:3 不代表物理晶圓直接增三倍 |
| base die 與 DRAM core | 邏輯與記憶體製程不同 | 3nm base die 不等全堆疊均 3nm |
| 長約 | 鎖量、價格重談、預付及退出條款各自確認 | 多年長約不自動保證多年固定價或無過剩 |

[[memo_Notion_AceCamp_記憶體長約與池化模型_70561341_20260426]]（2026-04-26）稱三至五年鎖量鎖價，[[memo_Notion_AceCamp_記憶體合約價與CSP預算_70561023_20260420]]（2026-04-20）稱年鎖量、季度議價，[[memo_Notion_YahooFinance_SKhynix2026Q1法說_cecc08db_日期待確認]]（會議日未標）管理層仍在討論多年方案；不同客戶、產品與時點不能合成已全面落地。後者 HBM4E 2026H2 樣品、2027 量產是公司展望轉錄，非已量產證明。

[[memo_Notion_AceCamp_HBM供需模型與良率口徑_70561546_20260429]] 的 20 張模型圖完整保留於 Raw 與附件，但存在 die 面積基準變動、GB／die 混標、GPU 顆數／雙晶片封裝重複、良率重扣及 2027 需求時點不同等問題。不能從自算 4,230 MnGB 對另一模型 5,745 供給直接判 2027 轉鬆。完整數字、圖表及反證見 [[分析_記憶體長約價格與合格位元供給驗證_日期待確認]]；介面內容價值見 [[分析_記憶體介面晶片的根數世代與單價驗證_日期待確認]]。模型與認證 estimate 低至中信心，未獨立查證。

## 來源

- [[memo_Notion_AceCamp_TPU調研_70571026_20270101]]（2027-01-01，匿名專家；[原文](https://www.acecamptech.com/article/detail/70571026)）
- [[memo_Notion_AceCamp_國產AI伺服器調研_70570948_20270101]]（2027-01-01，匿名專家；[原文](https://www.acecamptech.com/article/detail/70570948)）
- [[memo_Notion_AceCamp_記憶體調研_70570786_20270101]]（2027-01-01，匿名原廠專家；[原文](https://www.acecamptech.com/article/detail/70570786)）
- [[memo_Notion_AceCamp_中國國產卡叢集利用率和27年出貨更新_70570662_20270101]]（2027-01-01，匿名專家；[原文](https://www.acecamptech.com/article/detail/70570662)）
- [[memo_閱讀筆記_國泰君安期貨_HBM4E與MATCH法案記憶體展望_20261229]]（2026-12-29）
- [[報告_元大韓國_美光MU_20261223]] — 元大證券（韓國），2026-12-23；美光 2027 年 HBM 售罄與 1 月 1 日重設價格。
- [[報告_Edgewater_記憶體與儲存需求追蹤_20261215]] — Edgewater Research，2026-12-15；通路查核，HBM 供需位元、Rubin Ultra 規格選項、base die 節點與長鑫的晶圓交換比。
- [[報告_PEquityResearch_上游記憶體專家訪談_20261206]] — P Equity Research 刊登的匿名中國專家訪談，2026-12-06；HBM 議價機制與 NVIDIA 配額，傳聞／信心低至中。
- [[memo_Notion_AceCamp_SK海力士AI基金與HBM4基底晶粒成本_70570883_20261226]] — 作者評論，2026-12-26；基底晶粒成本與 2027 年份額口徑。
- [[memo_Notion_AceCamp_CoWoS與SiC散熱及CPU封裝增量_70570884_20261226]] — 匿名設備商專家，2026-12-26；HBM 散熱。
- [[memo_Notion_AceCamp_HBM雷射解鍵合與超薄切割設備_70570877_20261226]] — 整理文章，2026-12-26；解鍵合與超薄切割設備。
- [[活動_SWTest_Day2光電測試與cHBM_20261106]] — 使用者SWTest Day2筆記與4張照片，2026-11-06；講者觀點／中低信心。
- [[research_產業合作技術發表_2026-10-22]] — Micron 技術說明會官方簡報，2026-10-21；HBM4→HBM6 年度節奏、標準／客製／垂直 HBM 三階段
- [[報告_高盛_三星HBM與獲利預估_20260930]] — Goldman Sachs，2026-09-30；三星 HBM 量價、營收 mix 與一般 DRAM 供給
- [[報告_先進封裝技術發展方向_20260722]]（定錨，2026-07-22；HBM4 2048-bit、cHBM Marvell/4.1TB/s、NVIDIA Feynman cHBM、SK Hynix+TSMC One-Team ~70% Vera Rubin、Qualcomm HBC 警訊）
- [[大和 韓國記憶體產業電話會議摘要]] — 大和，2026-07-02
- [[260702_ms_nand-industry]] — 摩根士丹利，2026-07-02
- [[20260521_0807_統一證to群益投信_記憶體技術概論與大廠現況分析_260520]] — 統一證券，2026-05-20（AI晶片HBM採用時間軸；DRAM廠商製程路線圖；HBM3→HBM4容量16→24→36GB；HBM $/Gb 2026-28F）
- [[memo_廣發海外電子通信月度電話會議_20260814]] — 廣發海外電子通信，2026-08-14（Rubin Ultra 四種 HBM4／HBM4E 容量與產業降配趨勢；channel check，信心中）

## 相關頁面

- [[供應鏈_中國AI超節點]]
- [[688256.CN(cambricon)]]
- [[8110_華東（市）]]
- [[分析_TPU架構卸載與ASIC合約口徑_日期待確認]]
- [[分析_封裝設備驗證與OSAT價值分工_20260706]]
- [[時程_Notion歷史訪談的2026-2031驗證窗口_20261113]]
- [[分析_AgenticAI需求到供電與材料獲利的驗證_20260929]]
- [[時程_2026-2028九月底AI材料與算力驗證]]

- [[分析_2026Q3法說季_AI供應鏈瓶頸與擴產節奏_LINE彙整]]
- [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]
- [[技術_大模型推理經濟學]]
- [[分析_MS_AI供應鏈_HBM降規與Kyber延遲_20260810]]
- [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]
- [[分析_CXMT_DRAM_IPO分析]]
- [[技術_功率MOSFET]]
- [[供應鏈_記憶體]]
- [[分析_記憶體超級循環2026]]

## 2026-08-27 新來源更新

- Morgan Stanley 對 [[CXMT（未）]] 啟動 Overweight、目標價 RMB 88；報告估 2026 年 CXMT 產能約 300kwpm，2027 年可生產 3–4 百萬顆 HBM3E stacks，惟屬 channel check／券商 estimate。
- Fubon／Cantor 專家會議則認為 CXMT 目前仍以 DDR4 等較舊世代為主，HBM3E 與 3D DRAM 的量產能力尚待驗證；兩者對 CXMT HBM 時程與技術成熟度的差異以資訊邊界並列保留。
- HBF 不被業界視為 HBM 的直接替代品；客製化 HBM 比 HBM／HBF 混合方案更具發展潛力，仍屬專家觀點而非已定案產品路線。

來源：[[報告_MorganStanley_CXMT_DRAM_20260826]]、[[報告_Fubon_Cantor_HBM專家電話會_20260827]]。

## 2026-09-22 J.P. Morgan HBM 模型更新

- J.P. Morgan 將 2026／2027／2028E HBM bit demand 調整為 3,770／6,618／9,986 百萬個 1GB 當量，CoWoS 調整後供給為 3,778／6,246／9,010；其模型對應的供需缺口為 -20%／-19%／-16%。這些是券商預估，不是原廠供貨承諾。
- 模型預期 2026–2028E HBM 需求 CAGR 63%、2027–2028E TAM 為 US$1,601／2,822 億；8Hi 的生命週期因分層 SKU 延長，16Hi 最早推遲至 2029。需求、ASP 與容量演進均須以 GPU／ASIC 產品規格及記憶體廠 LTA 驗證。
- 客戶結構方面，該模型預估 ASIC 於 2027E 占 HBM bit demand 48%，超過 NVIDIA 的 43%；這反映系統數量假設，不應當作個別 ASIC 設計案或供應商份額已確定。

來源：[[報告_JPM_HBM市場更新_20260922]]（J.P. Morgan，2026-09-22；券商 estimate／中信心）。

## 2026-08-27 AI 工作負載 HBM 資源估算

[[memo_AceCamp_AI影片推論HBM資源估算_20260827]] 整理匿名專家對 API 工作負載的資源估算，核心判斷是部分影片生成 workload 受 HBM 容量約束，單看 GPU FLOPS 會低估資源需求。來源稱每日影片任務 HBM 使用量約 5.71×10⁶ GB·小時，等效約 71,300 張 80GB 卡小時，若以滿載連續運行折算約 3,000 張 H100；但未提供可獨立重算的任務分布與原始遙測資料。

| 訪談指標 | 數值 | 口徑限制 |
|---|---:|---|
| 短文本對話 | 平均 HBM 10GB、峰值 14GB；GPU 份額 0.002；主機 DRAM 0.4GB | 每日 2,200 萬筆可能混入影片 prompt，來源自稱待核 |
| 長文件生成 | 平均 HBM 25GB、等效執行 0.9 秒、GPU 份額 0.012、DRAM 0.8GB；每日約 180 萬筆 | 來源估每日 HBM 使用約 1.13×10⁴ GB·小時 |
| 影片生成 | 每日 HBM 約 5.71×10⁶ GB·小時 | 換算約 3,000 張 80GB 卡滿載 24 小時；不含實際利用率與冗餘 |
| 影片峰值容量需求 | 約為以 GPU 算力換算需求的 2 倍 | 匿名專家估計，僅適用其 workload 與調度假設 |

這些數字描述的是受訪者所稱的特定 API／影片服務口徑，不代表字節跳動整體算力、GPU 採購或 HBM 市場需求。其對 2026 年底峰值增長 2–3 倍、720p 升至 1080p 資源線性增加等說法均為估計，需以實際任務量、模型架構、上下文長度與資源利用率驗證。

來源：[[memo_AceCamp_AI影片推論HBM資源估算_20260827]]（AceCamp Tech，2026-08-27；付費產業研究／匿名專家估算，信心低）。

## 2026Q3：Micron 長約、HBF 與 zHBM 路線（LINE 群組 Memo）

- **Micron FY4Q26（2026-10-01）：** 2027 年 HBM 大部分已完成協議，價格顯著提高；已簽 26 份策略客戶協議（SCA），涵蓋至 2030 年、占營收逾 35%，客戶財務承諾 320 億美元；2027 年產出逾 75% 已承諾；推出客製 HBM4E（NV-HBM）。新加坡 HBM 封裝廠 2027 年初投產。群組另轉傳韓媒稱 Micron HBM 年底產能翻倍至月約 10 萬片（信心低）。詳見 [[MU.US(micron)]]。
- **HBF（High Bandwidth Flash）：** 群組轉傳 HPCwire（2026-08-04）指出 HBM 約 1/3 容量用於 KV cache；HBF Gen2/3 每堆疊頻寬約 3 TB/s，接近 HBM4 的 3.3 TB/s；HBF 寫入慢，但 KV cache 多為唯讀，適合分層。KAIST roadmap：HBM5 2029 年 4 TB/s、HBM6 2032 年 8 TB/s、HBM7 2035 年 24 TB/s、HBM8 2038 年 64 TB/s（學術 roadmap，非廠商承諾）。
- **三星 zHBM（FMS 轉傳）：** 將 HBM 堆疊於加速器上方，宣稱效能為 HBM5 的 4–8 倍、能效 3 倍，HCB 混合銅鍵合密度 10 倍；屬發表會概念，量產時點未揭露。
- 來源：[[活動_Micron_FY4Q26法說_20261001]]、[[memo_LINE投資人超商_產業消息與群友討論彙整_20260725-20261004]]（I023、I024、I059）。

## 2026-10-21 Micron 官方 HBM 路線：年度節奏、客製 base die 與 vHBM

Micron 技術說明會簡報（2026-10-21，fact／高；時程為目標量產時間，公司標示 directional）首次以官方文件公布到 2030 年的 HBM 節奏：

| 年份 | 標準／客製 HBM | 垂直整合 |
|------|----------------|----------|
| 2026 | HBM4（12H 已出貨；HBM4E 送樣主要客戶） | — |
| 2027 | HBM4E（起為 JEDEC＋客製 base die） | vHBM 1／vEIM 1 起步 |
| 2028 | HBM5（對應 1δ DRAM） | vHBM 2／vEIM 2 |
| 2029 | HBM5E | — |
| 2030 | HBM6 | vHBM 3／vEIM 3 |

（vHBM／vEIM 各代的確切年份依簡報橫軸示意，屬 directional。）

- **三階段架構**：標準 HBM 在 interposer 上與運算晶片並排 → 客製 HBM 在 base die 加入客戶邏輯 → vHBM 把記憶體直接疊在運算晶片上，記憶體到運算的路徑最短、每瓦 token 數最高。這與 [[005930.KR(samsung)]] zHBM、SK hynix 3D 堆疊 DRAM 方向相同，三家都把「記憶體上疊到邏輯」列為 HBM 之後的下一步。
- **封裝要求**：TSV／µbump 微縮、混合銅鍵合（[[技術_混合鍵合]]）、16H µbump 與混合堆疊、2.5D HBM 與 3D vHBM 整合、PHY 上方散熱片、熱感知設計。
- **頻寬口徑**：Micron 以 2,048 bit × 11 Gbps 算出 HBM4 單 stack 約 2.8 TB/s；上方 HPCwire 轉述 HBM4 約 3.3 TB/s，差異來自腳位速率假設，並列保留。
- **時程對照**：Micron HBM5 目標 2028、HBM6 2030，早於上方 KAIST 學術 roadmap（HBM5 2029、HBM6 2032）；前者是廠商量產目標、後者是學術推估，不互相否定。
- **對台灣供應鏈**：客製 base die 由邏輯製程生產，對 [[2330_台積電（市）]] 等邏輯代工是增量（推論；Micron 未點名代工廠）。早報所記 NVIDIA 要求三家 HBM 供應商以台積電 3nm 製作 NVHBM base die，見 [[research_每日產業新聞_2026-10-22]]（媒體轉述）。

來源：[[research_產業合作技術發表_2026-10-22]]（Micron 技術說明會簡報，2026-10-21）；公司細節見 [[MU.US(micron)]]。
