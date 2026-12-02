---
title: "TER.US(teradyne)"
ticker: "TER"
market: US
exchange: NASDAQ
sector: 半導體自動測試設備 / 工業自動化
tags:
  - 公司/Teradyne
  - 環節/測試設備
  - 產業/半導體測試
updated: 2026-11-24
aliases:
  - Teradyne
  - 泰瑞達
  - ATE
related_companies:
  - "[[6857.JP(advantest)]]"
---

# TER.US(teradyne)

## 基本資料

Teradyne 是美國自動化測試設備廠，產品涵蓋 SoC、記憶體與系統測試，並延伸至工業自動化／協作機器人。AI 加速器、HBM、chiplet 與先進封裝提高測試複雜度，使 Compute、Memory 與光互連測試成為本輪成長焦點。來源：[[報告_富邦_Teradyne2Q26法說_20260730]]。

## 核心技術／競爭優勢

- 半導體測試產品覆蓋 SoC、記憶體、類比與混合訊號。
- 「Wafer to AI Data Center」策略將晶片測試、光互連 board test 與自動化串接。
- 透過 Quantifi Photonics、Photon 100 與 MultiLane 建構 CPO／高速光測試工具組合。

## 產品與應用

| 產品 / 服務 | 應用 | 相關下游 |
|---|---|---|
| SoC / Compute ATE | AI 加速器、CPU、GPU | Hyperscaler 與晶片設計商 |
| Memory Test | HBM、DDR、NAND final test | 記憶體廠 |
| 光互連測試 | CPO、高速光模組、板級測試 | [[技術_CPO]] |
| 自動化 | 電子製造與資料中心自動化 | ODM／資料中心 |

## 圖片 / 架構圖

```mermaid
flowchart LR
    Chip[AI晶片／HBM] --> ATE[Teradyne ATE]
    Optics[CPO／光模組] --> Optical[光互連測試]
    ATE --> DC[AI資料中心]
    Optical --> DC
    classDef test fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef demand fill:#fff3bf,stroke:#f08c00,color:#111;
    class ATE,Optical test;
    class Chip,Optics,DC demand;
```

圖說：Teradyne 由晶片 ATE 延伸至 CPO 光測試與資料中心自動化，受惠於高價值系統提高測試強度。

## EPS 記錄

| 季度 | non-GAAP EPS（US$） | 備註 |
|---|---:|---|
| 2Q26A | 2.47 | 營收 US$1.329bn、Semi Test 逾 US$1.1bn |

## EPS 預估

| 年度 | 富邦預估（報告日：2026-07-30） |
|---|---:|
| FY2026E | 7.32 |
| FY2027E | 10.59 |
| FY2028E | 14.17 |

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 3Q26 | 營收指引 US$1.2–1.3bn | 營運 | ⭐⭐ | 公司指引 |
| 2027 | Compute 市占率改善目標 | 放量 | ⭐⭐⭐ | 第二家 Hyperscaler 驗證後，屬公司展望 |
| 2028 | CPO 測試市場 US$0.3–0.7bn | 市場形成 | ⭐⭐ | 公司／券商估計 |

→ [[時程_2026記憶體與AI催化劑]]

## 供應鏈位置

- 所屬主軸：[[供應鏈_半導體測試設備]]。
- 競爭對手：[[6857.JP(advantest)]]；測試機選型與 AI Compute 客戶導入是主要觀察點。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[6857.JP(advantest)]] | 競爭 | ATE、尤其 SoC／AI Compute 測試市場的主要同業 |

> [!warning] 風險與注意事項
> - Compute 訂單時點與 Mobile 需求轉弱，可能使季度營收波動。
> - Hyperscaler 認證到量產通常需 9–12 個月，市占改善未必按預期兌現。
> - CPO 市場規模與採用節奏仍早期，不能視為已落地營收。

## 2026-10-27 Morgan Stanley：3Q26 Earnings First Take

- SepQ 營收 US$1,306mn（-1.7% QoQ、+69.8% YoY），高於 MS 預估 US$1,267mn；product test 明顯優於預期（點名 HDD），robotics 低於預期。DecQ 指引營收 US$1,300mn（-0.5% QoQ、+20.0% YoY），與 MS 預估 US$1,313mn 相近。
- 法說關注：compute 客戶（尤其 custom ASIC）與 2027 年量產份額；短交期訂單承接能力與是否比照 Advantest 擴產；memory test（MS 模型年增 75%，韓國測試機進口數據顯示可能更高）；車用與工業測試機需求。MS Equal-weight，PT US$397。

## 來源

- [[報告_富邦_Teradyne2Q26法說_20260730]] — 富邦，2026-07-30。
- [[報告_MorganStanley_Teradyne_20261027]]

- [[memo_Notion_AceCamp_CPO電光測試與耗材壽命_70560925_20260416]]（2026-04-16）
- [[活動_高明鐵4573_技術論壇Memo_20261021]] — 高明鐵技術論壇 memo，2026-10-21（設備商口述：CPO Insertion 1 EIC／PIC tester 為 Teradyne、Advantest；Insertion 2 布局「已定」為 ficonTEC＋Teradyne 與 Advantest＋MPI 兩組；Insertion 4 handler 供應商亦列 Teradyne；thesis／中）

- [[報告_陽明交大陳智弘_OCP2026分享_20261130]]（2026-11-30）

## 相關頁面

- [[分析_CPO電光測試的接觸次數與合格吞吐量_20260416]]
