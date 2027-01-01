---
title: "技術_AI推論與ASIC平台"
tags:
  - 技術/AI推論
  - 技術/ASIC
  - 產業/AI伺服器
updated: 2027-01-01
image_status: "已有來源圖"
aliases:
  - Stand-alone Vera
  - Standalone Vera CPU
  - Vera CPU
  - Rubin GPU
  - Vera Rubin Ultra
  - Helios Rack
  - AI250
  - FFN offload
  - PAF
  - MPU
  - CXL memory pooling
  - CXL記憶體池化
  - RCD
  - Registered Clock Driver
  - MRDIMM
  - Multiplexed Rank DIMM
  - MRCD
  - MDB
  - TPU 8t
  - TPU 8i
  - TPU 8tx
  - TPU 8i Max
  - Boardfly
  - Confidential computing
  - 機密運算
  - Agentic AI
  - Agentic CPU
  - Agent node
  - AI head node
  - Agent orchestration
  - AI inference
  - 推論加速器
  - 雲端ASIC
  - Custom XPU
  - NVLink Fusion
  - NVLink-C2C
  - NVHBM
  - Mixture of Experts
  - Expert Parallelism
  - NVIDIA Dynamo
  - "MaxP"
  - "MaxQ"
  - "MaxLPS"
  - "Zebrafish"
  - "Sunfish"
  - "Whalefish"
  - "Humufish"
  - "Triggerfish"
  - "Merope"
  - "Icefish"
  - "Prefill Decode Disaggregation"
  - "KV prefix cache"
  - COT
  - Customer-Owned Tooling
  - TK1
  - TK2
  - TK3
  - Netlist-in
  - GDS-in
  - Production transfer
  - APR
  - Automatic Place and Route
  - GDSII
  - Physical implementation
related_companies:
  - "[[QCOM.US(qualcomm)]]"
  - "[[3443_創意電子（市）]]"
  - "[[2454_聯發科（市）]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[GOOGL.US(alphabet)]]"
  - "[[AMD.US(amd)]]"
  - "[[AVGO.US(broadcom)]]"
  - "[[CBRS.US(cerebras)]]"
  - "[[OpenAI（未）]]"
  - "[[AMZN.US(amazon)]]"
  - "[[3661_世芯-KY（市）]]"
  - "[[0100.HK(minimax)]]"
  - "[[DeepSeek（未）]]"
---

# 技術_AI推論與ASIC平台

## 定義

AI 推論是模型完成訓練後，在雲端、邊緣或終端執行預測、生成與代理任務的階段。DIGITIMES 2026-08-21 簡報估計，2027 年高階雲端 ASIC 出貨量約 1,526 萬顆、年增 110.9%，首次超過高階雲端 GPU 約 1,069 萬顆；此為簡報估計，非公司指引。

### 2026-10-21 中信投顧 ASIC 產業近況

- 市場：綜合研調（截至 2026 年中）預估未來 5–10 年 GPU 仍主導，但 AI ASIC CAGR 約 27%–35%，高於 GPU 的 14%–26%；CSP 以 GPU＋ASIC 雙線並進，ASIC 側重推論與邊緣運算。
- 收入模式：NRE（架構設計、物理設計、IP 整合、Tape-out）一次性分段認列、毛利率 50%–80% 以上，為 Turnkey 先行指標，3nm／2nm 單案 NRE 倍增；Turnkey 代客戶投片並安排封測，高階 AI 晶片可達數十億美元，但稀釋毛利率。
- 廠商分工：[[AVGO.US(broadcom)]] 市占約 60%–70%（TPU v7 Ghostfish、v8t Sunfish、Meta MTIA 300／400 Iris／450 Arke／500 Astrid、OpenAI Jalapeño、Anthropic、ByteDance N5）；[[MRVL.US(marvell)]] 市占由 2023 年不到 5% 升至 2026 年 25%（Trainium2／2.5／3 互聯、Maia 300、TPU 周邊、TPU v10 潛在設計廠之一），併 Celestial AI、Xconn 補強光互連。
- 台廠：[[2454_聯發科（市）]] 取得 TPU v8i Zebrafish（2H26 量產）與 v9x Humufish／Triggerfish（4Q27 量產、Intel EMIB-T），2026 年 ASIC 營收目標逾 US$2bn、2027 年 US$12–16bn，市占目標上調至 15%–20%；[[3443_創意電子（市）]]（Maia、Cobalt、Axion2／3、Tesla AI5／AI6）；[[3661_世芯-KY（市）]]（Trainium3 量產、Trainium4 獨家設計）；[[8227_巨有科技（櫃）]]（台積電 DCA 成員，轉向 28nm 以下）。
- 結論：中信認為台廠依 COT 模式提供整合服務，性價比高，ASIC 滲透率將逐步提高。
- 來源：[[報告_中信_ASIC產業近況_20261021]]（中信投顧，2026-10-21），信心中。

## 圖解

![[報告_Aletheia_2027AI加速器關鍵變化_20261001_p002.png]]

圖說：Aletheia p2：生產與功率模型。
![[報告_Aletheia_2027AI加速器關鍵變化_20261001_p010.png]]

圖說：Aletheia p10：TPU compute／I/O／封裝研究分工；配置及日期均待量產驗證。

![[報告_BofA_AgenticAI半導體市場_20260929_p08.png]]
圖說：BofA 2026-09-29 將傳統伺服器、AI head node 與 agent node 拆分；CPU 用於序列式任務、工具調用與資料存取，並與 GPU／XPU 平行運算共存，市場份額為券商模型。

```mermaid
flowchart LR
    A[模型與工作負載] --> B[客製 XPU／ASIC]
    A --> G[NVIDIA GPU／CPU]
    B --> N[NVLink Fusion／NVLink-C2C]
    G --> N
    N --> C[HBM／NVHBM 與 rack-scale fabric]
    C --> D[Cloud AI Factory／推論服務]
    D --> E[AI PC／車用／邊緣代理]
    classDef workload fill:#fff3bf,stroke:#f08c00,color:#111;
    classDef compute fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef interconnect fill:#d0bfff,stroke:#7048e8,color:#111;
    classDef application fill:#b2f2bb,stroke:#2b8a3e,color:#111;
    class A workload;
    class B,G compute;
    class N,C interconnect;
    class D,E application;
```

圖說：NVLink Fusion 讓客製 XPU 不必與 GPU 生態完全分離，而可透過共同 scale-up／scale-out fabric、CPU 與 HBM 整合進 rack-scale AI factory。

## 技術原理

### COT 與 TK1／TK2／TK3：設計權與交付責任（2026-09-22）

Customer-Owned Tooling 使客戶保有晶片 architecture、演算法、RTL、驗證及主要 compute 設計，再把不同成熟度的成果交給服務商。[[3443_創意電子（市）]] 的 TK1／2／3 表示 **接手點**，不表示三代晶片、也不是每個專案都依序經過的階段；契約仍可加入 IP／子系統整合責任。[[2454_聯發科（市）]] 的 I/O 設計與創意後段服務在特定 Google 方案可能互補，實際得標範圍需按專案驗證。

| 接手模式 | 輸入／尚未完成 | 必要流程與驗證 | 主要限制 |
|---|---|---|---|
| TK1 Netlist-in | 已邏輯合成的閘級連線；尚無完整實體座標、金屬配線與電源網 | die估算／floorplan→macro與標準元件 placement→power-grid／bump-map→clock-tree synthesis→routing→DFT／STA→IR-drop、EM、SI分析→DRC／LVS／antenna→ECO／timing closure→GDSII→封裝、測試與量產 | PPA與時序／功耗／走線約束互相牽制；簽核、良率與EDA資源不能由前端RTL完成度替代 |
| TK2 GDS-in | 晶粒 physical design 已sign-off；封裝／資格／量產未必完成 | mask與foundry協調、wafer starts、基板／RDL／bump、中介層、SI／PI／thermal、probe／load board／socket、CP／FT、silicon debug、可靠度與yield ramp | 晶粒PPA優化空間小；重大設計問題需客戶改GDS甚至重新tape-out。CoWoS／HBM／chiplet工作仍可能很重 |
| TK3 Production transfer | 已有設計、mask、BOM、測試程式、golden samples與良率／品質規則 | test correlation→supplier qualification→良率／binning驗證→quality／change control→採購／產能／供應鏈與物流 | 前置NRE少不代表低風險；品質／供量與營運資金墊付仍決定交付能力 |

TK1 對應物理後端工程，而非從零發明所有晶片功能；TK3 不應簡化為單純「GDS-in」。先進製程、複雜封裝與高功率加速器會同時推高 PDN、訊號、散熱、測試與製造限制。來源 p11 的多倍 reticle 描述未清楚區分單一晶粒與多晶粒封裝尺度，本頁不把多倍光罩尺寸當單一 monolithic die 規格。

[[5274_信驊（櫃）]] 的 AST2600／2700 是本報告 TK1 服務模型案例；晶片品牌、架構與創意的實體實作／量產交付責任分開，專案 EPS 不代表信驊 EPS。

![[報告_Aletheia_創意電子首次覆蓋_20260922_p010.png]]
圖說：p10 圖13 的 Spec／Netlist／GDS／Mask／Logistics 與各 TK 覆蓋範圍；實際專案責任仍依契約。

判斷指標應按 **工程交付、商業組合、現金循環** 分開：PPA／時序簽核與CP／FT良率驗證能力；NRE→turnkey轉換、TK1／2／3專案毛利與mix；wafer／HBM／載板付款到客戶收款的天數及預付款／合約負債。營收放量可能拉低合併毛利率，營業槓桿可能提高營業利益率，兩者都不保證自由現金流為正。

來源：[[報告_Aletheia_創意電子首次覆蓋_20260922]]（2026-09-22，p10–14；服務定義轉述／中，商業結果thesis／中低）。封裝與IP原理見 [[技術_CoWoS與先進封裝]]；財務驗證見 [[分析_創意COT獲利與營運資金驗證_20260922]]。

### 代理工作負載與系統供給（2026-09-29）

| 功能／口徑 | 與模型推論的關係 | 投資觀察 |
|---|---|---|
| Agent orchestration／工具調用 | CPU 負責序列控制、外部 API、資料庫與記憶體 I/O；GPU／ASIC 負責平行模型推論 | [[INTC.US(intel)]]、[[AMD.US(amd)]] 及 [[NVDA.US(nvidia)]] 的 CPU 收入需分 head node／獨立 agent node，不能由固定 CPU:GPU 比直接推估 |
| 晶片顆數→die→rack→GW | ASIC／GPU 多 die 與密度提升使 rack 數不一定隨算力增加 | UBS 估 NVIDIA racks 2027／28 約 16.8／16.5 萬架，但 GPU 約 1,430／1,830 萬顆；兩組數字不矛盾 |
| IT compute power→facility powered shell | IT 負載乘 PUE 才是機房總用電；土地／殼體、電網、設備交期亦須同步 | UBS 2026–30 累計約 340GW IT、PUE 1.12 對應約 380GW 設施需求；不是今天已可用電力 |
| 晶片數→收入 | 每 GW 內容值、CPU／網路／HBM 組合及年度換代共同改變收入 | 單位占比、GW 占比與營收占比不可互換；ASIC 可有較高算力占比但較低美元份額 |

與單次模型呼叫相比，代理任務會反覆執行推論、規劃與工具操作；串行延遲、CPU 可用核心、記憶體容量與 I/O 可能成為端到端瓶頸。這使 CPU、DRAM／eSSD、網路與 XPU 的需求互補，但特定產品是否替代仍取決於實際 workload 與成本。

![[報告_UBS_AI算力與資料中心電力供給_20260929_p11.png]]
圖說：UBS 的 Blackwell／Rubin／Feynman 與 AMD 機架 TDP 情境；Rubin 200kW、Feynman 1,200kW、MI500 1,000kW 是模型配置，並非統一正式產品功耗。

來源：[[報告_BofA_AgenticAI半導體市場_20260929]]、[[報告_UBS_AI算力與資料中心電力供給_20260929]]（2026-09-29；estimate／中）。模型差異與來源內部單位疑義見 [[分析_AgenticAI需求到供電與材料獲利的驗證_20260929]]；驗證節點見 [[時程_2026-2028九月底AI材料與算力驗證]]。

推論平台的核心不只在加速器，也包括記憶體階層、互連、供電與散熱。ASIC 可針對固定模型或資料流最佳化能效與成本；GPU 則保有較高的軟體彈性。推論工作負載若由單一模型推理擴展至多代理、長上下文與多模態，會推高記憶體容量、互連頻寬與系統級協同需求。

NVLink Fusion 類平台改變的是系統邊界：客製 XPU 可用 NVLink-C2C 與 CPU／其他處理器互連，並透過 NVLink fabric 與 NVIDIA GPU、網路共同組成 rack-scale 系統。NVHBM 則把客製記憶體能力納入平台，讓設計服務商除晶片設計外，還需協調 HBM、ABF 載板、先進封裝與晶圓產能準備。

### MoE、NVLink 與 Dynamo 的系統關係

[[video_NVIDIA_GTC2026_AI平台與NVL576_202603]] 說明，Mixture of Experts（MoE）雖只啟用部分 experts，expert parallelism 仍會在 GPU 間產生大量 all-to-all 通訊；因此推論效能不能只看算力，還要看 scale-up fabric 是否能讓通訊與運算重疊。NVIDIA 在該場演講以 NVL72 的每 GPU 1,800 GB/s NVLink，對比其所稱當代 Ethernet 約 100 GB/s／GPU，主張約 18 倍通訊速度差；這些數字是公司簡報口徑，需以實際模型、訊息大小與拓撲驗證。

Dynamo 則位於軟體調度層，把 prefill、decode 與 KV cache routing 解耦，依 GPU 忙碌程度與 KV cache 位置調度請求。公司宣稱導入可帶來 7 倍改善，且 NVSwitch／Dynamo 等整體最佳化使 Hopper 到 GB300 的每瓦效能提升約 50 倍；兩者均為 NVIDIA 場景化 benchmark，不宜直接外推至所有模型與叢集。

### 推論專用化：低精度、分工與晶片內記憶體

推論晶片正往三個方向專用化，共同目的是減少搬移資料的時間與耗電（[[報告_Mizuho_ASIC路線圖_20261223]]，專家會議，estimate）：

- **精度由 FP8 降到 FP4。** 數字用 4 位元表示，同樣的頻寬可以搬兩倍的資料。瑞穗預期 FP4 在 2027 年成為推論預設，訓練則留在 FP8 到約 2028 年。
- **prefill 與 decode 分給不同硬體。** 讀題偏運算，適合 GPU；逐字輸出偏記憶體頻寬，適合大量 SRAM 的晶片。Cerebras 搭配 NVIDIA 或 AMD，以及 AWS 的 Trainium3SR，都是這種做法。
- **記憶體搬到運算旁邊。** 瑞穗預期 2030 年前會出現把 DRAM 直接疊在邏輯晶片上的產品。模型端的稀疏或線性注意力則會縮小 KV cache，降低對 HBM 的依賴。

| 晶片 | 記憶體 | 頻寬 | 算力 | 系統規模 |
|------|--------|------|------|----------|
| TPU v7 | 192GB HBM | 7.37 TB/s | 4.6 PFLOPS（FP8） | 9,216 顆叢集 |
| TPU v8t／v8i | 216／288GB HBM | 6.5／8.6 TB/s | 未列；v8i 另有 384MB SRAM | 約 9,600 顆叢集 |
| OpenAI Jalapeño | 216GB HBM4 | 15.4 TB/s | 13.4 PFLOPS（MXFP4） | 700W，低於 GPU 的 1,400–2,200W |

*規格來自瑞穗整理。FP8 與 MXFP4 的算力不能直接相比。*

大廠之外，小型業者幾乎都選擇 decode 這一段：

| 公司 | 做法 | 進度（瑞穗整理） |
|------|------|------------------|
| SambaNova | 可重組資料流，三層記憶體 | 與 Supermicro 合作交付 1 萬套 SN50；客戶含 SoftBank |
| d-Matrix | 在記憶體內運算、3D DRAM；稱頻寬為 HBM 的 10 倍 | 下一代 Raptor 採 NVLink Fusion，MGX 機櫃 4Q27 放量 |
| Etched | 只支援 Transformer 的 Sohu | 已簽約約 10 億美元；首家客戶為 Jane Street |
| Groq | 全 SRAM 的 LPU | 非獨家授權給 NVIDIA；Nebius 為 LPX 首家客戶 |
| Neurophos | 以光學元件做運算 | 測試晶片階段，預計 2028 年中量產 |

## 關鍵參數 / 判斷指標

| 指標 | 意義 | 投資觀察 |
|---|---|---|
| ASIC 出貨量與雲端客戶採用 | 判斷客製化加速器是否持續替代部分 GPU | 需區分已量產客戶與第二／第三客戶 design win 的券商推測 |
| 記憶體容量與頻寬 | 長上下文、多模態與代理工作負載的瓶頸 | HBM／NVHBM 採購與 ABF 載板準備可能提前占用資金與產能 |
| 每瓦推論效能與總擁有成本 | 雲端服務商選擇 ASIC／GPU 的核心經濟性 | ASIC 的能效優勢需抵銷開發、軟體與量產風險 |
| 平台互通性 | XPU 能否接入既有 GPU／CPU／網路 fabric | NVLink Fusion 可降低客戶採用客製 XPU 的系統整合摩擦，但生態依賴上升 |
| Expert all-to-all 通訊 | MoE 的 token routing 是否被跨 GPU 通訊拖慢 | NVLink／NVSwitch 頻寬、拓撲與 collective software 決定 GPU 能否維持在 compute-bound |
| KV cache 調度 | 長上下文推論能否避免搬移與閒置 | Dynamo 類 disaggregated serving 需同時觀察 prefill／decode 配比、cache locality 與儲存層級 |

## 產業動能

- 2027 年 ASIC 出貨量估計年增 110.9%，反映雲端服務商擴大自研或客製化加速器。瑞穗專家會議估 ASIC 占加速器顆數由 2026 年 41% 升到 2027 年 54%、2028 年 55%，瑞穗自己對 2028 年的估計更高，超過 60%；2026–2028 年 ASIC 顆數成長 2.6 倍。但伺服器台數不會跟著超越 GPU，因為 ASIC 伺服器每台裝的晶片較多（[[報告_Mizuho_ASIC路線圖_20261223]]，estimate）。
- CPU 需求隨代理型 AI 上升：瑞穗估 CPU 與 GPU 的配比會由 1:4–1:8 逐步走向 1:1–1:2。Arm 稱 2025 年大型雲端新部署的 CPU 有五成採用 Arm 架構，2026 年可能超過六成；Arm 自有的 136 核 AGI CPU 預計 1Q27 上市，Meta 首先採用（同上）。
- AI 運算架構同時需要高速互連、記憶體、儲存、供電與冷卻；因此推論成長會外溢至完整資料中心供應鏈。
- **平台型合作提高 design-win 選項**：[[NVDA.US(nvidia)]] 於 2026-08-31 投資 [[2454_聯發科（市）]] US$3.5bn 可轉債，雙方把合作擴至 NVLink Fusion、AI PC／本地運算與車用；[[GOOGL.US(alphabet)]] 亦參與 US$3.9bn CB。投資與合作公告屬 fact，第二／第三 CSP 勝率上升為 Citi／Morgan Stanley thesis（[[報告_Citi_聯發科_20260831]]、[[報告_MorganStanley_聯發科_20260831]]）。

## TPU／ASIC 出貨、供應分工與供給約束（匿名專家訪談）

以下均為匿名專家 estimate、信心低，文章日期 2027-01-01（訪談實際日期未獨立確認）。各篇口徑彼此不一，不加總、不取平均。代號：[[memo_Notion_AceCamp_AI互聯及ASIC調研_70570703_20270101]]（下稱 A，[AceCamp](https://www.acecamptech.com/article/detail/70570703)）、[[memo_Notion_AceCamp_TPU調研_70571026_20270101]]（B，[AceCamp](https://www.acecamptech.com/article/detail/70571026)）、[[memo_Notion_AceCamp_ASIC調研_70571043_20270101]]（C，[AceCamp](https://www.acecamptech.com/article/detail/70571043)）。

| 項目 | 說法 |
|---|---|
| TPU 出貨量 | A：2026 年近 400 萬顆（博通約 360 萬）、2027 年翻倍、v8 為主力、2028 年約 1,400 萬顆。B：2027 年目標 750 萬顆，受 HBM 限制估只能做到 68–72%（約 510–540 萬）；2028 年目標逾 1,500 萬，SK 海力士若不增量則難超過 1,000 萬；2029 年 1,200–1,300 萬顆 |
| v8 時程 | B：博通版 2026 年 9 月起出貨，伺服器約 2027 年 1 月下旬；聯發科版 2026 年分配量由至少 40 萬顆下調至 25 萬、實際到貨僅約 2,000 顆，v8e 伺服器 2Q27 初。C：聯發科落後約 1.5 季，首批伺服器 3Q 出貨 |
| v8 型號 | C：除 v8t／v8i 外，有聯發科 v8tx（Max），以及博通一款專供美國資料中心的 v8i 變體 |
| v9 | A：WhaleFish，2027 年下半年送樣、1Q28 量產。C：原三型號為 Humufish（聯發科）、Triggerfish（原博通，全包模式價格談不攏、大概率轉聯發科）、大記憶體型 v9x（不給聯發科，Marvell 或 GUC 候選，否則併入 v10） |
| v10／v11 | C：Icefish 由博通負責（履行 2030 年前 5GW 承諾），擬用三星代工並綁 HBM4E 長約；Merope 交 Marvell（HBM4E 中高階推理）；v11 在 2031 年，擬與聯發科合作至少一款、HBM5 以上。B：v10 ASIC 協同設計案由 [[3443_創意電子（市）]] 與 [[3661_世芯-KY（市）]] 競爭 |
| 周邊晶片與 CPU | A：Marvell 協助 Google 開發記憶體管理晶片（CXL 共享大容量 LPDDR 記憶體池），2027 年底至 2028 年初完成。C：Marvell 另有 TIA 光訊號放大輔助晶片與 MPU 記憶體擴充處理器；v10 起有與 AMD 合作的 Quillfish 獨立 CPU 機櫃。B：Google 與 AMD 共同開發伺服器 CPU（v10 之後），Sanmina 為首選 ODM |
| 單價與客戶 | B：博通 TPU 晶片 ASP 約 2.3–2.5 萬美元（與本頁亞東表列 TPU 單價差距大）；Anthropic 約 95% 仍用博通版；OpenAI 找聯發科版是為成本，最快 2028 年末交付、多數落到 2029 年。C：Anthropic 與 OpenAI 帶動訂單合計超過 2,000 萬顆 |
| HBM | B：Samsung 釋出原屬 NVIDIA 取消單的 110 萬顆；Micron 2027 年 3 月中投產可能帶來 220–280 萬顆；SK 海力士即使加價 18–19% 仍未給額外配額 |
| 其他 CSP ASIC | A：Meta 下一代 400／450 晶片 2027 年量產，自研晶片整體約 90 萬顆；OpenAI 首顆推理 ASIC 2026 年 7 月推出，2027 年出貨約 100 萬顆 |

> [!warning] 資訊衝突（未裁定）
> - A 稱 2027 年 v8 共 800–900 萬顆，博通約一半或更少、聯發科可能超過 50%、另有 Marvell，占比加總超過 100%；總量也與 B 的可實現 510–540 萬顆矛盾（B 亦低於本庫其他 790–910 萬顆估計）。
> - B 稱聯發科 v8 較計畫延遲「約六至七天」，與 C 的落後約 1.5 季矛盾，疑為翻譯或記錄錯誤；聯發科伺服器出貨 B 稱 2Q27、C 稱 3Q。
> - B 的 2028 年各家目標加總（博通 725 萬＋聯發科 800 萬＋Marvell 140 萬）超過其 1,500 萬顆總目標。
> - C 把 Triggerfish 列為原博通案、可能轉聯發科，與前文中信把它列為聯發科 v9 變體不同。Merope 歸 Marvell 與 J.P. Morgan 一致、與凱基（歸博通）相左。

**訓練端用量（北美模型廠）：** 一位匿名專家稱約 21 萬張 TPU（v6／v7，過半至三分之二為 v7）同時訓練 11 個 teacher model，v7 約 2.3–2.4 張等效一張 GB300；2027 年訓練算力總卡數擬增 4–5 倍、v8e（v8T）約占 40%，2026 年 12 月底啟動 10 萬張 v8e 叢集（約當 20 萬張 B300），v8i:v8t 性能約 1:1.7–2.x（[[memo_Notion_AceCamp_北美大模型調研_70570790_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570790)；estimate／低）。

> [!warning] v8e 上線時點衝突
> 12 月底啟動 10 萬張 v8e 叢集，與 B 的 v8 伺服器 2027 年 1 月下旬起、以及 PEquityResearch「12 月下旬尚無聯發科版上線」的說法矛盾；原文 v8e 與 v8T 代號也混用。

**地端部署：** Google 已把 TPU 機櫃送至客戶機房，另有 Vertex Sandbox 讓客戶自帶 Kubernetes 掛載 TPU／GPU 訓練；產能決定銷量（匿名專家，中低；[[memo_Notion_AceCamp_Gemini和TPU私有部署仍處賣方市場_70571065_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70571065)）。

## 超節點互連與交換晶片

均為匿名專家 estimate、信心低（2027-01-01）。

- **UALink over Ethernet：** 只能集中式交換且需解析乙太網幀頭。專家舉例 AMD Helios 方案用未最佳化的博通交換器時，約 40 卡以上效能下滑、64 卡明顯。
- **Trainium4：** 以 I/O die 解耦 SerDes，規劃 UALink 與 NVLink Fusion 兩版；UALink 交換器可能延至 3Q27，AWS 自 3Q26 起偏向 NVLink Fusion 備案（至少 MGX 72）。
- **UALink 交換晶片：** 初期 128／256 埠、單價約 US$3,000–4,000；理論上限 1,024 埠（每 200G lane 約 US$14）。以上三點來源 [[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]（[AceCamp](https://www.acecamptech.com/article/detail/70570650)）。NVLink Fusion 版推進可能加快的說法，與 SemiAnalysis 估 Trainium4 UALink／NVLink 各半、另一訪談稱以 UALink 為主不同，並存待驗證。
- **AI 交換晶片出貨：** 51.2T 於 2026／2027／2028 年約 55 萬／54 萬／13 萬顆；102T 約 16 萬／130 萬／250 萬顆。
- **102.4T 版本：** 2026 年 2–3 月的 G300（112G SerDes）與 10 月的 G303（224G），2027 年放量以 224G 為主；來源未指明型號所屬廠商，待查證。
- **時延門檻：** TH5 用於 Scale-out 白盒約 800ns、Scale-up 版約 250ns，中國廠以 300ns 為門檻。以上三點來源 [[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]]（[AceCamp](https://www.acecamptech.com/article/detail/70571047)）。
- **中國超節點與交換晶片：** 實際成規模出貨僅華為、海光、阿里平頭哥；平頭哥 2026 年 4 月起推 25.6T ICN 交換晶片。乙太網時延約 800ns、私有協定目標低於 300ns、PCIe 類 100–150ns。國產 51.2T 進度：華為（中芯代工）2026 年 9 月展示；盛科（三星代工、有受管制風險）、雲合（57.6T，台積電）、中興 10–11 月回片；華三、眾星微 2027 年中（[[memo_Notion_AceCamp_中國AI互聯市場調研_70570742_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570742)）。

## 中國國產加速器、超節點與模型適配

均為匿名受訪者說法（2027-01-01），多為 estimate／信心低至中，受訪者身分僅能推測。模型廠側的整理見 [[DeepSeek（未）]]。

### 昇騰能做什麼

- **訓練仍在過渡：** 950DT（144GB HBM、4TB/s、支援 FP8）已與 NVIDIA GPU 一起進入 DeepSeek-V4.1 Flash（1214 版）聯合訓練；同負載單卡效益約 GB200 的三分之一（[[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570873)）。另一位稱昇騰 FP8 算力約 GB200 的五分之一、FP4 更低，推理已可用、預訓練仍難替代，大廠現有 GB300 存量至少可訓兩代模型（[[memo_Notion_AceCamp_AI大模型調研_70570909_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570909)）。
- **後訓練：** SFT、GRPO 等大部分可跑、少部分不行，主要代價是時間與效率；從探索、失敗到重訓歷時約半年（[[memo_Notion_AceCamp_V5模型開發與發布節奏_70570796_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570796)）。
- **軟體：** AI 寫昇騰運算子的任務解決率由 V4 Pro 的 6.7%、1017 版 50% 升到 1214 版 65.3%，算子加速比約 3 倍多（內部評測，不等於整晶片性能），Infra 類任務通過率僅 48%。950DT 的 FP8 量化訓練 Loss 偏差約 0.33 達標，但穩態耗時比 BF16 慢 6.3%；910C 不支援 FP8；MFU 目標由 910C 的 30% 拉到 45%（[[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]]）。
- **瓶頸在有效算力：** HBM、製程、先進封裝、網路與萬卡穩定性；960DT 預計 2027 年就緒、960PR 在 2027 年 Q3（[[memo_Notion_AceCamp_頭部模型廠商_70570987_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570987)）。
- **架構與相容性：** 950 架構更接近 Blackwell，最晚 2027 年 Q2 後出現全程用 950 訓練的大模型；昇騰是唯一有大規模長穩訓練驗證的國產晶片，2027 年高規 HBM 大頭仍由華為取得。CUDA 相容度排序為平頭哥、海光、沐曦、壁仞／摩爾線程；摩爾線程 S5000 已支援 FP8、S6000 預計略弱於 950；950、燧原 L600、沐曦 C600 等 2026 下半年新品才支援 FP8。沐曦、摩爾線程代工產能有限、以推理卡為主，訓練卡約數千張；基模廠通常配三家供應商（常見昇騰、海光加一家）。長穩訓練要求故障後快速恢復，卡與光模組的批次品質差異是風險（[[memo_Notion_AceCamp_國產大模型_70570971_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570971)）。
- **模型廠適配能力：** DeepSeek 最前、智譜次之，[[0100.HK(minimax)]] 與 Kimi 落後，後兩者訓大模型主要靠海外 NVIDIA 算力；950DT 單卡等效性能約 30%（匿名智譜人士；[[memo_Notion_AceCamp_GLM_5.5_模型發布節奏及_ARR_衝刺目標_70570797_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570797)）。
- **其他晶片：** 寒武紀上半年完成主流模型推理適配；海光深算四號（最大功耗約 3,000W、導入鑽石均熱層）送樣中（[[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]]）。

### 整機、超節點與採購

- **生態與配額：** 昇騰整機為 13 家合作夥伴（超聚變、華鯤振宇、寶德等），超聚變占字節、騰訊昇騰大部分份額；配額排序字節、DeepSeek、騰訊、智譜（運營商可能高於後兩者）；CSP 合計估鎖定中國 70% 以上卡供給，大客戶與長尾客戶的 950DT 價差普遍 60–80%。
- **HBM 限制：** 950DT 除早期交付字節的部分批次仍為 144 規格外，後續降為 96 規格，950PR 也有降為 DDR 版本；950PR 不缺貨、950DT 極缺，1H27 裸片不缺、瓶頸在 HBM，華為正與大型 CSP 協商由客戶自購 HBM、華為代貼片。
- **超節點滲透：** 2027 年可望 50–60%，瓶頸為靈衢交換晶片（長尾市場極缺）與 HBM；華為大量採購盛科交換晶片的可能性極低。NVIDIA 5500 短期無法進中國（此前中國訂貨預期逾 600 萬張），即使放行也不擠壓國產卡需求（thesis）。以上三點來源 [[memo_Notion_AceCamp_國產AI伺服器調研_70570948_20270101]]（[AceCamp](https://www.acecamptech.com/article/detail/70570948)）。
- **出貨與價格：** 2026 年 950DT 64 卡超節點出貨占比僅 20% 多，單櫃較 8 台 8 卡機溢價至少 30–35%；2026 年落地超節點項目約 7 萬卡。2H26 CSP 採購 1,024 卡叢集約人民幣 5 億多，折算較 910C（384 節點約 1 億出頭）貴 30–40%；950DT 主力 96G、HBM 速率 4T（910C 為 1.6T）、互聯 2T（約增 70–80%）。受訪者稱華為確認 2027 年全線調價 20–30%、整櫃估逾 6,000 萬元（同段另稱晶片不大漲則整機僅平穩或小漲）。2026 年 64 卡整機理論上全由華為自主品牌出貨，2027 年預計重開模組供整機廠，代工以華勤為大頭（[[memo_Notion_AceCamp_國產伺服器_70570967_20270101]]，[AceCamp](https://www.acecamptech.com/article/detail/70570967)）。
- **昇騰裸卡價格（rumor／低）：** 裸卡約人民幣 25–30 萬元，含伺服器等實際投入約 57 萬元／張；B 卡整機市價漲到約 2,200 萬元／台。漲價來自華為調價（HBM、代工、原料）與二級市場（電信商囤貨轉售），阿里等大廠以訂單鎖價（[[memo_Notion_AceCamp_V5模型開發與發布節奏_70570796_20270101]]）。
- **阿里平頭哥 PPU1.5（真武 V890）液冷整櫃：** 華勤做 ARE，EVT 2026-05、DVT 08-30、PVT 12 月初；招標 3,991 櫃（約 50 萬顆晶片、單櫃 128 卡），華勤／中興／浪潮／聯想中標、浪潮份額 30%；華勤至 12 月中已發約 850 櫃、年底近 1,000 櫃；2027 年估約 2,800–3,000 櫃，各廠月產能要求 200 櫃。PPU1.7 標書預定 12 月底，性能可超 960DT；PPU1.5 約為 950DT 的 85%。
- **字節、阿里與自研晶片：** 字節 2027 年向華為採購 950DT 訓練超節點 40–50 萬卡、950PR 推理約 30 萬卡；950DT 的冷板、高速連接器／線纜與交換機綁定華為原廠；阿里 2026 年 8 月停止 950DT 適配。寒武紀思元 690 超節點剛出 EVT，字節 128 卡版用 51.2T 交換（部分博通）與大禹機櫃（安費諾一供、Molex 二供）；阿里 2027 年向寒武紀採購樂觀估 20 萬卡（8 卡伺服器形態）。字節自研晶片約 30 萬卡（芯原合作、約 4,000 櫃），2027 年才上量；阿里自研晶片代工與封裝在中芯。
- **NVIDIA 供貨（rumor／低）：** 受訪者稱 NVIDIA 近期緊急暫停向中國供應 Pro 5500 與 Pro 6000D，阿里將導入適配 Intel 晶片、需求約 150 萬卡。以上三點來源 [[memo_Notion_AceCamp_AI伺服器調研_70570836_20270101]]（[AceCamp](https://www.acecamptech.com/article/detail/70570836)；受訪者推測與浪潮相關）。阿里 2027 年排產與超節點卡數，和 [[memo_Notion_AceCamp_阿里平頭哥2027年排產與超節點供應鏈_70570885_20261226]] 的磐久 144 卡、境外存量 2027 年中見底、V900 2028 年初量產口徑不同。

> [!warning] V5 訓練狀態互相矛盾（未裁定）
> - 70570796：只能用國產晶片訓練，但產量不足，超大參數訓練尚需很長時間。
> - 70570873：V5 基座已開始在昇騰叢集訓練，2027 年發布且大概率為聯合訓練版。
> - 70570987：架構未鎖定，大規模預訓練未啟動，2027 年不代表會正式發布。
> - 70570989：預訓練 benchmark 已完成，約 2.5 萬張 B200 等效算力、後訓練部分用昇騰。

## 概念股 / 族群

| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| 客製 ASIC 設計 | [[2454_聯發科（市）]] | Google TPU 與 NVLink Fusion 客製 XPU 路線 | 首顆 4Q26 量產、第二／第三 CSP design win、HBM／ABF 準備 |
| GPU／互連平台 | [[NVDA.US(nvidia)]] | NVLink Fusion、NVLink-C2C、NVHBM 與 rack-scale AI factory | 開放客製 XPU 是否擴大平台總量並維持生態控制力 |
| 雲端客戶／投資方 | [[GOOGL.US(alphabet)]] | TPU 客戶並參與聯發科 CB | TPU 專案節奏與策略投資的長期合作含義 |

> [!note] 信心水準
> 可轉債金額與合作範圍已有公告／券商轉述，信心高；第二或第三 CSP 客戶、材料準備收入與個別平台量產份額仍屬券商 thesis／estimate，信心中。

## 技術瓶頸 / 風險

- 出貨估計高度依賴雲端客戶專案進度與 ASIC 量產良率。
- 先進封裝到 2028 年仍可能偏緊。瑞穗專家會議估台積電 CoWoS 月產能由 2026 年底 13 萬片增至 2028 年底 26 萬片；面板級的 CoPoS 已裝設試產線，約 2H28 放量，可做超過 9.5 倍光罩面積的封裝。Intel EMIB-T 是第二來源，但良率仍有挑戰，2027 年約當每月 1.5–2 萬片 CoWoS，之後升至 4–4.5 萬片（[[報告_Mizuho_ASIC路線圖_20261223]]，estimate）。原理見 [[技術_CoWoS與先進封裝]]。
- ASIC 軟體生態與可程式化程度低於 GPU，若模型快速變化，導入風險上升。
- 推論需求成長不必然等比例轉化為單一晶片廠商營收，需追蹤客戶自研、外包與平台混用。
- NVLink 相容性降低整合門檻的同時，也提高客製 XPU 對 NVIDIA fabric、軟體與平台路線的依賴。

## 2026-10-01：功率限制與 ASIC 設計價值移轉

Aletheia 估 2027 生產 2,130 萬顆加速器，理論功率 52.6GW，含其他專案約 55GW；與新增設施 mid-40GW 有落差，但生產、出貨、安裝及通電可落後 2–3 季，IT／設施功率需再核對 PUE，不能直接判定某年全數需求消失。

在同一設施電力限制下，MaxQ／MaxLPS 降每顆功耗可放入更多 GPU；有效 tokens/s、延遲、互連負擔與每瓦效率才是方案比較門檻。Rubin Ultra 以更小 rack 加更大 pod 提升密度，跨 rack 光互連需求仍可能上升。具體路線 [[分析_2027加速器供電與ASIC價值移轉_20261001]]。

ASIC 前端 RTL／compute 設計的 AI 工具降低部分開發障礙，價值可能移向 I/O／SerDes、HBM base die、先進封裝與系統交付；這是券商 thesis，不能由 RTL 進度推定後段 qualification 完成。TPU v9 EMIB-T、v10 SoIC 皆將多晶粒良率、熱與通訊納入設計。

### 2026-10-19：Maia 300 與 ASIC 專案分配

- [[MSFT.US(microsoft)]] Maia 300 機櫃：96 顆加速器、167 kW、HBM 27.7 TB，2027 年量產部署並以多 GW 規模作為主要推論平台；公司稱每 MW token 數較領先 GPU 系統多 40%。這是 CSP 以自研 ASIC 改善推論經濟性的直接案例（[[261019_ms_OCP-MGX]]）。
- 富邦投顧產業調查：晶圓、先進封裝、基板與記憶體受限，CSP 須提前數年鎖產能，至 2029 年量產的主要 ASIC 專案分配已大致確定；OpenAI 2027 年需求上修至 300 萬顆、Anthropic 首個 AVGO ASIC 估 2H28 量產。富邦框架：ASIC 優於 GPU、互聯優於記憶體、CPU 優於高成本 XPU（thesis／中，[[報告_富邦_北京上海路演ASIC_20261019]]）。
- 中小型設計服務：[[8227_巨有科技（櫃）]] 2Q26 6–28nm 占營收 78%，4nm 專案估 1H27 Tape-out，轉單需求受台積電產能限制要到 2027 年兌現（[[報告_中信_巨有科技8227_20261020]]）。

國泰 GMI 訪談示範 prefill／decode 分離：prefill 偏運算、decode 偏記憶體頻寬；Dynamo 看 GPU 負載與 KV prefix 的位置調度，SSD warm cache 減少重做 prefill。32 GPU 場景稱速度 5.1x／吞吐 3.7x、成本降 30%，以及 cache 命中 3%→50%+，均為公司 benchmark，非通用保證。需同測 TTFT、TPOT、尾延遲、cache 命中率與 I/O；因資料搬移而增加的延遲可抵銷快取收益。

## 2026-11-05 SemiAnalysis：TPUv7 AgentX 推論基準

- AgentX 衡量 agentic 工作負載四要素：多輪（數十至數百輪）、長上下文、高前綴重用、子代理突發；InferenceX 已涵蓋 TPUv7、OpenAI Jalapeño、NVIDIA Rubin NVL72、AMD，即將加入 SambaNova 與 Trainium2／3。
- 結果：TPUv7 FP8 為 GLM-5.2 最便宜的 FP8 方案（tokens per dollar 為 B200、B300、MI355X 的 1.2～2.7 倍、H200 的 4.4 倍），但 GB300／GB200 FP4 在 100 tok/s/user 為 TPUv7 的 3.6／3.5 倍；Qwen3.5 397B FP8 為 GB300 NVL72 FP4 的 1.67 倍；Kimi K3 上市時 TPUv7 為 GB300 的 0.77～0.91 倍，經 NVIDIA 四次更新後 GB300 FP4 領先 1.5～2.6 倍，VR200 為 TPUv7 的 4.3～5.6 倍。
- 技術：decode megakernel（AMD 稱 MonoKernel，GLM-5.2 於 8 顆 MI350X 將 decode kernel launch 由約 2,459 次降至 210 次、batch 1 快 2.31 倍）；decode context parallelism（DCP）處理 MLA／壓縮 KV；TPUv7 SparseCore 處理 DSA 稀疏注意力索引；llm-d 快取感知路由使 decode cache hit rate 由 56% 升至 76%；KV cache 經 TPU-Sync 卸載至主機 DRAM。
- 限制：TPUv7 無原生 FP4，TPUv8 FP4 支援待 1Q27；模型 head dim 64 時 TPU 脈動陣列 25% 被 padding；Anthropic、Google DeepMind 與未來 OpenAI 會為 TPU 共同設計注意力形狀。
- 來源：[[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]]。

## 2026-11-10 Google 第八代 TPU：同晶片分化成四種系統（官方）

第八代 TPU 不再是「訓練一款、推論一款」，而是用兩顆基礎晶片（8t、8i）做出四種系統，對應不同推論場景：

| 系統 | 晶片 | 定位 | 官方揭露重點 |
|---|---|---|---|
| TPU 8t | 8t | 大規模訓練 | 訓練效能最高為上一代 2.7 倍 |
| TPU 8i | 8i | 即時推論 | 推論性價比提升最多 80%；晶片間通訊延遲減半；低延遲 Boardfly 網路 |
| TPU 8tx | 8t | 機密運算推論、小規模訓練 | 搭 [[AMD.US(amd)]] 第五代 EPYC 主機，硬體隔離資料與權重；多步驟 agent 延遲比 8t 低最多一半 |
| TPU 8i Max | 雙 8i 同封裝 | 超長 context、機櫃密度 | 運算、SRAM、HBM 頻寬為 8i 兩倍，同機櫃放兩倍矽面積 |

- 解讀角度（事實層）：8tx 把機密運算做成推論產品線，對象是不願把權重或資料交給雲端明文處理的客戶；8i Max 以雙晶片封裝提高單機櫃 HBM 頻寬，回應 agent 長 context 的記憶體瓶頸。兩者都是封裝與系統層的變化，未揭露新晶片製程、FLOPS、HBM 容量或 GA 時程。
- 配套軟體：TPU Sync 開源（KV cache 分層於 HBM／主機 DRAM／儲存，首 token 時間降超過 90%）；GKE dynamic slicing 以 OCS 動態組合 TPU cube（故障恢復快最多 4.5 倍；OCS 原理見 [[技術_光互連]]）。
- 與 SemiAnalysis 的連結：上一節指 TPUv7 無原生 FP4、TPUv8 FP4 待 1Q27，並認為 Rubin 應與 TPUv8i 比較；本次官方文章未提 FP4。
- 來源：[[research_產業合作技術發表_2026-11-10_2]]（Google Cloud Blog，fact）。

## 本批歷史訪談：CPU、TPU 卸載與合約的驗證邊界

[[memo_Notion_AceCamp_TPU卸載架構與COT分工_70562075_日期待確認]]、[[memo_Notion_AceCamp_TPU出貨與v9路線圖_70562074_日期待確認]]、[[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]] 對 v8／v9、MPU、CXL 與 2026–28 交付提供匿名路線圖。v8i:MPU 1:2.5–3 不是所有平台固定配比；PAF／FFN 卸載要同時測記憶體節省、傳輸、排隊、CPU／MPU 成本及尾延遲，不能由單項 HBM 節省就認定系統更便宜。較早來源的預留產能與本頁較晚官方架構分開保存。

| 模組／問題 | 原理與邊界 | 投資觀察 |
|---|---|---|
| Agent CPU | 序列控制、工具執行與記憶體 I/O | CPU:GPU 必須固定 socket／核心／負載口徑 |
| CXL 記憶體池化 | 需要相干控制器、協定、韌體與軟體配合 | 任意 PCIe switch 不自動支持 GPU 相干記憶體池 |
| DIMM 介面 | RCD／DB／MRCD／MDB／PMIC／TS 按模組型態與世代配置 | DRAM bit 增長不等 DIMM 根數或介面顆數同增 |
| COT／NRE | 採購、IP、驗收與授權責任按合約分配 | COT 不普遍等於零 royalty，預付款不等收入 |
| GPU／TPU 成本 | 硬體與自研皆可能資本化 | 含 NRE、軟體、良率、電費及利用率比較 TCO |

[[memo_Notion_AceCamp_PCIe與CXL工程驗證_70561280_20260424]]（2026-04-24）尚無 Google PRD、CXL 工程樣未量產，與 [[memo_Notion_AceCamp_TPUv9與Trainium交換價值_70562031_日期待確認]]、[[memo_Notion_AceCamp_交換器定價與TPUEMS分工_70561979_日期待確認]] 的簽約／仍選供應商說法不同；不建立硬性定點。[[memo_Notion_AceCamp_記憶體介面根數與世代價值_70561970_日期待確認]] 的 MRDIMM 70–80 對 RDIMM 6 是 11.7–13.3 倍而非 6–7，且原文 DB 配置前後矛盾，不當通用 BOM。

CPU 訪談 [[memo_Notion_AceCamp_CPU_GPU供需與CSP自研_70560703_20260413]] 至 [[memo_Notion_AceCamp_CPU價格與有效需求缺口_70562270_日期待確認]] 與 [[memo_Notion_AceCamp_CPU高核數價格與渠道_70560702_20260412]]、[[memo_Notion_AceCamp_伺服器CPU配比與提價_70561025_日期待確認]] 對囤貨、缺口及價格方向分歧；通路折扣、原廠牌價與產品 mix 不同，ISA 不單獨決定 Agent 能力。細節見 [[分析_Agent_CPU需求與Rubin成本口徑交叉檢查_20261028]]、[[分析_TPU架構卸載與ASIC合約口徑_日期待確認]]、[[分析_記憶體介面晶片的根數世代與單價驗證_日期待確認]]。

[[memo_Notion_AceCamp_TPU成本折舊與現金流_70560967_20260417]]（2026-04-17）把外購 GPU 視為變動費而自研 TPU 視為固定成本，會計二分不成立；集團 FCF 差額也不能全部歸 TPU。見 [[分析_TPU自研成本與折舊現金流邊界_20260417]]。以上訪談／規劃 estimate 低至中信心，未取代具日期官方資料。

## 晶片、CPU 與機房交付的分層驗證（2026-11-14 收錄）

[[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]]（使用者彙整，原機構／日期未提供；未外部查證）估 [[NVDA.US(nvidia)]] Stand-alone Vera 面向 Agent，2026H2／2027 出貨 200／500 萬顆，並稱 [[AMD.US(amd)]] Helios 2027Q1 爬坡有限、[[QCOM.US(qualcomm)]] AI250 尚未完成驗證（estimate／rumor，低）。這些名稱補入 aliases 供平台查詢，不代表技術等同或已量產。

CPU 的序列控制、工具執行與記憶體 I/O，和 GPU／ASIC 的模型運算是互補流程。晶片到機房能提供付費算力，仍需 CPU／記憶體／互連配套、系統整合、燒機測試、供電冷卻及客戶驗收；任何一環受限都可能造成出貨與部署時間差。

| 階段／參數 | 判斷方式 | 投資觀察 |
|---|---|---|
| 送樣→驗證→量產 | 固定晶片 SKU、客戶及驗收標準 | AI250 1Q27 是條件式觀察窗口，不是已公告延期或量產日 |
| 獨立 CPU→GPU 伴隨 CPU | 分 CPU 顆數、socket、核心、機櫃與工作負載 | 不用 Vera 出貨直接推全伺服器 CPU 市占 |
| GPU 出貨→認列→部署 | 固定期末存量、年度流量及同一供應商範圍 | 來源的全體落差 100 萬與 NVIDIA 未部署 100 萬不相加；顆數不能直接證明 12.5% 營收 |
| 整櫃交付→通電→付費使用 | 觀察利用率、任務延遲與實收收入 | 供給恢復後仍低利用率，才加強需求不足的反證 |

完整來源差異與反證：[[分析_功率漲價與AI晶片出貨部署落差_日期待確認_收錄20261114]]。本頁原有具日期的 Rubin／Helios 進度保留，日期未知筆記不覆蓋現況。

## 2026-11-19 中信投顧：GPU 與 ASIC 雙線並進

- 2024–2030 年 AI ASIC CAGR 約 33%、GPU 約 26%（Silicon Analysts）；NVIDIA 2026 年 AI 基礎建設市占約 80%，中信 TP US$264（FY3Q27–FY2Q28 EPS US$12 × 22x）。
- NVIDIA 機櫃出貨（中信 estimate）：GB200／300 2026F 7.0–8.0 萬櫃；VR200 NVL72 2026F 5,000–7,000 櫃（3Q26 底出貨、4Q26 放量）、2027F 8.0–10.0 萬櫃；Rubin Ultra（Kyber NVL144／576，800V DC）2027 年僅少量樣機、2028F 1.5–2.5 萬櫃。Rosa CPU 預計 2029 年搭配 Feynman，Feynman 採台積電 A16 與晶背供電。
- AMD Helios：72 顆 MI455X＋18 顆 EPYC Venice，3Q26 底出貨、4Q26 大量量產；Helios 櫃數 2026F 1,000–3,000、2027F 2.5–3 萬、2028F 3–5 萬；OpenAI 4Q26 上線、Anthropic 最高 2GW。中信 AMD TP US$634（2027 EPS US$18.11 × 35x）。
- ASIC 設計服務：NRE 毛利率 50%–80%、Turnkey 約 10%–25%；Broadcom 2027 年 ASIC 市占估 50%–60%，Marvell 為第二供應選擇（AWS Trainium、Microsoft Maia 300 4Q26）。
- 台系：聯發科取得 Google TPU 多代 I/O 與後段設計（TPU v8i 起），ASIC 營收目標 2026 年 US$2.5bn、2027 年 US$16bn；創意 2027 年雲端營收占比 90%、3nm 以下 76%（Axion2／3、Tesla AI5、Cobalt 200）；世芯 Trainium3 量產延續至 2027、Trainium4 4Q26 tape-out、4Q27 小量試產、2028 放量，北美第二大客戶 2Q27 起每年數十億美元；巨有 2H26 轉單受限台積電產能、2027 兌現。
- 來源：[[報告_中信_GPU與ASIC雙線並進_20261119]]（中信投顧產業簡報，2026-11；estimate／中）。

## 2026-12-14 高盛亞洲參訪：整機櫃與 ASIC 占比

拜訪台、韓、日 27 家供應商後，高盛的重點是（[[memo_閱讀筆記_GoldmanSachs_亞洲科技供應鏈參訪_20261214]]，ODM 說法與 estimate，信心中）：

- **AI 整機櫃：** 2026 年約 6.5 萬櫃、2027 年 10–12 萬櫃。機櫃出貨比晶片銷售晚 10–16 週，卡在組裝與測試。
- **ASIC 伺服器：** 2027 年出貨單位占比可能過半；以晶片營收計，NVIDIA 仍由 2026 年 82% 緩降到 2028 年 70%。
- **CPO：** 多數零組件商認為 2028 甚至 2029 年才成主流，NPO 可能是約兩年的過渡。

## 2026-12-22 亞東投顧：ASIC 出貨量過半、金額僅約一成

- **核心結構（estimate）：** 2027 年 ASIC／XPU 出貨約 1,250 萬顆，首度超過 GPU 的 1,090 萬顆（JPM）；但 AI 加速器 ASIC 市場約 800 億美元（聯發科），相對 SemiAnalysis 估的加速器相關支出 7,260 億美元僅約一成。預算收縮時，砍少量 GPU 就能省下同樣金額，因此先調整的會是 GPU 採購量。
![[報告_亞東_2027Q1展望_ASIC與IP產業_20261222_005.png]]

*亞東以 JPM 出貨與聯發科、SemiAnalysis 金額推算 2027 年占比：ASIC 占出貨量 53%，金額只占 11%。IP 授權與設計服務看的是開案數與投片量，因此出貨顆數比金額更能反映台廠機會。*

- **2028 年分歧：** TrendForce 將 2027 年九大 CSP 資本支出由逾 1.5 兆下修至約 1.46 兆美元（YoY 約 55%），2028 年近 1.67 兆美元（YoY 約 14%）；SemiAnalysis 把 2028 年新增算力由 50.5GW 降至 38GW、加速器支出由 7,580 億降至 5,900 億美元。
- **單價：**

| 晶片 | 單價（美元，MS 估／亞東整理） |
|---|---|
| NVIDIA Rubin／Blackwell | 約 55,000／35,000 |
| Google TPU v9／AWS Trainium4（2nm） | 約 13,000／10,000 |
| TPU v8t／Trainium3（3nm） | 4,500–4,900／4,400–4,600 |
| Google Axion 下一代 CPU | 約 1,400 |

- **推論成本：** FP8 下每百萬 token 成本 TPU v7 0.181 美元，較 B200、B300 低 18%、34%（SemiAnalysis，B200／B300 為推算）。Futurum 估推論占 AI 平台基礎設施支出由 2025 年 58.6% 升至 2030 年 71.7%。
- **CPU 配比：** 傳統訓練約 8 顆加速器配 1 顆 CPU，TPU v8 為 4:2，代理型 AI 接近 1:1；前五大資料中心 CPU 出貨由 2025 年 2,470 萬顆增至 2027 年 5,000 萬顆。
- **設計服務分工：** Counterpoint 估 2027 年份額 Broadcom 60%、[[3661_世芯-KY（市）]] 18%、Marvell 8%。CSP 轉向 COT，台廠接案機會增加，但報酬多事先約定，營收放大不必然帶動毛利率。

| 專案 | 製程 | 設計服務商 | 時程 |
|---|---|---|---|
| TPU v8t | 3nm | [[2454_聯發科（市）]] | 4Q26 量產、2027 放量 |
| TPU v9 | 2nm | 聯發科、Broadcom | 1Q28 起量產 |
| TPU v10 | 1.4nm | COT：聯發科、創意、世芯 | 2029 |
| Axion 3 CPU | 3nm | [[3443_創意電子（市）]] | 2026 年底 tape-out、2H27 起量產 |
| Trainium4 | 2nm | 世芯 | 4Q26 底 tape-out、1Q28 量產 |
| Maia 300 | 2nm | Marvell | 2027 量產 |
| Maia 400 | A16 | 競標中 | 2H28 以後 |
| Tesla AI5 | 3nm | 創意 | 2H27 放量 |

> [!note] 性質
> 本篇為亞東投顧彙整 TrendForce、JPM、Counterpoint、SemiAnalysis 等第三方預估，非一手揭露；ASIC 超越 GPU 的時點 Omdia 與 Counterpoint 認為在 2028 年。

來源：[[報告_亞東_2027Q1展望_ASIC與IP產業_20261222]]。

## 來源

- AceCamp 匿名專家訪談（2027-01-01）：[[memo_Notion_AceCamp_AI互聯及ASIC調研_70570703_20270101]]、[[memo_Notion_AceCamp_TPU調研_70571026_20270101]]、[[memo_Notion_AceCamp_ASIC調研_70571043_20270101]]、[[memo_Notion_AceCamp_北美大模型調研_70570790_20270101]]、[[memo_Notion_AceCamp_V5模型開發與發布節奏_70570796_20270101]]、[[memo_Notion_AceCamp_GLM_5.5_模型發布節奏及_ARR_衝刺目標_70570797_20270101]]、[[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]]、[[memo_Notion_AceCamp_AI大模型調研_70570909_20270101]]、[[memo_Notion_AceCamp_國產大模型_70570971_20270101]]、[[memo_Notion_AceCamp_頭部模型廠商_70570987_20270101]]、[[memo_Notion_AceCamp_國產模型ARR趨勢和V5研發進度_70570989_20270101]]、[[memo_Notion_AceCamp_AI伺服器調研_70570836_20270101]]、[[memo_Notion_AceCamp_國產AI伺服器調研_70570948_20270101]]、[[memo_Notion_AceCamp_國產伺服器_70570967_20270101]]、[[memo_Notion_AceCamp_AI超節點互聯調研_70570650_20270101]]、[[memo_Notion_AceCamp_中國AI互聯市場調研_70570742_20270101]]、[[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]]、[[memo_Notion_AceCamp_Gemini和TPU私有部署仍處賣方市場_70571065_20270101]]
- [[memo_閱讀筆記_GoldmanSachs_亞洲科技供應鏈參訪_20261214]]（2026-12-14）
- [[報告_Mizuho_ASIC路線圖_20261223]]（瑞穗，2026-12-23；ASIC 占比、晶片規格、小型推論業者與先進封裝）
- [[報告_Bernstein_DeepSeek與華為昇騰_20261203]]（Bernstein，2026-12-03；昇騰 950DT 與 DeepSeek 軟硬體協同）
- [[報告_GF_科技產業12月版_202612]]（GF 證券（香港），2026-12；ASIC 與加速器週期觀點）
- [[報告_資策會MIC_AIDC運算平台競爭態勢_20261207]]（資策會 MIC，2026-12-07；Tokenomics 與 AIDC 運算平台競爭）
- [[報告_中信_GPU與ASIC雙線並進_20261119]] — 中信投顧，2026-11-19；GPU／ASIC 出貨時程、台系 ASIC 廠目標價。

- [[memo_使用者_Analog載板資料中心與AI晶片_日期待確認_收錄20261114]] — 使用者提供，原日期未提供，2026-11-14 收錄。

- [[research_產業合作技術發表_2026-11-10_2]] — Google Cloud Blog 官方彙整，2026-11-10；第八代 TPU 四款系統、TPU Sync、OCS dynamic slicing。

- [[報告_Aletheia_創意電子首次覆蓋_20260922]] — Aletheia Capital，2026-09-22；COT、TK1–3、APR／簽核、量產與營運資金。

- [[報告_Aletheia_2027AI加速器關鍵變化_20261001]] — Aletheia Capital，2026-10-01；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[活動_國泰_美國參訪訪談紀要_20260914-18]] — 國泰證期研究部，2026-09-18；原始研究／訪談全文，數字及時程依本批註記保留來源口徑。
- [[報告_BofA_AgenticAI半導體市場_20260929]] — BofA，2026-09-29；CPU head node／agent node、TAM 與 GW 模型
- [[報告_UBS_AI算力與資料中心電力供給_20260929]] — UBS，2026-09-29；晶片／die／rack／GW、PUE、電力條件

- [[報告_DIGITIMES_AI推論時代_2027雲端運算平台_20260822]] — DIGITIMES，下載日 2026-08-21
- [[報告_Citi_聯發科_20260831]] — Citi Research，2026-08-31；NVIDIA 投資與 NVLink Fusion 合作
- [[報告_MorganStanley_聯發科_20260831]] — Morgan Stanley，2026-08-31；NVIDIA／Alphabet 參與 CB 與供應鏈資金用途 thesis
- [[video_NVIDIA_GTC2026_AI平台與NVL576_202603]] — NVIDIA GTC 2026 Session S81911；MoE expert parallelism、NVLink／NVSwitch、Dynamo 與 NVL576 原型
- [[報告_中信_ASIC產業近況_20261021]] — 中信投顧 ASIC 產業近況分享，2026-10-21
- [[memo_SemiAnalysis_GoogleTPUv7推論AgentX_20261105]] — SemiAnalysis 電子報，2026-11-05；TPUv7 AgentX 推論基準

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
- [[供應鏈_中國AI超節點]]
- [[技術_RSI遞迴自我改進]]
- [[技術_UALink與Scale-up互聯]]
- [[Nscale（未）]]
- [[供應鏈_AI伺服器PCB]]
- [[分析_ASIC分工與過手收入的獲利驗證_日期待確認]]
- [[分析_Neocloud電力轉換率與融資成本驗證_20261112]]
- [[分析_光互連缺口到有效交付與價值分配_20261112]]
- [[分析_加速器樣品到整櫃交付的驗證_日期待確認]]
- [[分析_記憶體長約價格與合格位元供給驗證_日期待確認]]
- [[時程_Notion歷史訪談的2026-2031驗證窗口_20261113]]
- [[分析_緯創緯穎專家紀要_AWS集中度與ODM訂單機制_20261028]]
- [[分析_國泰美國參訪_電力測試記憶體與太空驗證_20260914-18]]

- [[0100.HK(minimax)]]
- [[2513.HK(z.ai)]]
- [[分析_中國基礎模型_Token經濟與算力瓶頸_20260905]]
- [[技術_大模型推理經濟學]]
- [[分析_Anthropic與OpenAI_PreIPO_TokenEconomics算力ASIC估值]]
- [[分析_2026-08_AI網通與硬體報告更新]]
- [[分析_Gartner生成式AI模型市場與Token效率_20260906]]
- [[報告_DIGITIMES_AI運算架構與演進趨勢_20260822]] — DIGITIMES／MediaTek 講座，2026-08-20

## 2026-09-15–18 推論與 ASIC 平台更新

- 永豐訪談指出，開源模型與蒸餾會壓低單 token 價格，但價格下降可能反過來擴大使用量；GPU 小時租金、利用率與 1–2 年回收期仍是雲端資本支出的核心驗證指標。來源：[[報告_永豐_AI產業趨勢對談_20260916]]。
- UBS 觀察 inference 需求、ASIC 與 rack-level 整合持續推進，Inventec 的 ASIC 出貨量已超過 AI GPU 伺服器；[[6533_晶心科（市）]]則以 Meta 多代 MTIA 專案、80 系列伺服器 CPU／加速器路線作為後續 royalty 與獲利驗證，均待實際出貨與認列確認。來源：[[報告_UBS_台灣高峰會Day1科技硬體_20260915]]、[[報告_CTBC_晶心科_20260918]]。

- [[分析_AgenticAI光互連與先進封裝瓶頸_20260916]]

## Citi 2026-09-20 更新

- Citi 將 AI 下一階段成長向量由 GPU 延伸至網路晶片、CPU 與客製 ASIC；ASIC 單位可由低基期快速成長，但 NVIDIA 仍可能保留較高的系統價值份額。
- Google TPU 案例顯示，MediaTek 可由 I/O／SerDes 延伸至部分 compute implementation，GUC 則承接 CPU 的 COT／backend-only service；EMIB-T 封裝良率與 OSAT／基板整合是早期量產的執行風險。

來源：[[報告_Citi_US市場回饋_AI硬體_20260920]]（Citi，2026-09-20；券商觀點／信心中）。

## SemiAnalysis 2026-09-07：TPU 推論外部化

- SemiAnalysis 的 InferenceX preview 以 Qwen3.5 397B FP8、聚合式 serving 比較 Ironwood TPUv7 與 B200／B300；在其建模的 20 tokens/s/user 點，TPUv7 約為 9,364 tokens/s/chip，並以較低 TCO 推得相對 B200／B300 的 tokens per dollar 優勢。這是第三方 benchmark 與 TCO 模型，不能直接視為所有模型或客戶的採購結論。
- 外部 TPU 軟體路線由 TorchAX／JAX 過渡至 PyTorch-native 的 TorchTPU；來源稱 private beta 預計約 2026 年 10 月開源。真正的驗證點是 disaggregated serving、speculative decoding、KV cache 與多輪 agentic workload 上線後的端到端延遲及成本，而非單點 throughput。

來源：[[報告_SemiAnalysis_TPU推論外部化_20260907]]（SemiAnalysis，2026-09-07；第三方 benchmark／研究觀點，信心中低）。

## 2026-09-22～23 TPU／CPU ASIC 供給更新

- UBS 將 Google TPU 與其 CPU 搭配關係視為 [[3443_創意電子（市）]] 2027 年成長主軸；Google CPU 由 2026E 130 萬套升至約 400 萬套、創意 2027E 營收占比 67% 均為券商模型，關鍵反證是晶圓配置與 TPU 系統出貨未如預期。
- 對 [[2454_聯發科（市）]]，UBS 預期 TPU v9 2026 年 11 月前 tape-out、2028 年以 EMIB-T 放量；CoWoS 補充方案與 SpaceX／Tesla 等新設計案仍未定案。ASIC 規模化的限制不只設計能力，也取決於先進製程、HBM、ABF／EMIB 與封裝協同供給。

來源：[[報告_UBS_創意電子CPU專案與CSP成長_20260922]]、[[報告_UBS_聯發科TPU與ASIC專案_20260923]]（UBS，2026-09-22～23；券商 estimate／中低信心）。

## 2026-10-22 SemiAnalysis：華為 Ascend 950PR 實測

- **晶片與分級**：950PR／DT 出現多種核心數、HBM 堆疊高度與快取容量的 SKU，華為同時對運算與記憶體分級，並把較弱記憶體配較弱運算（NVIDIA 只分級運算）；910B 亦有 910B1–4。實測樣品為 950PR_9579（28 個 cube core、128 GiB HBM），內含 Linx816 AArch64 AICPU（推測與 Kirin 9000S／9010 中核相同），此 SKU 7 顆配置、6 顆可見、5 顆執行。
- **效能**：950PR 主打 prefill 與推薦，記憶體頻寬與核心數低於 950DT。1,055 個 BF16 GEMM 形狀中，華為最佳 kernel 達上限 99.7%；ridge 以下形狀中位數達成率 41.5%（H100 為 46.8%）；功耗約 599–600W、時脈 1500–1550MHz（參考 1650MHz）。絕對效能介於 A100 與 MI300X 之間。HBM 有效頻寬在小訊息時超越 H100，大訊息時利用率接近 H100。
- **判斷**：硬體可能落後約 5 年（相對 A100），軟體已在前沿；中國電價便宜，perf/TCO 比 perf/watt 更適合比較。Bernstein 看得較近：它以 950DT 對 GB200，認為差距由原估的 5 年縮到約 2 年，而且昇騰用的是 7 奈米級製程，GB200 為 4 奈米級（[[報告_Bernstein_DeepSeek與華為昇騰_20261203]]，券商觀點）。兩者比較的晶片與基準不同，不裁定。
- **線上運行數據**：DeepSeek 以 128 顆 950DT 的機櫃實際提供 V4.1-Flash 服務，每卡 prefill 與 decode 吞吐約為對照組的 33% 與 42%。回本期比較見 [[技術_大模型推理經濟學]]。
- **擴展**：華為 supernode 由 910 CloudMatrix384 延伸到 950 SuperPod，支援 wide EP；950DT superpod 的 EP16 dispatch／combine 走 URMA，為 pre／URMA／post 三個運算子（GB300 為單一融合呼叫）。
- 來源：[[memo_SemiAnalysis_華為DeepSeek共生_Ascend950_20261022]]（SemiAnalysis，2026-10-22；實測與作者判斷，信心中；信件版截斷）

## 2026-10-23 SemiAnalysis：Trainium3 從推論走向訓練

- **推論 vs 訓練的軟體門檻**：推論只需前向、架構固定、少數熱點 kernel；訓練要求每個運算子都有反向傳播與廣泛 API，研究者頻繁改架構，因此過去 Trainium 適合推論、不適合研究訓練。
- **TorchNeuron**：[[AMZN.US(amazon)]] 由 PyTorch/XLA（lazy tensor、無原生 eager、不支援 torch.distributed／DTensor）轉向原生 PyTorch 後端，`.to("neuron")` 即可；先做 BF16，MXFP8 延後。做法與 Google TorchTPU 打入 vLLM／SGLang 生態的路線相同。
- **實測指標**：Qwen3-32B 於 16 顆 Trainium2 上 compiled MFU 30.47%；首步編譯 184.6–255.7 秒、gpt-oss 20B 編譯 27 分 17 秒為主要摩擦；FlexAttention 通過率 93%；MoE dispatch／combine（占通訊量 60–70%）尚未接上 TokenSwitch API。
- **判讀**：ASIC 平台要從推論擴大到研究訓練，關鍵在框架相容性、編譯時間與 CI 數值對齊，而非單看峰值算力。
- 來源：[[memo_SemiAnalysis_Trainium3訓練與TorchNeuron_20261024]]（SemiAnalysis，2026-10-23；第三方實測，信心中）。

## 2026-10-23 M報：Maia 300 量體與 MAI-Base-2

- [[MSFT.US(microsoft)]] Maia 300 採台積電 N2、目標至少 100 萬顆、每櫃 96 顆、原生 FP4；公司稱每單位電力推論效能比頂尖 GPU 高 40%。MAI-Base-2 為 2.8 兆參數 MoE（啟用約 800 億），約 16,000 張 GB200、38 天完成預訓練。量體口徑與富邦、Aletheia 不同，見 MSFT 頁。
- 來源：[[memo_M報_346_特斯拉Roadster與微軟Maia300_20261023]]（M報，2026-10-23；公司宣稱 fact，主持人推估低信心）。

## 2026-12-07 資策會 MIC：Tokenomics 與 AIDC 運算平台競爭

- **AIDC 是把電力轉成 Token 的工廠（thesis／中）**：MIC 把 AI 資料中心的價值衡量分成三階段：買算力（GPU 數量、FLOPS、GPU hours）→ 賣 Token（Token 價格、Token/W）→ 任務成效（每次任務成本、完成率、每 MW 營收）。AIDC 營收約等於 Token/W × 可取得電力，PUE 改善可把更多電力用於 IT。決定 Token 成本的四大指標：部署速度、Tokens/Watt、可靠性（MTBI）與使用年限。
- **需求與供給（estimate）**：全球 AI 推論 Token 量年增約 4.73 倍；Google 全產品月處理約 3,200 兆 Token。IEA（2026-11）把 2030 年全球資料中心電力容量由 226 GW 上修至 240 GW；2026 年約 120 GW，未來四年新增的 120 GW 中逾 3/4 用於 AI，80% 集中在美國、中國與歐盟。
- **成本試算（MIC 情境假設）**：10MW AI Factory（70 櫃 GB300 NVL72、5,040 顆 GPU），capex 3.8 億美元（IT 硬體 2.8 億＋機房 1 億），年 opex 2,781 萬美元，每百萬 Token 成本約 1.65 美元；成本結構為 IT 硬體 54%、機房折舊 19%、維運人力 15%、電費 12%。單 GPU 有效輸出約 400 tokens/s，僅約 MLPerf Server 基準的 5%。在此假設下高階模型毛利高，低價模型（如 Gemini 2.5 Flash）毛利可能為負。
- **算力買賣並存**：新建資料中心需 2–3 年，簽算力合約只需數週。MIC 把業者分為平台型（AWS：Anthropic 10 年逾 1,000 億美元、5GW Trainium）、自持外售型（Google：TPU 經 Oracle 與 Crux AI 外銷）、通路型（Microsoft）、房東型（xAI Colossus：Anthropic 450 億美元租至 2029 年、Google 每月 9.2 億美元）與內用型（Meta Hyperion 由 2GW 擴至 5GW）。
- **瓶頸由算力移向記憶體與 CPU**：Decode 階段受記憶體頻寬限制；Agentic AI 單任務 Token 用量增加約 3,500 倍，KV cache 由 HBM 分層溢出到 DDR／CXL／NVMe。加速器光譜由通用 GPU、異質分流（大容量 SRAM）、客製 ASIC 到權重固化矽片，越專用 Token/W 越好但越鎖定模型。CPU 單核效能、記憶體頻寬與 CPU-GPU 互連（NVLink-C2C 1.8 TB/s 對 PCIe 6.0 256 GB/s）成為新競爭指標；晶片業者走標準化托盤（MGX、Helios），雲端商走客製（Maia 300、TPU）。
- 來源：[[報告_資策會MIC_AIDC運算平台競爭態勢_20261207]]（資策會 MIC，2026-12-07；情境試算屬 estimate／中）

## 2026-12 GF 證券：ASIC 與加速器週期觀點

- **GF thesis（中）**：AI 週期進入尾聲，AI 支出 2028 年減速；晶片效能大增使加速器出貨量可能在 2028 年明顯放緩（AMD 樂觀估 2030 年加速器市場 1.4 兆美元）。TPU 2028 年量減價增，競爭格局轉為 Broadcom 占優（v10）；AWS Trainium T4 時程有風險，因 tape-out 能見度低且整體需求下修。
- **CPU 受惠 Agentic AI**：伺服器 CPU 長期產值逾 2,000 億美元；CoWoS 產能配置 CPU 優先於 GPU／ASIC，AMD Venice 2027 年 CoWoS 產能逾 30 萬片、對應逾 500 萬顆。GF 看好 AMD、載板與封測。
- 來源：[[報告_GF_科技產業12月版_202612]]
