---
title: "LSCC.US(lattice semiconductor)"
ticker: "LSCC"
market: US
exchange: NASDAQ
sector: 低功耗 FPGA / 硬體信任根 / 伺服器控制
tags:
  - 公司/Lattice
  - 環節/IC設計
  - 產業/半導體
  - 產業/資安
  - 技術/PQC
updated: 2027-01-01
aliases:
  - Lattice
  - Lattice Semiconductor
  - 萊迪思
related_companies:
  - "[[5274_信驊（櫃）]]"
  - "[[QUIK.US(quicklogic)]]"
  - "[[SILC.US(silicom)]]"
---

# LSCC.US(lattice semiconductor)

## 基本資料

Lattice Semiconductor 是低功耗、中小型 FPGA 供應商，產品用在伺服器控制、通訊、工控、車用與消費性裝置。wiki 目前記錄兩個角色：一是與 [[5274_信驊（櫃）]] 合作，把 Lattice FPGA 整合進信驊管理控制器 SoC（AST1840 相關）；二是 GFHK 2026-12-07 點名的 PQC 受惠者，低功耗 FPGA 可做可重組的安全功能、安全控制與硬體信任根。資料來源：[[報告_GFHK_資安產業_20261208]]、[[活動_信驊法說_20260601]]。

## 核心技術／競爭優勢

- **低功耗 FPGA**：GFHK 稱其為領先的低功耗 FPGA 供應商，適合伺服器板上控制與安全功能（thesis，中）。
- **可重組安全**：FPGA 不需重新設計晶片就能更新密碼演算法，對工業、航太、國防與關鍵基礎設施等長生命週期產品特別有價值（GFHK，2026-12-07）。
- **網通設備的硬體級 PQC**：匿名專家稱思科的硬體級 PQC 加密晶片主要用 Lattice FPGA（單顆約 100 美元）；軍方與政府敏感部門自 1 月 1 日招標起強制採硬體級 PQC（年份與法規依據原文未載明，需查證；estimate，2027-01-01，信心低；[[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]]，[原文](https://www.acecamptech.com/article/detail/70571047)）。
- **伺服器生態**：與信驊合作開發 FPGA 整合 SoC，進入 BMC／周邊控制路徑（[[活動_信驊法說_20260601]]，2026-06-01）。

## 產品與應用

| 產品／服務 | 應用 | 相關客戶／下游 |
|---|---|---|
| 低功耗 FPGA | 伺服器控制、硬體信任根、安全控制 | 伺服器、通訊、工控客戶 |
| FPGA 整合 SoC（與信驊合作） | 伺服器管理與周邊控制 | [[5274_信驊（櫃）]] |

## 圖片 / 架構圖

```mermaid
flowchart LR
    LSCC[Lattice 低功耗 FPGA] --> ROT[硬體信任根／安全控制]
    LSCC --> AST[信驊 FPGA 整合 SoC]
    ROT --> SRV[伺服器／工控／國防]
    AST --> SRV
    PQC[PQC 演算法更新] -.可重組.-> LSCC
    classDef chip fill:#b2f2bb,stroke:#2f9e44,color:#111;
    classDef app fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    class LSCC,AST chip;
    class ROT,SRV,PQC app;
```

圖說：Lattice FPGA 經由信任根功能與信驊 SoC 兩條路進入伺服器，PQC 讓「可重新程式化」成為賣點。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-06-01 | 信驊法說提及與 Lattice 合作 FPGA 整合 SoC | 合作 | ⭐⭐ | [[活動_信驊法說_20260601]] |
| 2026-12-07 | GFHK 列為 PQC 可程式邏輯受惠者 | 研究 | ⭐⭐ | [[報告_GFHK_資安產業_20261208]] |

跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]。

## 供應鏈位置

- **所屬主題**：[[技術_後量子密碼PQC]]（FPGA／可程式邏輯層）。
- **下游**：伺服器 BMC／周邊控制（經 [[5274_信驊（櫃）]]）、工控、國防。
- **同層**：eFPGA IP [[QUIK.US(quicklogic)]]、FPGA 加速卡 [[SILC.US(silicom)]]。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[5274_信驊（櫃）]] | 合作夥伴 | 聯合開發 FPGA 整合 SoC（AST1840 相關） |
| [[QUIK.US(quicklogic)]] | PQC 同題材 | GFHK 同列可程式邏輯受惠 |
| [[SILC.US(silicom)]] | PQC 同題材 | GFHK 同列加密加速受惠 |

> [!warning] 風險與注意事項
> - PQC 受惠來自 GFHK 一份券商點名與一則匿名專家訪談，公司未揭露 PQC 相關營收，屬 thesis。
> - 本頁尚無財務數據；FPGA 市場面對 AMD（Xilinx）、Intel（Altera）、Microchip 等競爭。

## 來源

- [[memo_Notion_AceCamp_AI網路設備調研_70571047_20270101]] — AceCamp 匿名專家，2027-01-01；思科硬體級 PQC 採用 Lattice FPGA。
- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07；低功耗 FPGA 受惠 PQC 可重組安全與信任根需求。
- [[活動_信驊法說_20260601]] — 信驊法說，2026-06-01；與 Lattice 合作 FPGA 整合 SoC。

## 相關頁面

- [[技術_後量子密碼PQC]]
