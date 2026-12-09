---
title: "QUIK.US(quicklogic)"
ticker: "QUIK"
market: US
exchange: NASDAQ
sector: eFPGA IP / 低功耗 FPGA
tags:
  - 公司/QuickLogic
  - 環節/IC設計
  - 產業/半導體
  - 產業/資安
  - 技術/PQC
updated: 2026-12-09
aliases:
  - QuickLogic
  - eFPGA
related_companies:
  - "[[LSCC.US(lattice semiconductor)]]"
  - "[[SILC.US(silicom)]]"
---

# QUIK.US(quicklogic)

## 基本資料

QuickLogic 是嵌入式 FPGA（eFPGA）IP 供應商，把可程式邏輯以 IP 形式授權給 ASIC 與 SoC 設計公司，讓晶片出貨後仍能修改部分硬體功能。GFHK 2026-12-07 把它列為 PQC 受惠者：密碼標準持續演變，ASIC／SoC 內建 eFPGA 可保留更新演算法的彈性。本頁目前只有這一份來源，財務與客戶資料待補。資料來源：[[報告_GFHK_資安產業_20261208]]。

## 核心技術／競爭優勢

- **eFPGA IP**：可程式邏輯以 IP 授權，嵌進客戶的 ASIC／SoC（GFHK，2026-12-07）。
- **Crypto agility**：PQC 標準若再變動，eFPGA 讓晶片不必重新流片即可更新密碼運算（thesis，中）。
- **長生命週期應用**：工業、航太、國防與關鍵基礎設施產品生命週期長，硬體可更新的價值較高（GFHK 對可程式邏輯的整體觀點）。

## 產品與應用

| 產品／服務 | 應用 | 相關客戶／下游 |
|---|---|---|
| eFPGA IP | ASIC／SoC 內建可程式邏輯、密碼演算法更新 | ASIC／SoC 設計公司（未具名） |

## 圖片 / 架構圖

```mermaid
flowchart LR
    IP[QuickLogic eFPGA IP] --> SOC[客戶 ASIC／SoC]
    STD[PQC 標準演變] -.晶片出貨後更新.-> SOC
    SOC --> APP[國防／工控／基礎設施]
    classDef ip fill:#b2f2bb,stroke:#2f9e44,color:#111;
    classDef app fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    class IP,SOC ip;
    class STD,APP app;
```

圖說：eFPGA 讓客戶晶片在出貨後仍能更新密碼演算法，是 crypto agility 的硬體實作。

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-12-07 | GFHK 列為 PQC eFPGA 受惠者 | 研究 | ⭐ | [[報告_GFHK_資安產業_20261208]] |

跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]。

## 供應鏈位置

- **所屬主題**：[[技術_後量子密碼PQC]]（可程式邏輯 IP 層）。
- **下游**：ASIC／SoC 設計公司。
- **同層**：FPGA 晶片 [[LSCC.US(lattice semiconductor)]]、FPGA 加速卡 [[SILC.US(silicom)]]。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[LSCC.US(lattice semiconductor)]] | PQC 同題材 | GFHK 同列可程式邏輯受惠 |
| [[SILC.US(silicom)]] | PQC 同題材 | GFHK 同列加密加速受惠 |

> [!warning] 風險與注意事項
> - 小型股，PQC 受惠僅有 GFHK 點名，未見公司揭露 PQC 授權案或營收。
> - 研究筆記提醒 PQC 小型股題材行情波動大（[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]）。

## 來源

- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07；eFPGA 受惠 ASIC／SoC 因應密碼標準演變。

## 相關頁面

- [[技術_後量子密碼PQC]]
