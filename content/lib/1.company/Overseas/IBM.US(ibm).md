---
title: "IBM.US(ibm)"
ticker: "IBM"
market: US
exchange: NYSE
sector: 企業 IT / 大型主機 / 混合雲 / 量子電腦
tags:
  - 公司/IBM
  - 產業/資安
  - 產業/量子技術
  - 技術/PQC
updated: 2026-12-09
aliases:
  - IBM
  - International Business Machines
  - IBM Z
  - z16
  - z17
  - Crypto Express 8S
  - IBM Quantum System Two
  - IBM Quantum Safe
  - Anderon
related_companies:
  - "[[GFS.US(globalfoundries)]]"
  - "[[PANW.US(palo alto networks)]]"
  - "[[CRWD.US(crowdstrike)]]"
---

# IBM.US(ibm)

## 基本資料

IBM 是企業 IT 與基礎設施公司，業務涵蓋軟體（混合雲、資安、AI）、顧問服務與基礎設施（IBM Z 大型主機、儲存）。wiki 目前關注三條線：一是大型主機在後量子密碼（PQC）遷移中的汰換需求，GFHK 稱全球依金額計約 70% 交易在 IBM 主機上處理；二是 Quantum Safe 軟體與轉換服務，屬 PQC 遷移第一步的盤點與憑證管理；三是量子電腦硬體（Quantum System Two）與量子晶圓製造（Anderon）。主要客戶為金融機構與政府。資料來源：[[報告_GFHK_資安產業_20261208]]、[[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]]、[[技術_量子晶圓代工]]。

## 核心技術／競爭優勢

- **大型主機裝機基礎**：金融與政府的核心交易系統長期跑在 IBM Z，汰換週期長、轉換成本高（GFHK，2026-12-07）。
- **硬體加密**：Crypto Express 8S 加密加速卡在 z16 與 z17 支援 PQC，私鑰留在硬體內保護；z16 客戶可換卡，2022 年 5 月前的舊機型可能需整機汰換（fact／thesis，中）。
- **Quantum Safe 服務**：密碼資產盤點與轉換服務，研究筆記列為 PQC 最先收到錢的一層（thesis，中）。
- **量子電腦**：自研量子處理器與 Quantum System Two；Anderon 2026 年獲美國商務部最高 US$1bn 研發獎助（[[技術_量子晶圓代工]]）。

## 產品與應用

| 產品／服務 | 應用 | 相關客戶／下游 |
|---|---|---|
| IBM Z（z16／z17）大型主機 | 金融交易、政府核心系統 | 銀行、政府機關 |
| Crypto Express 8S | 主機內 PQC 加密與簽章 | z16／z17 客戶 |
| IBM Quantum Safe | 密碼資產盤點、PQC 轉換服務 | 企業與政府 |
| IBM Quantum System Two | 量子運算 | 研究機構、企業 |

## 圖片 / 架構圖

```mermaid
flowchart LR
    PQC[PQC 遷移壓力] --> SAFE[Quantum Safe 盤點服務]
    PQC --> Z16[z16／z17：換 Crypto Express 8S]
    PQC --> OLD[2022-05 前舊主機：整機汰換]
    QC[量子電腦進展] --> QS2[Quantum System Two 需求]
    QC --> PQC
    classDef drv fill:#e9ecef,stroke:#495057,color:#111;
    classDef rev fill:#b2f2bb,stroke:#2f9e44,color:#111;
    class PQC,QC drv;
    class SAFE,Z16,OLD,QS2 rev;
```

圖說：IBM 同時站在 PQC 遷移的服務、硬體汰換兩端，也是量子電腦供應商；量子進展越快，越會推動 PQC 遷移。

## 目標價與評等

| 券商 | 報告發布日 | 評等 | 目標價 | 評價基礎 | 來源 |
|---|---|---|---|---|---|
| 廣發證券（香港） | 2026-12-07 | 未評等（點名受惠） | — | — | [[報告_GFHK_資安產業_20261208]] |

## 時間軸

| 時間 | 事件 | 類型 | 重要性 | 備註 |
|---|---|---|---|---|
| 2026-05 | Anderon 量子晶圓製造成立，商務部意向書 US$1bn | 政策／資金 | ⭐⭐ | [[技術_量子晶圓代工]] |
| 2026-12-02 | NSA 要求加速 PQC 遷移 | 政策 | ⭐⭐⭐ | [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] |
| 2027–2031 | 金融、政府舊主機汰換窗口（EO 14412 期限 2030／2031） | 汰換 | ⭐⭐⭐ | GFHK thesis |

跨公司時程見 [[時程_2026AI軟體與軍工AIoT催化劑]]。

## 供應鏈位置

- **所屬主題**：[[技術_後量子密碼PQC]]（大型主機與服務層）、[[技術_量子晶圓代工]]（量子硬體）。
- **下游**：金融機構、政府機關。
- **同層**：盤點與憑證管理和 [[PANW.US(palo alto networks)]]、[[CRWD.US(crowdstrike)]] 並列。

## 相關公司

| 公司 | 關係 | 說明 |
|---|---|---|
| [[GFS.US(globalfoundries)]] | 同為商務部量子製造獎助對象 | 2026-05 商務部意向書 GF US$375mn、IBM US$1bn |
| [[PANW.US(palo alto networks)]] | PQC 盤點同業 | Quantum Readiness Dashboard、Venafi |
| [[CRWD.US(crowdstrike)]] | PQC 盤點同業 | Falcon for IT 檢視端點加密狀態 |

> [!warning] 風險與注意事項
> - 本頁目前只有 PQC 與量子相關來源，IBM 軟體、顧問與財務數字尚未建檔，不可據此判斷整體營運。
> - 主機汰換節奏取決於客戶預算與法規期限，GFHK 的「可能需整機汰換」屬推論。
> - 量子電腦商業化時程不確定，研究筆記認為量子電腦股屬題材行情。

## 來源

- [[報告_GFHK_資安產業_20261208]] — 廣發證券（香港），2026-12-07；大型主機 70% 交易、Crypto Express 8S、舊主機汰換、量子電腦。
- [[memo_Notion_PQC後量子密碼遷移受惠盤點_20261204]] — Notion 研究筆記，2026-12-04；IBM Quantum Safe 列 PQC 盤點層。

## 相關頁面

- [[技術_後量子密碼PQC]]
- [[技術_量子晶圓代工]]
