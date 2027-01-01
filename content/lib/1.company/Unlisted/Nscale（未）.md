---
title: "Nscale（未）"
ticker: ""
market: Unlisted
exchange: 未上市
sector: Neocloud / GPU 算力租賃與資料中心
tags:
  - 公司/Nscale
  - 產業/雲端
  - 產業/AI伺服器
  - 環節/雲端服務
updated: 2027-01-01
aliases:
  - Nscale
related_companies:
  - "[[MSFT.US(microsoft)]]"
  - "[[Anthropic（未）]]"
  - "[[NVDA.US(nvidia)]]"
  - "[[DELL.US(dell)]]"
---

# Nscale（未）

## 基本資料

Nscale 是未上市的新興 AI 雲端業者（Neocloud）：自建或承租資料中心，買進 NVIDIA GPU 後把算力長租給大型客戶。主要園區在美國與歐洲（挪威、葡萄牙、英國），客戶包括 [[Anthropic（未）]] 與 [[MSFT.US(microsoft)]]。它和 [[CRWV.US(coreweave)]] 等同業的共同點是先簽約、再籌資買設備蓋機房，交付與融資任一卡住就影響整條鏈。

## 核心技術／競爭優勢

- **手上有大型長約**：招股書整理顯示 Anthropic 對 Nscale 的算力承諾最高約 446 億美元（2026 年 8 月至 2033 年，依交付付款）（[[報告_富邦_AnthropicIPO事件分析_20261116]]）。依交付付款代表機房沒蓋好就沒有收入。
- **NVIDIA 支持**：NVIDIA 為其 Ward County 租約提供最高約 8.6 億美元擔保、預訂 12 億美元算力，並認購 10 億美元可轉債（[[memo_閱讀筆記_EvercoreISI_NVIDIA新興雲端曝險_20261213]]，中）。

## 產品與應用

出租 GPU 算力給 AI 模型公司與雲端業者。歐洲較小型專案已部署約 5 萬顆 GPU 並持續產生收入（[[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]，匿名專家，低至中）。

## 圖片 / 架構圖

```mermaid
flowchart LR
    SUP["NVIDIA、Dell、Lenovo<br/>GPU 與伺服器"] --> NS["Nscale<br/>資料中心與 GPU 算力"]
    PWR["電網容量與綠電許可"] --> NS
    FIN["外部融資與客戶擔保"] --> NS
    NS --> A["Anthropic"]
    NS --> M["Microsoft（部分合約已退出）"]
```

圖說：Nscale 夾在硬體供應商、電力與資金之間，任一項不到位都會延後向客戶交付。

## 產能布局

下表整理自匿名專家訪談（[[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]，estimate／低至中；原文未直接寫出公司名，依 Monarch 園區等線索判定為 Nscale）。

| 園區 | 規劃 | 現況 |
|------|------|------|
| 美國 Monarch Compute Campus | 460MW（已與 Anthropic 簽約） | 因成本上漲、超額採購與現金流受限暫停；完成一期仍需至少 310 億美元 |
| 美國德州 | 200MW 旗艦廠 | Microsoft 退出後由 Anthropic 接手的說法，原文對州別敘述前後不一 |
| 挪威 | 五棟、最多約 30 萬顆 GPU，一期 230MW（另段寫初期約 30MW） | 僅 6.4MW 可用，落後約 6 個月 |
| 葡萄牙 | 一期 30MW、二期 200MW | 綠電許可延遲，暫停 |
| 英國 | 50MW 小型案 | 曾受阻 |

## 供應鏈位置

- **上游**：GPU 與伺服器來自 [[NVDA.US(nvidia)]]、[[DELL.US(dell)]]、Lenovo。專家稱交期由原本 12–16 週拉長到 6–10 個月，公司對供應商延遲付款。
- **下游**：[[Anthropic（未）]]、[[MSFT.US(microsoft)]]。專家稱 Microsoft 退出挪威等地初步協議，主因電網供電嚴重延遲、而 Microsoft 急需算力。
- **競爭**：CoreWeave、Nebius、IREN、Lambda 等 Neocloud。
- 供應鏈見 [[供應鏈_AI雲算力租賃與AIDC電力]]；相關技術見 [[技術_AI推論與ASIC平台]]。

## 相關公司

| 公司 | 關係 | 說明 |
|------|------|------|
| [[Anthropic（未）]] | 客戶 | 算力承諾最高約 446 億美元；未取得融資時可終止（Evercore 引述） |
| [[MSFT.US(microsoft)]] | 客戶（部分退出） | 終止部分合作 |
| [[NVDA.US(nvidia)]] | 晶片供應與金援 | 擔保、預訂算力與可轉債 |
| [[DELL.US(dell)]] | 伺服器供應 | 受延遲付款影響 |

## 時間軸

| 時間 | 事件 | 為什麼重要 |
|------|------|------------|
| 2026-11 | 挪威主管機關凍結新建資料中心電網容量預留（專家說法） | 挪威園區容量卡在 6.4MW |
| 1Q27（預期） | 取得外部資金（專家預期） | 決定暫停工程能否復工與上市進度 |
| 2027 起 | 葡萄牙、挪威第三階段最早推進（公司意向，專家轉述） | 需許可與商業協議重新談妥 |

## 風險與注意事項

> [!warning] 風險
> - **流動性**：大量資本卡在預訂單與設備，上市延後；專家認為美國融資問題是暫時性的（thesis）。
> - **電力與許可**：挪威、葡萄牙都卡在電網或綠電許可。
> - **客戶集中**：少數大客戶的退出直接影響專案。

> [!warning] 資訊衝突（未裁定）
> - **Microsoft 終止原因**：Azure 匿名專家稱因電力接入由 2030 年前延到 2031–2032 年（見 [[MSFT.US(microsoft)]]）；本專家稱是電網供電嚴重延遲加上交付進度落後（[[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]）。
> - **Monarch 規模與缺口**：專家稱 460MW、一期仍需至少 310 億美元；Bloomberg（Evercore 引述）稱 1.37GW、尚缺約 300 億美元（[[memo_閱讀筆記_EvercoreISI_NVIDIA新興雲端曝險_20261213]]）。可能一是一期、一是全園區，未確認。

## 來源

- [[memo_Notion_AceCamp_流動性危機與Microsoft退出延誤全球GPU_70570839_20270101]]（匿名訪談，日期欄 2027-01-01；https://www.acecamptech.com/article/detail/70570839）
- [[memo_閱讀筆記_EvercoreISI_NVIDIA新興雲端曝險_20261213]]（2026-12-13）
- [[報告_富邦_AnthropicIPO事件分析_20261116]]（2026-11-16）

## 相關頁面

- [[供應鏈_AI雲算力租賃與AIDC電力]]
