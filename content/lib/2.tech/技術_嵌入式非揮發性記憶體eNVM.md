---
title: 技術_嵌入式非揮發性記憶體eNVM
tags:
  - 產業/半導體
  - 公司/力旺
maturity: mature
updated: 2026-12-09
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
  - PUFuid
  - PUFtrng
  - PUFkeyst
  - EcoBit
  - IP Merge
  - Phantom GDS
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
| NeoEE（EEPROM 型 MTP） | 寫入與抹除都用 FN 穿隧，功耗與電晶體應力低；共用的類比／高壓區塊最多帶 4 個記憶體巨集，可各自啟用、平行或分時讀寫 | 耐寫 10 萬次、無寫入／抹除／讀取干擾；5V 與 3.3V 兩類，工作溫度 125°C 以上；可做位元組／字／頁（128 位元）寫入，介面相容傳統 EEPROM |
| NeoMTP（Flash 型 MTP） | 中密度、可多次寫入 | 100% 邏輯製程相容、零額外光罩（如 TSMC 90nm BCD），定位在 NeoEE 與 NeoFlash 之間 |
| 類比 NVM（記憶體內運算） | 以 floating-gate 記憶胞存多階電流當神經網路權重，在陣列中直接做乘加（MAC） | 4 位元（16 階）至 5 位元（32 階）；推論能耗較傳統架構省 10–1,000 倍；耐寫僅 10–1,000 次，2021 年仍在 SoC 驗證 |
| 功能安全機制 | 測試模式監看參考電流、開機讀已知圖樣、外部參考電流讀取邊界、位址錯誤偵測、雙核心鎖步（兩份互補資料＋ECC 比對） | 分消費級、AEC-Q100 Grade 0 零失效、ISO 26262 ASIL-B、ASIL-D 四級；依 FMEA／FMEDA 與安全手冊設計 |
| SRAM 修復子系統 | Tessent MBIST 測試 → BIRA 分析 → BISR 暫存 → 壓縮寫入 OTP；開機讀回取代缺陷位元 | OTP 本身先自我修復到 100% 良率；預先整合介面（APB、TDR、auto-load、MBISR）讓設計者直接替換 eFuse |
| NeoFlash（SONOS eFlash） | 以 SONOS 電荷捕捉結構做嵌入式 Flash | 只需 2–3 道額外光罩；8Mb 已有，開發 16Mb；耐寫 10 萬次；易整合進 HV／BCD |
| RRAM（1T1R） | 一顆選擇電晶體＋位於 M2／M3 間的 TaOx／Ta2O5 電阻層；Forming 後以氧空缺形成導電絲，Set／Reset 雙極切換高低阻態 | 後段（BEOL）製程，不動前段 SPICE；2 道非關鍵光罩；可直接位元組寫入（類 EEPROM）；可控導電絲大小做多階（MLC）供記憶體內運算 |
| MRAM | 磁性穿隧接面切換阻態 | 速度快、可當快取、抗輻射；讀取感測視窗窄；磁場干擾是弱點 |
| NeoPUF | 兩顆並聯、設計相同的電晶體同時加高壓，氧化層較弱的一顆先形成穿隧路徑，另一顆應力隨即解除（自我抑制），各 50% 機率讀成 0 或 1；此「註冊（enrollment）」後永久固定 | 不需 helper data；全 PVT 角落位元錯誤率 0；μs 級就緒；不留物理痕跡；抗伽瑪輻射；繼承 NeoFuse 的製程驗證，5nm～0.15µm 可量產 |
| Secure OTP | NeoPUF 嵌入 NeoFuse 陣列：PUF 碼做裝置唯一金鑰，並對資料與位址做逐顆不同的擾碼；搭配環形振盪器動態熵源 | 防護設計：關鍵訊號走低層金屬、電源走上層；隱藏介面與假腳位；保留金屬層做屏蔽；經第三方安全評估 |
| PUFrt／PUFcc（原名 PUFiot） | PUFrt＝Secure OTP＋PUF＋TRNG＋防竄改外殼，透過 APB 介面使用；PUFcc 再加密碼引擎（AES-256／SM4、SHA-2／SM3、ECC P-256／SM2、RSA、HMAC／CMAC、HKDF、金鑰包裝）、內建序列器微碼與 AXI／AHB DMA | 不需 CPU、作業系統或開機碼即可執行；密碼引擎通過 NIST CAVP；可接 Arm TrustZone、RISC-V MultiZone |
| 快閃記憶體保護 | PUFef（嵌入式 Flash，RC6 8 回合或類 AES 輕量密碼，支援就地執行）、PUFxip（外部 NOR，AES-XTS 就地執行）、PUFenc（外部 NAND，AES-GCM，把出廠共用金鑰轉成逐顆唯一金鑰） | 用 PUF 唯一金鑰讓 SoC 與 Flash 配對，攻破一顆不能複製到全部；PUFef 刻意選「剛好夠用」的輕量密碼，因 eFlash 寫抹次數（約 2^20）本身就限制了選擇明文攻擊 |

![[video_力旺_IoT低電壓讀取NVM_2020-03-25_0008.png]]

圖說：力旺四條邏輯製程 NVM 產品線對照（2020）。NeoFuse 是反熔絲 OTP，容量可到 4Mb 以下，但寫入後無法預先測試記憶胞；NeoBit 是 floating-gate OTP，高密度版 512Kb、超高密度版 16Mb 以下，可在 CP 完整測試。NeoMTP 耐寫 1K～10K 次、容量 512Kb 以下；NeoEE 耐寫 1K～100K 次、容量 4Kb 以下。四者額外光罩數都是 0。（來源：[[video_力旺_IoT低電壓讀取NVM_2020-03-25]]，力旺投影片第 8 頁）

![[video_力旺_DRAM製程NVM_IP_2019-06-05_0022.png]]

圖說：NeoFuse 的 2T1V 記憶胞。字元線（WL）與隨動線（FL）兩顆電晶體串接（cascode），擋住寫入高壓、保護字元線，也降低 GIDL 漏電；AF 是真正被擊穿的反熔絲電容（可做成無通道的變容器）。這個結構讓寫入一次就成功、不需重寫，已從 0.15µm 做到 7nm FinFET，且不需額外光罩。（來源：[[video_力旺_DRAM製程NVM_IP_2019-06-05]]，力旺投影片第 22 頁）

![[video_力旺_PUF與區塊鏈影像防竄改_2020-12-17_0009.png]]

圖說：NeoFuse 反熔絲 OTP 的兩個狀態。初始為「1」：閘極氧化層只有少量懸鍵（dangling bond），能障寬、沒有穿隧電流；寫入時在閘極加高壓，高能電荷打斷氧化層鍵結、產生大量新懸鍵（綠點），形成從汲極到閘極的穿隧電流，讀為「0」且終生保持。NeoPUF 就是把兩顆這樣的記憶胞並聯，看哪一顆先形成穿隧路徑。（來源：[[video_力旺_PUF與區塊鏈影像防竄改_2020-12-17]]，力旺投影片第 9 頁）

![[video_力旺_PUF嵌入式NVM_SecureOTP_2023-04-25_0008.png]]

圖說：eFuse 與 NeoFuse 寫入後的實拍對照（力旺稱為「看不見的資料」）。左為傳統 eFuse，燒斷處在顯微影像上清楚可見（紅框）；右為 NeoFuse 陣列，黃框內是已寫入的記憶胞，外觀與未寫入者沒有差別。講者說明 eFuse 斷點用 TEM 或 SEM 就能看出，NeoFuse 寫入前後則分辨不出，因此金鑰不易被物理反向讀出，力旺稱之為內在資料保護（intrinsic data protection）。右側列出 NeoFuse 的應用：顯示驅動、PMIC、感測器、相機、MCU、多媒體、車用、RFID、DRAM、連網晶片。（來源：[[video_力旺_PUF嵌入式NVM_SecureOTP_2023-04-25]]，力旺投影片第 8 頁，影片 06:18）

![[video_力旺_PUFrt硬體信任根_2020-06-24_0009.png]]

圖說：PUFrt 整合巨集的分層。最上層 PRTC 是標準 APB 介面與讀寫權限控制；中間 PUFtrng（動態熵、真亂數）與 PUFuid（靜態熵、晶片唯一 ID）；下層 PUFkeyst 是以 PUF 自我加密的 OTP 金鑰儲存；最底層是 NeoFuse／NeoPUF 硬巨集，外圍加上完整防竄改設計。數位部分約 4 萬 gate。（來源：[[video_力旺_PUFrt硬體信任根_2020-06-24]]，PUFsecurity 投影片第 9 頁）

![[video_力旺_車用NVM的ASIL-D功能安全認證_2019-09-25_0013.png]]

圖說：ASIL-D 等級 NVM 的「雙核心鎖步」。兩塊 NVM（NVM 1 為主、NVM 2 為從）存互補資料、同時收到相同指令，各自先經 SECDED ECC（單位元更正、雙位元偵測），再由比較器比對輸出並回報狀態；另有 ECC 檢查模式與比較器檢查模式，可定期注入測試圖樣確認安全機制本身沒壞。目標是單位元讀取錯誤要偵測並修正、雙位元錯誤要偵測並告警。（來源：[[video_力旺_車用NVM的ASIL-D功能安全認證_2019-09-25]]，力旺投影片第 13 頁）

![[video_力旺_PMIC用NVM_2017-08-30_0015.png]]

圖說：NVM 在 PMIC 的六種用途。類比電路校正（Trimming，參考電壓、輸出電壓與電流微調）、晶片 ID 與序號、參數設定（開關機時序、溫度保護）、加密金鑰、功能選擇（同一顆晶粒以 OTP 開關功能做出多個型號），以及 MCU 程式碼儲存。後者需要 MTP 或 Flash 才能更新韌體。（來源：[[video_力旺_PMIC用NVM_2017-08-30]]，力旺投影片第 15 頁）

**與一般記憶體的差異**：eNVM 的門檻不在記憶胞材料本身，而在「同一個 IP 要在數百個製程平台上穩定量產」。這牽涉每個製程的高溫烘烤驗證、周邊高壓電路（charge pump）在低電壓元件上的設計，以及 ECC／備援／DFT 測試介面的取捨。力旺強調的優勢是「純邏輯製程相容、零或極少額外光罩、可跨晶圓廠移轉」，晶圓廠自有方案則綁定單一廠。（來源：[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]、[[video_力旺_嵌入式ReRAM_2021-03-24]]）

## 關鍵參數／判斷指標

| 指標 | 意義 | 投資觀察 |
|---|---|---|
| 先進製程驗證節點 | NeoFuse 已在 TSMC N4P 完成 OTP＋PUF 驗證（2024-01），N5A 隨後；N3／N3P 開發中，SRAM 修復簡報列至 N3E 與 N2P 奈米片 | 先進節點每片晶圓權利金較高；進度領先代表 design-win 先卡位 |
| OTP 對 eFuse 面積比 | 64Kb OTP 只占 eFuse 的 11%；相同配線距離下 eFuse 等效面積是 OTP 的 50 倍以上 | AI 晶片 SRAM 越大，替換 eFuse 的經濟誘因越強 |
| 修補容量需求 | AI／LLM／NPU 讓 SRAM 從數 MB 增至數十 MB 以上，修補 OTP 需 32Kb、64Kb 甚至更大 | 單顆晶片 OTP 容量提高，授權與權利金基數同步放大 |
| 場域可程式化 | OTP 寫入能量低，可在 CP、FT、3D／TSV 組裝後、伺服器或車上增量修補 | Chiplet／CoWoS 封裝後修補是新需求（2.5D／3D 晶圓級無法完整測試） |
| 額外光罩數 | NeoFuse 0 道；NeoFlash、RRAM、MRAM 約 2–3 道 | 光罩少則成本低、導入快，是晶圓廠願意採用第三方 IP 的關鍵 |
| NeoFuse 新平台開發週期 | 設計 12 週→投片→特性化 6～8 週→驗證批投片→驗證 12 週（含封裝），合計 30～32 週加兩段晶圓製造期；晶圓廠提供設計規則、SPICE、DRC／LVS 檔，力旺提供 GDSII 與測試文件 | 從開案到驗證完成約一年，再加客戶設計導入與量產，權利金遞延是 IP 營收的結構性時差 |
| 低電壓讀取 | NeoFuse 在 TSMC 22ULL 單一 VDD 讀取可低到 0.6V、55nm ULP eFlash 0.81V；NeoBit 0.18µm 0.9V；NeoEE（0.11µm）讀取電流 4.5µA，適合由讀取器天線供電的 RFID | 電池供電感測器、RFID／NFC、穿戴裝置要求低電壓與低功耗，是成熟製程 OTP／MTP 的量大應用 |
| DRAM 修補 OTP | 25nm DRAM 製程 NeoFuse：40Kb、0.22mm²（含 charge pump）、每位元寫入 20µs、讀取 60ns、135°C 保存逾 10 年，2019 年已量產 | DRAM 密度提高使缺陷對良率影響放大；以反熔絲取代雷射熔斷的多晶矽／金屬熔絲，封裝後仍可修補 |
| 新平台開發週期（RRAM） | RRAM 在新平台約 1.5–2 年（設計 13–17 週＋試產 13–17 週＋驗證 22–26 週）；在已驗證平台客製約 1 年內 | 新興記憶體貢獻權利金的時間差長 |
| 車用等級 | 讀取最高可拉到 175°C；ECC、備援、位址同位檢查、參考電流監控、雙核心鎖步；符合 ISO 26262 ASIL-B／ASIL-D | 車用設計週期長但黏著度高 |
| 製程平台覆蓋 | NeoEE 至 2022 年驗證逾 200 個 IP、46 個製程平台（另 26 個開發中），用於逾 300 款產品、約 100 萬片 8 吋晶圓 | 一個 IP 在多少晶圓廠／製程可用，決定客戶換廠彈性；力旺稱「晶圓廠產能吃緊時可隨客戶移轉」是相對晶圓廠自有方案的優勢 |
| NeoMTP 對傳統 MTP | NeoMTP 為 2T1C 單層多晶矽：熱電子注入寫入、獨立抹除閘以 FN 穿隧抹除，零額外光罩、−40～150°C 可寫抹；對手常見的通道熱電子寫入＋能帶熱電洞抹除需 2～3 道光罩，大容量時整顆寫入時間約為 NeoMTP 的 10 倍 | 不動晶圓廠基準製程就能導入，是 BCD 平台快速擴點的原因；2018 年 NeoMTP 已在 9 家晶圓廠、0.18µm BCD 至 55nm HV 提供 |
| 低功耗 MTP 選型（2017） | 邏輯製程 floating-gate MTP 寫抹窗口最大、讀取不需精密偏壓，讀取功耗最低；FN 穿隧寫入電流近零但需約 10V。新興記憶體（FRAM、RRAM、MRAM）寫入只需 2～3V、數十奈秒，但寫入電流高約四個數量級，FRAM 讀取具破壞性。NeoEE 讀取每位元組 <30µA（1MHz），EcoBit 在 0.9V 寫入約 3.2µA | 8Kb 以下的 IoT、RFID、無線 MCU 是邏輯 MTP 的甜蜜點，16Kb 是與 NeoMTP 的交叉點；40nm 以下 32KB 級需求則交給嵌入式 Flash 或 RRAM |
| IP 導入交付 | 已驗證平台新巨集設計約 8 週；前端設計套件（規格書、應用說明、行為模型、初版 LEF）3 週內；設計套件含 Verilog 模型、Synopsys Liberty、Phantom GDS（只有金屬層）與測試方法；投片前至少 1 週提出 IP Merge 申請 | 客戶只拿 Phantom GDS 做繞線，完整 IP 層由晶圓廠在 IP Merge 時替換，晶圓廠因此掌握每片使用該 IP 的晶圓，可解釋按晶圓收權利金的機制（推論） |
| eFuse 面積拐點 | PMIC 的 eFuse 在約 4Kb 以上面積快速放大；NeoFlash 記憶胞約為 NeoMTP 的 1/6（需多 2～3 道光罩） | 電源控制器從數 Kb 走向數百 Kb，容量越大越有利 floating-gate OTP／MTP 與 NeoFlash 取代 eFuse |
| PMIC 記憶體密度 | 2010–2021 年逾 500 個 PMIC tape-out 顯示，製程由 180nm 進到 130nm BCD 後 OTP／MTP 密度明顯上升 | 智慧 PMIC 需存韌體與組態，單顆 IP 容量變大；8 吋產能吃緊推動 90／55nm、12 吋 BCD 專案 |
| PUF 品質 | 漢明權重 50%（隨機）、晶片間漢明距離約 0.5（唯一）、同晶片重讀差異 0（穩定）、不需 helper data、良率 100% | NeoPUF 不需糾錯電路，面積與功耗低於需要穩定化的 SRAM PUF，是先進製程的競爭點 |
| PUFrt 子模組規格（2020） | PUFuid 以 1Kb NeoPUF 產生 8 組 128 位元 ID，256 位元金鑰 <1µs 就緒；PUFtrng 每位元 0.38pJ、160Mb/s、<100µs 穩定，通過 NIST SP800-90B 與 SP800-22；PUFkeyst 為 4Kb NeoFuse，加位址擾碼與資料打散 | 金鑰「開機即就緒」，不必等 TRNG 的 100ms～1 秒熵穩定時間，也省掉 HSM 注入步驟 |
| NeoPUF 註冊條件 | 55nm 約 6V、7nm FinFET 約 4.5V（約 25MV/cm 電場），以標準 IO 元件做 charge pump；每位元註冊約 10µs；兩顆同時擊穿的機率約 50ppm，以單端感測處理 | 若客戶在 FT 用測試機註冊可省 charge pump 面積，但力旺建議保留晶片內 charge pump 以維持安全性 |
| 安全認證 | 密碼引擎 NIST CAVP；PUFrt 第三方弱點評估；2021 年時實體滲透測試進行中 | 認證決定能否進入資料中心、車用與政府標案，也是後續 OCP S.A.F.E. 的前身 |
| 金鑰佈建成本 | PUF 在晶片內生成唯一金鑰，不需 HSM 與認證無塵室注入金鑰 | 省下的供應鏈成本是客戶改用 PUF 的主要理由之一 |

## 產業動能

- **AI 晶片 SRAM 修復改用 OTP**：2025-02-26 力旺與西門子 Tessent 發表預整合的 SRAM 修復工具集，以 NeoFuse 取代 eFuse；力旺稱已有多家客戶整合，並把 Chiplet 封裝後修補、跨晶粒（IEEE 1500）修補視為下一步。（[[video_力旺_SRAM修復_TessentMBIST與NeoFuse_2025-02-26]]）
- **NeoFuse 進入 4nm**：2024-01-17 力旺稱 OTP 與 PUF 已在 [[2330_台積電（市）]] N4P 完成驗證，16nm 以下已有逾 70 個 tape-out 進入量產，並自稱是唯一在 7nm 以下量產的 OTP 技術（公司說法）。SRAM 修復需求來自美、中、日、韓客戶，大型 design house 與新創都有。（[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]）
- **車用 zonal 架構與軟體定義汽車**：2024-06-11 力旺把 OTP／MTP 定位在 DDI、TDDI、CIS／ISP、ECU／MCU、乙太網路交換器與 PMIC，NeoFlash 鎖定 MCU 程式碼儲存與 OTA；車用 OTP／MTP 覆蓋 0.25µm 至 90nm BCD、55nm HV，NeoFuse 覆蓋 0.13µm 至 N5、N4P、N5A。（[[video_力旺_車用NVM與安全IP_2024-06-11]]）
- **低功耗 MTP 與新興記憶體（2017-12）**：力旺引 Grand View Research 稱 2022 年嵌入式 NVM 市場約 4.7 億美元、EEPROM 年複合成長逾 15%；IoT 讓低功耗 MTP 從 RFID 擴到被動式感測器、電池裝置與能量採集裝置。NeoEE 已有逾 30 家客戶、90 項產品採用，用於取代外掛 EEPROM、PMIC 高溫寫入、2.4GHz 裝置配對，在 8 家晶圓廠 0.35µm BCD 至 0.11µm 邏輯製程提供；EcoBit 是給被動 RFID（EPC Class 1 Gen 2）的超低功耗 MTP，首批在華虹 0.11µm。當時 FRAM、RRAM、MRAM 在 40nm 以下開始競爭，40nm RRAM 有兩家以上晶圓廠在開發。（[[video_力旺_低功耗與超低功耗MTP_2017-12-13]]）
- **Fabless 導入流程（2018-11）**：力旺稱與逾 20 家晶圓廠、10 家 IDM 合作，逾 390 個平台已驗證，服務逾 1,400 家客戶、逾 100 種應用；例如 TSMC 40nm HV 16Kb NeoFuse 已有多家 OLED 驅動 IC 客戶投片，GF 0.13µm BCD Lite 8K×32 NeoMTP（2.5mm²、53ns）通過車用 Grade 1。（[[video_力旺_Fabless矽智財使用指南_2018-11-21]]）
- **PMIC 與車用起步（2017）**：2017-08 力旺稱 PMIC 市場 2022 年約 350 億美元（2016–2022 年 CAGR 約 8.1%），iPhone 7 與 LG G5 拆解各有 3 顆 PMIC，幾乎每支 iPhone 與 Android 手機都含其 IP；NeoFuse 讓客戶省掉生產流程中的高溫烘烤，NeoMTP 與 [[GFS.US(globalfoundries)]]、[[000660.KR(sk_hynix)]] 合作開發（SK 海力士 0.13µm BCD 512Kb，讀取 40ns）。2017-10 車用場次稱每車半導體含量 2018 年約 610 美元、車用 IC 市場 2019 年 291 億美元；累計出貨逾 1,800 萬片晶圓，0.25／0.18／0.13µm 車用平台已驗證，下一步 16／12nm FinFET；NeoBit（0.18µm BCD）、NeoEE（0.11µm BCD，1.8～5.5V）、NeoFuse（28nm HKMG）均有 150°C 保存 10 年規格，並有一顆 NeoEE 在 0.11µm BCD 驗證 175°C。（[[video_力旺_PMIC用NVM_2017-08-30]]、[[video_力旺_車用強固型eNVM_2017-10-26]]）
- **USB Type-C、無線充電推動 BCD 製程 MTP（2018–2019）**：USB PD 控制器與無線充電器內建 MCU，需存可程式輸出電壓、線圈異物偵測（FOD）參數與韌體，且 USB-IF 有韌體更新與認證規範，推升 MTP／Flash 與 PUF 需求。電源控制器製程由 0.18／0.13µm BCD 往 90nm、55nm BCD 移動，eNVM 容量由數 Kb 增至數百 Kb。NeoMTP 首顆車用 IP 在 GlobalFoundries 0.13µm BCD Lite 通過 AEC-Q100 Grade 1（以 175°C 測試，Grade 0 開發中）；NeoFlash 已在 GlobalFoundries 0.11／0.18µm、[[2330_台積電（市）]] 與 [[5347_世界先進（市）]] 0.16µm 驗證；在已驗證 NeoFuse 的 BCD 平台加上 NeoPUF 約只需 6 週設計。（[[video_力旺_BCD製程NeoMTP_2018-05-23]]、[[video_力旺_MCU電源控制器eNVM_2019-03-20]]）
- **ASIL-D 認證（2019-09）**：NeoBit AS 系列與 NeoEE AS 系列以「脫離情境的安全元件」（SEooC）開發，2019-09 取得 TÜV Rheinland 的 ISO 26262 ASIL-D 與 IEC 61508 SIL3 認證，交付安全手冊、FMEDA、相依失效分析等文件；NeoMTP 計畫自 4Q19 開始驗證。力旺說明 AEC-Q100 合格與功能安全是兩件事：只過 AEC-Q100 的 IP 在 ISO 26262 下只算 QM 等級。（[[video_力旺_車用NVM的ASIL-D功能安全認證_2019-09-25]]）
- **指紋感測器（2018-08）**：力旺引 CCID 數據稱指紋 IC 出貨由 2013 年 5,372 萬顆增至 2018 年約 11 億顆，並預期 3D 臉部辨識出現後將見頂，業者轉向智慧門鎖、筆電、身分證／信用卡與車用。指紋 IC 多在 8 吋 0.11～0.35µm 邏輯、混合訊號、HV、CIS 製程，用約 1Kb 低密度 OTP 存感測陣列校正值與 ID；2017 年底全球 17 家指紋 IC 客戶採用力旺 IP，中國客戶最多。趨勢是提高 NVM 密度做全陣列校正，並改用 MTP 在 IC 測試、模組組裝、手機組裝三階段分次校正。（[[video_力旺_指紋感測器Logic_NVM_2018-08-15]]）
- **DRAM 修補（2019-06）**：DRAM 從 1x／1y nm 持續微縮、晶粒面積維持約 40mm² 而容量增加三倍以上，缺陷對良率的影響放大；力旺以不使用 DRAM 記憶胞的 NeoFuse 取代雷射熔斷的多晶矽／金屬熔絲做修補，25nm DRAM 製程 40Kb 巨集已量產。（[[video_力旺_DRAM製程NVM_IP_2019-06-05]]）
- **IoT 與 AI 的 OTP 需求（2019-12）**：IoT 要小面積、低功耗與基本安全，力旺建議 1Kb～512Kb、0.18µm～22nm；AI 晶片要高效能運算與模型保護，建議 1Kb～128Kb、28～7nm，車用場景需 −40～150°C 與 ISO 26262。NeoFuse 的安全特性包括抗 UV／電磁攻擊、SEM／TEM 看不出寫入狀態、相鄰記憶胞的 OD 與 poly 連在一起使被動電壓對比（PVC）攻擊無法辨識，安全性經 Riscure 評估。（[[video_力旺_IoT與AI安全OTP_2019-12-11]]）
- **RFID 與感測器的低電壓 NVM（2020-03、2022-09）**：力旺 2020-03 引研究稱 RFID 標籤市場年複合成長 15.7%、感測器市場由 2017 年 1,390 億美元增至 2025 年 2,870 億美元，低電壓 NVM 用於序號、校正與參數設定，NeoBit、NeoFuse、NeoEE 都有 1V 以下讀取方案；2022-09 再推 1V 以下、寬溫的超低電壓 OTP。（[[video_力旺_IoT低電壓讀取NVM_2020-03-25]]、[[video_力旺_IoT超低電壓OTP_2022-09-28]]）
- **NeoPUF 起點（2017–2018）**：2017-07 力旺首次對外介紹 NeoPUF，稱已在 55nm 驗證、28nm 與 7nm 實作中，凡有 NeoFuse 的平台都可加上；當時已有客戶在 BCD 製程用於電源類應用。2018-03 於 ISSCC 發表「競爭型氧化層擊穿」PUF：64Kb 巨集、−40～175°C 無位元錯誤、1.4 倍加速電壓 125°C HTOL 1,000 小時無位元翻轉，驗證平台含 TSMC 55ULP、UMC 55ULP／55eFlash、SMIC 55LL、UMC 28HPC+、TSMC 7nm FinFET。（[[video_力旺_NeoPUF簡介_2017-07-12]]、[[video_力旺_氧化層崩潰競爭型PUF_ISSCC2018_2018-03-07]]）
- **PUFsecurity 成立與 PUFrt（2019–2020）**：PUFsecurity 於 2019-05 成立，是力旺的純 IP 子公司；2020-06 推出首顆產品 PUFrt，整合 PUFuid、PUFtrng、PUFkeyst 與 APB 控制介面，另提供免費評估的 IP GO 計畫與測試晶片。2020-08 示範 PUFrt 的應用：支援 TEE、金鑰包裝（KEK）、KDF 金鑰衍生、可撤銷的靜態熵池、安全開機、外部 Flash 資產保護與裝置配對防複製，並預告 9 月推出整合密碼引擎的 PUFiot。（[[video_力旺_PUFrt硬體信任根_2020-06-24]]、[[video_力旺_PUFrt安全應用_2020-08-19]]）
- **影像防竄改（2020-12）**：力旺提出在相機 ISP 內放 NeoPUF：出廠時由 PUF 碼產生公私鑰，把相機 UID 與公鑰發布到區塊鏈；拍攝時以私鑰加密影像，驗證時從區塊鏈下載公鑰解密，能解開即代表未被修改。訴求是 AI 讓影像更容易造假、影像作為法庭證據時需要證明原始性。（[[video_力旺_PUF與區塊鏈影像防竄改_2020-12-17]]）
- **PUF 從單一 IP 走向信任根子系統**：2021-06 力旺子公司 PUFsecurity 在 2020 年初推出 PUFrt 後，再加上序列器與密碼引擎做成 PUFiot（後改名 PUFcc）；2021-09 示範在 [[6533_晶心科（市）]] RISC-V 評估板上把 SoC 與 SPI Flash 配對安全開機，並稱多數客戶用 [[ARM.US(arm)]] 平台、可與 Arm CryptoCell 整合。（[[video_力旺_PUFiot安全協同處理器_2021-06-08]]、[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **安全供應鏈**：PUFcc 以「啟用碼＋硬體唯一金鑰」配對控制超量生產與仿冒，支援零接觸金鑰佈建、FIDO Device Onboard 與報廢時金鑰銷毀（zeroization）。（[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **快閃記憶體保護**：2022-07 推出 PUFef／PUFxip／PUFenc 三種方案；PUFef 與 [[2303_聯電（市）]] 完成 55nm eFlash 共同開發（巨集＋測試晶片），PUFcc 覆蓋 0.15µm 至 6nm。（[[video_力旺_PUF快閃記憶體保護方案_2022-07-12]]）
- **Secure OTP 與政策推力**：2023-04 力旺以美國國家網路安全戰略（2023-03）說明製造商責任轉向晶片層硬體防護，主打 Secure OTP 用於 AI 模型安全開機與防資料投毒。（[[video_力旺_PUF嵌入式NVM_SecureOTP_2023-04-25]]）
- **智慧 PMIC 推升密度與製程**：2022-03 力旺稱 PMIC 從單純電壓轉換變成要存演算法與韌體，BMS 的控制器、電量計、充電器各需不同 eNVM；8 吋產能吃緊讓 PMIC 往 90／55nm BCD 與 12 吋移動，NeoFlash 的甜蜜點是 90～40nm BCD 與 28nm 邏輯 MCU。NeoBit 與 NeoEE 於 2019 年取得 ISO 26262 ASIL-D 與 IEC 61508 SIL3 認證。（[[video_力旺_智慧PMIC的eNVM方案_2022-03-09]]）
- **NeoEE 取代外掛 EEPROM**：2023-01 力旺稱 NeoEE 自 2011 年推出，已用於 PMIC、顯示驅動、相機模組、MCU、指紋感測、車用與 RFID，主打取代外掛 EEPROM 做參數校正與韌體更新。（[[video_力旺_NeoEE可組態EEPROM_2023-01-11]]）
- **車用功能安全**：2021-07 力旺稱汽車電子成本占比從 1950 年代不到 1% 升到 2010 年後逾 35%，ADAS 多要求 ASIL-D，NeoBit 已備 ASIL-B／ASIL-D 方案。（[[video_力旺_車用功能安全NVM_2021-07-28]]）
- **類比記憶體內運算（早期研發）**：2021-12 力旺與晶圓廠合作開發 floating-gate 類比 NVM 做邊緣 AI 推論，模擬 MNIST 準確率 95–99%，當時與一家客戶做 SoC 驗證，尚無量產。（[[video_力旺_AI晶片類比NVM與記憶體內運算_2021-12-01]]）
- **RRAM／MRAM 接手 28nm 以下 eFlash**：RRAM 已在 [[2303_聯電（市）]] 40nm ULP（4Mb）與 22nm ULP（16Mb）完成驗證，記憶胞技術授權自 Panasonic；MRAM 採數家美國公司的記憶胞、與主要晶圓廠驗證中，目標 32Mb。（[[video_力旺_RRAM與MRAM設計服務_2023-10-18]]、[[video_力旺_嵌入式ReRAM_2021-03-24]]）

## 概念股／族群

| 類型 | 廠商 | 角色 | 觀察點 |
|---|---|---|---|
| eNVM／安全 IP | [[3529_力旺（市）]] | NeoBit／NeoFuse／NeoEE／NeoMTP／NeoFlash、RRAM／MRAM 設計服務、PUFsecurity 信任根 | 先進節點 OTP 權利金、SRAM 修復與 PUF 滲透率 |
| 晶圓代工（先進） | [[2330_台積電（市）]] | NeoFuse／PUF 驗證平台（N7～N3、N4P、N5A、N2P） | 先進製程投片量決定權利金基數 |
| 晶圓代工（成熟／特殊） | [[2303_聯電（市）]] | RRAM 40nm／22nm ULP 驗證平台 | 新興記憶體能否從驗證走到量產 |
| 晶圓代工（BCD／電源） | [[GFS.US(globalfoundries)]]、[[000660.KR(sk_hynix)]]、[[5347_世界先進（市）]] | NeoMTP（GF 0.13µm BCD Lite 車用 Grade 1、SK 海力士 0.13µm BCD 512Kb）、NeoFlash（GF 0.11／0.18µm、世界先進 0.16µm）驗證平台（2017–2019 年資料） | PMIC、USB PD、無線充電往 90／55nm BCD 遷移時的平台覆蓋 |
| 同業／替代 | [[SNPS.US(synopsys)]] | 記憶體 IP、SRAM PUF（Intrinsic ID） | eFuse 與 SRAM PUF 路線的競爭 |
| CPU 架構生態系 | [[ARM.US(arm)]]、[[6533_晶心科（市）]] | PUFcc 整合對象（Arm TrustZone／CryptoCell、RISC-V 評估板示範） | 信任根是否被寫進公版子系統 |

> [!note] 信心水準
> 技術規格與驗證節點來自力旺官方 Webinar（公司說法，信心中高）；逐字稿為 YouTube 自動字幕或 zucast 錄音的 Whisper 語音辨識，數字可能有辨識誤差，zucast 場次的數字已盡量對照投影片（例如「below 16nm」字幕為 60nm、「175°C」字幕為 10075），引用前以官網或法說覆核。各平台的實際量產規模與權利金貢獻未揭露。

## 技術瓶頸／風險

- **先進製程電壓下降**：5／4nm 的中壓元件電壓從 1.8V 降到 1.2V，charge pump 要在相近電壓與更薄閘極下產生寫入高壓，周邊電路設計難度提高。（[[video_力旺_NeoFuse與NeoPUF導入台積電N4P_2024-01-17]]）
- **晶圓廠自有方案競爭**：eFuse 是晶圓廠預設方案，設計流程與 DFT 工具原本都綁 eFuse；第三方 IP 要靠工具整合（如 Tessent）降低轉換成本。
- **新興記憶體量產時程長**：RRAM／MRAM 每個新平台要 1.5–2 年；MRAM 有磁場干擾問題，車用 150°C 等級仍在驗證，貢獻權利金的時間難預估。（[[video_力旺_RRAM與MRAM設計服務_2023-10-18]]）
- **安全認證與信任門檻**：安全 IP 要靠第三方滲透測試與標準認證才能進資料中心與政府標案；2021 年 PUFcc 的實體滲透測試仍在進行中，認證進度會決定導入速度。（[[video_力旺_PUFiot硬體信任根與安全供應鏈_2021-09-29]]）
- **溫度與耐寫的取捨**：MTP 的耐寫次數隨操作溫度上升而下降，10K 次以下、125°C 以下的規格較容易，100K 次或更高溫要額外記憶胞與寫入流程設計；車用高溫場景是主要難點。（[[video_力旺_NeoEE可組態EEPROM_2023-01-11]]）
- **記憶胞技術外部授權**：RRAM 記憶胞授權自 Panasonic、MRAM 用美國公司的記憶胞，力旺的角色偏周邊電路與設計服務，護城河不如 NeoFuse 自有記憶胞深。

## 相關技術

- [[分析_力旺PUF原理與SRAMPUF競爭_20261207]] — NeoPUF 原理與 SRAM PUF 路線比較
- [[技術_NAND快閃記憶體]] — 外掛式非揮發性記憶體對照
- [[技術_HBM高頻寬記憶體]] — AI 晶片記憶體需求背景
- [[技術_邊緣AI]] — 類比 NVM 記憶體內運算的應用場景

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
- [[video_力旺_NeoEE可組態EEPROM_2023-01-11]] — 力旺 Webinar，2023-01-11
- [[video_力旺_智慧PMIC的eNVM方案_2022-03-09]] — 力旺 Webinar，2022-03-09
- [[video_力旺_AI晶片類比NVM與記憶體內運算_2021-12-01]] — 力旺 Webinar，2021-12-01
- [[video_力旺_車用功能安全NVM_2021-07-28]] — 力旺 Webinar，2021-07-28
- [[video_力旺_PUF與區塊鏈影像防竄改_2020-12-17]] — 力旺 Webinar（zucast），2020-12-17
- [[video_力旺_PUFrt安全應用_2020-08-19]] — PUFsecurity Webinar（zucast），2020-08-19
- [[video_力旺_PUFrt硬體信任根_2020-06-24]] — PUFsecurity Webinar（zucast），2020-06-24
- [[video_力旺_氧化層崩潰競爭型PUF_ISSCC2018_2018-03-07]] — 力旺 Webinar（zucast，ISSCC 2018 論文），2018-03-07
- [[video_力旺_NeoPUF簡介_2017-07-12]] — 力旺 Webinar（zucast），2017-07-12
- [[video_力旺_IoT超低電壓OTP_2022-09-28]] — 力旺 Webinar（YouTube，僅描述與章節），2022-09-28
- [[video_力旺_IoT低電壓讀取NVM_2020-03-25]] — 力旺 Webinar（zucast），2020-03-25
- [[video_力旺_IoT與AI安全OTP_2019-12-11]] — 力旺 Webinar（zucast），2019-12-11
- [[video_力旺_DRAM製程NVM_IP_2019-06-05]] — 力旺 Webinar（zucast），2019-06-05
- [[video_力旺_指紋感測器Logic_NVM_2018-08-15]] — 力旺 Webinar（zucast），2018-08-15
- [[video_力旺_車用NVM的ASIL-D功能安全認證_2019-09-25]] — 力旺 Webinar（zucast），2019-09-25
- [[video_力旺_MCU電源控制器eNVM_2019-03-20]] — 力旺 Webinar（zucast），2019-03-20
- [[video_力旺_BCD製程NeoMTP_2018-05-23]] — 力旺 Webinar（zucast），2018-05-23
- [[video_力旺_車用強固型eNVM_2017-10-26]] — 力旺 Webinar（zucast），2017-10-26
- [[video_力旺_PMIC用NVM_2017-08-30]] — 力旺 Webinar（zucast），2017-08-30
- [[video_力旺_Fabless矽智財使用指南_2018-11-21]] — 力旺 Webinar（zucast），2018-11-21
- [[video_力旺_低功耗與超低功耗MTP_2017-12-13]] — 力旺 Webinar（zucast），2017-12-13

## 相關頁面

- [[技術_後量子密碼PQC]] — PUF-PQC 信任根的應用面
- [[3529_力旺（市）]]
- [[2330_台積電（市）]]
- [[2303_聯電（市）]]
- [[6533_晶心科（市）]]
- [[ARM.US(arm)]]
- [[GFS.US(globalfoundries)]]
- [[000660.KR(sk_hynix)]]
- [[5347_世界先進（市）]]
