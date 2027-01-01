---
title: 技術_後量子密碼PQC
tags:
  - 產業/資安
  - 產業/量子技術
  - 產業/半導體
  - 技術/PQC
maturity: developing
updated: 2027-01-01
aliases:
  - PQC
  - 後量子密碼
  - 後量子加密
  - Post-Quantum Cryptography
  - ML-KEM
  - ML-DSA
  - SLH-DSA
  - FIPS 203
  - FIPS 204
  - FIPS 205
  - LMS
  - SP 800-208
  - PUF-PQC
  - PUFpqc
  - Crypto Agility
  - 先偷存後解密
  - Harvest Now Decrypt Later
  - Q-Day
  - Root of Trust
  - RoT
  - CNSA 2.0
  - CNSSP 15
  - TAm
  - Trust Anchor Module
  - Caliptra 2.0
  - HSM
  - Smart Switch
  - OPTIGA TPM
  - X25519MLKEM768
---

# 技術_後量子密碼PQC

## 定義

後量子密碼（PQC）是一組改用格（lattice）、雜湊等數學問題的新公鑰加密與簽章演算法，目的是讓未來的大型量子電腦也無法用 Shor 演算法破解。它跟「量子密碼／量子金鑰分發」不同：PQC 跑在現有的 CPU、FPGA、ASIC 上，不需要量子硬體。NIST 2024 年 8 月定案三個標準：金鑰交換 ML-KEM（FIPS 203）、數位簽章 ML-DSA（FIPS 204）與 SLH-DSA（FIPS 205）；韌體簽章另有雜湊式 LMS／XMSS（SP 800-208）。

為什麼現在重要：2026-11-30 [[Anthropic（未）]] 發表由 Claude 找出的格密碼理論結果，雖經 21 位密碼學家組成的 CIRG 判定不威脅現行標準，但讓「AI 能做密碼學研究」成為新變數。12-02 NSA 要求國安系統「立即加速」遷移，8 家科技巨頭聯名支持 NIST 標準；12-03 德國 BSI 跟進，[[NET.US(cloudflare)]] 把全面遷移目標從 2029 年提前到 2027 年。遷移從「2030 年前做完」變成「現在就要開始」，而且 NSA 點名要優先升級硬體內建防護。

投資脈絡上，PQC 分成三層：軟體盤點與憑證管理最先收錢，設備汰換金額最大，晶片信任根量小但最早被設計進去。硬體層相關技術見 [[技術_嵌入式非揮發性記憶體eNVM]]（PUF／OTP）、[[技術_量子晶圓代工]]（量子電腦本身）；資安軟體層見 [[技術_SASE]]、[[技術_EDR與XDR]] 與 [[分析_AI驅動資安支出2026]]。

## 圖解

```mermaid
flowchart LR
    POL[政策：NIST 標準／NSA／BSI／EO 14412] --> INV[盤點與憑證管理<br/>PANW・IBM・CRWD]
    INV --> APP[設備汰換<br/>防火牆・ADC・HSM・大型主機]
    APP --> CPU[運算需求<br/>CPU・FPGA・加速卡]
    APP --> ROT[晶片信任根<br/>PUF-PQC IP・安全 NOR]
    CDN[CDN／雲內建<br/>Cloudflare・AWS・Google] -.不另收費.-> POL
    classDef policy fill:#e9ecef,stroke:#495057,color:#111;
    classDef soft fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef hard fill:#ffd8a8,stroke:#e8590c,color:#111;
    classDef chip fill:#b2f2bb,stroke:#2f9e44,color:#111;
    class POL,CDN policy;
    class INV soft;
    class APP,CPU hard;
    class ROT chip;
```

圖說：PQC 受惠依「誰先收到錢」排序：先軟體盤點，再設備汰換與運算擴充，晶片信任根最早設計進去但權利金最晚兌現；CDN 與雲把 PQC 當內建功能，不是新營收線。

![[報告_GFHK_資安產業_20261208_2.png]]

圖說：力旺／PUFsecurity 的 PUF 安全堆疊：NeoPUF 加 OTP／TRNG 成為 PUFrt 信任根，加密碼引擎成為 PUFcc，再加 PQC 成為 PUFpqc（PQC with PUF seeds）。（來源：[[報告_GFHK_資安產業_20261208]] 引 eMemory，2026-12-07）

![[報告_GFHK_資安產業_20261208_1.png]]

圖說：安全 NOR Flash 在晶片內整合安全儲存、安全開機、軟體更新、PQC 簽章與韌性功能，阻擋經 SPI 介面竄改開機碼與韌體。（來源：[[報告_GFHK_資安產業_20261208]] 引 Winbond，2026-12-07）

![[報告_康和_矽智財PUF市場擴張_20261223_002.png]]

圖說：科技大廠 PQC 遷移目標的演進。藍點是最新目標、灰點是先前目標；Microsoft 與 Cloudflare 都往前拉到 2027 年，代表供應商要在 2026–2027 年就備妥支援 PQC 的產品。（來源：[[報告_康和_矽智財PUF市場擴張_20261223]]，2026-12-23）

## 技術原理

| 模組 | 功能 | 觀察重點 |
|------|------|----------|
| ML-KEM（FIPS 203） | 取代 RSA／ECDH 做金鑰交換 | ML-KEM-768 公鑰 1,184 bytes，約 X25519 的 35 倍以上；TLS 握手封包變大 |
| ML-DSA（FIPS 204） | 取代 RSA／ECDSA 做數位簽章 | ML-DSA-44 簽章約 ECDSA-P256 的 38 倍、公鑰約 20 倍 |
| SLH-DSA（FIPS 205）、LMS／XMSS（SP 800-208） | 雜湊式簽章，用於韌體與開機驗證 | 華邦電 W77Q／W77T 採 SP 800-208 抗量子簽章 |
| 多項式運算／NTT／雜湊 | PQC 的核心運算 | 舊的 RSA／ECC 固定功能加密引擎無法有效加速，需 CPU、FPGA 或新 ASIC |
| 硬體信任根（PUF＋OTP＋TRNG／TAm） | 產生並保護晶片與設備專屬金鑰、開機驗證 | 晶片端開機 ROM／OTP 定案後難改（如 OCP Caliptra 2.x 導入 ML-DSA／ML-KEM）；網通設備端如 [[CSCO.US(cisco)]] 在主機板 FPGA 內建防竄改 Trust Anchor Module（TAm），依序完成 AES-GCM-256 microloader → LMS bootloader → ML-DSA OS 映像（支援 RSA＋ML-DSA-87 雙簽） |
| TPM 2.0 與平台韌體韌性（PFR） | 平台裝置身分與 SPI Flash 開機碼防護 | TCG TPM 2.0 v1.85 納入 ML-DSA／ML-KEM（[[IFX.DE(infineon)]] OPTIGA TPM SLB 9678）；[[MCHP.US(microchip)]] TS1800／TS500 串接主 SoC 與 SPI Flash 滿足 NIST SP 800-193 混合安全開機 |
| 硬體安全模組（HSM）與 ADC／DPU 加速 | 企業 PKI 根金鑰庫、程式碼簽章與高併發 TLS 卸載 | HSM（Thales Luna v7.9、Entrust nShield 5、Utimaco Se-Series）以 FPGA／ASIC 加速並須嚴控 LMS／XMSS 非揮發性狀態防金鑰重用；F5 BIG-IP rSeries／VELOS、Intel QAT 與 [[NVDA.US(nvidia)]] BlueField 卸載高併發混合握手 |
| Crypto agility | 能快速替換演算法的系統設計 | 若格密碼信心再降，會從加分項變採購規格，FPGA、模組化作業系統（如 F5OS、Junos、EOS）與金鑰集中管理平台受惠 |

與一般加密升級的差異：過去換演算法多半是軟體更新；PQC 的金鑰與簽章大 20–38 倍，運算型態也不同，既有設備的加密引擎跑不動，部分無法更新的設備只能汰換。另一方面，晶片層的開機驗證演算法燒進 ROM／OTP 後就無法修改，2026–2027 年定案的晶片會在 2028–2030 年量產、服役到 2035 年後，所以晶片設計端比軟體端更早做決定。

## 關鍵參數 / 判斷指標

| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| 金鑰／簽章大小倍數（20–38x） | 頻寬、記憶體與運算負擔 | 倍數越大，設備汰換與 CPU／加速卡需求越強，利多 [[INTC.US(intel)]]、[[SILC.US(silicom)]] |
| 硬體加速效益 | BSC 研究：RISC-V 指令擴充加速 PQC 約為參考軟體 10 倍、最佳化軟體 2.3 倍，面積只增 8% | 支撐 RISC-V／安全處理器 IP 的增量授權，利多 [[6533_晶心科（市）]] |
| 遷移期限 | NSA CNSA 2.0／CNSSP 15：2027-01-01 NSS 新採購強制合規、2030-12-31 淘汰不支援舊設備、2031-12-31 強制唯一使用；EO 14412 對應聯邦高價值系統 2030／2031 年底；NSM-10 目標 2035 年 | 2027–2031 年剛好對應企業 5 年設備生命週期，網通與韌體簽章（2025／2026 起動、2030 強制）最先進入汰換視窗 |
| 企業網通換機節奏與溢價 | 強監管客群占比約 14%（園區網）／20%（路由器）；年轉化率約 18%；POC 測試需 2–3 季；硬體 PQC 整機成交溢價 8–15%（中位數約 10%） | 並非一刀切提前換機，而是疊加在 Wi-Fi 7 等自然換機潮上以單機溢價貢獻營收；訂單爆發落後市場熱度約半年至 FY28（[[memo_專家訪談_Cisco_PQC與園區網換機_20261224]]，estimate／中低） |
| PUF-PQC 營收占比 | 力旺 PUF 2026 年約占營收 10–15%，3Q26 PUF 營收 YoY +213% | 權利金占比由 1.8% 往上，才代表設計案轉量產 |
| 安全 NOR ASP 倍數（3–4x） | 安全 NOR Flash 相對一般 NOR 的單價 | 位元需求不增也能改善華邦電產品組合 |
| 防火牆訂單 | Cisco 防火牆訂單連三季年增逾 30%、Fortinet 3Q26 產品營收年增 37%、Palo Alto 近 12 個月硬體訂單成長 28% | 目前來自高效能需求、漲價與汰換，國泰提醒不能直接歸因於 PQC；PQC 換機效益預期 2H27 起反映（[[報告_國泰_IPC產業2027展望_202612]]） |
| PQC 版 SD-WAN 設備售價 | 較傳統機種高約 130–150%（立端說法，加裝 Intel CPU 卡機種） | 與一般網通設備 7–15% 的溢價差距很大，機種不同不能互用 |
| 聯邦遷移成本 | 白宮 2024 年估 2025–2035 年約 71 億美元，多數用於汰換設備 | 平均一年約 7 億美元，對大型資安公司是加分而非主引擎 |

## 產業動能

- **NIST 標準定案**：2024-08 FIPS 203／204／205 定案；2026-10 NIST 定案 IR 8547，規劃從量子脆弱演算法轉換的路徑（[[報告_GFHK_資安產業_20261208]]）。
- **Microsoft 提前**：關鍵產品與服務的 PQC 轉型目標由 2029 年提前到 2027 年底，並預計 2027 年 1 月底公布更詳細的路線圖（[[報告_富邦_1月台股產業投資策略_20261230]]）。
- **政策加速**：2026-12-02 NSA 要求國安系統立即加速 PQC 遷移、優先升級硬體內建防護；8 巨頭（[[Anthropic（未）]]、Amazon、Apple、[[NET.US(cloudflare)]]、Google、Microsoft、OpenAI、Oracle）聯名支持（[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]，2026-12-04）。
- **Cloudflare 提前**：2026-12-03 全面 PQC 遷移目標由 2029 年提前到 2027 年，並要求供應商跟進；12-01 稱 73% 真人流量已使用 PQC（[[報告_GFHK_資安產業_20261208]]、[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]）。
- **大廠自訂時程集體提前（康和整理，截至 2026-12-18）**：[[MSFT.US(microsoft)]] 由 2033 年、2029 年一路提前到 2027 年（12-18 公告），Cloudflare 由 2029 年提前到 2027 年，OpenAI 與 [[Anthropic（未）]] 為 2027 上半年，AWS 2027 年 3 月完成公開端點金鑰交換，Google 與 IBM 目標為 2029 年。各家涵蓋範圍不同，不能直接比快慢。政府規範目前主要強制聯邦與國安系統，商用市場要靠大廠的採購規格往供應鏈推（[[報告_康和_矽智財PUF市場擴張_20261223]]，券商整理／中）。
- **PQC 與 PUF 是互補，不是綁定**：NIST 標準沒有強制導入 PUF；PQC 解決演算法被破解的問題，金鑰遭竊、晶片仿冒與實體攻擊仍要靠硬體信任根。因此 PQC 遷移加速會提高 PUF 的導入機會，但不保證採用（同上，thesis／中）。
- **CPU 與資安 ASIC**：GFHK 認為 PQC 讓防火牆、ADC、VPN、HSM 需要更多 CPU 資源；[[INTC.US(intel)]] 與 [[FTNT.US(fortinet)]] 合作開發 SP6（2026-12-07）。
- **硬體信任根**：[[3529_力旺（櫃）]] PUF-PQC 於 2025-06-11 取得 NIST CAVP 驗證，涵蓋 FIPS 203／204／205（[[報告_康和_矽智財PUF市場擴張_20261223]] 內文；同報告圖一寫 2025/07），SP 800-208 驗證則在 2026-01 前取得，3Q26 法說稱伺服器 BMC 與 HPC 業者已導入；MS 2026-12-06 列力旺為 Top Pick，[[5274_信驊（櫃）]] BMC 預期最先導入，再來是 SSD 控制器、CXL 與 Arm CPU（[[報告_MorganStanley_量子安全PUF-PQC力旺_20261206]]）。PUFrt 已納入 [[ARM.US(arm)]] Neoverse CSS V3 的 RSE（[[research_ArmNeoverseCSSV3與力旺PUFrt生態系_2026-12-07]]）。
- **MS 直播補充（2026-12-11）**：MS 分析師 Daniel 把資安拆成兩層：上層密碼與演算法持續更新，底層金鑰（RoT，核心是 PUF 晶片指紋，廣義也含密碼引擎）不論演算法怎麼換都需要，晶片被竄改則上層防護失效。他稱目前資料中心伺服器尚未搭載 PQC，並以個人判斷推測前沿 AI 模型可能已能在既有半導體上模擬量子破解、Q-Day 或提前至 2028–2029 年（rumor／低，與 CIRG 對 Anthropic 論文「不威脅現行標準」的判定不同，並列保留）。RoT TAM 算法：IP 端＝晶圓價值 × 授權費率（幾個百分點到 3%），獨立 RoT 晶片以伺服器板數估算；粗估 NVIDIA 資料中心 GPU 單一客戶 IP TAM 約 US$10 億（estimate／中低）。競爭上 MS 認為 [[SNPS.US(synopsys)]] SRAM PUF 需校正、未達 Caliptra 2.0 且未進台積電 library，Rambus 與矽谷新創規格未達標，3nm 以下目前只有 [[3529_力旺（櫃）]] 可選（[[活動_MorganStanley_新經濟熱點前瞻直播_20261211]]）。
- **統一投顧資安產業會議（2026-12-16）**：認為 12 月美國政府聲明與八大科技廠表態帶來 PQC **時間軸壓縮**訊號，疊加硬體元件漲價與供給緊繃，使設備汰換成長貢獻高於年中預期，但實務上仍受供應鏈全數配合、預算、測試驗證與防火牆產能限制（券商觀點／中）。講者指出原稿稱未公開的「SI 公司（實體待辨識）」研究使市場推測受影響焦點為 **ECC P256**，依據為 Google／Microsoft 宣布 **2027-03 前** Chrome／Edge 將對使用 P256 CA 金鑰網站跳警告、Microsoft 預計 **2027-02** 自 Windows 移除該類根憑證（券商轉述／中，與既有 Anthropic 格密碼論文背景並列）。商業結構上，邊緣雲代理／SASE（[[ZS.US(zscaler)]]、[[NET.US(cloudflare)]]）部署快但屬概念受惠且 PQC 不另收費（靠新客與覆蓋率擴大；Cloudflare 9 月底源頭端採用約 15%、12 月前端人類流量 73%）；潛在實際營收金額以實體防火牆（[[FTNT.US(fortinet)]]、[[PANW.US(palo alto networks)]]）較大，因舊硬體算力與記憶體不足，惟依防火牆 5–7 年換機週期與 2022–2025 年已陸續支援推估，**約半數客戶可能已完成支援硬體更新**（券商 estimate／中低）。概念受惠排序：Zscaler／Cloudflare（按網安占比 ZS > NET）→ Fortinet → Palo Alto Networks（硬體比重 FTNT > PANW）；但目前資安股評價偏貴、ZS 與 NET 已相繼到價，不建議追高、等拉回布局（[[活動_統一投顧_資安產業PQC遷移_20261216]]）。
- **力旺野村企業日補充（2026-12-09）**：[[3529_力旺（櫃）]] IR 主管表示正開發 PQC 演算法硬體加速器，以克服通用 CPU 執行運算密集型演算法的效能瓶頸，並對 [[NET.US(cloudflare)]] 等純軟體 PQC 路線持懷疑態度（認為純軟體實作對實際應用過慢，與 Cloudflare 主打 CDN 層 2027 年全面遷移屬不同分層與路線觀點）。伺服器訓練叢集資安須部署於開機（BMC）、永久性儲存（Flash）與網路通訊三大關鍵節點，搭配 PUF＋TRNG 與硬體 kill-switch；美國國防、無人機與衛星等高門檻市場 design-in 驗證期約 1–2 年（公司說法／中高，[[活動_力旺3529_野村台灣企業日_20261209]]）。
- **中信投顧 PQC 資安升級週期（2026-12-15）**：NSA 呼籲加速 PQC 轉換；Global Risk Institute 預期量子電腦未來 15 年約 50% 機率破解現有公鑰演算法。[[Anthropic（未）]] 提出新型量子演算法，將部分特殊晶格問題時間複雜度由指數級降至準多項式級，尚不足以破解現行 ML-KEM／ML-DSA，但挑戰既有安全假設。美國聯邦機構須於 2030 年前支援 TLS 1.3，2030 年底與 2031 年底前分別完成高優先系統 PQC 金鑰建立與數位簽章遷移，2031–2035 年淘汰易受量子攻擊的公鑰演算法；24 個受調查聯邦機構僅 1 個完整建立優先加密資產清單。企業調查 97% 計畫未來 2 年投入 PQC 預算、58% 預計投入 6–10% 資安預算（美國 52% 至少 11%），目前僅 14% 企業採用 PQC 金鑰建立；ML-KEM 公鑰 800–1,568 bytes、密文 768–1,568 bytes，傳輸負擔較大，可能帶動舊網路與硬體提前汰換。IDC 估 2030 年全球資安市場 2,930 億美元，雲端、身分、資料安全 CAGR 21%／18%／16%。Glassnode 統計約 30% 比特幣公鑰已公開，約 70% 曝險源自資產託管等操作、約 40% 與交易所相關。受惠名單：網路基礎架構 [[PANW.US(palo alto networks)]]、[[FTNT.US(fortinet)]]；雲端與零信任 [[NET.US(cloudflare)]]、[[ZS.US(zscaler)]]；端點與平台 [[CRWD.US(crowdstrike)]]（[[報告_中信_AI密碼學PQC資安升級_20261215]]）。
- **FPGA 與加速卡**：[[LSCC.US(lattice semiconductor)]] 低功耗 FPGA 做可重組安全功能與信任根，[[QUIK.US(quicklogic)]] eFPGA IP 讓 ASIC 保留演算法彈性，[[SILC.US(silicom)]] FPGA PCIe 加密加速卡支援 PQC（GFHK，2026-12-07）。
- **大型主機汰換**：[[IBM.US(ibm)]] Crypto Express 8S 在 z16／z17 支援 PQC；2022 年 5 月前的舊機型可能需整機汰換（GFHK，2026-12-07）。
- **企業網通硬體 PQC 落地與換機節奏（2026-12-24 專家訪談）**：[[CSCO.US(cisco)]] 將 PQC 分為老舊設備「純軟體升級（僅傳輸層 ML-KEM）」與新一代 Smart Switch「全棧硬體 TAm 方案（開機到傳輸全面防護）」兩層；PQC 硬體換機主要落在 Networking（園區交換器與路由器），而非 Security 板塊。園區網成長核心仍由 Wi-Fi 7 升級多千兆／10G 埠拉動，Smart Switch 預設內建硬體 PQC 並帶來 **8–15%（中位數約 10%）** 整機成交溢價；強監管客戶占比園區網約 14%、路由器約 20%，估 FY27 相關整機規模約 4.3 億美元，因關鍵企業與政府須經 2–3 季 POC 測試，較顯著放量預期落在 2H27（FY28）（[[memo_專家訪談_Cisco_PQC與園區網換機_20261224]]，estimate／中低）。
- **PQC 硬體設備全景與 CNSA 2.0 驗證（2026-12-24 網路研究）**：NSA CNSA 2.0 明確切分軟體／韌體簽章（2025 起動、2030 強制 LMS／XMSS）與傳統網通設備（2026 起動、2030 強制），並以 **2027-01-01** 為美國國安系統（NSS）新採購強制關卡。硬體層形成四大戰線：① **企業網通**：[[CSCO.US(cisco)]] Catalyst C9350／C9550／C9610（Silicon One A100／K100＋FPGA TAm）與 Catalyst 8000 G2 路由器（IOS XE 26.2 雙簽）、HPE／Juniper（Express 4／5 ASIC 與 Junos 混合握手）、[[ANET.US(arista)]]（EOS＋Broadcom 商用晶片安全模組）；② **防火牆與 ADC**：F5 BIG-IP 舊款 iSeries 於 2026-12 終止軟體支援（EoSS），推動遷移至 rSeries／VELOS（F5OS＋TMOS 17.5+ 支援 `X25519MLKEM768`），[[FTNT.US(fortinet)]] 以 SPU ASIC 卸載與 FortiHSM 強化，[[PANW.US(palo alto networks)]] 推 PA-Series 與 PAN-OS 混合 DPI；③ **HSM**：Thales Luna v7.9、Entrust nShield XC／5 與 Utimaco Se-Series Quantum Protect 均已原生支援 FIPS 203／204 與 LMS／XMSS；④ **晶片信任根與 TPM**：OCP Caliptra 2.x 導入硬體加速 ML-DSA／ML-KEM（[[5274_信驊（櫃）]] AST2700／1840／1080 與 [[3529_力旺（櫃）]] PUFrt 配合），[[IFX.DE(infineon)]] 推出符合 TCG TPM 2.0 v1.85 的 OPTIGA TPM SLB 9678，[[MCHP.US(microchip)]] 推出 NIST SP 800-193 平台信任根 TS1800／TS500，NXP 則導入 i.MX 94／95、S32N 與 MCX（[[research_PQC硬體設備與CNSA2.0合規全景_2026-12-24]]，fact／高）。

- **換機比例上修（J.P. Morgan 訪談 650 Group，2026-12-07）**：園區網路待換比例由年初約 15% 升到 20–25%，週期由 12–18 個月拉長到涵蓋 2027 與 2028 年。成長來自單機晶片含量與軟體，不是台數；過渡期可在伺服器前端加裝應用交付控制器，長期則卸載到 DPU／智慧網卡，每張數百至一千美元（[[memo_閱讀筆記_JPM_後量子加密專家訪談_20261207]]，單一顧問公司估計、信心低至中）。
- **銀行業是先行者（美銀，2026-12-11）**：原訂 2030 年前後的遷移壓縮到未來 12–18 個月，多由既有科技預算挪移，因此可能排擠其他 IT 專案（[[memo_閱讀筆記_BofA_美國銀行業與資安_20261211]]，專家與各行發言）。
- **兩條升級路徑（匿名專家，2026-12 底）**：網路設備純軟體升級時開機過程沒有保護；內建硬體晶片則開機全程加密，也不拖累低階交換器的 CPU。與 Cisco 的分層做法一致（[[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]]，estimate／低）。
- **中國金融業**：匿名中國銀行人士稱，近期比特幣橢圓曲線密碼論文引發關注，預期人行與金監總局要求金融機構強化密碼安全，形成 2027 年剛性的底層加密基礎設施增量採購（[[memo_Notion_AceCamp_銀行與阿里雲合作調研_70570762_20270101]]，thesis／低）。
- **網通晶片端（凱基，2026-12-29）**：[[2379_瑞昱（市）]] 以硬體內建支援 PQC，換機順序估為企業網通、再到商用 PC，時程集中在 2027–2029 年；效益在加速汰換與鞏固份額，不在加價（estimate／中；[[報告_凱基_瑞昱2379_20261229]]）。

## 概念股 / 族群

| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| 盤點與憑證管理 | [[PANW.US(palo alto networks)]]、[[CRWD.US(crowdstrike)]]、[[IBM.US(ibm)]] | Quantum Readiness Dashboard、Venafi 憑證管理、Falcon for IT、Quantum Safe 服務 | 法說是否量化 PQC 訂單 |
| 企業網通設備 | [[CSCO.US(cisco)]]、[[ANET.US(arista)]]（未建頁：HPE／Juniper） | Smart Switch（C9350／C9550／C9610＋TAm）、Catalyst 8000 G2 路由器、資料中心交換器 | Wi-Fi 7 換機疊加 PQC 8–15% 溢價、2H27（FY28）強監管訂單放量 |
| 寬頻與企業網通代工 | [[5388_中磊（市）]] | 多款企業級產品已支援 PQC，可望 2027 年開始出貨 | 企業端先導入；換機與單價提升能否兌現（[[報告_中信_中磊5388_20261224]]，estimate／中） |
| 企業網通與資安硬體代工（台廠） | [[3596_智易（市）]]、[[6285_啟碁（市）]]、[[3704_合勤控（市）]]（未建頁：神準、立端） | 智易、神準供貨美系企業網通品牌與資安硬體商；啟碁已出貨 PQC 功能擴充卡；中磊已出貨 PQC ready 設備給兩家美系品牌；合勤控以自研管理平台搭配 PQC 加密器與閘道器 | 群益認為企業級設備先換，再擴散到通訊基礎設施、物聯網與終端（[[報告_群益_網通設備PQC_20261229]]，thesis／中） |
| 應用交付／HSM | （未建頁：F5、Thales、Entrust、Utimaco） | BIG-IP rSeries／VELOS（ADC TLS 卸載）、Luna v7.9／nShield 5／Se-Series HSM | F5 iSeries 2026-12 EoSS 換機、HSM FIPS 140-3 Level 3 升級 |
| 資安設備 | [[FTNT.US(fortinet)]]、[[PANW.US(palo alto networks)]] | PQC 最佳化防火牆、自製資安 ASIC（SP5／SP6）、FortiHSM | 換機週期是否提前、獨立招標與綁定搭售分層 |
| CPU／DPU 加速 | [[INTC.US(intel)]]、[[NVDA.US(nvidia)]] | Xeon／Atom、Intel QAT 加密卸載、Fortinet SP6、BlueField DPU | 資安與雲端硬體密碼卸載升級 |
| FPGA／加速卡 | [[LSCC.US(lattice semiconductor)]]、[[QUIK.US(quicklogic)]]、[[SILC.US(silicom)]] | 可重組安全功能、eFPGA、PQC 加速卡 | 小型股題材波動大，需看接單 |
| 硬體安全 IP | [[3529_力旺（櫃）]]、[[6533_晶心科（市）]] | PUF-PQC 信任根（支援 Caliptra 2.x）、RISC-V 安全處理器 | PUF 權利金占比、AndeSentry 授權 |
| TPM／平台信任根晶片 | [[IFX.DE(infineon)]]、[[MCHP.US(microchip)]]（未建頁：NXP） | OPTIGA TPM SLB 9678（TPM 2.0 v1.85）、TS1800／TS500（SP 800-193 PFR） | 10–20 年長生命週期工控／伺服器出廠導入 |
| 安全記憶體 | [[2344_華邦電子（市）]] | W77Q／W77T 安全 NOR Flash | 伺服器、車用滲透率 |
| 信任根採用方 | [[5274_信驊（櫃）]]、[[4919_新唐（市）]] | BMC（AST2700／1840／1080）導入 Caliptra 2.x 與 PUF-PQC | 首款 PQC BMC 量產時點 |
| 大型主機／量子電腦 | [[IBM.US(ibm)]] | z16／z17 PQC 加速卡、Quantum System Two | 舊主機汰換節奏 |
| 台股軟體 | [[7765_中華資安（市）]] | PQC POC、2027Q1 PQC WAF | 2028 年後才可能貢獻營收 |
| CDN／雲 | [[NET.US(cloudflare)]] | 內建 PQC、不另收費 | 護城河，不是新營收線 |

> [!note] 信心水準
> 政策時程（NIST、NSA CNSA 2.0／CNSSP 15、EO 14412、Cloudflare 2027 年目標）、Cisco Smart Switch／TAm 架構、F5／HSM／TPM 2.0 v1.85／Caliptra 2.x 規格與力旺 NIST 驗證為官方或公司揭露，信心高。Cisco 強監管客群占比（14%／20%）、FY27 約 4.3 億美元規模、8–15% 成交溢價、CPU／FPGA 需求增量與安全 NOR ASP 3–4 倍為專家或券商 estimate／thesis，信心中至中低。Lattice、QuickLogic、Silicom 只有 GFHK 一份來源點名，尚無公司端 PQC 營收揭露，信心中低。

![[報告_中信_AI密碼學PQC資安升級_20261215_004.png]]

圖說：中信整理 Anthropic 新演算法與既有傳統、量子演算法在不同晶格維度（256～16,384）下的理論運算步驟數（以 2 為底的對數）；維度 16,384 時傳統演算法 3,347、既有量子演算法 2,023、Anthropic 784，顯示 AI 推動的演算法改進可大幅縮減特定晶格問題的運算規模，是 PQC 遷移急迫性上升的論據之一。

## 技術瓶頸 / 風險

- **網通設備會不會大量抽換，看法分歧（未裁定）**：群益認為硬體信任根必須在出廠前燒進晶片，單靠軟體升級做不到，具 PQC 能力的設備只加價約 7–15%，換機潮可延續數年（[[報告_群益_網通設備PQC_20261229]]）；中華資安則認為理論上不至於大量抽換網通設備，法遵啟動才有商機，並以前端 WAF 代為處理（[[報告_中信_中華資安7765_20261224]]）。

- **營收時間差**：晶片信任根要等設計案在 2028–2030 年量產才有權利金；台股軟體 2027 年編預算、2028 年後才可能兌現，評價已先反映（[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]）。
- **規模有限**：聯邦非國安系統遷移成本約 71 億美元攤 10 年，PQC 是嵌在既有產品的升級，不是新市場；量子電腦股與 PQC 小型股屬題材行情。
- **演算法信心**：NIST 三個標準中兩個基於格；若 AI 或新研究進一步削弱格密碼，可能需再換標準，crypto agility 與雜湊式簽章重要性上升。
- **競爭**：硬體安全 IP 面對 [[SNPS.US(synopsys)]] 整包安全 IP 與 SRAM PUF、[[CDNS.US(cadence)]] 旗下 Secure-IC，以及韓國 ICTK 的 VIA PUF（未建頁）；FPGA 面對大廠 FPGA 與 ASIC 方案。
- **總體風險**：GFHK 列出 AI 放緩、基礎設施部署、供應限制與競爭。

> [!note] 換機不會一次到位
> Palo Alto 相關專家指出，部分智慧交換器與防火牆把加密邏輯燒在 ASIC 裡，改用 ML-DSA 時須更換模組或整機；但相關晶片不需要先進製程，短時間全面汰換並不現實，市場對 RSA 風險有過度反應（[[memo_Notion_AceCamp_PaloAlto平台化與PQC換機專家訪談_70570512_20261218]]，中低）。AWS 執行長則稱自家架構大多已採後量子加密，風險集中在較老舊的企業系統（[[memo_Notion_AceCamp_AWS執行長Jassy訪談_資本支出與回收_70570525_20261229]]，公司說法）。


## 相關技術

- [[技術_嵌入式非揮發性記憶體eNVM]] — NeoPUF／NeoFuse／PUFrt 原理
- [[技術_量子晶圓代工]] — 量子電腦製造，PQC 要防的對象
- [[技術_SASE]]
- [[技術_EDR與XDR]]

## 來源

- [[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]] — AceCamp 匿名訪談，日期欄 2027-01-01；https://www.acecamptech.com/article/detail/70571047
- [[memo_Notion_AceCamp_銀行與阿里雲合作調研_70570762_20270101]] — 同上；https://www.acecamptech.com/article/detail/70570762
- [[報告_富邦_1月台股產業投資策略_20261230]]（2026-12-30）
- [[memo_閱讀筆記_BofA_美國銀行業與資安_20261211]]（2026-12-11）
- [[memo_閱讀筆記_JPM_資安產業雙週報_20261207]]（2026-12-07）
- [[memo_閱讀筆記_JPM_後量子加密專家訪談_20261207]]（2026-12-07）
- [[memo_閱讀筆記_PEquityResearch_12月科技與AI會議彙整_20261209]]（2026-12-09）
- [[memo_閱讀筆記_MorganStanley_2027軟體展望_20261217]]（2026-12-17）
- [[報告_凱基_瑞昱2379_20261229]]（2026-12-29）
- [[報告_國泰_IPC產業2027展望_202612]] — 國泰證期，2026-12；PQC 商機三階段、美系防火牆訂單與工控資安
- [[報告_群益_網通設備PQC_20261229]] — 群益投顧，2026-12-29；台廠網通 PQC 進度與加價幅度
- [[報告_中信_中華資安7765_20261224]] — 中信投顧，2026-12-24；資安服務商的 PQC 做法與看法
- [[報告_康和_矽智財PUF市場擴張_20261223]] — 康和投顧，2026-12-23；大廠遷移時程、PQC 與 PUF 的關係、PUF 廠商比較
- [[報告_中信_中磊5388_20261224]] — 中信投顧，2026-12-24；網通設備導入 PQC 的換機與單價邏輯
- [[memo_專家訪談_Cisco_PQC與園區網換機_20261224]] — 匿名產業專家訪談，2026-12-24
- [[research_PQC硬體設備與CNSA2.0合規全景_2026-12-24]] — Web Research（Cisco、NSA CNSA 2.0、F5、HSM 與晶片信任根公開資料彙整），2026-12-24
- [[活動_統一投顧_資安產業PQC遷移_20261216]] — 統一投顧資安產業會議，2026-12-16
- [[活動_力旺3529_野村台灣企業日_20261209]] — 力旺野村台灣企業日 IRD 小組會議，2026-12-09
- [[報告_中信_AI密碼學PQC資安升級_20261215]] — 中信投顧美股策略，2026-12-15

- [[活動_MorganStanley_新經濟熱點前瞻直播_20261211]] — Morgan Stanley 週五直播逐字稿，2026-12-11
- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07
- [[報告_MorganStanley_量子安全PUF-PQC力旺_20261206]] — Morgan Stanley，2026-12-06
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] — Notion 研究筆記，2026-12-04
- [[research_ArmNeoverseCSSV3與力旺PUFrt生態系_2026-12-07]] — Web Research，2026-12-07
- [[報告_MorganStanley_力旺量子安全_20260908]] — Morgan Stanley，2026-09-08
- [[memo_SemiAnalysis_資安COVID時刻RSA與CVE暴增_20261130]] — SemiAnalysis，2026-11-30

## 相關頁面

- [[技術_RSI遞迴自我改進]]
- [[CSCO.US(cisco)]]
- [[IFX.DE(infineon)]]
- [[MCHP.US(microchip)]]
- [[6243_迅杰（市）]]
- [[分析_力旺PUF原理與SRAMPUF競爭_20261207]]
- [[分析_AI驅動資安支出2026]]
- [[時程_2026AI軟體與軍工AIoT催化劑]]
