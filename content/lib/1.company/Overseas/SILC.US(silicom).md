---
title: "SILC.US(silicom)"
ticker: "SILC"
market: US
exchange: NASDAQ
sector: 網路介面卡 / FPGA 加速卡 / 加密加速
tags:
  - 公司/Silicom
  - 產業/資安
  - 產業/半導體
  - 技術/PQC
updated: 2026-12-09
aliases:
  - Silicom
  - Silicom Ltd
related_companies:
  - "[[LSCC.US(lattice semiconductor)]]"
  - "[[QUIK.US(quicklogic)]]"
  - "[[INTC.US(intel)]]"
---

# SILC.US(silicom)

## 基本資料

Silicom 是網路與資料中心加速卡供應商，產品包含網路介面卡與 FPGA 架構的 PCIe 加速卡。GFHK 2026-12-07 把它列為 PQC「專用加密加速器」受惠者：其 FPGA PCIe 加密加速卡支援 PQC，可讓企業把加密運算從 CPU 卸載，不必汰換整套系統就能升級加密能力。本頁目前只有這一份來源，財務與客戶資料待補。資料來源：[[報告_GFHK_資安產業_20261208]]。

## 核心技術／競爭優勢

- **FPGA PCIe 加密加速卡**：支援 PQC，提供硬體卸載（GFHK，2026-12-07）。
- **既有設備升級路徑**：插卡即可升級加密能力，減輕 CPU 負擔，對不想整機汰換的客戶有吸引力（thesis，中）。
- **FPGA 彈性**：密碼標準變動時可更新，不需重新設計晶片。

## 產品與應用

| 產品／服務 | 應用 | 相關客戶／下游 |
|---|---|---|
| FPGA PCIe 加密加速卡 | PQC 卸載、既有伺服器與網通設備升級 | 企業、電信、資料中心（未具名） |

## 圖片 / 架構圖

```mermaid
flowchart LR
    CPU[主機 CPU<br/>Intel Xeon 等] --> CARD[Silicom FPGA 加密加速卡]
    CARD --> PQC[PQC 金鑰交換／簽章卸載]
    PQC --> SYS[既有伺服器／網通設備延壽]
    classDef chip fill:#ffd8a8,stroke:#e8590c,color:#111;
    classDef app fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    class CPU,CARD chip;
    class PQC,SYS app;
```

圖說：加速卡把 PQC 運算從 CPU 卸載，讓既有設備不必整機汰換就能升級加密能力。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-12-07 | GFHK 列為 PQC 加密加速受惠者 | 研究 | ⭐ | [[報告_GFHK_資安產業_20261208]] |

跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]。

## 供應鏈位置

- **所屬主題**：[[技術_後量子密碼PQC]]（加密加速卡層）。
- **上游**：FPGA 晶片供應商（來源未具名）。
- **互補**：與主機 CPU（如 [[INTC.US(intel)]]）搭配，分擔 PQC 運算。
- **同層**：[[LSCC.US(lattice semiconductor)]]、[[QUIK.US(quicklogic)]]。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[INTC.US(intel)]] | 互補／替代 | GFHK 認為 PQC 增加 CPU 需求，加速卡則可分擔 CPU 負擔 |
| [[LSCC.US(lattice semiconductor)]] | PQC 同題材 | GFHK 同列 FPGA 供應鏈 |
| [[QUIK.US(quicklogic)]] | PQC 同題材 | GFHK 同列 FPGA 供應鏈 |

> [!warning] 風險與注意事項
> - 小型股，PQC 受惠僅有 GFHK 點名，未見公司揭露 PQC 加速卡出貨或營收。
> - 加密卸載也可能由 CPU 內建加速、DPU 或資安設備自製 ASIC 取代。

## 來源

- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07；FPGA PCIe 加密加速卡支援 PQC。

## 相關頁面

- [[技術_後量子密碼PQC]]
