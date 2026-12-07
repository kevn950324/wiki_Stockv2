---
title: 技術_嵌入式非揮發性記憶體eNVM
tags:
  - 產業/半導體
  - 公司/力旺
maturity: mature
updated: 2026-12-07
aliases:
  - eNVM
  - Embedded NVM
  - 嵌入式非揮發性記憶體
  - Logic NVM
  - OTP
  - One-Time Programmable
  - 一次可程式化記憶體
  - Multi-Time Programmable
  - eFuse
  - Anti-fuse OTP
  - 反熔絲
  - NeoBit
  - NeoFuse
  - NeoEE
  - NeoMTP
  - NeoFlash
  - SONOS Flash
  - RRAM
  - ReRAM
  - MRAM
  - SRAM Repair
  - SRAM 修復
  - MBIST
  - Tessent MemoryBIST
  - Secure OTP
  - PUFrt
  - PUFcc
  - PUFiot
  - PUFef
  - PUFxip
  - PUFenc
---

# 技術_嵌入式非揮發性記憶體eNVM

## 定義

嵌入式非揮發性記憶體（eNVM）是直接做在邏輯、BCD、高壓等製程晶片內部的記憶體，斷電後資料仍保留。它和外掛的 NOR／NAND Flash 不同，不是獨立一顆記憶體晶片，而是 SoC 裡一塊「矽智財（IP）」。用來存校正參數（trimming）、晶片 ID、組態設定、SRAM 修補位址、開機修補碼（patch code）、金鑰與韌體。依可寫次數分為 OTP（一次寫入：floating-gate 型 NeoBit、反熔絲型 NeoFuse、晶圓廠預設的 eFuse）、MTP／EEPROM（數千至 10 萬次：NeoMTP、NeoEE）、嵌入式 Flash（NeoFlash／SONOS），以及新興的 RRAM、MRAM。

**為什麼現在重要**：AI／HPC 晶片的 SRAM 容量從過去數 MB 暴增，修補資料要用 32Kb、64Kb 以上的 OTP 存放，原本晶圓廠內建的 eFuse 面積隨容量線性放大，在先進製程變得不划算。同時，floating-gate 型記憶體在 28nm 以下無法再微縮，MCU 的嵌入式 Flash 需要 RRAM／MRAM 接手。車用 zonal 架構、智慧 PMIC 與 OTA 也拉高了容量、耐寫度與功能安全的要求。這幾股需求讓 eNVM 從「一點點校正位元」變成先進製程與 Chiplet 時代的基礎元件；以 eNVM 為底座的 PUF／信任根則是第二層成長。

本頁以 [[3529_力旺（市）]] 官方 Webinar（2017–2025）為主要來源整理技術原理。eNVM 衍生的硬體安全見 [[分析_力旺PUF原理與SRAMPUF競爭_20261207]]；先進製程平台見 [[2330_台積電（市）]]、成熟／特殊製程見 [[2303_聯電（市）]]。

## 圖解

```mermaid
flowchart TB
    subgraph OTP["OTP 一次寫入"]
        NB[NeoBit<br/>floating-gate<br/>8 吋成熟製程]
        NF[NeoFuse<br/>反熔絲 anti-fuse<br/>0.13µm～N3／N2P]
        EF[eFuse<br/>晶圓廠內建]
    end
    subgraph MTP["MTP／EEPROM 多次寫入"]
        NM[NeoMTP<br/>數千次]
        NE[NeoEE<br/>10 萬次+]
    end
    subgraph FL["嵌入式 Flash／新興記憶體"]
        NFL[NeoFlash<br/>SONOS 8–16Mb]
        RR[RRAM<br/>BEOL 1T1R]
        MR[MRAM]
    end
    NF --> PUF[NeoPUF<br/>晶片指紋]
    PUF --> RoT[PUFrt／PUFcc<br/>硬體信任根]
    NF --> REP[SRAM 修復<br/>Tessent MBIST]
    NB --> TRIM[類比校正／ID]
    NE --> TRIM
    NFL --> MCU[MCU／車用 ECU 程式碼]
    RR --> MCU
    classDef otp fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef mtp fill:#d3f9d8,stroke:#2f9e44,color:#111;
    classDef flash fill:#fff3bf,stroke:#f08c00,color:#111;
    classDef app fill:#ffe3e3,stroke:#e03131,color:#111;
    class NB,NF,EF otp;
    class NM,NE mtp;
    class NFL,RR,MR flash;
    class PUF,RoT,REP,TRIM,MCU app;
```

圖說：eNVM 依可寫次數分三群；力旺的 NeoFuse 反熔絲 OTP 同時是 SRAM 修復與 NeoPUF／信任根的底座，NeoFlash 與 RRAM／MRAM 則接手 28nm 以下 MCU 的程式碼儲存。

```mermaid
flowchart LR
    A[MBIST 測試 SRAM] --> B[BIRA 計算修補資訊]
    B --> C[BISR 暫存器]
    C --> D[壓縮後寫入<br/>NeoFuse OTP]
    D -->|開機時讀回| E[解壓縮載入 BISR]
    E --> F[以備援位元取代缺陷 SRAM]
    D -.->|低寫入能量| G[CP／FT／封裝後／<br/>場域增量修補]
    classDef flow fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef otp fill:#fff3bf,stroke:#f08c00,color:#111;
    class A,B,C,E,F flow;
    class D,G otp;
```

圖說：力旺與西門子 Tessent 的「雙階段」記憶體自我修復流程；先把高容量 OTP 本身修到零缺陷，再用它存 SRAM 修補資訊，且可在封裝後與場域多次增量修補。（來源：[[video_力旺_SRAM修復_TessentMBIST與NeoFuse_2025-02-26]]）

## 技術原理

| 模組／技術 | 原理與功能 | 觀察重點 |
|---|---|---|
| NeoFuse（反熔絲 OTP） | 以核心 MOSFET 為記憶胞，在閘極加高壓使氧化層形成量子穿隧路徑（永久擊穿）；有電流讀為 0、無電流讀為 1 | 不需額外光罩；擊穿點在 TEM／SEM 下看不出來（資料本身具保密性）；可做在 FinFET／GAA |
| In-cell 分壓器（NeoFuse 專利結構） | 記憶胞內加入分壓設計，降低寫入高壓對電晶體的應力，抑制 GIDL 漏電與 punch-through | 單一記憶胞略大，但周邊電路大幅簡化，整顆 macro 更小，新製程首次投片即可工作 |
| eFuse（晶圓廠內建） | 以大電流熔斷金屬或多晶矽 | 容量放大時面積線性增加；寫入需額外 1.4V 電源與帶 ESD 的 pad；有 grow-back（熔斷處重新導通）的可靠度疑慮 |
| SRAM 修復子系統 | Tessent MBIST 測試 → BIRA 分析 → BISR 暫存 → 壓縮寫入 OTP；開機讀回取代缺陷位元 | OTP 本身先自我修復到 100% 良率；預先整合介面（APB、TDR、auto-load、MBISR）讓設計者直接替換 eFuse |
| NeoFlash（SONOS eFlash） | 以 SONOS 電荷捕捉結構做嵌入式 Flash | 只需 2–3 道額外光罩；8Mb 已有，開發 16Mb；耐寫 10 萬次；易整合進 HV／BCD |
| RRAM（1T1R） | 一顆選擇電晶體＋位於 M2／M3 間的 TaOx／Ta2O5 電阻層；Forming 後以氧空缺形成導電絲，Set／Reset 雙極切換高低阻態 | 後段（BEOL）製程，不動前段 SPICE；2 道非關鍵光罩；可直接位元組寫入（類 EEPROM）；可控導電絲大小做多階（MLC）供記憶體內運算 |
| MRAM | 磁性穿隧接面切換阻態 | 速度快、可當快取、抗輻射；讀取感測視窗窄；磁場干擾是弱點 |
| NeoPUF | 兩顆並聯、設計相同的電晶體同時加高壓，氧化層較弱的一顆先形成穿隧路徑，另一顆應力隨即解除（自我抑制），各 50% 機率讀成 0 或 1；此「註冊（enrollment）」後永久固定 | 不需 helper data；全 PVT 角落位元錯誤率 0；μs 級就緒；不留物理痕跡；抗伽瑪輻射；繼承 NeoFuse 的製程驗證，5nm～0.15µm 可量產 |
| Secure OTP | NeoPUF 嵌入 NeoFuse 陣列：PUF 碼做裝置唯一金鑰，並對資料與位址做逐顆不同的擾碼；搭配環形振盪器動態熵源 | 防護設計：關鍵訊號走低層金屬、電源走上層；隱藏介面與假腳位；保留金屬層做屏蔽；經第三方安全評估 |
| PUFrt／PUFcc（原名 PUFiot） | PUFrt＝Secure OTP＋PUF＋TRNG＋防竄改外殼，透過 APB 介面使用；PUFcc 再加密碼引擎（AES-256／SM4、SHA-2／SM3、ECC P-256／SM2、RSA、HMAC／CMAC、HKDF、金鑰包裝）、內建序列器微碼與 AXI／AHB DMA | 不需 CPU、作業系統或開機碼即可執行；密碼引擎通過 NIST CAVP；可接 Arm TrustZone、RISC-V MultiZone |
| 快閃記憶體保護 | PUFef（嵌入式 Flash，RC6 8 回合或類 AES 輕量密碼，支援就地執行）、PUFxip（外部 NOR，AES-XTS 就地執行）、PUFenc（外部 NAND，AES-GCM，把出廠共用金鑰轉成逐顆唯一金鑰） | 用 PUF 唯一金鑰讓 SoC 與 Flash 配對，攻破一顆不能複製到全部；PUFef 刻意選「剛好夠用」的輕量密碼，因 eFlash 寫抹次數（約 2^20）本身就限制了選擇明文攻擊 |

**與一般記憶體的差異**：eNVM 的門檻不在記憶胞材料本身，而在「同一個 IP 要在數百個製程平台上穩定量產」。這牽涉每個製程的高溫烘烤驗證、周邊高壓電路（charge pump）在低電壓元件上的設計，以及 ECC／備援／DFT 測試介面的取捨。力旺強調的優勢是「純邏輯製程相容、零或極少額外光罩、可跨晶圓廠移轉」，晶圓廠自有方案則綁定單一廠。（來源：[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]、[[video_力旺_嵌入式ReRAM_2021-03-24]]）

## 關鍵參數／判斷指標

| 指標 | 意義 | 投資觀察 |
|---|---|---|
| 先進製程驗證節點 | NeoFuse 已在 TSMC N4P 完成 OTP＋PUF 驗證（2024-01），N5A 隨後；N3／N3P 開發中，SRAM 修復簡報列至 N3E 與 N2P 奈米片 | 先進節點每片晶圓權利金較高；進度領先代表 design-win 先卡位 |
| OTP 對 eFuse 面積比 | 64Kb OTP 只占 eFuse 的 11%；相同配線距離下 eFuse 等效面積是 OTP 的 50 倍以上 | AI 晶片 SRAM 越大，替換 eFuse 的經濟誘因越強 |
| 修補容量需求 | AI／LLM／NPU 讓 SRAM 從數 MB 增至數十 MB 以上，修補 OTP 需 32Kb、64Kb 甚至更大 | 單顆晶片 OTP 容量提高，授權與權利金基數同步放大 |
| 場域可程式化 | OTP 寫入能量低，可在 CP、FT、3D／TSV 組裝後、伺服器或車上增量修補 | Chiplet／CoWoS 封裝後修補是新需求（2.5D／3D 晶圓級無法完整測試） |
| 額外光罩數 | NeoFuse 0 道；NeoFlash、RRAM、MRAM 約 2–3 道 | 光罩少則成本低、導入快，是晶圓廠願意採用第三方 IP 的關鍵 |
| 新平台開發週期 | RRAM 在新平台約 1.5–2 年（設計 13–17 週＋試產 13–17 週＋驗證 22–26 週）；在已驗證平台客製約 1 年內 | 新興記憶體貢獻權利金的時間差長 |
| 車用等級 | 讀取最高可拉到 175°C；ECC、備援、位址同位檢查、參考電流監控、雙核心鎖步；符合 ISO 26262 ASIL-B／ASIL-D | 車用設計週期長但黏著度高 |
| PUF 品質 | 漢明權重 50%（隨機）、晶片間漢明距離約 0.5（唯一）、同晶片重讀差異 0（穩定）、不需 helper data、良率 100% | NeoPUF 不需糾錯電路，面積與功耗低於需要穩定化的 SRAM PUF，是先進製程的競爭點 |
| 安全認證 | 密碼引擎 NIST CAVP；PUFrt 第三方弱點評估；2021 年時實體滲透測試進行中 | 認證決定能否進入資料中心、車用與政府標案，也是後續 OCP S.A.F.E. 的前身 |
| 金鑰佈建成本 | PUF 在晶片內生成唯一金鑰，不需 HSM 與認證無塵室注入金鑰 | 省下的供應鏈成本是客戶改用 PUF 的主要理由之一 |

## 產業動能

- **AI 晶片 SRAM 修復改用 OTP**：2025-02-26 力旺與西門子 Tessent 發表預整合的 SRAM 修復工具集，以 NeoFuse 取代 eFuse；力旺稱已有多家客戶整合，並把 Chiplet 封裝後修補、跨晶粒（IEEE 1500）修補視為下一步。（[[video_力旺_SRAM修復_TessentMBIST與NeoFuse_2025-02-26]]）
- **NeoFuse 進入 4nm**：2024-01-17 力旺稱 OTP 與 PUF 已在 [[2330_台積電（市）]] N4P 完成驗證，16nm 以下已有逾 70 個 tape-out 進入量產，並自稱是唯一在 7nm 以下量產的 OTP 技術（公司說法）。SRAM 修復需求來自美、中、日、韓客戶，大型 design house 與新創都有。（[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]）
- **車用 zonal 架構與軟體定義汽車**：2024-06-11 力旺把 OTP／MTP 定位在 DDI、TDDI、CIS／ISP、ECU／MCU、乙太網路交換器與 PMIC，NeoFlash 鎖定 MCU 程式碼儲存與 OTA；車用 OTP／MTP 覆蓋 0.25µm 至 90nm BCD、55nm HV，NeoFuse 覆蓋 0.13µm 至 N5、N4P、N5A。（[[video_力旺_車用NVM與安全IP_2024-06-11]]）
- **PUF 從單一 IP 走向信任根子系統**：2021-06 力旺子公司 PUFsecurity 在 2020 年初推出 PUFrt 後，再加上序列器與密碼引擎做成 PUFiot（後改名 PUFcc）；2021-09 示範在 [[6533_晶心科（市）]] RISC-V 評估板上把 SoC 與 SPI Flash 配對安全開機，並稱多數客戶用 [[ARM.US(arm)]] 平台、可與 Arm CryptoCell 整合。（[[video_力旺_PUFiot安全協同處理器_2021-06-08]]、[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **安全供應鏈**：PUFcc 以「啟用碼＋硬體唯一金鑰」配對控制超量生產與仿冒，支援零接觸金鑰佈建、FIDO Device Onboard 與報廢時金鑰銷毀（zeroization）。（[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **快閃記憶體保護**：2022-07 推出 PUFef／PUFxip／PUFenc 三種方案；PUFef 與 [[2303_聯電（市）]] 完成 55nm eFlash 共同開發（巨集＋測試晶片），PUFcc 覆蓋 0.15µm 至 6nm。（[[video_力旺_PUF快閃記憶體保護方案_2022-07-12]]）
- **Secure OTP 與政策推力**：2023-04 力旺以美國國家網路安全戰略（2023-03）說明製造商責任轉向晶片層硬體防護，主打 Secure OTP 用於 AI 模型安全開機與防資料投毒。（[[video_力旺_PUF嵌入式NVM_SecureOTP_2023-04-25]]）
- **RRAM／MRAM 接手 28nm 以下 eFlash**：RRAM 已在 [[2303_聯電（市）]] 40nm ULP（4Mb）與 22nm ULP（16Mb）完成驗證，記憶胞技術授權自 Panasonic；MRAM 採數家美國公司的記憶胞、與主要晶圓廠驗證中，目標 32Mb。（[[video_力旺_RRAM與MRAM設計服務_2023-10-18]]、[[video_力旺_嵌入式ReRAM_2021-03-24]]）

## 概念股／族群

| 類型 | 廠商 | 角色 | 觀察點 |
|---|---|---|---|
| eNVM／安全 IP | [[3529_力旺（市）]] | NeoBit／NeoFuse／NeoEE／NeoMTP／NeoFlash、RRAM／MRAM 設計服務、PUFsecurity 信任根 | 先進節點 OTP 權利金、SRAM 修復與 PUF 滲透率 |
| 晶圓代工（先進） | [[2330_台積電（市）]] | NeoFuse／PUF 驗證平台（N7～N3、N4P、N5A、N2P） | 先進製程投片量決定權利金基數 |
| 晶圓代工（成熟／特殊） | [[2303_聯電（市）]] | RRAM 40nm／22nm ULP 驗證平台 | 新興記憶體能否從驗證走到量產 |
| 同業／替代 | [[SNPS.US(synopsys)]] | 記憶體 IP、SRAM PUF（Intrinsic ID） | eFuse 與 SRAM PUF 路線的競爭 |
| CPU 架構生態系 | [[ARM.US(arm)]]、[[6533_晶心科（市）]] | PUFcc 整合對象（Arm TrustZone／CryptoCell、RISC-V 評估板示範） | 信任根是否被寫進公版子系統 |

> [!note] 信心水準
> 技術規格與驗證節點來自力旺官方 Webinar（公司說法，信心中高）；逐字稿為 YouTube 自動字幕，數字可能有辨識誤差（例如「below 16nm」字幕為 60nm、「175°C」字幕為 10075），引用前以官網或法說覆核。各平台的實際量產規模與權利金貢獻未揭露。

## 技術瓶頸／風險

- **先進製程電壓下降**：5／4nm 的中壓元件電壓從 1.8V 降到 1.2V，charge pump 要在相近電壓與更薄閘極下產生寫入高壓，周邊電路設計難度提高。（[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]）
- **晶圓廠自有方案競爭**：eFuse 是晶圓廠預設方案，設計流程與 DFT 工具原本都綁 eFuse；第三方 IP 要靠工具整合（如 Tessent）降低轉換成本。
- **新興記憶體量產時程長**：RRAM／MRAM 每個新平台要 1.5–2 年；MRAM 有磁場干擾問題，車用 150°C 等級仍在驗證，貢獻權利金的時間難預估。（[[video_力旺_RRAM與MRAM設計服務_2023-10-18]]）
- **安全認證與信任門檻**：安全 IP 要靠第三方滲透測試與標準認證才能進資料中心與政府標案；2021 年 PUFcc 的實體滲透測試仍在進行中，認證進度會決定導入速度。（[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **記憶胞技術外部授權**：RRAM 記憶胞授權自 Panasonic、MRAM 用美國公司的記憶胞，力旺的角色偏周邊電路與設計服務，護城河不如 NeoFuse 自有記憶胞深。

## 相關技術

- [[分析_力旺PUF原理與SRAMPUF競爭_20261207]] — NeoPUF 原理與 SRAM PUF 路線比較
- [[技術_NAND快閃記憶體]] — 外掛式非揮發性記憶體對照
- [[技術_HBM高頻寬記憶體]] — AI 晶片記憶體需求背景

## 來源

- [[video_力旺_SRAM修復_TessentMBIST與NeoFuse_2025-02-26]] — 力旺 Webinar，2025-02-26
- [[video_力旺_車用NVM與安全IP_2024-06-11]] — 力旺 Webinar，2024-06-11
- [[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]] — 力旺／PUFsecurity Webinar，2024-01-17
- [[video_力旺_RRAM與MRAM設計服務_2023-10-18]] — 力旺 Webinar，2023-10-18
- [[video_力旺_嵌入式ReRAM_2021-03-24]] — 力旺 Webinar，2021-03-24
- [[video_力旺_PUF嵌入式NVM_SecureOTP_2023-04-25]] — 力旺 Webinar，2023-04-25
- [[video_力旺_PUF快閃記憶體保護方案_2022-07-12]] — 力旺／PUFsecurity Webinar，2022-07-12
- [[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]] — PUFsecurity Webinar，2021-09-29
- [[video_力旺_PUFiot安全協同處理器_2021-06-08]] — PUFsecurity Webinar，2021-06-08

## 相關頁面

- [[3529_力旺（市）]]
- [[2330_台積電（市）]]
- [[2303_聯電（市）]]
- [[6533_晶心科（市）]]
- [[ARM.US(arm)]]
