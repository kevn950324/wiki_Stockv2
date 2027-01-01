---
title: "技術_CPO"
tags:
  - 技術/CPO
  - 產業/AI伺服器
  - 環節/光通訊
maturity: developing
updated: 2027-01-01
aliases:
  - ELSFP
  - 雙極隔離器
  - 外置光源
  - APC
  - Advanced Photonics Coalition
  - CPO
  - Co-Packaged Optics
  - 共封裝光學
  - Optical Engine
  - 光引擎
  - OE
  - COUPE
  - TSMC COUPE
  - ELS
  - External Laser Source
  - 外部雷射源
  - 內置光源
  - 外置光源
  - FAU
  - Fiber Attach Unit
  - MRM
  - MZM
  - EAM
  - 微環調變器
  - LPO
  - NPO
  - Linear Pluggable Optics
  - TeraPHY
  - Photonic Fabric
  - Quantum-X Photonics
  - Spectrum-X Photonics
  - Pluggable CPO
  - CPX
  - Open CPX MSA
  - CPC
  - Co-Packaged Copper
  - NPC
  - Near-Packaged Copper
  - IPO
  - Interposer Optics
  - ICA
  - Interposer Copper Attach
  - micro VCSEL
  - ALC
  - Active LED Cable
  - Micro Ring Modulator
  - Quantum-X
  - Spectrum-X Ethernet Photonics
  - Q3450
  - NVL576
  - Optical NVLink
  - Direct Optical NVLink
  - Two-layer all-to-all NVLink
  - Optical I/O
  - OIO
  - KGOE
  - Known-Good Optical Engine
  - GC
  - EC
  - UPO
  - Near Package Optics
  - 12.8 Tb/s NPO Module
  - Hi One 3.0
  - CopackAlign
  - Polalign
  - EzAlign
  - Detachable Optical Connector
  - OCS
  - Optical Circuit Switch
  - CPX Specification 1.0
---

# 技術_CPO

## 定義

CPO（Co-Packaged Optics，共封裝光學）是把「光引擎（Optical Engine, OE）」直接封裝在 XPU 或交換器 ASIC 旁邊的互連技術。傳統可插拔光模組（transceiver）插在前面板的 cage 上，距離 ASIC 約 15–30 cm，訊號得先用長距（LR）SerDes 拉過去、再經模組內的 DSP 還原與轉光；CPO 把光引擎移到 ASIC 旁，省掉 DSP、改用低功耗短距 SerDes，較 DSP 可插拔光模組可省電 50% 以上（業界目標上看 80%）。

2026 OCP APAC Summit 的業界發言則把 CPO 定位為逐步遷移而非一次取代：Ayar Labs 提出光引擎可放在板上、封裝上或 interposer 上；BofA 轉述 NVIDIA 的 CPO 基礎設施已進入 production、Broadcom 認為相較可插拔可改善可靠度與功耗，但這些均為會議發言／券商轉述，不是跨平台一致規格或出貨量承諾。[[報告_BofA_OCPAPAC峰會_20260813]]

CPO 在 **scale-out（後端橫向擴展）** 提供選項，但真正的主戰場是 **scale-up（縱向擴展，GPU 對 GPU 高頻寬低延遲互連）**——銅互連的觸及距離只有約 2 公尺，限制了單一 scale-up 域的「world size」，光互連是突破機櫃邊界把 world size 做大的關鍵。SemiAnalysis 判斷 CPO 的 TAM 會由 scale-up 主導。

**NPO 是 CPO 前的風險折衷，而不是 CPO 的同義詞。**NPO（Near-Packaged Optics）把 OE 放在 ASIC 封裝旁、但保留獨立基板與可插拔／socketed 介面；高速電通道約 150 mm，介於前面板可插拔模組與 CPO 的 <10 mm 通道之間。[[報告_SemiAnalysis_NPO光互連接棒_20260713]] 認為，它可在保留較低功耗、供應商彈性與部分可維修性的同時，避開 CPO 的 attach yield 與供應商鎖定風險；這是研究機構情境推演，並非各平台已定案的採用承諾。

### 2026-10-27 國泰晨報：CPO 標準化與磷化銦缺口

- Open CPX MSA 推出全球首個 CPO 標準「Specification 1.0」，改採可插拔設計並統一介面，提升相容性與維修彈性，鴻騰精密、嘉澤等插槽廠有望受惠。CPO 可搭配 RF、MP 兩種插槽與 ELM、ILM 兩類雷射模組，形成四種架構；上詮、波若威等 FAU 供應鏈可望受惠。
- 磷化銦（InP）基板與磊晶缺口逾三成，光通訊廠 12–18 個月產能多已售罄；聯亞、全新擴充磊晶，華星光放大代工與切割。矽品 CPO 光引擎產能 2027 年中增至 15 倍、2028 年底 30 倍。
- 來源：[[memo_國泰_AI投資熱台股震盪_20261027]]（國泰證期晨報，2026-10-27），新聞整理，信心中。

## Rubin Ultra NVL576：官方已確認的交換骨架

NVIDIA 在 GTC 2026 Session S81911 公開展示 NVL576 原型：以既有 GB200 系統驗證跨機櫃 scale-up，**機櫃內 NVSwitch 仍以銅連接，機櫃之間則以光纖把每個 rack 連到其他 rack 的側邊交換器**。講者將其稱為完整的 576-GPU scale-up system，並說明現場原型實際為 288-GPU，用來先跑大規模訓練工作負載，為 Vera Rubin Ultra 的完整 NVL576 做準備。

```mermaid
flowchart TB
    subgraph R1[MGX NVL rack 1]
      G1[GPU／compute trays] <-->|rack 內銅纜 NVLink| S1[NVSwitch]
    end
    subgraph R2[MGX NVL rack 2]
      G2[GPU／compute trays] <-->|rack 內銅纜 NVLink| S2[NVSwitch]
    end
    subgraph RN[其餘 MGX NVL racks]
      GN[GPU／compute trays] <-->|rack 內銅纜 NVLink| SN[NVSwitch]
    end
    S1 <-->|rack 間直接光連接| S2
    S1 <-->|rack 間直接光連接| SN
    S2 <-->|rack 間直接光連接| SN
```

圖說：GTC 2026 官方口徑的 NVL576 交換骨架。兩層 all-to-all 的本質是以 rack 內銅互連維持短距高頻寬，再以 rack 間光互連把多個 rack 合成單一 NVLink scale-up domain；圖為邏輯拓撲，不代表實際纖芯數或交換 ASIC 數量。來源：[[video_NVIDIA_GTC2026_AI平台與NVL576_202603]]，44:42–45:54。

> [!important] 官方確認與尚未確認的邊界
> 官方 session 確認了「NVL576、多 rack、rack 內銅、rack 間光、全域 scale-up」方向，但**沒有**在逐字稿中確認 NPO 或 CPO 封裝形態、每 rack 72 顆 NVLink Switch ASIC、9+18+9 機構配置或 4 optical engines／ASIC。這些細節仍屬後續研究機構模型，不能反推為 NVIDIA 正式 BOM。

## Rubin Ultra NVL576 的 NPO／CPO 分流（研究模型）

[[報告_SemiAnalysis_RubinUltraNVL576_20260810]] 將 NVL576 expandable Portia switch tray 描述為 NPO 與 CPO 並行開發：兩者都把每架 NVLink Switch ASIC 增至 72 顆的 scale-up 架構，但 NPO 模組可 socket 到 ASIC 旁的 PCB，CPO 則每顆 switch ASIC 配置 4 個不可更換的 optical engine。SemiAnalysis 判斷 NPO 因 form factor 成熟度較高，可能先於 CPO 成為上市版本；這是研究模型，Rubin Ultra 規格仍可能變動。其「rack 間需要光」與官方原型一致，但封裝形式與元件數量不能視為已獲官方確認。

![[報告_SemiAnalysis_Rubin_Ultra_NVL576_Flash_Overview_20260810_004.png]]
*圖（SemiAnalysis／NVIDIA，2026-08-10）：Portia expandable switch 的 NPO／CPO 配置差異；NPO 保留 socketed 模組，CPO 將 optical engine 固定於 switch ASIC 周邊。*

## 圖解

![[報告_Omdia_CIOE展會回顧_202609_p13.png]]
圖說：Omdia 2026-09 報告第 13 頁轉述海思 Hi One 3.0 的內置 1+1 雷射光引擎；內置光源與外部 ELSFP 是不同光路、散熱及維修取捨，不能以此反推 NVIDIA 採用內置方案。

![[web_NVIDIA_CPO_20250826_001.webp]]
*圖（NVIDIA Technical Blog，2025-08-26）：Quantum-X／Spectrum-X CPO 交換器的系統實體配置，將交換器 ASIC、光子引擎、光纖介面、液冷與 ELS 放在同一平台脈絡中。*

![[web_semicon_taiwan_2026_siph_summit_20260831_02.png]]
*圖（Simple Tech Trend，2026-08-31）：可插拔、NPO、CPO 與光學 I/O 的光引擎位置比較；電氣路徑縮短換取能效，但可維修性與封裝／測試難度同步上升。*

![[web_semicon_taiwan_2026_siph_summit_20260831_04.png]]
*圖（Simple Tech Trend，2026-08-31）：TSMC COUPE 以通道速率、通道數與 WDM 波長數兩條路線，從 2026 年 3.2 Tb/s 走向 2027 年後更高頻寬。*

![[報告_Semianalysis_CPO_20260102_001.png]]
*圖（SemiAnalysis，2026-01）：CPO 概念——光引擎緊鄰 XPU/ASIC，省去 DSP 與長距 SerDes，較 DSP 光模組大幅降低每位元能耗。*

![[報告_Semianalysis_CPO_20260102_008.png]]
*圖（SemiAnalysis，2026-01）：CPO 系統內 PIC（光子）／EIC（電子）與光纖耦合的封裝關係示意。*

![[報告_金正禾論壇_CPO光電共封裝_20260325_004.png]]
*圖（金正禾論壇，2026-03-25）：NVIDIA GTC 2026 完整路線圖——Blackwell（NVL72 銅）→ Rubin（2026，NVL72/NVL576/NVL144）→ Feynman（2028，NVLink 8 CPO、Spectrum7 204T CPO、NVL1152 CPO 光學 Scale-Up）。*

![[報告_元大_光通訊產業_20260723_original_004.png]]
*圖（元大投顧，2026-07-23）：可插拔、LPO/LRO 與 CPO 的位置比較；CPO 將 OE 靠近 ASIC，ELS 留在板緣，降低高速電通道上的介面損耗。*

![[報告_SemiAnalysis_NPO光互連接棒_20260713_original_003.png]]
*圖（SemiAnalysis，2026-07-13）：NPO 把可 socket 的光引擎放在 ASIC 鄰近的高性能基板上；約 150 mm 電通道是其相對 CPO 的功耗、訊號完整性與可維修性取捨。*

## 技術原理

**互連演進**：銅 →（co-packaged copper）→ DSP 光模組 → LPO（線性可插拔，去 DSP）→ CPO。每一步都在拿掉訊號鏈上的耗電元件。

![[報告_Semianalysis_CPO_20260102_014.png]]
*圖（SemiAnalysis，2026-01）：從 DSP-based transceiver 演進到 LPO 再到 CPO 的訊號鏈簡化。*

**封裝整合：TSMC COUPE（Compact Universal Photonic Engine）成為主流選項。** PIC（含調變器、波導、光偵測器）用成熟的 N65 製程（光元件不靠微縮、大尺寸反而更好）；EIC（驅動器、TIA、控制邏輯）用先進的 N7。兩顆 die 以 TSMC SoIC 無凸塊混合鍵合，在 iso-power 下較凸塊整合提供逾 23 倍的頻寬密度。採 COUPE 等於綁定 TSMC 製造的 PIC（TSMC 不替其他晶圓廠的 SiPho 晶圓做封裝）。Nvidia、Broadcom、Ayar Labs 等都把 COUPE 納入路線。

**NVIDIA 官方平台案例（2025-08-26）**：NVIDIA 表示其 Micro Ring Modulator 可對每一波長直接進行 200Gbps PAM4 調變；Quantum-X 每個光學子組件由 3 個 COUPE 光引擎組成，提供 4.8Tbps Tx 與 4.8Tbps Rx。Q3450 液冷系統以 4 顆 Quantum-X 晶片提供 115.2Tbps 全雙工、144 個 800Gbps 埠；Spectrum-X Ethernet Photonics 則在單一多晶片模組整合 32 個矽光子引擎，每引擎 3.2Tbps。上述為 NVIDIA 官方產品說法，仍需以實際量產與客戶部署驗證。

**調變器三選一（MZM／MRM／EAM）**：
- **MRM（微環）**：體積小、可直接做波長多工，但對溫度極敏感（約 70–90 pm/°C，2°C 漂移就可能讓共振失效），需加熱器穩定。Nvidia/TSMC 已能量產 200G MRM。
- **MZM（馬赫–曾德）**：最易實作、熱穩定佳，但體積大、需高電壓擺幅、耗電。
- **EAM（電吸收）**：體積小、熱容忍度高（可容忍瞬間 35°C），是 Celestial AI 的差異化選擇（GeSi EAM，C-band），但較難進入開放 chiplet 生態。

**AI 互連三層架構（Scale-Up / Scale-Out / Scale-Across）**：

| 維度 | Scale-Up（機架內）| Scale-Out（叢集內）| Scale-Across（跨叢集）|
|------|-----------------|-------------------|----------------------|
| 傳輸距離 | 2m–5m | 500m–2km | >100km |
| 現行方案 | 銅纜（NVLink）| 光（PAM）| 光（Coherent）|
| 連接 xPU 數 | >72 | >500 | >10,000 |
| 頻寬/xPU | ~7,200 Gbps | ~800 Gbps | ~100 Gbps |
| 延遲 | ~100 nS | ~µS | ~mS |

**CPO 的主戰場在 Scale-Up**：Scale-Out CPO 已起步（Nvidia Quantum-X/Spectrum-X），但 TAM 主要由 Scale-Up 主導——銅纜（NVLink）在 2m 限制內難以支撐 NVL144→NVL576→NVL1152 的擴展需求，光互連是突破機架邊界的必要路徑（Yole 預測 2024–2030 Scale-Up OE 出貨量遠超 Scale-Out）。

**NVIDIA Scale-Up 光學 Roadmap**：
- **Rubin 世代（2026）**：NVL576 採用 **Optical Scale-Up**（ETL256），NVL72/NVL144 仍用銅
- **Feynman 世代（2028）**：NVLink 8 CPO、Spectrum7 204T CPO，NVL1152 採 **CPO-based Optical Scale-Up**

**NV「Optics on Interposer」架構下的光學元件計算**：

| 單位 | CPO OE | FAU | ELS |
|------|--------|-----|-----|
| 每 GPU（Scale-Up）| 2 | 2 | 0.5（4 個 OE 共享 1 個 ELS）|
| 每 Tray（4 GPU）| 8 | 8 | 2 |

全機架 Full CPO（Scale-Up + Scale-Out）情境：

| 情境 | 每機架 OE | 每機架 FAU | 每機架 ELS |
|------|----------|-----------|-----------|
| A：純 Scale-Out CPO | 72 | 72 | 18 |
| B：Full CPO（Scale-Up + Scale-Out）| **360** | **360** | **90** |

→ 啟動 Scale-Up CPO 後光學元件需求 **5×**（72→360 OE/架）；ELS 需求同步 5×（18→90/架）。

**外部雷射源（ELS）**：CPO 需較高功率的 CW DFB 雷射。Nvidia Q3450 用 18 個 ELS 模組、每模組 8 顆 CW DFB chip，每顆 ~350mW。**ELS 功率門檻（2026 現況）**：最低需 100mW @1310nm；中系廠商在此規格下勉強達標。若升至 200mW/DFB、400mW/DFB，或引入 CWDM 多波長（1270/1290/1310/1330/1350nm），中系廠商在強度與多波長均勻性上暫時無法滿足。供應商：[[LITE.US(lumentum)]] 為 Nvidia 初批 CPO ELS 獨家供應商；[[COHR.US(coherent)]] 預計 2026H2 進入成為第二供應商；中國（Yuanjie、Shijia）因技術門檻暫不在短期供應鏈。詳見 [[技術_InP磷化銦]]。

**內置與外置 CW 的功率預算**：[[memo_EML_InP_CW_ELS_NPO_CPO專家觀點_日期不詳]] 認為，外置 ELS 經保偏光纖傳輸後耦合效率約 60%～70%，因此需使用約 350／400mW 高功率 CW；內置光源透過透鏡與隔離器直接耦合 PIC，效率可達 90% 以上，且可把 200mW 額定元件降額運行在約 120～150mW以改善溫漂與壽命。這些效率與功率數字為匿名訪談 estimate，須用實際平台 link budget 驗證。

**Lumentum 後續 IR 口徑**：[[活動_Lumentum_IR問答_20260916]] 稱 NVIDIA 目前全力投入外置 ELS 的 CPO，採約 400mW UHP laser；約四家 NPO 潛在客戶的合計商機，粗估可與 NVIDIA CPO 相近。多數 NPO 客戶偏外置 400mW 光源，另一條仍在 R&D 的內置方案採 120／150mW CW，且 Lumentum 以 400mW 平台向下衍生以維持可靠度。公司亦預估 ELSFP 模組份額可逐步達總需求 15%–20%，CY27H2 出貨。以上均為 company estimate／outlook，不代表具名 NPO design win；FY28 $40 EPS 展望明確未納入 NPO。

| 架構 | 光源位置 | 訪談中的典型配置 | 維修／可靠度取捨 |
|------|----------|------------------|------------------|
| 外置 ELS | 光引擎外，經 PMF 導光 | 350／400mW CW；3.2T ELS 可對應兩個光引擎 | 光源故障可直接更換，但 PMF、連接器與較低耦合效率提高成本與功率 |
| 內置 NPO CW | ASIC 鄰近光引擎內 | 3.2T 光引擎可用 4×200mW CW；單顆約對應 800G | 省 PMF、成本較低；需降額與功率冗餘降低高溫失效率 |

**誰用內置、誰用外置**：專家稱 NVIDIA 的 NPO 選內置光源，因為它有能力處理晶片旁的高溫；好處是省掉 ELS 模組、體積變小，CW 雷射功率由外置的 200–300mW 降到 120–150mW。其他雲端業者第一代多用外置，散熱容易、壞了可直接更換。長期看，運算側空間擠，會走向內置（AMD 與原文代稱「H 公司」、判讀為華為的廠商也在開發）；交換器側空間大、光引擎多，仍以外置為主。以 2027 年約 500 萬個估算，外置約 300 萬、內置約 200 萬（[[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]，estimate，信心低至中）。

> [!warning] 資訊衝突（未裁定）：NVIDIA 用哪一種光源
> - 上述專家：NVIDIA 的 NPO 採內置，其他雲端業者多採外置。
> - [[memo_EML_InP_CW_ELS_NPO_CPO專家觀點_日期不詳]]：AWS、Meta 偏內置，NVIDIA 偏外置。
> - 可能原因是後者把 NVIDIA 的 CPO（確定用外置 ELS）一起算進來，兩者未必指同一產品。

**光纖耦合（FAU）**：FAU 測試仍高度依賴人工，每個 FAU 測試約 10–15 分鐘（Corning 估算 Spectrum X 系統）。每個 1.6T OE 有 20 根光纖（8 Tx + 8 Rx + 4 ELS），全機架 X800-Q3450 共 1,440 根光纖。FAU 廠商分工：TFC Optical（300394.SH，中國）主供 Nvidia X800-Q3450 FAU；Senko（9069.JP，日本）主供 Nvidia Spectrum X CPO + Broadcom Tomahawk6；[[3363_上詮（櫃）]]（FOCI）聚焦 Nvidia Scale-Up CPO FAU。

**光纖耦合（FAU）**：邊緣耦合（edge coupling）vs 光柵耦合（grating coupling，GC）。GC 利於 2D 密度與晶圓級測試，TSMC COUPE 偏好 GC + MRM。

![[20260522_矽光子發展趨勢：技術演進與機會_015.png]]
*圖（知識力科技，2026-05）：TSMC COUPE 光柵耦合（GC）架構——FAU 從上方對準 PIC 的 GC 接口，EIC 堆疊於 PIC 之上（microbump 互連），整體封裝在 Si Carrier 上。*

![[20260522_矽光子發展趨勢：技術演進與機會_016.png]]
*圖（知識力科技，2026-05）：EIC-on-PIC 3D 堆疊示意——EIC 在上層透過 microbump 連接 PIC（下層），PIC 底部再透過 BGA ball 連接 Host PCB，是 TSMC COUPE 的 SoIC-based 整合架構。*

![[報告_SemiAnalysis_CPO_Part5_001.png]]
*圖（SemiAnalysis CPO Book，2026-01）：Nvidia Silicon Photonic Engine 實物——200 Gb/s MRM、1.6 Tb/s、3.5X 省電；右側放大圖顯示 OE、Fiber Connector（FAU）與 Optical Fibers 的整合關係。*

**頻寬擴展的多重向量**：更多光纖、WDM（波長多工）、更高階調變、提高 baud rate——這是 CPO 相對銅（只能靠更快 SerDes 硬拚）的結構優勢。

## 關鍵參數 / 判斷指標

| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| 光引擎 attach 良率 | 每顆 OE 耦合後須完好（焊接基板無返工路徑） | 目前約 95%；量產經濟需 ~99.5%；32 顆 COUPE 下 95%^32 ≈ 1% 系統良率，99.5% 才達 ~85% |
| 插入損耗（insertion loss） | 吃掉光通道預算 | Spectrum 6 CPO 曾測得 4.5 dB，吃光整個通道預算 |
| 每 lane 速率 | 200G PAM4 為現階段主流 | MRM 能否穩定跑 200G |
| 每位元能耗（pJ/bit） | CPO 賣點 | 較 DSP 光模組省 >50%，目標 80% |
| 調變器熱穩定性 | 直接影響可靠度 | MRM 敏感、EAM 容忍度高 |
| NPO 電通道與 socket 可靠度 | NPO 以約 150 mm 高性能基板通道換取可拆換 OE | 能否在 200G/lane PAM4 下維持訊號完整性，決定它是否可作為 CPO 的過渡方案 |
| 外置 ELS 光路效率 | 決定 CW 額定功率、熱與供給需求 | 追蹤 PMF／FAU／連接器總插損；不能只用晶片 mW 規格比較平台效率 |
| 內置 CW 降額幅度 | 壽命、溫漂與故障率管理 | 額定 200mW 若僅運行 120～150mW，冗餘有助可靠度但提高單位頻寬的晶片用量 |
| NPO 系統介面與熱規格 | Omdia 2026-09 轉述 OIF 專案目標：6.4／12.8Tb/s、200G PAM4、可拆連接器（可選 pigtail）、密度 ≥0.9Tb/mm | 來源第 11 頁為專案目標整理，非已生效完整標準；液冷、基板翹曲、老化與腐蝕需做系統長期驗證 |

## 技術瓶頸 / 風險

- **系統級整合良率是主要關卡**：在 32 顆 COUPE 規模下，attach 良率複利效應使系統良率極低，且焊接式 OE 無返工路徑。
- **可靠度與可維修性**：Google 因可靠度疑慮短期不採 CPO。
- **時程下修風險**（見下方衝突 callout）。
- **NPO 並非零風險替代**：雖可降低 CPO attach yield 與鎖定風險，仍須驗證 socket、較長電通道、OE 量產與現場維修流程；未必適合每一個 scale-up 或 scale-out 拓撲。

> [!warning] 資訊衝突：CPO 量產時程（觀點演進）
> - [[報告_Semianalysis_CPO_20260102]]（報告日：2026-01-02）：結構性看多，scale-up CPO 自 2026 起放量（AWS/AMD/Feynman），scale-out 由 Nvidia/Broadcom 2025–2026 帶動；Celestial AI 在 Marvell 旗下估 2028 年底達 $1B run-rate。
> - [[報告_Semianalysis_CPOand800VDC_20260609]]（報告日：2026-06-09）：**重設預期**——「2027 CPO 預期太積極」，將下修 2026/2027 的 scale-out CPO 出貨；Spectrum 6 CPO（SN810/SN800）滑期逾兩季、4.5 dB 插損問題未解；市場估 2027 年產 7–10 萬台以上 scale-out CPO 交換器「過於積極」；scale-up CPO 仍自 2026 爬升，但 2028 的跳升「看起來樂觀」。
> - [[memo_日月光_CoWoS_CPO_專家會議_20260520]]（日月光矽品/環旭電子封測商視角，2026-05）：TSMC CPO OE 良率 75%（5月），從 50-60%（2025 Q4）爬升；量產門檻 90-95% 未達；外包給矽品時程 7 月→9 月→**11 月**持續延遲；2026 全年 CPO 交換機出貨估 **約 1.5 萬台**（基於 70% 良率推算）。
> - 狀態：同機構（作者群含 Nishball）半年後對自身積極時間表的下修，較新且含實測數字者可信度較高。
> - [[報告_MS_AI供應鏈_20260810]]（2026-08-10）：Kyber blade rack 因 PCB 與散熱挑戰延後、尚無明確時程；首代 Rubin Ultra 可能延用 Oberon NVL72，但 MS 仍認為跨機櫃 CPO 是 NVIDIA 偏好方向。這進一步支持「短期機架延後、中長期光互連不變」的分流判斷。
> - [[memo_Notion_AceCamp_光模組調研_70570931_20270101]]（2027-01-01，匿名連接元件供應商，estimate／信心低；[AceCamp](https://www.acecamptech.com/article/detail/70570931)）：NVIDIA 原定 4Q26 量產的節點推遲，外置光源的光連接器問題已定位；要看 2027 年 3–5 月能否量產，以代工廠（舉富士康為例）單月下線由百台爬到 1–2 萬台判定，仍有延期風險。AMD、Marvell 的 CPO 延期（rumor），除 NVIDIA（2027 年 5 月前後）外多在 2028 年起量。與本頁他處「2027 年 7 月前後放量」（[[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]]）並列。
> - 同一來源的裝配瓶頸：ASIC 周圍 32 顆光引擎、一個方向 8 顆，原設計用夾具把 8 個 DFAU 集成一組、分 4 次裝配；鎖螺絲後形變或受力不均，常見中間通道正常、兩端通道光損耗嚴重。
> - [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（2026-07-13）：將 NPO／Pluggable CPO 視為較低風險的先行路徑，並以 AWS Trainium3、華為與 Meta 多路徑探索為例；文中關於 NVIDIA Rubin Ultra、特定客戶與供應商配置均屬研究機構模型，須待設計定案、驗證與量產資料交叉確認。

### TSMC CPO 良率軌跡（2026-05 封測商管道）

> 來源：[[memo_日月光_CoWoS_CPO_專家會議_20260520]]（信心：中高，直接接觸 TSMC 外包團隊）

| 時間點 | TSMC PIC OE 全流程良率 |
|--------|---------------------|
| 2025 Q4（11-12 月）| 50–60% |
| 2026 年 4 月 | ~70% |
| 2026 年 5 月（目前）| ~75%（未突破 80%）|
| 量產門檻 | **90–95%**（尚未達到）|

**良率損耗主要環節**：
1. **PIC + EIC 晶圓鍵合**（TSMC 執行，不外包）：~10% 損耗
2. **FAU 貼合 + 光耦合校準**：信號完整性/斷層問題
3. **Burn-in + FT + SLT 多重測試**：累積良率損耗

→ 兩環節良率相乘後，整體良率約剩 **70-75%**。

> [!warning] 資訊衝突：良率與 2026 年出貨
> - **良率**：上表封測商管道稱 2026 年 5 月全流程約 75%；[[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]] 的專家在 2026-12-27 稱 PIC 與電晶片封裝良率僅略高於 60%。前者為全流程、後者指 3D 封裝，且來源不同，不能解讀為良率倒退。
> - **2026 年 CPO 交換器**：本節估約 1.5 萬台；同一訪談稱約 5,000 套。
> - **第二供應來源**：同一訪談稱 NVIDIA 有意扶植台積電以外的封裝來源，由 [[3711_日月光投控（市）]] 旗下矽品主導第二代光引擎封裝、天孚負責後段測試，台積電對此有所抗拒（單一匿名來源，信心低）。

**TSMC PIC 月產能規劃**：

| 時間點 | TSMC PIC 月投入量 |
|--------|-----------------|
| 2026 年 5 月（目前）| ~2,000 片/月 |
| 2026 Q3-Q4 目標 | 5,000–7,000 片/月 |
| 2027 Q1 目標 | **10,000 片/月** |
| 2027 年底目標 | ~20,000 片/月 |

> 注意：上述為「投入量（input）」而非產出量；實際有效產出需乘以良率。良率若維持 75%，相當於 25% 的晶圓成本損耗，台積電需多增 ~25% 設備投資（約 US$40-50億）。

**2026 年 TSMC CPO 交付時程演變**：

| 時間點 | 計畫交付給外包商（矽品） |
|--------|----------------------|
| 原計畫（2025 設定）| 2026 年 7 月 |
| 2026 年 3 月調整 | 2026 年 9 月 |
| 最新（2026 年 5 月）| **2026 年 11 月** |

初期外包模式：overflow 形式，約 10-20% 比例，每月約 500-600 片 PIC 晶圓。

**2026 年全年 CPO 交換機出貨估算**：

以 70% 良率 × TSMC PIC 產能計算：
- PIC 每片切出 ~500 顆 OE；一台 102.4T 交換機需 **64 顆 OE**
- 估計 2026 全年 CPO 交換機：**約 15,000 台**
- 2027 Q1 若良率達標（1 萬片/月 × 500 顆 × 12 個月 / 64 OE/台）：理論 **~100 萬台/年**（但良率達標高度不確定）

### AMD CPO 進度（矽品視角）

- AMD CPO 目標導入：**MI6 系列**（MI500 或最遲 MI600），預計量產 **2028 H2**
- AMD PIC 同時與 TSMC 及 GlobalFoundries 合作
- 矽品為 AMD 建設 CPO 實驗線（EIC + PIC 後段 + 測試），使用 Teradyne V93K + FormFactor 探針卡進行晶圓雙面測試
- AMD + 矽品 CPO 第一批 sample：預計 **2027 Q1** 在實驗線產出

## 關鍵廠商

| 環節 | 廠商 | 角色 |
|------|------|------|
| 交換器 / GPU 平台 | [[NVDA.US(nvidia)]] | Quantum-X / Spectrum-X Photonics；首批 COUPE 產品 |
| 交換器 ASIC | [[AVGO.US(broadcom)]] | Humboldt→Bailly→Davisson；CPO 老將，未來轉 COUPE |
| 客製 ASIC / 光互連 | [[MRVL.US(marvell)]] | 收購 Celestial AI（EAM），目標 scale-up optics **#1 merchant**（MS bus tour，2026-06-15）；全棧佈局 DCI/scale-out/scale-up/optics/custom silicon |
| 封裝整合平台 | [[2330_台積電（市）]] | COUPE（PIC N65 + EIC N7，SoIC 混合鍵合） |
| CPO 精密散熱 | [[3017_奇鋐（市）]] | 光引擎溫控與液冷方案驗證中；中信估 2027 年起隨 CPO 新產品逐步貢獻 |
| 雷射 / ELS | [[LITE.US(lumentum)]] | Nvidia 首批 CPO ELS 預期主供應商 |
| FAU / 光纖被動件 | [[3363_上詮（櫃）]] | 光纖被動元件、FAU 相關 |
| CPO Insertion 3/4 ATE + 光學對準 | [[2360_致茂（市）]] | Insertion 1 驗證中、Insertion 3 ATE+光學對準切入確認、Insertion 4 FT/SLT 核心強項 |
| CPO Insertion 1-3 探針台 | [[6223_旺矽（櫃）]] | Insertion 1 驗證中、Insertion 2 雙面探針台認證中、Insertion 3 確認 |
| CPO Insertion 3 光通量檢測 | [[6830_汎銓（市）]] | IR-OM 光損偵測裝置，漏光偵測與精準定位 |
| CPO Insertion 2-3 光耦合設備 | [[6187_萬潤（櫃）]] | FAU 貼合 + 光耦合機台；UPH 聲稱優於主競 ficonTEC；3Q26 首現 CPO 業績（SRS 期中，信心：中）|
| CPO 自動光纖耦合設備（主供）| ficonTEC（飛控泰克，德國未上市）| 博通傳統首供；$300K+/台（SemiAnalysis）；5 nm 精度；CPO 耦合良率 80–90%；實質壟斷 |
| FAU 光纖耦合設備（台灣第二入口）| [[6187_萬潤（櫃）]]（All Ring Tech）| 2026 開始貢獻耦合設備營收，約 10% 人力投入此領域（SemiAnalysis CPO Book Part 5）|
| FAU 製造（主供，Nvidia X800-Q3450）| TFC Optical（300394.SH，中國，未建頁）| 與 Nvidia 合作設計 CPO 逾 3 年，X800-Q3450 主要 FAU 供應商；亦供 ELS 模組 |
| FAU 製造（Spectrum X / Broadcom）| Senko（9069.JP，日本，未建頁）| SEAT 可拆 FAU 平台；與 GFS 合作邊緣耦合；Spectrum X + Broadcom Tomahawk6 主要 FAU 供應商 |
| FAU 製造（Nvidia Scale-Up）| [[3363_上詮（櫃）]]（FOCI）| 聚焦 Nvidia Scale-Up CPO FAU；FAU 被動元件；下游組裝 HIMX 提供的光學塊 |
| NIL 微光學（CPO FAU 光學塊）| [[HIMX.US(himax)]]| NIL 奈米壓印製程生產 FAU 光學塊：22-lens 微透鏡陣列 + 45° 稜鏡 + V-groove 底板；FOCI 下游組裝；TSMC COUPE 供應鏈候選；2026 小量出貨，2027-28 放量（Citrini，2026-03）|
| MOCVD 設備（III-V / InP 磊晶）| AIXTRON（AIXA.GR，德國，未建頁）| MOCVD 70-90% 市場份額；光子學訂單 2026E >+100% YoY（FY26 管理層指引）；Lumentum/Coherent/Nokia InP 擴產必備設備；GaN 800V 資料中心電源次催化（Citrini，2026-03）|
| Shuffle Box 主供 | [[300570.CN(t&s communications)\|T&S Communications]]（300570.SZ，中國）| CPO Shuffle Box 市場第一；500 芯版 $1,600；Corning 設計後轉包 T&S 生產 |
| OSAT（Nvidia Rubin-rack CPO）| [[3711_日月光投控（市）]] | Nvidia Rubin-rack CPO 核心 OSAT，異質整合封裝 |
| OSAT（Broadcom CPO，緊密合作）| 訊芯-KY（6451.TW，未建頁）| 與博通 CPO 供應鏈緊密合作（SemiAnalysis CPO Book Part 5）|
| CPO 組裝（Nvidia + 博通候選）| Fabrinet（SFN.US，未建頁）| 傳統 Nvidia 光模組模組商；積極建立 OE 封裝/測試能力；博通 CPO 系統組裝候選 |
| CPO 自動光纖耦合設備（第二供）| 科瑞技術（中國，未建頁）| 2026-01 小批量導入博通產線；良率約 60%（門檻 80%）；博通：降成本 + 供應鏈安全 |
 | CPO 耦合設備（矽光方向）| ASMPT（新加坡上市，未建頁）| 技術接近 ficonTEC，主聚焦矽光，尚未切入 CPO |
| 矽光子晶圓代工（光模組）| Tower Semiconductor（TSEM US，未建頁）| end-2026 矽光子月產能目標 **9,500 片/月**，主力客戶含 旭創科技 等光模組廠 |

CPO 純玩家：[[Ayar_Labs（未）]]（TeraPHY，UCIe 光 retimer chiplet）；以下未建頁：Nubis（2025/10 被 Ciena 收購，MZM、2D 光纖陣列）、Celestial AI（被 Marvell 收購，EAM、Photonic Fabric）、Lightmatter（Passage M1000 光中介層）、Xscape Photonics（ChromX 可程式雷射）、Ranovus（Odin OE）、Scintil（LEAF Light）。整合測試端（未建頁）：GlobalFoundries、Tower、ASE/SPIL、[[AMKR.US(amkor)]]、Fabrinet、Keysight、Teradyne。

## CPO 光測試流程（Insertion 1-4）

CPO 測試隨製程展開，分為四個插入測試階段（Insertion 1-4），由終端驗證擴展嵌入全製造流程。光測試設備需求隨此轉型大幅增加（CPO ATE 320 萬 USD + 探針台 320 萬 USD = 系統合計 > 640 萬 USD，遠高於傳統電測試 5-300 萬 USD）。

![[光測試期中產業報告_008.png]]
*圖（SRS，2026）：CPO Insertion 1-4 測試全流程——從 PIC 晶圓級到 ASIC+OE 系統封裝後 FT/SLT，測試嵌入製造每個關鍵節點。*

| 階段 | 製程位置 | 測試目標 | 主要設備廠 | 台廠切入 |
|------|---------|---------|----------|---------|
| **Insertion 1** | PIC 鍵合前，晶圓級 | 基礎光學探測，篩檢裸粒性能 | Teradyne ATE、ficonTEC 探針台、Keysight | 致茂（ATE，驗證中）、旺矽（探針台，驗證中）|
| **Insertion 2** | EIC+PIC 鍵合後、切割前 | 光電轉換效率 + 雙面光電同測 | Teradyne/Advantest ATE、ficonTEC 探針台 | 旺矽（雙面探針台，認證中）|
| **Insertion 3** | 晶圓切割後、系統封裝前，Die Level | OE + FAU 整合功能驗證 | ATE + 光學對準 + 探針台 + 光通量檢測 | 致茂（ATE + 光學對準）、旺矽（探針台）、汎銓（光通量檢測）、[[6187_萬潤（櫃）]]（光耦合設備）|
| **Insertion 4** | ASIC + OE 系統封裝後 FT/SLT | 整機光電相容性 + 熱穩定性驗證 | ATE + Handler（3,000W 功耗）| 致茂（FT/SLT，核心強項）|

### Hybrid Bonding 良率與成本壓力

![[光測試期中產業報告_007.png]]
*圖（SRS，2026）：COUPE 異質整合難度大幅提升——Hybrid bonding 初期良率僅 35%，推動光測試成為良率控管關鍵（報廢成本每顆 OE 額外增加約 32 美元，佔系統 BOM 約 50%）。*

> [!warning] 重要數字（SRS 研究，信心：中）
> - Hybrid bonding 初期良率：~35%（量產門檻估 >80%）
> - 35% 良率假設下，每顆光學引擎額外增加約 **32 美元成本**（良品分攤報廢）
> - 單一良率損失佔系統 BOM 約 **50%**
> - 2026 年 OE 需求：121.6 萬顆；2027 年：783.9 萬顆（年增 **6.4 倍**）
> - CPO 2030 年滲透率目標：**35%**

### Quantum x800 Q3450 BOM

| 元件 | 數量 | 總價（USD）| 佔比 |
|------|------|-----------|------|
| FAU | 72 | $2,880 | 4% |
| 1.6T 光引擎（OE）| 72 | $4,680 | 7% |
| Substrate Interposer | 24 | $22,320 | 33% |
| Switch Chip | 4 | $3,200 | 5% |
| ELS | 18 | $6,300 | 9% |
| MPO 連接器、跳線 | 144 | $5,760 | 9% |
| Shuffle Box | 1 | $3,000 | 4% |
| Others | — | $18,800 | 29% |
| **合計** | — | **$66,940** | 100% |

（光引擎 OE + FAU 合計僅佔 11%，系統成本由運算晶片與先進封裝主導）

SemiAnalysis AI Networking Model 估算（2026-01）：
- BOM 合計 ~$70,640；毛利率 ~60%；售價 $176,600；含 3 年服務 $204,856
- 每顆 1.6T OE 含 FAU（20 根光纖：8 Tx + 8 Rx + 4 ELS）；未來 3.2T OE 每顆 ~$1,000（含 FAU）
- 初批 OE 總成本 $35–40K（3.2T OE 版本）

## CPO 設備生態

CPO 光纖耦合是整條光模塊產線台數最多、精度要求最高的環節（台數比例：1 台共晶 + 3 台固晶 + **16–20 台耦合**），貼片、耦合、測試合計佔整線價值約 90%。

### 耦合精度決定供給格局

| 設備類別 | 耦合精度 | 技術難度 | 國產化狀況 |
|---------|---------|---------|----------|
| 普通光模塊耦合 | 3–5 µm | 基準 | 較高（普莱信、猎奇等，紅海競爭）|
| **CPO 耦合** | **< 0.3 µm** | **約 10×** | **極低，ficonTEC 實質壟斷** |

### 設備投資規模估算

2026 年光模塊新增設備投資約 200–300 億元（基於 800G 出貨 6,000 萬支 + 1.6T 出貨 2,000 萬支）。

**設備需求三重乘數**（彈性遠大於出貨量）：
1. 新增產能（量的增加）
2. 精度升級→台數增加（1.6T 耦合時間 5–6 min vs 800G 約 4 min，同等出貨需多 25–50% 台數）
3. 單台設備價值量提升（CPO 耦合機 ~$500 萬 USD）

> [!info] 追蹤催化劑
> **2027 Broadcom CPO 出貨量 3–5 萬支**：是市場判斷 CPO 設備需求能否規模化的關鍵驗證節點。科瑞技術良率能否突破 80% 是觀察國產替代進展的前哨指標。

## 技術演進時程

```mermaid
gantt
    title CPO 導入節奏（SemiAnalysis / 金正禾論壇綜合）
    dateFormat YYYY
    section Scale-out（橫向）
    Nvidia Quantum/Spectrum CPO 試水溫 :active, 2025, 2027
    出貨低於市場預期（June note 下修）  :2026, 2028
    section Scale-up（縱向，TAM 主場）
    銅互連為主（NVLink，NVL72/144）   :done, 2024, 2027
    NVL576 Optical Scale-Up（Rubin）  :milestone, 2026, 2026
    scale-up CPO 起步                 :2026, 2028
    NVL1152 CPO（Feynman）            :milestone, 2028, 2028
    真正放量（AWS/AMD/Feynman）       :2028, 2030
    section TSMC CPO 製程
    Test Vehicle PIC                  :done, 2025, 2026
    Pilot Pre-MP                      :2027, 2028
    量產 MP                           :milestone, 2028, 2028
    section Broadcom CPO 設備驗證
    科瑞技術導入博通產線（小批量）     :active, 2026, 2027
    CPO 出貨量驗證節點（3-5萬支）     :milestone, 2027, 2027
```

## NPO vs CPO 過渡期（2026–2028）

### 中國 NPO／UPO 路線：Omdia CIOE 2026

[[報告_Omdia_CIOE展會回顧_202609]]（2026-09，pp.10–15）轉述 OIF 於 2026-05-21 啟動 12.8Tb/s NPO Module 專案；中國 CAICT 於 7 月形成約 50 家組織的工作群，光迅與華工正源已展示 3.2／6.4T NPO。標準專案啟動、展會 demo 與客戶量產是不同階段，來源為機構轉述／中信心。

![[報告_Omdia_CIOE展會回顧_202609_p15.png]]
圖說：Omdia 第 15 頁拍攝的 102.4T NPO 交換器 demo，呈現鄰近 ASIC 的光引擎與光纖佈局；照片證明展示存在，不能證明下表預計交付節點已完成。

| 節點 | Omdia 轉述時程／規格 | 類型與信心 |
|---|---|---|
| 中國 ICP 的 NPO 樣品／系統 bring-up | 2026Q1：3.2T OE、4×25.6T 國產交換系統 | 轉述已完成里程碑，fact（來源轉述）／中 |
| 上述產品系列量產出貨 | 2026Q4（預估） | estimate／中低；未提供訂單或交付量 |
| UPO 初版與交換器 | 6.4T UPO 初版規格 2026Q4；102.4T UPO 交換器 2026Q4～2027Q1（規劃） | estimate／中低；展示不等於量產 |
| 下一代定義 | 2027Q3：448G 版本、12.8T UPO（規劃） | estimate／中低；並非已量產 lane 規格 |

> [!note] 時程的適用範圍
> 本表對應阿里雲、騰訊等中國 ICP 的產品系列；不能套用到 NVIDIA Rubin Ultra、北美 NPO 專案或 Lumentum 的 ELSFP 出貨年份。跨公司追蹤見 [[時程_2026-2027高速互連與分散式算力]]。

Omdia 第 14 頁轉述阿里雲：相較含 DSP 的系統，NPO／CPO 整體功耗分別降低約 31%／39%；800G LPO 另稱節省約 29%（約 6.5W），模組本身約降低 50%。可靠度提升 68.2%–78.8% 與 CPO 累計 100 萬個 400G 等效 port-hours 無 link flap，均缺少完整測試條件與失效分母；保留為特定客戶測試 claim／中低信心，不能換算成通用節能率或全生命週期故障率。

### 中國超節點先用 NPO：昇騰 960 與阿里雲 SNPO

中國晶片單卡較弱，靠把更多卡連成一個超節點補足，跨機櫃的光連接需求因此更早出現。華為在 2026 年 9 月推出採 NPO 的昇騰 960 超節點：單一 4,096 卡系統用約 5,500 個自研 7.2T 光引擎 Hi-ONE（內建光源），取代傳統做法需要的約 48,000 個 800G 模組，系統功耗減少逾 550kW。阿里雲的 SNPO 分兩種：矽光版用標準外部光源 ELSFP，VCSEL 版內建光源；3.2T 版規劃 1H27 量產。11 月 OAII 社群另發布 OPEN NPO 電連接器規格 V0.8（224G PAM4），目標是保留可插拔的維修性（[[報告_招商證券_2027通訊產業年度策略_20261228]]，廠商發表與規劃，節能數字未獨立驗證）。

**950 到 960 的互聯分工（匿名昇騰鏈專家，2027-01-01，estimate／信心低中；[[memo_Notion_AceCamp_超節點與互聯調研_70570622_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570622)）：**

- **950 SuperPoD**：標準 1,024 卡，櫃內刀片加銅線、櫃間全光 LPO，交換晶片多為 25.6T。SuperPoD 形態占 2026 年 950 出貨約三成多（含大量單櫃形態）；昇騰 2026 年總出貨估 95–96 萬卡（910 約 30 多萬），2027 年 960 約 20 萬卡。
- **960**：LPO 改 NPO、交換晶片升 51.2T（含雙 25.6T chiplet 方案），部分銅飛線改正交背板／PCB。晶片出 5cm 接 NPO socket 直接出光的方案要到 2027 年底才量產。
- **NPO 用量**：2H27 的 960 確定導入 NPO，但不是滿配。4,096 卡（64 櫃）首版約 3,600 個 7.2T NPO（交換刀片與 UB 櫃）；第二版在 GPU 側再加約 1,800 個，合計約 5,400–5,500 個。全光化的瓶頸是 NPO 散熱；阿里磐久 128 也在推 NPO。
- **Shuffle Box**：採大 Shuffle，一個計算 Tray 配一個，單通道 200G，單個約 500 多通道。

> [!warning] 資訊衝突（未裁定）：4,096 卡系統的 NPO 用量
> 上文引招商證券稱昇騰 960 單一 4,096 卡系統用約 5,500 個 7.2T Hi-ONE；本訪談稱首版實際約 3,600 個，5,500 對應 GPU 側也上 NPO 的進階版。

**950 的 1,024 節點機櫃配置**（另一位推測為昇騰整機廠的匿名人士，expert／信心低中）：機櫃內 80 顆 7.2T 交換網晶片，分在 4 個正交背板、每板 20 顆，背板間以銅纜互連；另配 4 個通信櫃，共 32 顆 51.2T。跨櫃光纖與光模組用量比 384 節點顯著少；擴到萬卡叢集時，Scale-out 用量至少是 1,024 節點的 10 倍以上（[[memo_Notion_AceCamp_國產伺服器_70570967_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570967)）。

![[報告_招商證券_2027通訊產業年度策略_20261228_p26_光互連市場分場景.png]]
*圖（CIC 預測，招商證券整理）：數據通訊光互連市場依場景拆分，單位十億美元。紅色的 scale-up（機櫃內與跨機櫃的加速器互連）由 2026 年 1 億美元升到 2027 年 41 億、2030 年 291 億，占比由 0.3% 升到 29.5%；同期 scale-out 年複合成長 19.4%。*

外部光源是另一個增量：Cignal AI 估 2027 年 NPO 與 CPO 用的 ELSFP 模組市場約 4.54 億美元、年增 285%（estimate）。這些市場預測都以 2027 年開始規模部署為前提，與本頁其他來源對 CPO 延後的看法要一起讀。

### 可拆連接器與 OCS 的商業驗證

![[報告_Omdia_CIOE展會回顧_202609_p31.png]]
圖說：Omdia 第 31 頁引用 Suna 的可拆光連接器與封裝示意；微米級重定位、可重複插拔、單體整合與晶圓級測試相容性，決定 NPO 的維修優勢能否轉為可量產能力。

- **被動件平台化**：第 30 頁長飛的 CopackAlign 包括 Polalign（PMF）與 EzAlign（SMF），以配對光纖的幾何／芯高一致性減少後端分選；屬供應商方案介紹，不代表特定平台 design win。
- **OCS 應用分層**：第 24–25 頁認為新應用的大規模部署偏本十年後期，且其訪查未找到明確標準化活動；應與已存在的 Google OCS 用例分開。價值還取決於軟體排程、交換架構與使用情境，融資、MOU 或矽光晶片 demo 不足以驗證商業收入。此為 Omdia thesis／中信心，不能解讀為整個 OCS 市場尚未商用。
- **採購訊號需去重**：第 8 頁提醒 LTA 不足以保證交付，重複下單可能把上游訂單轉成中游存貨；應同時追蹤客戶實際部署、可交付良品與庫存天數。完整投資框架見 [[分析_Omdia_CIOE2026_NPO部署與InP供給風險]]。

NPO（Near-Package Optics）是 2026–2027 年市場的主流過渡方案：

| 比較項目 | NPO | CPO |
|---------|-----|-----|
 | 可維護性 | 較好（靠近晶片但仍可換）| 差（晶圓廠封裝後不可換）|
| 功耗降低 | 中等 | CPO 可低至 14–15 W（vs NPO 降幅 30%+）|
| 量產節點 | 2026–2027 主流 | 2028 年市場爆發預期 |
| 2026 CPO 價格 | — | 比 NPO 高 1.5–2 倍 |

**NPO 市場規模預測（定錨，2026-07-22）**：

| 年份 | NPO 出貨量 |
|------|-----------|
| 2027E | **1,000 萬支** |
| 2028E | **2,000 萬支** |
| 2029E | **4,000 萬支** |

NPO 成長更確定性高於 CPO：出貨量年複合增速接近 100%，且良率/維護性壓力遠低於 CPO。

**需求指引不等於出貨：2027 年約 2,000 萬對 500 萬。** 專家把客戶喊出的需求與真正能交的量分開估，差距來自三件事：NPO 還在 Beta 測試、設計未定案；NPO 封裝產能不足；矽光晶圓不足（[[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]，訪談日 2026-11-26，estimate，信心低至中）。

| 客戶 | 2027 年需求指引（萬個） | 2027 年實際部署（萬個） |
|---|---|---|
| NVIDIA | 500（首批訂單） | 約 150 |
| Google | 約 400 | 120–150 |
| AWS | 約 400（規格為 6.4T，出貨量折成 3.2T 計） | 未個別估計 |
| Meta | 約 200 | 未個別估計 |
| Oracle | 約 150 | 未個別估計 |
| Microsoft | 100–150 | 未個別估計 |
| 字節、阿里、騰訊合計 | 150–200 | 未個別估計 |
| **全產業** | **約 2,000** | **約 500–600** |

- **NVIDIA 訂單**：500 萬個是首批，最早的指引是 1,000 萬個，總需求可能到 2,500 萬個，分多年交付，並非額外加在原本 500–700 萬個的預期上。NVIDIA 原本以 CPO 優先，因 CPO 擴產較難、供應商較少，未來兩年的重心轉向 NPO。
- **為何每張卡只配約 1.5 個**：Rubin Ultra 每卡頻寬 14.4T，除以 3.2T 理論上要 4.5 個；但一個光引擎超過 1,000 美元，配滿要約 4,500 美元，多數客戶不接受。2027 下半年 Rubin Ultra 最多出 100 萬顆，所以只需約 150 萬個。
- **供應商（2027 年實際出貨）**：[[300308.CN(innolight)]] 約 300 萬個、新易盛不到 100 萬個、[[COHR.US(coherent)]] 50–70 萬個；天孚可能只供 FAU 與 ELS，長期在 NVIDIA 的份額最多 15%。
- **2028 年**：專家估 1,500–2,000 萬個，追加訂單下可能到 2,500 萬個。中際旭創 12 月法說也稱至少兩家客戶調高 2027 下半年 NPO 需求（[[報告_PEquityResearch_中際旭創法說紀要_20261223]]，公司說法）。

**12 月底另一位專家：NPO 500–800 萬套，CPO 約 10 萬套。** 市場原本預期 2027 年 NPO 約 1,000 萬套，專家最新查證為 500–800 萬套，主要來自 NVIDIA 與 Google，2027 年 6 月前後量產。CPO 2026 年約 5,000 套，2027 年約 10 萬套，其中第一代 2 萬、第二代 8 萬，放量點在 7 月前後（[[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]]，訪談日 2026-12-27，estimate，信心低至中）。

- **兩者不完全重疊**：CPO 目前主打 115.2T，用 72 個 1.6T 光引擎，成本偏高；NPO 定位 3.2T 與 6.4T，PIC 與電晶片並排打線，不需要 3D 封裝。
- **更替時點**：專家估 NPO 生命週期至少三年（2027–2029 年），CPO 技術成熟後 2029 年起才大規模取代。中際旭創管理層則稱 NPO 不是只用一兩年的過渡產品。
- **CSP 仍觀望**：採用 CPO 須把前後端設備一起換掉，NPO 只換模組。多數業者要等第二代，成本預期至少低 30%。NVIDIA 目前以先試用、滿意再付款的方式推廣。
- **機櫃內外分工**：專家轉述的產業共識是未來 OCS 用在機櫃內、CPO 用在機櫃外，兩者並存。

**廣發月會更新（2026-08-14）**：另一組 channel check 將 2027／2028 全產業 NPO 需求估為 1,000 萬支以上／約 3,700 萬支，對應 OE 約 1,100 萬／4,000 萬顆；並預期 2027H2 Rubin Ultra、2028H2 Feynman 的 scale-up 先以 NPO 為主。客戶規格口徑為 NVIDIA 3.2T、AWS 6.4T，兩者自 2027 年底開始部署。

> [!warning] 資訊衝突：NPO 數量與客戶規格
> - [[報告_先進封裝技術發展方向_20260722]]（2026-07-22）：2028E NPO 2,000 萬支。
> - [[memo_廣發海外電子通信月度電話會議_20260814]]（2026-08-14）：2028E NPO 約 3,700 萬支、OE 約 4,000 萬顆；AWS 採 6.4T、NVIDIA 採 3.2T。
> - 既有產業訪談另稱 Google／AWS 有 3.2T 採購規畫。不同來源可能混用 NPO 模組、OE 顆數與專案世代，暫不合併成單一基準；
> - [[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]：2027 年實際出貨約 500–600 萬個，其中 NVIDIA 只有約 150 萬；[[報告_GF_CPO加速與個股影響_20260929]] 估 2027 年 650 萬顆 OE，其中 NVIDIA 600 萬。總量接近，但 NVIDIA 占比差很多；GF 以每顆 NVSwitch 配 4 個計算，專家以每張 GPU 配 1.5 個計算。AWS 2027 年需求，專家稱約 400 萬個，GF 則估用量為 0。
> - 追蹤時應分清「模組數、OE 數、lane 速率與客戶平台」。

> [!warning] CSP 對 CPO 態度不激進
> 主要 CSP（Google、AWS、Microsoft）對 CPO 採較保守態度，要求故障率極低後才大規模部署。2026-2027 年 CPO 主要需求來自 **NVIDIA NeoCloud 客戶**（非 Hyperscaler 自建），而非大型 CSP 主動推動。這解釋了 CPO 出貨量集中在小規模 NeoCloud 部署而非 Hyperscaler 大規模採購的現象。
>
> （來源：[[報告_先進封裝技術發展方向_20260722]]，定錨，2026-07-22）

**NVIDIA Spectrum X CPO 進展（2026Q2 調研）**：
- 計劃 2026 年 Q4 啟動量產流程，但仍面臨 DFAU 良率問題和外置光源燒毀端面問題
- Spectrum X 單台售價 ~10 萬 USD，較電交換機高 20–30%（差距 ≤50%）
 - Spectrum X：可插拔式 FAU，單個 OE 對應 36 芯；1 台需 16 個外置光源（每個對應兩個 3.2T 光通路），使用 400 mW 雷射器
- Quantum X：固定式 FAU，對應 18 芯；2025 計劃交付 2,000–3,000 台但至今未交付

**1.6T CPO 市場規模**（2026 年）：
- 全球 1.6T 光模塊出貨約 1,400–2,000 萬只
- 其中 CPO 滲透率從 10–15% 提升至 20%+，出貨量約 **300–400 萬只**

**Google CPO + OCS 組合採購計劃**（2026–2028）：

| 年份 | Google OCS 需求 | 備註 |
|------|---------------|------|
| 2026 | 2.5–3 萬台 | — |
| 2027 | 4–5 萬台 | — |
| 2028 | 8–10 萬台 | — |
| 合計 | **20 萬台**（3 年）| 2025-11 TPU v7 後德州 $400 億投資推動 |

專家 11 月把 Google 2027 年 OCS 需求由約 4 萬台上修到 5 萬台以上：TPU 出貨由 2026 年約 400 萬顆增到 850–1,000 萬顆，以每 200 顆配一台計算，再加上小規模試用 6D Torus 拓撲的數千台。需求主要來自 scale-up，scale-out 約為其三分之一到四分之一。NVIDIA 2027 年只買約 2,000 台原型；2028 年 Feynman 用 72 埠機型、每 36 張卡一台，總訂單 20 萬台，首年實際部署估 6–7 萬台（[[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]]，estimate，信心低至中）。供應商分工見 [[供應鏈_AI光互聯]]。

 Google CPO 態度：會採用但需等故障率極低後才大規模部署；每年給 Lumentum 光晶片 forecast 激進（每年翻倍）。

**3.2T NPO 訂單**：
- 谷歌計劃 2027 H2 採購 3.2T NPO，2027–2028 總需求 1,200 萬只
- AWS 配合 Trainium 4，2027 年 5 月起採購，2027–2028 總需求 1,000 萬只
- 3.2T NPO 光引擎單價 ~1,000 USD；配套 ELS 光源（每兩個光引擎一個）~430 USD

## 應用場景

- AI 叢集後端 scale-out 網路（Nvidia Quantum-X800 InfiniBand、Spectrum-X 乙太網）
- AI scale-up 縱向互連（取代/補足 NVLink 銅，擴大 world size）
- 客製 ASIC（hyperscaler）內部 scale-up fabric
- OCS 全光交換機（Google TPU Ironwood + 2026–2028 快速部署）

## 相關技術

- [[技術_800VDC供電架構]]（同屬 2026-06 多空重設的兩大題材）
- [[技術_HVLP銅箔]]（CPO/cableless 延後也影響 PCB 材料節奏）
- [[技術_ABF載板]]、[[技術_玻璃基板]]（先進封裝/基板同源材料鏈）

## 供應鏈

→ [[供應鏈_CPO]]

## 相關技術（補充）

- [[技術_InP磷化銦]]（CPO ELS/雷射光源的核心材料；InP vs SiPh 競合）
- [[技術_TFLN]]（TFLN 調製器在 1.6T CPO 中的角色）
- [[技術_FAU]]（CPO FAU/DFAU 規格與供需）
 - [[技術_光電芯片]]（CPO 光引擎中 PD/Driver/TIA 配置）
- [[技術_MPO]]（CPO 交換機中板 32 芯 MPO 連接）

## OCI 200G MSA（規則 #14 — 關係更新）

2026-03-11，**[[META.US(meta)]] + [[AVGO.US(broadcom)]] + [[AMD.US(amd)]]** 三方聯合發布 OCI（Optical Compute Interconnect）200G v1.0 MSA，以開放標準對抗 NVIDIA NVLink 封閉生態：

| 技術押注 | 規格 | 關鍵廠商 |
|---------|------|---------|
| ELSFP 外部雷射 | CW DFB，SMSR 30 dB，RIN −144 dB/Hz | [[LITE.US(lumentum)]]（主供候選）|
| MRR DWDM | 4λ 多路（需熱鎖定，[[技術_矽光子（SiPh）]]）| TSMC COUPE |
| 雙向單纖 | Group A 1308–1315 nm / Group B 1328–1335 nm | 省光纖路由 |
| NRZ×4λ | 212.5 Gbps（合計）| 低複雜度調變 |

速率梯：200G → 400G → 800G → 1.6T。詳見 [[技術_OCI]]。

## 1.6T 出貨節奏（規則 #14 — 生產節奏，W26 2026 更新）

| 指標 | 值 |
|------|----| 
| 2026 全球 1.6T 光模塊出貨 | **~850K 支**（+280% YoY）|
| GB300 NVL72 機櫃 2026 年出貨 | **~55K 台**（+129% YoY）|

**光引擎廠端的出貨與價格**（[[memo_Notion_AceCamp_光引擎廠商調研_70571019_20270101]]，2027-01-01，匿名中國光引擎廠人士，estimate／信心低；[AceCamp](https://www.acecamptech.com/article/detail/70571019)）：

- 4Q26 出貨 1.6T 光引擎近 100 萬只，約占該廠合格交貨 60%（其餘為 800G）。單一廠單季量高於上表的 2026 年全球 1.6T 光模組估計，兩者口徑（光引擎 vs 模組）與時點不同，不能直接比較。
- 2026 年 CPO 相關收入十多億元人民幣，以 ELSFP 為主（另含 MPO、模組子件、雷射配套）；CPO 純光引擎出貨仍小。
- 可插拔光引擎單價：800G 約 US$200–300 多、1.6T 約 US$700–800。

## InP 基板供應鏈更新（規則 #14 — 供應鏈）

| 方向 | 狀態 |
|------|------|
| 中國 2026 首批 InP 基板出口 | 恢復 InP 基板受管控後的首批出口 |
| [[COHR.US(coherent)]] 德州 InP 廠 | 6 吋 InP 廠快速擴產，NVIDIA $20 億入股鎖定產能 |
| 台灣（聯亞光電等 InP 磊晶）| 布局 TSMC COUPE 上游，與 [[4971_IET-KY（櫃）]] 並列 |

## 市場規模更新（Daiwa，2026-07-03）

大和在「光通 AIDC 互連大報告」中提出：

| 指標 | 預測 |
|------|------|
| 2027–2028 全球 CPO switch 需求 | **$12–24B** |
| 對應高功率 CW 雷射需求 | $432–864M |
| 對應 FAU（光纖陣列單元）需求 | $720–1,440M |

**大和觀點**：CPO 製造良率（良率問題是阻礙量產的最大挑戰）與**昂貴的維護成本**仍是主因推遲採用。短期 1–2 年，**NPO（Near-Package Optics）**仍是商用上可行的首選方案——NPO 供應鏈已成熟，CPO 等到 2027–2028E 才開始放量。

### TrendForce 預測（CPO 在光模組滲透率，2026-03）

![[20260522_矽光子發展趨勢：技術演進與機會_005.png]]
*圖（TrendForce，2026-03，來源：知識力科技簡報）：CPO 在 800G+1.6T+3.2T 光模組出貨中的滲透率；真正放量在 2028–2030，與 Rubin Ultra/Feynman 世代吻合。*

| 年份 | CPO 滲透率 |
|------|-----------|
| 2025 | 0.05% |
| 2026F | 0.55% |
| 2027F | 2.21% |
| 2028F | 7.23% |
| 2029F | 22.07% |
| 2030F | 35.74% |

### LightCounting 預測（CPO/LPO 滲透率）

![[CPO 250815 Latitude silicon photonics supply chain_025.png]]
*圖（LightCounting，來源 Latitude，2025-08）：2026–2030 800G、1.6T、3.2T LPO/CPO 端口數量（紅）vs TRX 和 AOC（藍），預測 CPO/LPO 在 2029–2030 年開始大幅擴大佔比。*

## GS AI 光互連 TAM 升級（Goldman Sachs，2026-04-17）

Goldman Sachs「The next mega trend in AI infrastructure」深入分析 GB300→Rubin Ultra NVL576 的機架美元含量升級與整體 TAM 空間（9× TAM unlock to US$154B）。

### 機架美元含量（Dollar Content，Scale-up + Scale-out 合計）

| 機型 | 出貨期 | Scale-up | Scale-out | 網路成本/架（USD） |
|------|-------|---------|---------|----------------|
| GB300 NVL72 | 2H25-2026 | 銅纜 | 光模塊 1.6T | **$315K** |
| Vera Rubin NVL72 | 2H26-2027 | 銅纜 | 光模塊 1.6T | $489K |
| Vera Rubin NVL72（25% CPO） | 2H26-2027 | 銅纜 | CPO TOR + 光模塊 | $504K |
| Rubin Ultra NVL144（29% CPO） | 2H27-2028 | PCB 中板 | CPO TOR + 光模塊 | $1,113K |
| **Rubin Ultra NVL576**（29% CPO） | 2H27-2028 | 銅纜 + CPO | CPO TOR + 光模塊 | **$1,169K/架**（8架合計 ~$9.4M） |

> NVL576 = 8-rack computing unit；每個 computing unit 合計 ~$9.4M，較 GB300 $315K/架升 **29×**。GS 預估：48K GB300 racks → TAM **$15B**；16.5K Rubin Ultra computing units（132K racks）→ TAM **$154B**（Scale-up 佔 69%，CPO 佔 59%）。

### CPO TAM 逐年預測（高端 Spec B；含 Scale-up + Scale-out CPO 合計）

| 年度 | CPO TAM | 其中 Optical Engine & FAU | ELS | Fiber + Shufflebox |
|------|---------|--------------------------|-----|-------------------|
| 2026E | **$1.0B** | $0.9B | $0.1B | ~$0.05B |
| 2027E | **$24.8B** | $16.3B | $2.8B | $5.8B |
| 2028E | **$70.9B** | $43.9B | $8.0B | $19.1B |

> 低端情境（Spec A）差異顯著：2026 $0、2027 $3.6B、2028 $12.1B，差異主因 CPO scale-out 滲透率假設（Spec B 25-29% vs Spec A 0-27%）。

### CPO Switch BoM（Nvidia Quantum-X Photonics，GS 估算）

| BoM 合計（USD） | 售價（USD） | 毛利率 |
|---------------|------------|-------|
| $75,803 | $130,000 | ~42% |

> [!warning] GlassBridge 風險（Corning，2026-06-24）
> Corning 於首爾 AI 資料中心光學互連技術研討會正式發表 **GlassBridge**——一種 fiber-to-PIC 連接器平台，可將光纖直接耦合到 PIC（繞過傳統 FAU）。
> - **FAU 廠商顛覆風險**：晶圓級被動對準替代方案，支援更高光纖密度，TFC / FOCI / Senko 面臨潛在競爭
> - **短期 AI 轉收器影響**：未來 1–2 年影響有限；GlassBridge 可同時用於 CPO 和 NPO，NPO 應用可能抵消 CPO 風險
> - **商業落地時程**：不確定；已納入 Corning 光子 $10B 業務目標規劃（Analyst Day 2025-09）
>
> 來源：[[AI optical GlassBridge Fiber-to-PIC implications 260629 MS]]（Morgan Stanley，2026-06-28）

### MS bus tour：MRVL / ALAB 光互連更新（2026-06-15）

- **MRVL**：全棧光互連佈局（DCI / scale-out / scale-up / optics / SerDes / custom silicon）；**scale-up optics 目標 #1 merchant**；非 AVGO 替代需求撐盤；scale-up switch 仍為競爭局面但光學優先
- **ALAB**：**NPO 首批部署 2027**；CPO scale-up **2028+**（最少一個客戶可能更早）；aiXscale 收購預計 2027 年貢獻 qualifying revenue；銅互連機架內仍維持多年相關性

來源：[[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]（Morgan Stanley，2026-06-15）

## NVIDIA CPO 產品路線圖（Daiwa，2026-07）

| 型號 | Quantum-3 450 CPO | Spectrum-6 810 CPO | Spectrum-6 800 CPO |
|------|-------------------|---------------------|---------------------|
| 上市時間 | 2H25 | 2H26 | 2H26 |
| 網路協議 | InfiniBand | Ethernet | Ethernet |
| 交換 ASIC | Quantum-3 | Spectrum-6 | Spectrum-6 |
| 吞吐量 / 封裝 | 28.8 Tbps | 102.4 Tbps | 102.4 Tbps |
| ASIC 數量 | 4 | 1 | 4 |
| 總頻寬 | **115.2 Tbps** | 102.4 Tbps | **409.6 Tbps** |
| SerDes 速率 | 200 Gb/s | 200 Gb/s | 200 Gb/s |
| MPO 端口數 | 144 | 128 | 512 |
| 每 OE 頻寬 | 1.6T | 3.2T | 3.2T |
| OE 數量 | 72 | 32 | 32 |
| CW 雷射數量 | 144 | 128 | 512 |
| FAU 數量 | 72 | 32 | 32 |
| CPO 交換器 ASP（USD）| $120,000 | $120,000 | **$500,000** |

資料來源：SemiAnalysis / Daiwa Research

## 2026-10-20～21 官方發表：光引擎產能、共同規格與機櫃級展示

- **光引擎產能（NVIDIA，fact／高）**：NVIDIA 2026-10-21 供應鏈擴產新聞稿點名矽品（[[3711_日月光投控（市）]]）在台擴大 CPO 光引擎製造，2027 年中產能 15 倍、2028 年底前再翻倍。NVIDIA 首度以官方文件把光引擎封裝與載板、CoWoS、測試並列為產能瓶頸環節。
- **共同規格（APC，fact）**：Advanced Photonics Coalition 2026-10-20 發布 CPO 系統級架構概覽、CPO 建議實務、CPO 用矽光子建議測試實務、矽光子製造規格與 4 芯多芯光纖 FAU 規格（[[技術_FAU]]），並著手機櫃級 OCS 需求。本頁既有 OCI MSA、ELS 等規格之外，多一套針對製造與測試的產業規範。
- **機櫃級展示（緯穎，fact）**：[[6669_緯穎（市）]] 與 Ayar Labs、[[3443_創意電子（市）]] 在 OCP 2026 展示機櫃級 CPO 實機鏈路，熱與波長漂移下訊號穩定。
- 供應鏈整理見 [[供應鏈_CPO]]；來源：[[research_產業合作技術發表_2026-10-22]]。

## 近期營運與研究更新

### 2026-11-10 GIS-KY 法說：跨入 ELSFP 高功率雷射封測

- [[6456_GIS-KY（市）]] 雷射封裝聚焦 300mW、400mW 以上高功率雷射（InP），主要用於 ELSFP 等 200G 以上高階應用，主力為 CW Laser CoC、未來 VCSEL；100mW 升至 300／400mW 封裝流程相近，但測試項目與設備需大幅更新。2Q26 起建線，11–12 月小量，2Q27 量產（1–2 家客戶），2Q27 季底至 3Q27 初產能全開；雷射封裝資本支出約 40–50 億元（公司說法，[[報告_中信_GIS-KY6456_20261110]]）。
- 被動元件端先做 Fiber holder、V 型槽、透鏡陣列、超透鏡，不做整套 FAU 模組；與聯亞所述 CSP 要求 CW 功率 250–300mW 的方向一致（不同來源口徑）。

### 2026-10-29 3Q26 法說：CPO 量產節點與測試設備放大

- 日月光：CPO 4Q26 正式量產，2027 年 CPO 營收 >US$5 億（計入 LEAP；MS 自估 >US$6 億），公司認為 CPO 與 NPO 將並存（[[報告_MorganStanley_日月光投控3711_20261029]]、[[活動_日月光投控3711_國泰CallMemo_20261029]]）。
- 致茂：CPO 客戶 2026 年底完成 pilot，已取得 1Q27 Spectrum 量產 PO；Insertion 3 量產測試機需求為 pilot 4–5 倍，另一客戶 9M27 pilot、4Q27 量產（[[報告_Citi_致茂2360_20261029]]、[[報告_MorganStanley_致茂2360_20261029]]）。
- 聯亞：一般資料中心 CPO 短期量產機率不高，2H27 NPO 為過渡且多用外部光源；CSP 要求 CW 功率 250–300mW（[[活動_聯亞3081_永豐法說_20261028]]）。
- 國泰講座：量產以 2.5D CPO 為主（台積電、NVIDIA、Broadcom），陸廠多採 NPO／OBO，3D CPO 為下世代；量產挑戰為光纖連接、維護測試、熱管理與互通性（[[memo_國泰證期_先進封裝HBM矽光子技術解析講座_20261029]]）。
- 康和論壇（2026-11-19）：AI DC 分四種網路（Scale-across／Scale-out／Scale-up／Scale-in），光電轉換介面由 Pluggable → LPO → XPO → NPO → CPO 往晶片端移動；Scale-out 路線已明確，Scale-up 仍在技術討論，NPO 被視為過渡但期間長，CPO 與既有架構長期並存。光引擎＝PIC＋EIC＋耦合封裝，台積電 COUPE 以 SoIC（F2F）接合 PIC／EIC、Intel OCI 採 Edge Coupling＋WDM；Grating Coupling 公差容忍度大但頻寬受限，Edge Coupling 可分波多工但對位要求高。另一路線為「慢而寬」：Microsoft MOSAIC、Avicena MicroLED（0.1pJ/bit）＋多模光纖。FAU 耦合為量產門檻，Teramount（Molex 併購）被動對位、Corning 玻璃橋、合聖 metalens 為解法；Marvell 以 US$115bn 併購 Lumentum 顯示產業由元件分工走向系統整合（[[memo_康和論壇_AI光互連新賽局_20261119]]，講者觀點／中）。

## 2026-11-22 開源證券通訊週報：CPO 供應鏈加速構建、無源光器件需求

- NVIDIA FY27 3Q 營收 US$115.8bn（年增 103%），FY28 營收成長指引由 70% 上調至 75%；NVIDIA 透過投資與合作支援缺乏擴產規模與資金的光元件夥伴，圍繞 CPO 建立新供應鏈。來源 [[報告_開源證券_通訊週報AI巨頭財報與CPO_20261122]]。
- CPO 交換機內部大量光訊號傳輸，衍生內部光纖布線需求，帶動連接器、MPO 光纖跳線等無源光器件；TrendForce 預估 CPO/NPO 市場由 2025 年約 US$100mn 升至 2030 年 US$39bn 以上。
- 國金同週觀察：OCP 峰會聚焦 XPO、NPO、CPO，光互聯標準化加速；9 月中國光模組出口金額年增 131.35%、1–9 月累計年增 56.62%（[[報告_國金證券_通訊週報算力管制與AnthropicIPO_20261122]]）。

## 2026-11-30 Nomura：2027–28 光互連出貨與 InP 供需

- 出貨預估（estimate）：800G 光模組 FY27F／28F 9,100 萬／1.12 億支、1.6T 6,050 萬／1.045 億支，2.4T 300 萬／800 萬、3.2T FY28F 200 萬；NPO 光引擎 500 萬／2,000 萬、CPO 光引擎 220 萬／2,020 萬。
- 路線：NVIDIA Rubin／Rubin Ultra scale-up 仍以 DAC 為主，2027 年可能以 NPO 作過渡，CPO 大規模商用約在 Feynman；SiPh＋CW 雷射在 scale-out／scale-up 取代 EML，VCSEL／MicroLED「慢而寬」方案切入 NPO／CPO；Google TPU 8i Boardfly 拓樸帶動 OCS 需求。
- 供需：800G+／NPO／CPO 光晶片出貨由 2026F 4.8 億顆增至 2028F 15.42 億顆，供給缺口由 17% 收斂至 7%；資料中心 InP 基板供給 2026F 85.6 萬片增至 2028F 249 萬片（CAGR 70%）。InP 基板與光纖兩年內有供過於求風險；中國掌握逾 70% 銦、80% 磷，若 FCC 限制中國光通訊業者，可能以 InP 出口許可反制。見 [[技術_InP磷化銦]]。
- 來源：[[報告_Nomura_中國AI產業展望2027_20261130]]（Nomura，2026-11-30；estimate／中）。

## 2026-12-21 國票投顧：NVIDIA CPO 若放緩，先由可插拔與 NPO 接手

- 國票認為 NVIDIA 執行長更換可能延緩其 CPO 進程，短期對光通股偏空；可插拔光模組會先逐代走向 NPO，2028 年後 2–3 年內能否過渡到 CPO 尚待觀察。2027–2028 年 CPO 滲透率估 10–15%（estimate／中低）。
- **受影響程度取決於客戶分散度：** 磊晶廠 [[3081_LandMark光電（櫃）]] 供應多家 ASIC 客戶，封裝形式不影響出貨；FAU／MPO 廠 [[3363_上詮（櫃）]]、波若威目前已知 CPO 客戶只有 NVIDIA，影響較大；[[3008_大立光（市）]] 另有一家 EC 客戶，2028 年才出貨。
- 前提檢查見 [[NVDA.US(nvidia)]] 2026-12-21 小節的 warning。

來源：[[報告_國票_2027年電子展望_20261221]]。

## 來源

- [[memo_Notion_AceCamp_超節點與互聯調研_70570622_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_國產伺服器_70570967_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_光模組調研_70570931_20270101]]（2027-01-01）
- [[memo_Notion_AceCamp_光引擎廠商調研_70571019_20270101]]（2027-01-01）
- [[報告_招商證券_2027通訊產業年度策略_20261228]]（2026-12-28）
- [[報告_PEquityResearch_CPO與NPO放量及DFAU專家訪談_20261230]]（2026-12-30）
- [[memo_閱讀筆記_Stifel_2027年半導體與光通訊趨勢_20261220]]（2026-12-20）
- [[memo_閱讀筆記_開源證券_Shuffle與NPO被動元件_20261217]]（2026-12-17）
- [[報告_PEquityResearch_中際旭創法說紀要_20261223]] — 中際旭創法說，2026-12-23（AI 中譯英紀要；NPO／CPO 相關產品 2H27 量產出貨、NPO 需求上修）。
- [[報告_PEquityResearch_光互連NPO與OCS專家訪談_20261211]] — 匿名專家訪談，2026-12-11 發布、訪談日 2026-11-26（NPO 需求與實際出貨、光源選擇、OCS 需求；信心低至中）。
- [[報告_Nomura_中國AI產業展望2027_20261130]] — Nomura，2026-11-30；800G／1.6T／NPO／CPO 出貨、光晶片與 InP 供需、PCB／CCL 規格、中國 CSP 資本支出。
- [[報告_GF_CPO加速與個股影響_20260929]] — GF Securities (HK)，2026-09-29（NVIDIA CPO 交換器 4Q26–2027 出貨、NVL576／Feynman 的 CPO 與 NPO 配置、scale-up NPO OE 下修至 6.5M／42M、LITE／貿聯／Semtech／大立光的個股影響）。
- [[活動_高明鐵4573_技術論壇Memo_20261021]] — 高明鐵技術論壇 memo，2026-10-21（GC 主流判斷、精度世代、Insertion 1–4 地點與 RCP 瓶頸）。
- [[報告_開源證券_通訊週報AI巨頭財報與CPO_20261122]]（開源證券，2026-11-22；CPO 供應鏈與無源光器件）
- [[memo_康和論壇_AI光互連新賽局_20261119]] — 康和投顧論壇 call memo，2026-11-19；四層網路、光引擎介面演進、FAU 耦合與慢而寬路線。
- [[報告_元大_光通訊產業_20260921]] — 元大投顧，2026-09-21（SemiAnalysis NPO／CPO 3.2T 等效 OE 預估、插拔／NPO／CPO 比較、ELSFP）。
- [[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]] — 匿名專家訪談，日期不詳（2026-10-30 收錄；Quantum／Spectrum 配置、ELS 結構與成本、ELSFP 份額、無源器件放量節點；低至中低信心）。
- [[research_產業合作技術發表_2026-10-22]] — NVIDIA／APC／緯穎官方發表彙整，2026-10-20～21；矽品光引擎 15 倍、APC CPO 規格、機櫃級 CPO 展示。
- [[報告_Omdia_CIOE展會回顧_202609]] — Omdia／Mingyang Lyu，2026-09（僅揭露月份；pp.8、10–15、24–25、30–31）。
- [[報告_Broadcom_Bailly_51.2T_CPO_20240314]] — Broadcom 公司公告，2024-03-14（Bailly 51.2T CPO：8×6.4T 光引擎、70% 光互連功耗節省、RLM 可維修設計）
- [[web_NVIDIA_CPO_industry_collaboration_20250826]] — NVIDIA Technical Blog，2025-08-26

- [[web_SEMICON_Taiwan_2026_矽光子國際論壇_20260831]] — Simple Tech Trend，2026-08-31
- [[261018_ms_OCP-takeaways]] — Morgan Stanley 硬體團隊，2026-10-18（OCP 2026：NPO／CPX／CPC、micro VCSEL、HVDC）
- [[261018_ms_OCP-wrap-up]] — Morgan Stanley 半導體團隊，2026-10-18（IPO／ICA、CPO 測試流程）
- [[261016_daiwa_ardentec]] — Daiwa，2026-10-16（欣銓子公司 CPO 測試放量）
- [[memo_國泰_AI投資熱台股震盪_20261027]] — 國泰證期晨報（產業段落），2026-10-27

## 本次 ingest 更新（2026-08-14）

- [[6223_旺矽（櫃）]] 的 CPO Insertion 2／3 認證、工程機與量產窗口，補充了光引擎封裝後測試設備的落地節奏；來源為 Citi、Goldman Sachs 與 BofA，仍屬公司展望／券商 estimate。
- 旺矽的 microbump probe-card 測試案預計 4Q26 可能進入生產，顯示 2nm AI ASIC 的測試複雜度會把 CPO 以外的探針卡內容值一併推高。

- [[memo_OCPAPAC_CPO_NPO_XPO專家會議_20260820]]（OCP APAC panel，2026-08-20；CPO／NPO／XPO 分化、409.6T 密度轉折、EIC/PIC、熱循環與標準化）
- [[260521_2360致茂_aletheia_ATE]]（Aletheia Capital，2026-05-21）：預估致茂於 2026-06 開始 CPO Insertion 3 OE tester pilot-run、2026Q3 末前後交付 Insertion 4 optical tester；屬券商 estimate，實際量產節奏仍待客戶驗證。

- [[報告_MS_AI供應鏈_20260810]]（Morgan Stanley，2026-08-10；Kyber 延後、Oberon NVL72 與跨機櫃 CPO 方向）
- [[報告_中信_奇鋐_20260813]]（中信投顧，2026-08-13；奇鋐 CPO 散熱產品時程與液冷升級）
- [[報告_先進封裝技術發展方向_20260722]]（定錨，2026-07-22；NPO市場 2027 1,000萬→2028 2,000萬→2029 4,000萬支；CSP對CPO不激進/NeoCloud主導；COUPE量産2026H2確認）
- [[報告_金正禾論壇_InP晶圓代工CPO_20260130]] — 金正禾論壇（產業專家 Terry），2026-01-30
- [[報告_金正禾論壇_CPO光電共封裝_20260325]] — 金正禾論壇，2026-03-25
- [[報告_Semianalysis_CPO_20260102]]（CPO Book，2026-01-02）
- [[報告_Semianalysis_CPOand800VDC_20260609]]（CPO/800VDC 重設預期，2026-06-09）
- [[報告_SemiAnalysis_NPO光互連接棒_20260713]]（SemiAnalysis，2026-07-13；NPO／Pluggable CPO 與 CPO 的架構、良率和供應彈性取捨）
- [[報告_SemiAnalysis_RubinUltraNVL576_20260810]]（SemiAnalysis，2026-08-10；NVL576／Oberon rack、NPO／CPO switch tray 與 PCB／背板變化）
- [[活動_Lumentum_IR問答_20260916]]（來源未明載會議日期；2026-09-16 收錄，CPO／NPO 光源功率、ELSFP 份額與 CY27H2 出貨展望）
 - [[memo_光模块及CPO设备学习总结_acecamptech_20260416]]（設備生態、ficonTEC 壟斷格局、科瑞技術驗證進度、設備需求三重乘數）
 - [[memo_光通信大厂调研_TFLN_CPO_OCS_acecamptech_20260417]]（TFLN CPO 出貨量、OCS Google 需求 20 萬台、NPO vs CPO 過渡）
 - [[memo_光通信大厂调研_CPO出货量_FAU_MPC方案_acecamptech_20260529]]（Spectrum X/Quantum X 進展、DFAU 良率問題、CPO 取代電交換機速度）
 - [[memo_OCS_ASIC設計_光通信_LPU_AOC_acecamptech_20260517]]（OCS 格局、MEMS 晶片成本、Google 3.2T NPO 計劃）
 - [[memo_1.6T_800G光模块出货更新_NPO_CPO_acecamptech_20260507]]（3.2T NPO 訂單、各 CSP 採購計劃）
- [[research_simpletechtrend_CPO矽光子ECTC2026_20260629]]（OCI 200G MSA；1.6T 850K +280%；GB300 55K +129%；InP 供應鏈更新，2026-06-29）
- [[報告_Semianalysis_CPO_Book_PaywallCapture_20260103_original]]（SemiAnalysis CPO Book Part 5 — Nvidia Q3450 供應鏈地圖：ELS/FAU/Shuffle Box/MPO 廠商全圖；TFC/Senko/FOCI FAU 分工；Lumentum 初批獨供→Coherent 2H26 入局，2026-01-03）
- [[Optical 260703 Daiwa AIDC interconnect OT NPO CPO OCS]]（Daiwa，2026-07-03；CPO 2027–28 市場 $12–24B；NPO 首選；NVIDIA CPO 路線圖）
- [[CPO 250815 Latitude silicon photonics supply chain]]（Latitude Design Systems，2025-08-15；CPO/SiPh 供應鏈；LightCounting 滲透率預測）
- [[Optical Networking 260417 GS AI scale out scale up]]（Goldman Sachs，2026-04-17；GB300 $315K/rack → Rubin Ultra $9.4M/computing unit；TAM $15B → $154B；CPO TAM 高端 2026 $1B/2027 $24.8B/2028 $70.9B；Quantum-X BoM $75,803；scale-up 佔 69%）
- [[AI optical GlassBridge Fiber-to-PIC implications 260629 MS]]（Morgan Stanley，2026-06-28；GlassBridge fiber-to-PIC 發表；FAU 廠商顛覆風險；1-2 年影響有限）
- [[Optical Networking 260312 Citrini AI connectivity optics]]（Citrini Research，2026-03-12；HIMX NIL 微光學 FAU 光學塊、FOCI 組裝、AIXTRON MOCVD +100%；CPO photonics 供應鏈深度）
- [[Semiconductors 260615 MS public company bus tour ALAB MRVL INTC]]（Morgan Stanley，2026-06-15；MRVL scale-up optics #1 merchant；ALAB NPO 2027/CPO 2028+）
- [[Silicon Photonics 260528 TrendForce forum OCI CPO OCS memo]]（TrendForce 論壇，2026-05-28；CPO 2028 Rubin 強制導入；台積電 CPO 產能 2028 需擴 20 倍）
- [[20260522_矽光子發展趨勢：技術演進與機會]]（知識力科技 張勤煜，2026-05-22；TrendForce Mar 2026 CPO 滲透率逐年數字；MRM 3D-CPO 相容性分析）
- [[20260522 奈米光學的新時代-分子尼奧]]（分子尼奧，2026-05-22；NIL 奈米壓印微影用於 InP DFB/EML 雷射光柵量產 1500+ 片；CPO 模組 PCSEL+Metasurface 異質整合；$20-30B 光轉收器市場）
- [[memo_廣發海外電子通信月度電話會議_20260814]]（廣發海外電子通信，2026-08-14；Rubin Ultra／Feynman NPO 路線、2027–2028 NPO／OE 數量與 3.2T／6.4T 客戶規格）

## 2026-12-08 群益講座：3.2T 調變器路徑、ELS 需求與 CPO 可靠度

- 每通道速率 2023–2026 年提高 4 倍（100G→400G）；2026 年以 212.5 GBaud PAM4 達 400G。Silith 純矽 MZM 頻寬 >100 GHz、TDECQ <1.5 dB，OSFP 模組內實測 425 Gb/s、TDECQ 1.6 dB、消光比 4.1 dB，1.6T DR4 發射端晶片送樣中；Coherent×Tower 420 Gb/s、OpenLight×Tower 消光比 >3.5 dB、驅動電壓 0.6 Vpp。
- 平台比較：SiPh 整合密度、成本、良率與供應鏈最強；TFLN 線性度與功耗最佳但量產仍在發展；InP 調變效率最好且可單晶整合雷射。超過 400G 後材料將異質整合混用。
- ELS 需求（Innolume）：光纖內每波長 20–26 dBm，需 300–400 mW 雷射晶片；雷射 die 50°C 搭配 45°C 冷卻液液冷 ELSFP；2030 年 ELS 每年需 6,000 萬–1.2 億顆 CW 雷射，交期 9–12 個月；409.6T 交換器約 512 顆 UHP 雷射、耗電約 1 kW。6 吋 InP 晶圓單價約 US$5,000，為 GaAs 的 25 倍，2025 年以來漲 250%。
- CPO 可靠度（Meta OCP 2026 數據）：83–85% 鏈路中斷來自 ELS 模組驅動電路 SMT 元件，CPO 年中斷率 0.2% vs. retimed 可插拔 1.22%，排除 SMT 失效後僅 0.04%。CPO 能耗目前 3–5 pJ/bit，下一階段 0.5–1 pJ/bit，長期目標 <0.2 pJ/bit。
- 歐洲 6 吋 InP pilot fab（TNO／PITC，EUR220mn）年產 10,000 片、2028–2030 量產；TNO 雷射轉移 2 秒放 10,000 顆 die、良率 >99.93%，放置精度 2Q26 350 nm（目標 50 nm）。
- 來源：[[報告_群益講座_3.2T光電晶片測試與量產_20261208]]

## 相關頁面

- [[供應鏈_中國AI超節點]]
- [[技術_UALink與Scale-up互聯]]
- [[300570.CN(t&s communications)]]
- [[分析_2026-10-19_OCP後AI硬體與PCB設備券商更新]]
- [[分析_Credo_ZeroFlap毛利結構與1.6T節奏_20261005]]
- [[300308.CN(innolight)]]
- [[603005.CN(crystal_optech)]]
- [[分析_20260820專家會議受訪公司辨識]]
- [[分析_20260829-30專家紀要受訪公司辨識與追蹤]]
- [[分析_2026Q3_AI硬體需求與供應限制_20260903]]
- [[分析_2026Q3先進封裝與光互連供給瓶頸]]
- [[HIMX.US(himax)]]
- [[分析_Himax車用顯示_CPO微光學與AI眼鏡_20260916]]
- [[分析_FMS2026_CXL記憶體池與光互連受惠邏輯]]
- [[分析_半導體AI供應鏈與NPO轉折_20260824]]
- [[技術_COC光模組封裝]]
- [[3019_亞光（市）]]
- [[分析_CPO_NPO_XPO與409.6T光互連轉折]]
- [[分析_Lumentum_CPO_NPO_OCS與雷射產能_20260820]]
- [[分析_光通_CPO與ELS-COS_20260901]]
- [[分析_大量與聯鈞_2Q26法說_20260818]]
- [[6526_達發（市）]]
- [[TER.US(teradyne)]]
- [[分析_MS_AI供應鏈_HBM降規與Kyber延遲_20260810]]
- [[分析_VeraRubin規格下修_NVLink與HBM4頻寬的產業影響_20261031]]
- [[7917_源傑科技（興）]]
- [[分析_日月光深度報告]]
- [[分子尼奧（私）]]
- [[供應鏈_AI伺服器散熱]]
- [[供應鏈_光測試設備]]
- HIMX.US(himax)
- [[供應鏈_AI光互聯]]
- [[分析_20260908-18專家紀要受訪公司辨識與技術觀察]]

- [[供應鏈_半導體測試設備]]
- [[技術_CoWoS與先進封裝]]
- [[APH.US(amphenol)]]
- [[CIEN.US(ciena)]]
- [[KYOCERA（未）]]
- [[Mitsubishi Electric（未）]]
- [[Nokia Bell Labs（未）]]
- [[Qnity Electronics（未）]]
- [[技術_光互連]]
- [[技術_光模塊]]
- [[技術_混合鍵合]]
- [[技術_聚合物波導]]
- [[3017_奇鋐（市）]]

### 本次 ingest 更新（DIGITIMES，2026-08-21）

- DIGITIMES 將 CPO 發展課題拆成製造、布建與未來擴大三層：第一階段量產瓶頸偏向封裝、陣列測試與產能；中長期則轉向系統級熱串擾、材料導熱與標準化。
- 交換器端已出現 51.2T CPO、3.2T 光引擎與 200G/lane 的路線，Leaf-to-Spine 以 800G 為主流、1.6T 開始導入；具體平台採用仍屬產業研究整理，非公司訂單事實。
- MicroLED／MOSAIC 被列為雷射式光互連以外的長期路線，DIGITIMES 引述 800G 完整光鏈路約 3.9–6.6 pJ/bit 的論文口徑；該數字需與傳統光模組的系統邊界一致後再比較。

來源：[[CPO時代來臨，AI_高速互連中長期技術演進與挑戰_DIGITIMES]]（DIGITIMES，2026-08-21）。
- [[6205_詮欣（市）]]

## 2026-08 測試與設備更新

- [[260818_ubs_allring]] 與 [[260820_MS_MPI 旺矽(6223)]] 顯示 CPO 仍會拉動光學耦合、測試與高 pin density 相關設備；但專案導入速度與客戶採用仍是主要不確定性。
- [[260818_ml_hon-precision]] 另指出 CPO Insertion 4 O/E 測試工程設備預計 2026-10 交付客戶；此為券商估計，並非已確認量產訂單。

## 2026-08 萬潤更新

- [[6187_萬潤（櫃）]] 2Q26 初步結果顯示 CoWoS 相關高毛利業務改善產品組合；高盛並將 CPO 視為 2027–2028 長期成長驅動，但營收數字仍屬券商估計。來源：[[260811_gs_allring]]（高盛，2026-08-11）。
- 高盛模型估計萬潤 CPO 營收 2027E／2028E 約 NT$1,861m／9,726m；此數字不能直接視為已確認客戶訂單或量產承諾。

## 2026-08-23 路線與系統整合補充

- 小馬光學將 CPO 放在 Pluggable、LPO、XPO、NPO 到 CPO 的連續演進中，強調 FAU／coupling 精度、光電整合與 EPIC 平台是量產瓶頸；此為演講觀點。
- AMD Helios 將 800G NIC、交換晶片與光／銅互連放入同一 rack roadmap；CPO／NPO 的價值需放回 scale-up、scale-out 與系統維護性評估，不能簡化為單一路線取代。

![[2026-08-04-AI 時代光纖到晶片的新賽局-群益證劵-83_006.png]]

圖說：來源演講以電子互連走向光子電子整合的尺寸、功耗與佈線密度目標，說明 CPO／光 I/O 為資料中心互連演進的一部分。

來源：[[2026-08-04-AI 時代光纖到晶片的新賽局-群益證劵-83]]、[[事件分析_AMD Advancing AI Day_20260727]]。

## 2026-08-23 申萬宏源光電整合觀察

[[報告_申万宏源_光通信光電集成深度_20260630]] 指出，光通訊價值量正由分立元件往光電整合移動：EML 向矽光子 PIC 遷移、單通道速率提升，以及 CPO/NPO 並存，是 2026–2027 年的三條主線。報告估計 2027 年全球 AI 數通新投產晶片對 400G 以上光模組／光引擎需求約 1.55 億支、TAM 超過 700 億美元；此為券商估計，信心中。

- **鏈主與價值量**：[[AVGO.US(broadcom)]]、[[MRVL.US(marvell)]] 的交換晶片、DSP／SerDes IP 可能把價值鏈往電芯片與互連平台集中；CPO 取消或降配獨立 DSP，不代表 SerDes 價值消失。
- **光源與封裝**：[[LITE.US(lumentum)]]、[[COHR.US(coherent)]]、[[7917_源傑科技（興）]]、[[3450_聯鈞（市）]] 等，分別對應 CW 光源、光晶片與 CoS／光電封裝環節；實際平台份額仍須以客戶驗證和出貨公告確認。
- **路線判斷**：可插拔模組、NPO 與 CPO 將因維護性、互聯距離、供應商彈性與熱管理差異而長期並存，不能把 CPO 直接寫成可插拔模組的單一路線替代。

> [!warning] 來源邊界
> 以上 TAM、需求量與公司受惠排序均屬申萬宏源研究估計或產業判斷；未改寫為已確認訂單、量產承諾或特定客戶供應關係。

## 2026-08 券商對 NPO／CPO 的交叉驗證

- [[2026-08-11-LITE.OQ-Jefferies-Delivering on Multiple Growth Vectors, NPO a New Leg to Scal...-123789110]] 與 [[2026-08-12-LITE.OQ-JPMorgan-Lumentum F4Q26 Review Executing Ahead of Plan With Incremen...-123791452]] 均把 NPO 視為 CPO 之外的增量機會；JPMorgan 估計 scale-up NPO 可能在 2027 年底開始爬坡，但屬券商估計。
- [[2026-08-12-LITE.OQ-Barclays-Lumentum Holdings Inc. Several Moving Pieces, All in Right ...-123789088]] 指出客戶對 NPO 的興趣比 CPO 更廣，並把 CPO 出貨／部署基準放在 2H27／2028；這支持 NPO 作為可插拔與 CPO 間的過渡路線。
- [[2026-08-12-LITE.OQ-BNP Paribas-LUMENTUM HOLDINGS (+)  Lighting The Way-123789795]] 認為 NPO 可整合中功率 CW 雷射或搭配外部超高功率 CW 雷射；具體 OE、封裝與客戶平台仍未公開定案。
- [[2026-08-11-LITE.OQ-TD Cowen-Continued Strong Execution, But Cycle Questions Linger-123788973]] 提醒 1.6T 世代可能更偏 CW／矽光子，且中國 InP 擴產可能造成中長期供過於求；因此 CPO／NPO 的光源需求不等於所有雷射產品都維持相同毛利。

![[2026-08-11-LITE.OQ-Jefferies-Delivering on Multiple Growth Vectors, NPO a New Leg to Scal...-123789110_003.png]]
*圖：Jefferies 2026-08-11 估計表把 1.6T、OCS、CPO 與 NPO 相關雷射需求放在同一成長模型；數字屬券商 estimate，不是公司承諾。*

## 2026-08-28 Marvell 連結與光互連更新

- [[報告_GFHK_Marvell_20260828]] 將 800G、快速爬坡的 1.6T DSP、51.2T switch 與 1.6T ZR／ZR+ coherent DSP 視為 FY28 營收成長主軸；這使 scale-out 與 scale-across 的光互連需求先於大規模 CPO 量產落地。
- Marvell 透過 Celestial AI 強化 scale-up CPO／NPO 與 optical fabric；GFHK 指出 FY28 scale-up optical 機會高於先前 US$300m，但金額與實際客戶導入仍屬管理層／券商估計。
- Marvell 約 US$1bn supplier prepayments 反映供應能力可能成為限制因素，但不等同於特定光元件供應商已取得訂單。

來源：[[報告_GFHK_Marvell_20260828]]（GF Securities，2026-08-28）。

## 2026-08-30 EML／CW／ELS 專家訪談補充

- Coherent 相關專家把 NPO 與 CPO 的並存原因歸結為客戶機櫃／Switch Tray 佈局、維修性及光源位置，而非單一路線淘汰；其判斷 AWS、Meta 偏向內置方案、NVIDIA 仍偏外置，但未提供具名平台文件，信心低。
- 訪談估計 2027 年 400mW CW 需求可能達 8,000 萬～1 億顆，並以 NVIDIA 對 [[COHR.US(coherent)]] 約 500 萬個 ELS、每個 8 顆 CW 的說法推導；此屬 channel estimate，不能視為 NVIDIA 指引或已確認訂單。
- 3.2T／6.4T 顆數口徑會隨「光引擎、ELS 模組、CW die」而變化；後續追蹤必須先統一單位，避免把模組數與晶片數相乘兩次。

> [!warning] 與既有 ELS 時程／需求估計並列
> - [[2026-08-12-LITE.OQ-JPMorgan-Lumentum F4Q26 Review Executing Ahead of Plan With Incremen...-123791452]]（2026-08-12）：Lumentum 首張 ELS module 訂單預計 2H27 交付，屬公司展望／券商 estimate。
> - [[memo_EML_InP_CW_ELS_NPO_CPO專家觀點_日期不詳]]（日期不詳）：稱 Coherent 2026Q4 開始出貨、2027 年 NVIDIA 對 Coherent 給出 500 萬 ELS 指引，並推估全市場 400mW CW 需求 8,000 萬～1 億顆。
> - 狀態：產品定義與時間基準不一致，兩組估計暫不合併；須等待 Coherent 法說、訂單或平台 BOM 驗證。

來源：[[memo_EML_InP_CW_ELS_NPO_CPO專家觀點_日期不詳]]（Coherent 相關專家訪談，日期不詳；2026-08-30 收錄，信心低）。

## 2026-08-20 Lumentum IR：CPO／NPO 光源與量產節奏

- [[活動_Lumentum_Fubon_LITE_IR_20260820]] 指出，Lumentum 的 CPO 營收剛超過 US$10m，4Q26 預期進入較有意義的量產；NVIDIA ELS 訂單預計 2027H2 開始出貨。
- NVIDIA ELS 業務中，Lumentum 封裝份額約 20%，但雷射晶片份額接近 100%；若 Scale-up CPO 放量，產品組合較偏高毛利雷射晶片，可能推升公司平均毛利率。此為 company claim，信心中。

## 2026-09-01 ELS-COS 與 Q3450-LD 待查證觀察

- [[memo_光通_CPO_ELS_COS_20260901]] 轉述 NVIDIA 2026-08-21 IB Switch System User Manual 可能寫有「一個 CPO 搭配 18 個 ELS」，並將第一代 CPO InfiniBand scale-out switch 稱為 Q3450-LD；原始文件未收錄，屬低信心 rumor，不能直接改寫為 NVIDIA 已確認規格。
- 同一 memo 轉述 SemiAnalysis 上週末提出 ELS-COS：位置介於傳統 ELSFP 與 ILS，更靠近 OE 但仍位於 ASIC 封裝之外，主張較短光路與遠離熱源的折衷。是否用於 NVL756 尚未確認。
- 若該架構成立，CoS／COS 可能成為 CPO 外部雷射與光引擎之間的關鍵封裝環節；[[3450_聯鈞（市）]] 的潛在受惠仍須以 design-in、客戶驗證與量產資料確認。

## 2026-08-18 法說補充：CPO／1.6T 與 CCD 設備

- [[memo_大量聯鈞_2Q26法說_20260818]] 轉述 [[3167_大量科技（市）]] 開始強攻 CPO 與 1.6T 光模組設備市場；其高階 CCD 成型／鑽孔設備與 TM4 量測回饋，原本由 224G SerDes AI server 背鑽需求帶動，應用範圍可能向光模組板延伸。
- 這是 PCB／光模組設備端的需求擴張觀察，不代表 CPO 光引擎本身已採用 CCD 或大量科技設備；實際客戶驗證與設備出貨仍待確認。
- NPO 尚在研發，約一半機會為外部光源封裝搭配超高功率雷射，另一半為機櫃內／板級中功率雷射與光學引擎；未來 3–4 個月可能公布成果或訂單，但不等於已確認量產。

## 2026-09-01 Lumentum／UHP／ELS／COS 法說補充

- 使用者法說整理將 UHP laser 視為 ELSFP 與 CPO／NPO 放量的關鍵供給瓶頸，並轉述 Lumentum 的 UHP 營收爬坡目標；此為公司展望的二次整理，尚非已驗證出貨。
- EML 供需缺口延續，1.6T 世代 CW／SiPh 比例可能提升；OCS 亦被視為光學域導入後的機櫃網路延伸。這些訊號支持「光源、封裝與交換架構同步演進」，但不等於特定 NV 平台已採用。
- ELS 與 COS 的封裝位置、雷射功率、熱耦合及可維修性，將影響 CPO／NPO 的系統取捨；Judge（聯鈞）的 COS 角色仍須以 design-in 與量產資料確認。

來源：[[memo_富世達_Lumentum_Rubin_20260901]]；詳見 [[分析_富世達_Lumentum_Rubin_20260901]]。

## 2026-09-04 SEMICON 參展補充

- [[SEMICON參展評析-260904]] 整理台積電於 CPO 論壇展示 COUPE 平台的 GC（Grating Coupler）與 EC（Edge Coupler）路線；這表示耦合器並非單一路線押注，實際量產仍需觀察良率與客戶導入。
- 同份參展整理轉述台積電觀點：矽光子預計 2027 年供應占比有機會超過 50%，涵蓋 CPO、NPO 與可插拔光收發器；屬論壇／券商整理觀點，非公司財測。
- 日月光投控展示 FOCoS-Bridge，並以 300 mm 晶圓與 310／600 mm panel 支援光通訊封裝；其 coupling loss 由目前約 0.5–1 dB 降至 0.3 dB 以下，是後續測試與封裝的關鍵指標。

## 2026-09-06 SEMICON 測試瓶頸交叉驗證

[[報告_MorganStanley_台灣半導體_20260906]] 的現場調查指出，主要供應商對 CPO 測試的方案仍在客戶 qualification 階段，測試規格尚未完全定義；光學對位的速度與精度是吞吐量的核心限制。這與既有「良率、測試插入點與對位」的量產驗證框架一致，但不能據此推定個別設備商已取得量產訂單。

![[報告_MorganStanley_台灣半導體_20260906_001.png]]

圖說：SEMICON Taiwan 現場的高精度六軸平台示意，說明矽光子／CPO 光纖耦合需處理微米級對位；實際平台、客戶資格與產能仍待驗證。（來源：摩根士丹利，2026-09-06）

## 2026-09-08 SEMICON：早期 KGD 與主動對準設備

- [[7728_光焱（櫃）]]稱 NightJar 高光譜影像系統可在 PIC 晶圓層級以絕對光功率映射定位 AWG 光損失路徑；單 die 掃描與分析約 1 秒，可將 KGD 前移至 insertion 0／1。此為公司說法，尚非特定客戶量產採用。
- [[4573_高明鐵（興）]]（GMT）展示 1.6T 相容的 Dual-FA 自動主動對準系統；同步 TX／RX 耦合的理論工時可較循序流程減半。公司規劃 2026–2027 年多通道 FAU 組裝、2028 年 3.2T／6.4T CPO 平台，均為 management roadmap。
- 兩案例支持瓶頸正往晶圓早期缺陷篩選、光損失可視化、奈米級對準與自動化吞吐量集中；不應推論為已取得特定 CPO 平台訂單。
- 同份報告的其他重點：高盛認為測試設備商是 CPO 最早受惠者，因最終模組昂貴、愈早發現失效成本愈低，受訪業者普遍視 Insertion 2（雙面晶圓級測試）為必要；羅博特科／FiconTEC 目標明年晶圓級測試時間縮短 50%–60%、die 級測試加速 4 倍，未來一年出貨機台數將超過過去 25 年累計的一半。FAU 由 40 通道（3.2T）往 80 通道（6.4T）與 100 通道升級（[[3363_上詮（櫃）]]）；CW 雷射 InP 磊晶由 70／100mW（scale-out）升至 100mW 以上（NPO）與 300／400mW（CPO）（[[2455_全新（市）]]）。均屬公司說法與券商觀點（中）。

來源：[[報告_GoldmanSachs_SEMICON台灣光子測試_20260908]]、[[260908_gs_GMT]]（Goldman Sachs，2026-09-08；公司說法／信心中）。

## 2026-08-18 NVIDIA CPO 量產訊號

- [[報告_華鑫證券_AI算力與CPO及CCL_20260818]]（華鑫證券，2026-08-18）轉述 NVIDIA Spectrum-X 200G/lane CPO 乙太網路交換器進入全面量產，並稱相較傳統可插拔方案網路功耗效率提升約 5 倍；此為公司公告口徑，尚不等於所有供應商已取得訂單。
- 該報告描述數百個矽光子引擎與交換晶片共封裝，支持 CPO 從技術驗證進入產品化觀察階段；後續仍需追蹤出貨規模、光引擎良率與測試設備導入。

補充來源：[[20260821_1040_華鑫證券20260818_AI算力產業週報：英偉達CPO交換機量產落地，南亞塑膠調漲CCL價格]]（華鑫證券，2026-08-18）。

## 2026-08-24 研究筆記：NPO 可能先承接 Rubin Ultra scale-up

- [[研究_半導體AI供應鏈_20260824]] 轉述 SemiAnalysis 觀點，認為 Rubin Ultra NVL576 的 scale-up 可能先以 NPO 內置雷射為主，CPO 仍並行探索；理由包括 400mW ELS 供給限制、CPO attach yield 與封裝層級測試瓶頸。
- 該筆記並稱 NPO 可讓 socket、光模組、收發器 PCB 與雷射供應鏈較早取得價值量；這是研究模型與 supply-chain check，非 NVIDIA 正式規格或供應商訂單。
- 路線判斷：短期 NPO 先行、長期 CPO 接棒的情境與既有頁面方向一致，但 NVL576 mix、內外置雷射及實際量產節奏仍需 BOM、客戶認證與出貨交叉確認。

## 2026-09-18 光焱 NightJar-H 更新

- 光焱 NightJar-H 預計於 2026 年底前進入 HVM／客戶驗證，產品可延伸至 CPO／PIC 的晶圓級光譜與光功率映射；CPO 商用化窗口仍以 2027–2028 年觀察。
- 公司規劃 12 吋 PIC 測試與新廠擴產，1Q–2Q28 完工、2H28 量產；上述為公司／券商 roadmap，尚不代表特定平台 design win。

來源：[[報告_CTBC_光焱_20260918]]（中信投顧，2026-09-18）。

## 2026-09-16 講座術語補充

[[memo_騰旭_AI產業趨勢簡報_20260916]] 將 OIO、KGOE、GC 與 EC 納入 CPO／NPO 的耦合與測試討論；本頁已補充這些 aliases 以統一檢索。該講座關於 NVL576 光引擎顆數、NPO／CPO 供應鏈與 2028 時程均屬二次整理，詳見 [[分析_AgenticAI光互連與先進封裝瓶頸_20260916]] 的來源邊界，不能視為已確認平台 BOM 或訂單。

## Citi 2026-09-20 更新：交換器級先行、封裝級較晚

- Citi 將 CPO 導入拆成兩條時程：switch-level CPO 可能早於直接貼近 GPU／compute package 的 package-level CPO；兩者不宜用單一「CPO 量產年份」概括。
- 近期瓶頸集中在外部雷射源、光纖／FAU 供給、光纖陣列組裝、精密對位與測試；這使光耦合、封裝與測試的價值量上移，但供應商份額、良率與出貨節奏仍待客戶驗證。

來源：[[報告_Citi_US市場回饋_AI硬體_20260920]]（Citi，2026-09-20；券商觀點／信心中）。

## 2026-08-13 AceCamp 訪談補充：CPO／NPO 時程不可單獨定錨

[[memo_AceCamp_CPO_NPO與DFAU_20260813]] 將第一代 CPO 的 FAU／光引擎／ELS 配套出貨描述為 2026 年小量，並預期可拆式 DFAU 與第二代 CPO 於 2027 年中放量；同一來源估 2027 年 CPO 交換器為 8–10 萬台、NPO 需求約 1,500 萬只。這些數字與本頁既有的券商、研究機構及封測商口徑落差很大，且未有客戶採購或平台規格佐證，故僅保留為低信心 channel estimate，不併入市場規模基準。

來源：[[memo_AceCamp_CPO_NPO與DFAU_20260813]] — AceCamp Tech 匿名專家訪談，2026-08-13。

## 2026Q3 法說季多方時程與瓶頸彙整（LINE 群組 Memo，2026-10-04 收錄）

| 來源 | NPO 時程 | CPO 時程 | 備註 |
|------|----------|----------|------|
| 華星光法說（2026-08-28） | 2027–2029 為主要出貨架構；1.6T NPO 2H27 完成開發、2028 量產（中信版本 2Q27／2H28） | 2030 年後成主流 | CPO 良率與可維修性仍是門檻 |
| Lightmatter（SEMICON 2026-09） | NPO 沿用至 2027 | 2028 年底起加速遷移 | 測試列為量產最大障礙 |
| Advantest（SEMICON） | — | 目標 2027 年中前完成 CPO HVM 認證（2 月時說法為 2027 年中 HVM 放量） | Insertion 1／2 重要性上升 |
| TSMC COUPE（元大論壇 2026-09-09） | — | COUPE on Substrate 小量、約 2 年後放量；on Interposer 2030 後；3D on ASIC 2033–2035 | Insertion 4 的 16 通道光纖對準為產能瓶頸 |
| 國泰 PIC 論壇（2026-09-01） | LPO／NPO／CPO 並存 | 先交換器、再延伸 XPU；可插拔延續至 2028–2029 | 2026–2028 主動對位為主，被動對位約 2029 滲透、2030 規模化 |
| Lumentum（法說／論壇） | 非 NVIDIA 客戶對 NPO 興趣轉強，NPO 對 Lumentum 為 additive | Gen1 CPO＋NPO 並存、Gen2 收斂到 CPO；「CPO is a scale-up story」，量在 2028 推論叢集 | 首張 ELS 模組訂單 2H27 出貨 |
| Marvell（2QFY27） | scale-up optics 最快 2027 導入，NPO 與 CPO 需求均強於前估 | 同左 | MZM／EAM／MRM 調變架構並存 |

- **外部光源規格：** 聯鈞稱單一 CPO 模組需 18 顆外部光源、每顆至少 300mW（23dBm）；聯亞稱 NPO／LPO 對 CW 規格影響小、高規 CPO 才需 300mW 以上；ELSFP 量產多數業者指向 2027 年小量、2028 年後放大。
- **測試與對位為瓶頸：** ficonTEC 稱 25 年累計約 2,000 套系統，計劃 1–1.5 年內再出 1,000 套；EIC 對準以微米計、PIC 須次微米；光纖連接器標準未統一。台廠對位／測試相關：[[7769_鴻勁精密（市）]]（Insertion 4 OE 光電同測 10M26 出貨，月 20–30 台）、[[3587_閎康（櫃）]]（獨立實驗室 Insertion 1–3 測試、單片 16 小時以上）、[[4573_高明鐵（興）]]（±50nm 光學對準設備）、[[6187_萬潤（櫃）]]（CPO 設備過認證、明年貢獻）。
- **耦合路線：** 台積電現以光柵耦合（GC）量產、邊緣耦合（EC）2–3 年後；亞光以蝕刻式矽 Metalens（被動對位）切入 FAU／稜鏡；大立光傳首度參展 SEMICON 展出 6.4T CPO 元件（市場傳言）。
- **I/O Wall：** 台積電稱 AI 算力每兩年約 3 倍、I/O 僅約 1.4 倍；CPO 對比銅互連功耗效率改善 4–10 倍、延遲降 10–20 倍；Cisco 認為可插拔仍持續演進、非一次性切換。
- 來源：[[活動_華星光4979_國泰CallMemo_20260828]]、[[活動_SEMICON_Taiwan_2026_矽光子論壇與展會Memo_20260831]]、[[活動_元大投資論壇_設備CPO與CoPoS產業Memo_20260909]]、[[活動_Lumentum_法說與投資論壇彙整_202608]]、[[活動_Marvell_2QFY27法說_20260828]]、[[活動_聯鈞3450_法說Memo彙整_20260818]]、[[活動_聯亞3081_法說Memo彙整_20260812]]、[[活動_亞光3019_CallMemo_20260818]]、[[memo_LINE投資人超商_產業消息與群友討論彙整_20260725-20261004]]（I032、I054）。綜合判讀見 [[分析_2026Q3法說季_AI供應鏈瓶頸與擴產節奏_LINE彙整]]。

## 2026-10-05 Coherent 專家訪談：NPO 量產規模與 DSP

[[memo_Coherent專家訪談_光模組量價_NPO_OCS_EML與獲利目標_日期不詳]]（日期不詳，2026-10-05 收錄）稱 Coherent NPO 業務 2027H2 進入大量擴產，目標 1.6T 22–23 萬、3.2T 38–40 萬、6.4T 7–8 萬個（約 130 萬個 1.6T 等效），且**所有現有設計仍需 DSP**；同時 DSP 晶片自 2026-09 漲價 12%。FAU 端則稱 HD Optics 占 CPO DFAU 45%–48%、NPO FAU 約 40%，詳見 [[技術_FAU]]。

> [!warning] NPO 是否需要 DSP
> - 本訪談：北美（Coherent）現有 NPO 設計全部仍需 DSP。
> - [[報告_Omdia_CIOE展會回顧_202609]] p.14 轉述阿里雲：NPO 相較含 DSP 系統省電約 31%，隱含部分中國 ICP NPO 採線性／無 DSP 設計。
> - 狀態：可能是區域或平台設計差異；「NPO 一定省掉 DSP」與「NPO 綁 DSP」都不宜當通則，需逐平台確認。判讀見 [[分析_Coherent專家訪談_光模組量價NPO與OCS_20261005]]。

## OCP 2026 光通訊日與券商 NPO／CPO 出貨預估（2026-10-15）

**OCP Global Summit 2026 光通訊專場（MS 整理，industry claim／中）**：NVIDIA、Meta、Microsoft、Oracle、Broadcom、Celestica、Arista、Ciena、Amphenol、Lumentum、Huawei 等與會。
- 主持人問各家採 CPO 或 NPO，幾乎所有公司都回答「兩者都用」。
- 新光學技術的五項評估指標：效能、功耗、成本、部署速度、可靠度與可維修性；Huawei 認為 NPO 在可維護性、開放解耦、可得性與產業落地上占優。
- CPO 失效原因：83–85% 來自外部光源（ELS），11–17% 來自光纖／連接器；灰塵與髒污也是常見原因。這對 ELSFP 可插拔外部光源的設計動機是直接佐證。
- 光銅分工：scale-up 規模大於 576 顆加速器時走全光 pod；72–576 顆之間光與銅並存。「scale-in」被提為提升 AI 密度的新方向。
- 來源：[[261015_ms_photonics]]（Morgan Stanley，2026-10-15；僅第 1 頁為內容，其餘為揭露）。

**GF 10 月版出貨預估（estimate／中）**：
- CPO 交換器出貨 4Q26／1Q27／2Q27 為 15k／16k／30k 台，2027 年 100k 台（GF 9-29 報告，FAU 良率改善）。
- scale-up NPO 光引擎（OE）2027／2028 年 6.5M／42.4M 個；其中 NVIDIA 平台 6.0M／19.7M（假設 NVL576 推出時全面採 NPO，Rubin Ultra 每顆 NVSwitch 4 個 3.2T OE、Feynman 3 個），AWS Trainium 4（2028 年 12M 個、NPO 滲透 60%）、AMD MI550 與其他 CSP 合計。AWS Trainium 4 上市時程延後至 1Q28。
- NPO 部分移除模組端 DSP，把訊號調節交給系統，TIA 與雷射驅動 IC 價值上升；每個 3.2T OE 內 TIA＋driver 約數十美元（高十位數）。GF 看好 Marvell 為主要受惠者、Semtech 次之。
- 受惠零組件：FAU、CW 雷射、ELSFP、shuffle box、PIC、TIA／driver。GF 估波若威（3163，無公司頁）在 CPO shuffle box 市占約 55%、ASP US$5–6k、2H26 放量；Corning 為第二家 shuffle box 與 MMC 連接器主要供應商。
- Google 可能把 TPU 互連由 3D torus 改為 6D torus，64 顆晶片單元的外部光鏈路由 96 增至 384，每顆晶片光埠由 1.5 增至 6；帶動 coherent lite 模組與 OCS 需求。
- 來源：[[報告_GF_科技產業10月版_20261015]]（GF Securities (HK)，2026-10-15）。

**GF 9-29 原始報告「CPO Accelerates, Yet Stock Implications Vary」（estimate／中）**：上方 10 月版的交換器台數與 NPO OE 預估即出自此報告，原文另補以下細節。
- **Scale-out CPO 比預期快**：NVIDIA 8-14 宣布後，Spectrum-X CPO 交換器已進入量產；台積電為此擴充 CPO 測試／檢測產能，特別是加裝 Insertion 2／3 設備；FAU 因多次插拔良率改善而進展順利；主要零組件商 9 月初已進駐現場，做無塵室等級的系統整合。
- **NVL576 scale-up 配置**：2H27E 開始導入；每個 NVSwitch tray 兩片 switch board，每片 4 顆 ASIC，每顆 ASIC 配 4 個 3.2T OE。CPO（QM5＋4 OE）與 NPO（QM5＋4 OE 上 socket）並行開發；GF 與市場看法一致，認為 NVL576 推出時因 NPO 較成熟而全面採 NPO。
- **Feynman**：同樣開發 CPO 與 NPO 兩種版本；封裝端能見度顯示 CPO 版（QM6 配 6 個 6.4T OE）仍照計畫進行。
- **NPO OE 下修**：因 AWS Trainium 4 tape-out 能見度低，上市延到 1Q28，AWS OE 用量 2H27E／2028E 為 0／12M 個；全球 scale-up OE 需求 2027E／2028E 下修為 6.5M／42M（NVIDIA 3.2T 6／19.7M、AWS 6.4T 0／12M、AMD 6.4T 0.5／1.7M、其他 CSP 2028E 9M）。
- **個股結論**：看好 [[LITE.US(lumentum)]]（CPO／NPO 營收占比 CY27／28 為 12%／26%）、波若威（3163，無公司頁）與 [[3665_貿聯-KY（市）]]（CPO 的 shuffle box 價值量約為 NPO 的 8 倍，1Q27E 加速生產）、[[SMTC.US(semtech)]]（NPO TIA／driver，供給吃緊）；不看好 [[3008_大立光（市）]]（CY27／28 EPS 貢獻 NT$20／97，隱含 CY28 約 20 倍，不算便宜，且市占有風險）。
- 來源：[[報告_GF_CPO加速與個股影響_20260929]]（GF Securities (HK)，2026-09-29）。

> [!warning] GF 自身口徑前後不一（並列保留）
> - **NPO OE 量**：[[memo_廣發海外電子通信月度電話會議_20260814]]（2026-08-14）估 2027／2028 年 OE 約 1,100 萬／4,000 萬顆；9-29 報告把 2027E 下修為 6.5M、2028E 維持約 42M，主因是 AWS Trainium 4 延到 1Q28。
> - **Feynman 每顆 NVSwitch 的 OE 數**：10 月版轉述為「Feynman 3 個」，9-29 原文則寫 CPO 版 QM6 配 6 個 6.4T OE。兩者可能是 NPO 版與 CPO 版的差別，也可能是計數單位不同，原文沒有交代，待後續來源確認。

> [!warning] NPO／CPO 量產時點口徑
> GF 預期 CPO／NPO 自 2H27 開始放量、NVL576 全面採 NPO；MS 轉述 OCP 與會者「CPO 與 NPO 並行」。本頁既有段落另有 Citi「交換器級先行、封裝級較晚」與 Coherent 專家 2027H2 擴產的說法。各來源對平台與口徑（scale-up／scale-out、交換器／光引擎）不同，並列保留，不合併成單一時程。

## OCP 2026：降低可插拔光模組功耗的四條路線（Morgan Stanley，2026-10-18）

- **CPO 仍是終極方案，但近期受良率與可維修性限制**；業界同時推進較務實的 NPO、CPC（co-packaged copper）與 NPC。NPO 犧牲部分功耗換取較寬鬆的對位與可維修性，技術成熟度與供應鏈較完整，MS 認為未來幾年可能取得不錯滲透。
- **CPX 標準化**：Open CPX MSA 嘗試標準化可插拔 CPO／CPC 連接器，結構更接近 NPO／NPC；Samtec SI-FLY、Ciena Vesta 依 CPX 規格製造，Alpha Networks（明泰）展出採 CPX 可插拔光模組的交換器。
- **銅線延伸**：Credo 展出 1.6T AEC（3.2T AEC 被認為難度很高）；Amphenol、TE、Molex 推 448G CPC 做托盤內連接（448G 銅線有效距離 <1m）。
- **micro VCSEL（寬而慢）**：50–100m 短距可達 1–2 pJ/bit（CPO／NPO 約 5–10 pJ/bit），目前每通道 32Gbps、路線圖 100–200Gbps；Credo 1.6T ZeroFlap ALC 12W／端、50m、MTBF 約 1 億小時，ALAB 展出 PCIe over VCSEL NPO。MS 認為中期可在銅線到極限時取代短距 AEC，長期整合進 CPO；組裝夥伴為 [[3665_貿聯-KY（市）]]。
- **交換器**：Edgecore（Accton）與 Celestica 展出基於 Tomahawk 6 的 1.6T 交換器（一般版與 CPO 版），Edgecore 另展出自有 LCOS 技術的 OCS；[[6285_啟碁（市）]] 展出 64×1.6TbE NPO 埠、102.4T 交換器與 OCS。
- MS 結論：各方案會依用途的成本效益長期並存。

![[261018_ms_OCP-takeaways_005.png]]
*NVIDIA 簡報（MS 轉載）：CPO 縮短電訊號距離、降低功耗並提高頻寬密度，但帶來封裝、熱、製造與可維修性挑戰，部署需在系統效能與可製造性間取捨。*

## IPO／ICA 與 CPO 測試流程（Morgan Stanley 半導體，2026-10-18）

- **IPO（interposer optics）**：中國 CSP（阿里巴巴）在 OCP 提出由 XPO／NPO 走向 IPO 與 CPO 的光學外形，並將 IPO 與 ICA（interposer copper attach）整合；TE Connectivity 展出 224G／448G NPO／CPO socket 與 0.4mm pitch、最多 10,000 pin 的 ICA socket，強調高密度、低串擾與可重工。MS 看到 ICA／IPO 熱度上升，可能 2027 年量產，但成本仍是門檻。
- **測試流程**：Insertion 1–2 為晶圓級（TSMC，EIC＆PIC、EIC die to PIC wafer），Insertion 3／3.5 為光學引擎 die／package 級、Insertion 4 為 CPO package（ASIC＋OE），由 SPIL 執行；2025–2026 為電性測試，2027E 起光電混合測試，並出現 scale-up CPO 交換器。
- **設備／耗材**：PIC ATE 為 Advantest＋TEL＋FormFactor，[[2360_致茂（市）]] 認證中；Insertion 2 為 Advantest＋[[6223_旺矽（櫃）]]；die-to-die prober 為 TEL 與旺矽；光學引擎 E/O 測試機、雷射可靠度與 ELS 光源測試頭為致茂；測試座／Hypersocket 為 [[6515_穎崴（市）]]；FT handler＋ELS 測試頭＋光學對位平台為 [[7769_鴻勁精密（市）]]；CPO SLT 測試機為致茂（認證中）。
- **測試服務**：Daiwa 2026-10-16 指 [[3264_欣銓（櫃）]] 子公司 Giga Solution 已通過美系一線客戶 CPO 測試認證並放量，目前在 insertion 1，未來可延伸至 insertion 2、3。

![[261018_ms_OCP-wrap-up_001.png]]
*阿里巴巴 OCP 簡報（MS 轉載）：光學外形由可插拔、NPO 走向 interposer optics（IPO）與 ICA 整合，光引擎越來越靠近 ASIC。*

> [!note] 與既有測試流程段落的關係
> 本頁「CPO 光測試流程（Insertion 1-4）」段落為較早來源；MS 2026-10-18 表格把 2027E 起的光電測試與 scale-up CPO 交換器列入，並把致茂 PIC ATE 與 SLT 標為認證中。兩者並列，供應商地位以後續認證結果為準。

## 2026-10-30 專家訪談：ELS 拆解、ELSFP 份額與無源器件放量節點

[[memo_CPO無源器件_ELS_FAU_Shuffle專家觀點_日期不詳]]（匿名，日期不詳；原文「公司」判讀為 [[COHR.US(coherent)]]）。以下為 channel estimate，信心低至中低。

**兩代 CPO 交換器配置**：

| 項目 | Quantum（Q3450，第一代量產） | Spectrum（第二代） |
|---|---|---|
| 交換 ASIC | 4 | 1 |
| 總頻寬 | 115.2T（NVIDIA 官方） | 102.4T（NVIDIA 官方） |
| MPO | 144（144×800G） | 128 |
| 光引擎 | 72 × 1.6T | 32 × 3.2T |
| FAU | 72（第一代 18 芯不可插拔） | 32（36 芯可插拔 DFAU） |
| ELS | 18 | 16 |

> [!warning] 總頻寬標示對調
> 原文寫 Quantum 102.4T、Spectrum 115.2T；本頁上方 NVIDIA 官方資料為 Quantum-X Q3450 115.2T、Spectrum-X 102.4T，且 144×800G＝115.2T。判定原文對調，表中採官方數字。Spectrum 每台 16 個 ELS 也可解釋 [[分析_ELS出貨量預測2026-2028]] 中 GS「409.6T 版 64 個」的差異：409.6T 約為 4 倍 102.4T，16×4＝64，兩者可能分別指 102.4T 與 409.6T 版本。

**ELS 模組拆解**：每個 ELS 有 8 路，每路是 1 顆 CW、2 片透鏡（準直＋匯聚）、1 個雙極隔離器（等於兩個隔離器整合，光模組多用單極）與 1 根 PMF；8 根 PMF 以 4 根一組經保偏 FA 輸出。

| 項目 | 單價 | 每個 ELS 用量 |
|---|---|---|
| CW 雷射 | 約 US$30 | 8 |
| 透鏡（2 片） | 合計 US$1.25–1.5 | 8 組 |
| 雙極隔離器 | US$6–7 | 8 |
| PMF | US$4–5／根 | 8 |
| **ELS 售價／物料** | **US$500–600／約 US$300** | 未來降至 US$400–450 |

元件供應：CW 由 Coherent 與 [[LITE.US(lumentum)]] 主導；模壓透鏡為騰景、炬光、藍特，蝕刻矽透鏡為蘇納光電（全球 60%–70%）、炬光、東田微、邁時；隔離器為光隆、昂納、鑫宇、無限光、中航光電旗下東莞翔通（上市公司中規模最大），天孚、東田微也能做；PMF 為 [[GLW.US(corning)]]、長飛、[[5803.JP(fujikura)]]、Nufern。以上中國廠商均未建頁。

**ELSFP 份額**：第一代（Quantum）幾乎由天孚主導；第二代（Spectrum）預期 Coherent 份額最大，其次天孚，再次旭創、新易盛與 Lumentum。Coherent 的優勢是 CW 自產，天孚、旭創、新易盛的 CW 向 Lumentum 採購；Lumentum 的 ELS 模組由雲暉負責。這與本頁「Lumentum 為 Nvidia 初批 CPO ELS 獨家供應商」並不矛盾：前者指 ELS 模組封裝，後者指雷射晶片來源。

**製程分工**：NVIDIA（Mellanox）設計 PIC → [[TSEM.US(tower semiconductor)]] 流片 → [[2330_台積電（市）]] 封裝 → [[3711_日月光投控（市）]] 等測試；台積電不做 Tower 的流片業務。NVIDIA 把目前 CPO 都歸在 scale-out（機櫃間）層。

**放量節點**：CPO 目前每月出貨僅數千至一萬個；考慮 2–3 個月備料與運輸組裝，2027Q2 小量出貨、2027Q3～Q4 NPO／CPO 每月數十萬至數百萬個。NPO MSA 尚未定案，規模出貨 2027H2 起、2027 年底到 2028 年明顯放量；2026 年 NPO 大量出貨的說法需保留。無源器件單價可能是傳統光模組的 5–10 倍，但除天孚外淨利率約 8%–15%、代工型 3%–5%。

**內置與外置光源**：內置方案把 CW 緊鄰 PIC，經透鏡與隔離器進入 PIC，不需保偏器件，結構類似 DR 光模組，但溫度可能縮短雷射壽命；部分客戶因可靠度考量選外置。最終取決於 CSP。與本頁上方「內置與外置 CW 的功率預算」一致。

**VCSEL**：用於機櫃內 20–30 公尺短距連接，對溫度與污染較不敏感；Broadcom、NVIDIA 有興趣，Coherent 與 Lumentum 在做 demo，Coherent 另在研發 200G VCSEL。詳見 [[技術_光互連]] 的 1060nm VCSEL 段落。

判讀見 [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]；FAU 細節見 [[技術_FAU]]。

## 2026-09-21 元大：NPO 三年內數量領先 CPO，均需 ELSFP

**數量預估（元大引 SemiAnalysis，3.2T 等效光引擎，estimate／信心中）**：

| 千個 | 2026 | 2027 | 2028 | 2029 |
|---|---|---|---|---|
| NPO | 399 | 1,797 | 14,772 | 41,933 |
| CPO | 12 | 1,408 | 7,508 | 21,545 |
| **合計** | 411 | 3,205 | 22,280 | 63,478 |
| 合計 YoY | — | 680% | 595% | 185% |

- 元大結論：NPO／CPO 年增率高，但數量遠低於插拔式光收發模組（2027 年 320 萬 vs 400G 以上模組 1.46 億個，見 [[技術_光模塊]]）；NPO 數量 2026–2029 年均高於 CPO，主因 NPO 把 OE 放在 ASIC 旁 PCB 上，兩者各自獨立，封裝良率較高且可維修。
- NPO 與 CPO 都仍需插拔式 ELSFP（外接雷射光源模組）；元大估 2027 年約 320 萬個（與 OE 數量同口徑引用）。
- 技術門檻：晶圓／晶片級光電主動對位、光纖與晶片耦合對位（Fiber-to-Chip Coupling）、ELSFP 盲插對位。

![[報告_元大_光通訊產業_20260921_004.png]]
*圖（元大投顧，2026-09-21）：三種型態剖面——Pluggable 的 ASIC 訊號經基板、Retimer 與 PCB 長走線才到板緣光模組 cage；NPO 把光引擎模組裝配在 ASIC 旁的 PCB 上（XSR 短距電介面）；CPO 讓光引擎與 ASIC 共用 substrate 共封裝（可 socketed）。由上而下電訊號距離縮短、功耗下降，但維修與散熱難度上升。*

![[報告_元大_光通訊產業_20260921_005.png]]
*圖（元大投顧，2026-09-21）：同一主題的方塊圖——傳統架構交換晶片經主板長距 SerDes 接光模組；NPO 把交換晶片與光引擎放在同一 PCB 基板；CPO 則在同一插槽／封裝內，光纖端只剩光適配器。可對照上方剖面圖理解「NPO 在 PCB、CPO 在封裝」的差別。*

| 比較項目 | 插拔式（Pluggable） | NPO | CPO |
|---|---|---|---|
| 光電整合 | 分離設計，光模組獨立 | 光引擎置於 ASIC 旁 | 光引擎與 ASIC 共用載板封裝 |
| 電訊號距離 | 約 15–30 公分 | 約 5–7 公分 | 毫米級 |
| 能效 | 約 12–15 pJ/bit | 較插拔式省約 50% | 低於 5 pJ/bit |
| 散熱與維護 | 最容易、最成熟 | 維護性高於 CPO，散熱較難但可控 | 損壞難單獨更換，散熱與維護挑戰大 |
| 定位 | 400G／800G 主流 | 成熟與前瞻之間的過渡選項 | AI 算力極限的新一代技術 |

> [!warning] 與元大 07-23 版及其他來源的口徑差異
> 元大 2026-07-23 版（本頁上方圖解引用）以「NPO／CPO 交換機 port 數」估 2026／2027／2028 年 100 萬／500 萬／1,000 萬個；09-21 版改引 SemiAnalysis「3.2T 等效光引擎」40 萬／320 萬／2,228 萬個。單位不同（port vs OE），且 2028 年 OE 口徑已高於 07-23 版 port 口徑，不能視為同口徑上修或下修。GF 10 月版 scale-up NPO OE 2027／2028 年 6.5M／42.4M 個，又高於本表，三者並列保留。

來源：[[報告_元大_光通訊產業_20260921]]（元大投顧，2026-09-21；SemiAnalysis 數據轉引，信心中）。

## 2026-09-21 永豐／智璞專家分享會：400G/lane 分水嶺、透鏡層與 NPO 分流

[[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]]（永豐證券／智璞產業趨勢研究所執行副總林偉智，2026-09-21）系統性拆解 CPO 的兩道物理牆、量產瓶頸與地緣政治變數：

- **AI 光連結 TAM 與 CPO 滲透率（estimate／中）**：引述 BofA／[[LITE.US(lumentum)]]（2026-09），AI 光連結 TAM 由 2025 年約 US$18B 成長至 2030 年 US$90B+（CAGR ~40%）；頻寬需求倍數以 Scale-Across＝1× 為基準，Scale-Out 10×、Scale-Up 100×、Scale-In 1,000×。引述高盛（2026-09），CPO 光引擎出貨由 2026E 72 萬顆增至 2027E 852.8 萬顆（11.8×）、2028E 1,625.2 萬顆（+91%，較 2026 約 22×），但滲透率僅 1% → 6% → 9%，可插拔模組 2028 年仍占 91%（與上方元大引 SemiAnalysis 2027／2028 CPO OE 140.8 萬／750.8 萬顆及 GF 10 月版口徑並列保留）。
- **400G/lane 為可插拔撞牆分水嶺**：1.6T full-DSP 可插拔功耗約 20–28W（DSP／SerDes 吃掉約 50%），對照 LRO ~15W、LPO 4–10W、NPO ~8W（[[MRVL.US(marvell)]] <5 pJ/bit 換算）、CPO 3.5–5.4W（[[AVGO.US(broadcom)]] 宣稱）。至 448G PAM4（400G/lane，Tomahawk 7 204.8T 估 2H26 tape-out、2028–2029），3.2T 可插拔功耗達 40–60W，突破 OSFP-XD 40W 散熱上限，CPO 才從可選轉為必要；LPO 至 200G/lane 亦吃緊，僅為過渡爭取時間。
- **三階段採用與四大環節產值（estimate／中）**：Phase 0 Scale-out（2026 起，1×）→ Phase 1 Inter-rack scale-up（8 座機櫃，2027–28，高盛推估 ~5×）→ Phase 2 Intra-rack scale-up（2028 後）。四大環節產值占比：OE 光學引擎 55–70%（8–128 顆／台）、ELS 外部雷射 15–30%（16–64 個／台）、FAU 光纖陣列 5–15%（8–128 個／台）、Shuffle Box 2–8%（1 套／台）。以 10 萬顆 GPU 單一 AI 工廠（2-tier fat-tree、每 GPU 1×800G DR8）估算，約需 2,083 台 CPO 交換器、240 萬條 SMF、15 萬個資料 FAU、30 萬條 PMF、3.75 萬個 ELSFP 與 270 萬個耦合／測試點。
- **良率複合效應與透鏡層上移**：單點良率 95% 在 16／32 通道下複合僅剩 44%／19%。[[2330_台積電（市）]] COUPE-GC 採內嵌 Si μLens＋Cu 背面金屬反射層（BMR）把 1 dB 對準容差由裸纖 ±0.5 µm 放寬至 ±10 µm（損耗 0.3–0.5 dB，Fast & Narrow，利於晶圓級測試）；COUPE-EC 則支援 8–32λ、單列（受 6 mm 邊寬限制約 40 通道上限）、次微米容差、1–1.5 dB（Slow & Wide）。關鍵商業含義：主動對位並未消失，而是先搬進晶圓廠透鏡層，2026–2027 量產仍以主動對位為主。
- **NPO＝產能分流而非路線對手**：引述 [[LITE.US(lumentum)]]（2026-09-08 Citi TMT），2028 年 scale-up 光學需求一條 CPO 產能撐不起，NPO（OE 放 PCB 上距 ASIC 數公分、多一層 LGA socket，可用既有 OSAT）將與 CPO 出貨約各半；兩者光學零組件（OE／FAU／ELS／CW）用量相同，NPO 額外多一條 LGA socket BOM。
- **地緣政治（fact／高）**：美國 FCC 於 2026-08-07 聯邦公報刊登供應鏈安全審查提案，重新定義「由誰製造」（第三地組裝或改掛品牌不再規避），光收發模組納入 HBOM／SBOM 揭露，並研議美國來源零組件占比 65%、2029 年後 75% 之門檻；台廠優勢在非中替代與可追溯性，風險在 InP 基板集中度。

![[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921_006.png]]
*圖（BofA／Lumentum，智璞 2026-09-21 整理 p12）：AI 光連結 TAM 由 2025 年 US$18B 成長至 2030F US$90B+（CAGR ~40%），其中 2030 年頻寬結構估計 Scale-out 55%、Scale-up 45%，Scale-up 為淨增量。*

![[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921_p37.png]]
*圖（台積電 SEMICON Taiwan 2026／住友電工，智璞 2026-09-21 整理 p37）：TSMC COUPE-GC 與 COUPE-EC 剖面與規格對照——兩者 3D SoIC 堆疊相同，差異在於光離開 PIC 的方向、波長數、對準容差（±10 µm vs 次微米）與晶圓級測試難易。*

![[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921_p44.png]]
*圖（智璞 2026-09-21 整理 p44）：透鏡層以模場放大（<1 µm → ~70 µm 準直光束 → ~9 µm SMF）放寬對準容差；次微米主動對準先往上游晶圓廠透鏡層遷移，2026–2027 年量產端仍以主動對位為主。*

來源：[[報告_永豐_智璞專家分享會_矽光子與CPO趨勢_20260921]]（永豐證券／智璞產業趨勢研究所，2026-09-21）。

## 2026-10-21 高明鐵技術論壇：GC 主流、RCP 瓶頸與 Insertion 地點

設備商 [[4573_高明鐵（興）]] 口述，thesis／中（[[活動_高明鐵4573_技術論壇Memo_20261021]]）：

- **耦合路線**：台積架構下 GC 與 EC 並存，公司判斷 GC 仍是主流；長期以 3.2T、6.4T CPO 為主，第二階段難點從單點對位轉向多通道耦合與清潔、plasma 等前後段製程整合。
- **精度世代**：對位精度由早期約 300 nm、1.6T 約 100 nm，到 3.2T 可能 50 nm；1.6T 為設備世代分界，400G 機台最多改到 800G。
- **測試流程地點**：Insertion 1、2 在晶圓廠端，3 在 OSAT，4 現仍在台積電、之後應移往 OSAT；各段設備多由 NVIDIA 指定。RCP（receptacle）貼片是 Insertion 3 前段、目前最大瓶頸，詳見 [[供應鏈_光測試設備]] 與 [[技術_FAU]]。

## 2026-11-30 陽明交大陳智弘：OCP／ECOC 2026 四大主題與 NVIDIA CPO 測試瓶頸

來源：[[報告_陽明交大陳智弘_OCP2026分享_20261130]]（陽明交通大學陳智弘教授整理 OCP 2026 Global Summit 與 ECOC 2026 Symposium，2026-11-30；會議轉述與學者觀點，信心中）。

- **四大主題**：(1) scale-up 光互連「快而窄」（400G PAM4 SerDes＋DR8／LPO／CPO，約 4 pJ/bit）vs「慢而寬」（8:1 inverse gearbox＋8×50G NRZ，約 1 pJ/bit）；(2) 封裝大戰 CPO／NPO／XPO；(3) VCSEL 復興與光纖瓶頸；(4) 量產與可靠度，四家大廠（Lumentum、Coherent、Marvell、Ciena）共識是「未來十年沒有技術革命，只有量產戰爭」，可插拔、CPO、NPO、慢而寬長期共存。
- **CPO 已量產、賣點轉為可靠度**：Broadcom TH6（Davisson，102.4T）功耗比可插拔低 70%、可靠度高 10 倍、累積 100 萬小時無 link flap，第 4 代 CPO 2028 年；NVIDIA Spectrum-6 CPO 為 512×200G＝32 顆 3.2T 光引擎，TSMC COUPE（FinFET EIC＋SOI N65 PIC，以 SoIC 接合）、微環調變器、外部雷射，含雷射 <4 pJ/bit；Meta 24K 叢集 CPO 使訓練效率提升約 90%。
- **XPO**：MSA 2026-03-20 成立、07-31 公布 1.0 規格、成員約 150 家；單顆 12.8T（64×200G），204.8T 交換器由 OSFP 128 顆／4U 壓到 XPO 16 顆／1U，2027Q1 量產出貨、年底放量；400G/lane 下一步與鴻海 FIT 模擬 448G 卡緣連接器（Arista、Nokia、Acacia 說法）。
- **光纖瓶頸**：1,024 顆 XPU 單層 all-to-all 需 131,072 條光纖（Broadcom Tomahawk 7 204.8T 2026Q2 tape-out）；NVIDIA 慢而寬概念設計一顆 GPU 需 2,304 條光纖、機房約 6 萬條，NVIDIA 因光纖成本暫停該專案，並提案 26/80μm、1060nm 新光纖。Lumentum 1060nm VCSEL 在 115°C 烤箱跑 5,000 小時零失效，850nm 1,600 小時災難性失效；1060nm 8 Tb/s 陣列沿用 6 吋 GaAs 3D 感測產線、避開 InP 瓶頸。
- **時程疊圖（講者整理）**：2026 TH6／Spectrum-6 CPO、XPO 1.0；2027 XPO 量產；2028 首批 400G SerDes 交換晶片與 Broadcom 第 4 代 CPO；2029–30 慢而寬量產窗口；2031 CPO／NPO 埠出貨超越可插拔。
- **NVIDIA CPO 測試與產能（講者參訪二林後轉述，信心中低）**：TSMC 每月約 500 片晶圓、每片約 600 顆 3.2T 光引擎，月產約 30 萬顆（約 9,000 台交換機），準備擴到每月 1,200 萬顆，主要新需求為超大型機櫃光互連。Insertion 1 由 TSMC 以 Advantest＋FormFactor 測試（年底裝機 58 台）；Insertion 2 EIC＋PIC 雙面測試由 ficonTEC＋Teradyne 負責但速度太慢、目前多數未測；Insertion 3 ficonTEC 4 台、每台每天 500 顆（月約 6 萬顆）為瓶頸，[[2360_致茂（市）]] 為第二供應商；Insertion 4 由 [[7769_鴻勁精密（市）]]＋致茂、與交換晶片封在一起上電測試；FAU 原由 ADS Tech 供應，正認證 [[6187_萬潤（櫃）]] 與 MRSI（Mycronic）。

![[報告_陽明交大陳智弘_OCP2026分享_20261130_p125.png]]

圖說：Advantest 的 PIC／光引擎／CPO 四段測試定義，講者在下方加註各段供應商（Insertion 1 FormFactor＋Advantest、2 ficonTEC＋Teradyne、3 ficonTEC＋致茂、>3 鴻勁＋致茂），目標是在與 SoC 整合前確認光引擎良品（shift test left）。

> [!warning] Insertion 3 產能與 NVIDIA 光引擎產能口徑
> 講者稱光引擎月產 30 萬顆，但 Insertion 3 測試月產能約 6 萬顆、Insertion 2 多數未測，兩者落差顯示測試段才是現階段瓶頸；「擴至每月 1,200 萬顆」為講者轉述的準備裝機目標，未見 NVIDIA／TSMC 正式揭露，與既有券商 CPO 出貨預估不可直接相加比較。

## 相關頁面

- [[分析_CPO無源器件ELS_FAU與Shuffle專家訪談_20261030]]
- [[1597_直得（市）]] — CPO Insertion 1～4 測試與主動光學對位的精密運動平台供應商（[[活動_直得1597_國泰CallMemo_20261105]]）
- [[2360_致茂（市）]] — Citi：CPO 客戶 1Q27 量產，Insertion 3 測試機需求 YoY 4～5 倍（[[報告_Citi_致茂2360_20261105]]）

- [[分析_2026-10-15_台積電3Q26法說與AI硬體券商更新]]
- [[4908_前鼎（櫃）]]：台廠 ELSFP（20dBm 小量出貨、23dBm UHP 原訂 2026Q3 驗證）

- [[分析_20260918-29專家紀要公司辨識與光互連供給觀察]]
- [[分析_Coherent專家訪談_光模組量價NPO與OCS_20261005]]
- [[分析_Omdia_CIOE2026_NPO部署與InP供給風險]]
- [[時程_2026-2027高速互連與分散式算力]]
- [[ANET.US(arista)]] — 主導 XPO MSA（12.8T 大型可插拔＋LPO），被視為延緩 CPO 全面替代的交換器品牌商。
- [[技術_EBO擴束連接器]] — 3M EBO 擴束連接器；玉晶光與 3M 合作範圍含 CPO 光學件
- [[7772_耀穎光電（櫃）]]
- [[3717_聯嘉投控（市）]] — 車用 LED 廠，規劃 2027 年 800G／1.6T 可插拔、2028 NPO、2029 CPO 驗證
