---
title: "SNPS.US(synopsys)"
ticker: "SNPS"
market: US
exchange: NASDAQ
sector: EDA與半導體IP
tags:
  - 公司/Synopsys
  - 環節/IC設計
  - 產業/半導體
updated: 2026-12-27
aliases:
  - Synopsys
  - SNPS
related_companies:
  - "[[NVDA.US(nvidia)]]"
  - "[[3529_力旺（櫃）]]"
---

# SNPS.US(synopsys)

## 基本資料
Synopsys 是 EDA 軟體與半導體 IP 供應商，2025 年併購 Ansys 後擴充多物理場模擬。FY2026Q3（2026-08-26）營收約 24.77 億美元、backlog 109 億美元；非 GAAP 營業利益率 41.6%，財報電話會議數字以公司逐字稿為準。

## 核心技術／競爭優勢
- RTL-to-GDS 設計流程與先進節點 PDK 整合。
- Ansys 多物理場模擬補足熱、電磁與機械設計。
- IP 授權與長期合約形成高續約率和 backlog。
- 安全 IP 以 SRAM PUF（晶片指紋）為主，沿用晶片內既有的標準 SRAM，不需額外製程驗證，導入快。累計部署由 2021 年 2.5 億顆增至 2026 年 15 億顆；代價是原始位元錯誤率約 5.5%，需要糾錯電路。後量子密碼方案 Agile PQC Solutions 於 2025 年 10 月取得 NIST 演算法驗證，對象不含 SRAM PUF 本身（[[報告_康和_矽智財PUF市場擴張_20261223]]）。這條產品線（QuiddiKey）來自 2024 年 3 月收購的 Intrinsic ID，具 EMVCo、Visa、CC EAL6+ 等支付與安全認證，NXP 微控制器與 Microchip FPGA 都有採用（[[research_DataIntelo_PUF市場規模與廠商_2026-12-27]]）。

## 產品與應用
|產品|應用|下游|
|---|---|---|
|Fusion Compiler／EDA|AI加速器與先進SoC|[[NVDA.US(nvidia)]]、晶片設計商|
|Ansys multiphysics|封裝、熱與電磁模擬|半導體與系統公司|
|DesignWare IP|介面與運算矽智財|ASIC／SoC 廠|

## 圖片 / 架構圖
```mermaid
flowchart LR
A[EDA設計]-->B[多物理場驗證]-->C[先進SoC/封裝]
A-->D[IP授權]
```

## 時間軸
|時間|事件|類型|重要性|
|---|---|---|---|
|FY2026H2|Ansys 整合與成本協同|整合|⭐⭐⭐|
|2027|Agentic EDA 與多物理場滲透|新品|⭐⭐|

## 供應鏈位置
- 上游：晶圓代工 PDK、計算基礎設施。
- 下游：IC 設計、系統與封裝廠；所屬主題：[[供應鏈_AI伺服器PCB]]。

## 相關公司
|公司|關係|說明|
|---|---|---|
|[[NVDA.US(nvidia)]]|EDA客戶|AI加速器設計需求|
|[[3529_力旺（櫃）]]|PUF／OTP 安全 IP 競爭|力旺董事 2026-12-17 稱 Synopsys（原 Intrinsic ID）SRAM PUF 在台積電先進製程 0／1 分布不夠亂、需另存金鑰，並稱 Synopsys OTP 與 PUF 都出過問題，Microchip 已改用力旺；屬競爭對手單方說法，信心低至中|

> [!warning] 風險與注意事項
> - Ansys 併購整合、攤銷與成本協同落地速度影響利潤。
> - 半導體設計支出若受景氣或出口管制影響，IP 與 EDA 訂單可能延後。

## 來源
- [[報告_康和_矽智財PUF市場擴張_20261223]]（2026-12-23）
- [[research_DataIntelo_PUF市場規模與廠商_2026-12-27]]（2026-12-03）
- [[活動_Synopsys_FY2026Q3法說_20260826]]（AlphaMemo.ai，2026-08-26）

- [[活動_巨有科技8227_國泰CallMemo_20261203]]（2026-12-03）

- [[活動_MorganStanley_新經濟熱點前瞻直播_20261211]]（2026-12-11）

- [[活動_力旺3529_午茶交流會_20261217]]（力旺午茶交流會，2026-12-17；競爭對手對 SRAM PUF 的評論，單方說法）

## 相關頁面

- [[技術_後量子密碼PQC]]
- [[時程_2026AI軟體與軍工AIoT催化劑]]
- [[3529_力旺（櫃）]]
- [[技術_嵌入式非揮發性記憶體eNVM]] — eFuse／OTP／PUF 技術路線
- [[分析_20260826_AI軟體與晶片平台法說]]
- [[分析_力旺PUF原理與SRAMPUF競爭_20261207]] — SRAM PUF（原 Intrinsic ID）與力旺 NeoPUF 路線比較；安全 IP 規模未揭露
