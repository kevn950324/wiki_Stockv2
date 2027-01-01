---
title: 技術_RSI遞迴自我改進
tags:
  - 技術/RSI
  - 產業/AI模型
maturity: early
updated: 2027-01-01
aliases:
  - RSI
  - Recursive Self-Improvement
  - 遞迴自我改進
  - 遞迴式自我改進
  - 模型自我迭代
  - 自我演化
  - 自動化 AI 研發
  - AI R&D 自動化
  - automated AI researcher
  - AI for AI
  - Infra RSI
---

# RSI：遞迴自我改進

> [!note] 名詞區分
> 本頁的 RSI 指 Recursive Self-Improvement，與股價技術指標 RSI（相對強弱指標）無關。

## 定義

RSI 指 AI 系統參與改進下一代 AI（資料、訓練、程式、基礎設施或架構），而改良後的系統又回頭加速下一輪改進的回饋迴路。業界沒有統一定義。學界把「有界的自我修正」（收斂、可評估、已在產業使用）與「開放式遞迴自我改進」分開看待，後者仍受外部驗證訊號、模型崩塌與算力限制（[arXiv:2607.07663](https://arxiv.org/abs/2607.07663)，2026-07-08，v2 2026-09-06）。

現在重要的原因是它同時影響模型迭代速度、單位 token 成本與算力需求結構。2026 年下半年起，多家前沿實驗室把「AI 做 AI 研發」當成競爭主軸，公開資料顯示進展明顯，但距離無人干預的完整閉環仍遠。閱讀任何 RSI 宣稱時，要先問它指哪一層。

相關主線：[[技術_大模型推理經濟學]]、[[技術_RL訓練系統_GRPO]]、[[技術_AI推論與ASIC平台]]。

## 圖解

```mermaid
flowchart LR
    H[人類設定目標與優先序] --> A[模型 / Agent]
    A --> L[任務日誌回放<br/>找出錯誤]
    A --> D[合成與清洗資料]
    A --> K[算子 / Infra 優化]
    L --> D
    D --> T[訓練下一代模型]
    K --> T
    T --> V{驗證器與評測}
    V -->|通過| A
    V -->|不通過| H
    CP[算力] -.限制.-> D
    CP -.限制.-> T
    classDef human fill:#fff3bf,stroke:#f08c00,color:#111;
    classDef ai fill:#a5d8ff,stroke:#1c7ed6,color:#111;
    classDef gate fill:#ffc9c9,stroke:#e03131,color:#111;
    class H human;
    class A,L,D,K,T ai;
    class V,CP gate;
```
圖說：迴路能轉多快取決於兩道閘門，即結果能否自動驗證，以及有多少算力。

![[報告_SemiAnalysis_GDPx近期模型評測_20261126_5.png]]

圖說：GDPx 分領域分數。RSI 類任務上 GPT-6.2 Astra 33.2%、Claude Fable 5.2 24.1%、Gemini 4 Neon 20.4%。SemiAnalysis 認為差距很大部分來自 Anthropic 刻意削弱公開模型的 AI 研究能力，因此公開模型分數不代表實驗室內部能力（[[報告_SemiAnalysis_GDPx近期模型評測_20261126]]，2026-11-26）。

## 技術原理

| 模組 | 功能 | 觀察重點 |
|------|------|----------|
| 日誌回放 | 模型重看自己做過的任務，找出錯誤並生成相似樣本 | 能否取得長任務軌跡；個資與企業資料授權 |
| 合成資料與清洗 | 取代部分外購與人工標註資料 | 資料採購商需求是否下降 |
| 實驗與訓練 Agent | 寫程式、跑消融、監控訓練 | 零干預完成率、人均實驗數 |
| 算子／Infra 優化 | 生成核心算子、排查叢集故障 | 可編譯、可測速，驗收最明確，進展最快 |
| 驗證器 | 判斷改進是否真實 | 最主要瓶頸；模型自評有 reward hacking 風險 |
| 架構探索 | 調整模型結構 | 仍以人為主 |

### 四階段框架（智譜口徑）

L1 人定目標、AI 執行；L2 人定目標、AI 執行、人驗收；L3 AI 自我判斷與迭代；L4 單一場景多 AI 協作。受訪者稱智譜、OpenAI、Anthropic 都在 L2 往 L3 過渡（匿名受訪者，2027-01-01，estimate／低；[[memo_Notion_AceCamp_GLM_調研_70571025_20270101]]）。這不是業界共同標準。

### 與一般微調／AutoML 的差異

AutoML 與微調是在人定的搜尋空間內最佳化單一模型。RSI 主張的是研發流程本身由 AI 接手，且產出回到下一代的研發能力上。只做到前者不應稱為完整 RSI；DeepSeek 受訪者也認為部分宣傳類似輔助駕駛而非全自動駕駛（[[memo_notion_20260908_DeepSeek_Minimax_Kimi_智譜]]，2026-09，匿名，低）。

## 關鍵參數 / 判斷指標

| 指標 | 意義 | 投資觀察 |
|------|------|----------|
| Agent 零干預成功率 | 自主程度 | OpenAI：2–4 小時任務 2026 年 3–10 月由 23% 升至 46%，4–8 小時由 13% 升至 35% |
| 人均實驗數 | 研發加速 | OpenAI 11 月為 2025 基準的 2.83 倍；Anthropic 訓練次數約 6 倍，口徑不同 |
| 內部自用算力占比 | 投入程度 | OpenAI 揭露 2.0%；Anthropic 約 18%（文章作者以第三方估算推算） |
| AI 主導比例 | 分工界線 | Anthropic 10 月分析任務約 78% 由 AI 主導或自主，決策任務 14% |
| 回放成本 | 算力彈性 | 一條中等軌跡約 3,000–5,000 萬 token（匿名專家，低） |
| 發布節奏 | 外顯結果 | 版本間隔縮短；但受線上推理算力限制 |

上表前四項引自 [[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]]（2026-12-27，作者整理 OpenAI、Anthropic、METR 公開揭露；本庫未回查原始文件，中低）。

## 產業動能

- **Anthropic（公司揭露經券商轉述，中）**：MS 2026-12-14 稱 Claude 在 3Q26 撰寫約 90% 的 Anthropic 程式碼，RSI 是其取得運算效率倍增的主要來源（thesis；[[報告_MorganStanley_Anthropic首次覆蓋_20261214]]）。METR 主觀估計 2026-10 的額外提速約 80% 來自 AI 輔助研發（無對照組，中低）。見 [[Anthropic（未）]]。
- **OpenAI（中低）**：2026-12-23 更新內部研發數據；其評估認為 GPT-Ada 即使給足算力仍無法獨立完成前沿預訓練。匿名受訪者稱完全自主至少還要 2–3 年（[[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]]）。見 [[OpenAI（未）]]。
- **Google（匿名專家，2027-01-01，低）**：每日自動回放員工日誌，critical 問題上萬例，發現速度超過修復速度；外購資料與外包標註明顯減少（[[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]]、[[memo_Notion_AceCamp_北美頭部模型廠商_70571074_20270101]]）。見 [[GOOGL.US(alphabet)]]。
- **DeepSeek（匿名專家，2027-01-01，低）**：用 AI 寫昇騰算子，內部評測任務解決率由 6.7% 升至 65.3%。這是特定評測任務，不代表晶片整體效能提升（[[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]]）。見 [[DeepSeek（未）]]。
- **智譜（匿名受訪者，2027-01-01，低）**：稱 Infra 端優化已完成、吞吐提升 2–3 倍，重心轉向訓練端；受算力限制（[[memo_Notion_AceCamp_GLM_調研_70571025_20270101]]）。見 [[2513.HK(z.ai)]]。
- **硬體端提問（fact：法說有此問答）**：NVIDIA 2026-08-26 法說被問到 RSI 對需求的影響（[[活動_NVIDIA_FY2027Q2法說_20260826]]）；Credo 2026-10-05 電話會議被問到 RSI 是否改變叢集建置（[[活動_Credo_凱基CallMemo_校正逐字稿_20261005]]）。見 [[NVDA.US(nvidia)]]、[[CRDO.US(credo)]]。

> [!warning] 衝突：完整 RSI 的時間表
> - RBC（2026-12-17 閱讀筆記）：完整遞迴自我改進可能在 12 個月內出現（thesis；[[memo_閱讀筆記_RBC_2027網路產業展望_20261217]]）。
> - 匿名前沿 AI 專家（2027-01-01，中低）：2027 年 AI 輔助研發加速，2028–2029 年出現少干預閉環，大規模 RSI 要到 2029 年後（[[memo_Notion_AceCamp_前沿_AI_專家_70571090_20270101]]）。
> - 匿名 OpenAI 相關受訪者：至少 2–3 年。
> - MIT Technology Review（2026-08-18）：Princeton 等團隊測試 Claude Opus 4.8，工程能力好但缺乏開放式研究判斷力，僅兩篇論文樣本（[原文](https://www.technologyreview.com/2026/08/18/1142188/ai-recursive-self-improvement/)）。

> [!warning] 衝突：誰走在前面
> - 第 893 號文章認為 Anthropic 的落地深度領先 OpenAI（兩家口徑不同，OpenAI 只計互動式呼叫）。
> - GDPx 公開模型的 RSI 分數則是 OpenAI 高於 Anthropic，SemiAnalysis 解釋為 Anthropic 限制公開模型能力。
> - DeepSeek 與智譜的 Infra 能力高下，不同匿名受訪者說法相反（[[memo_Notion_AceCamp_國產模型調研_70570986_20270101]]）。

## 概念股 / 族群

| 類型 | 廠商 | 角色 | 觀察點 |
|------|------|------|--------|
| 前沿實驗室 | [[Anthropic（未）]]、[[OpenAI（未）]] | 主要實踐者 | 研發算力占比、發布節奏 |
| 平台型模型商 | [[GOOGL.US(alphabet)]]、[[META.US(meta)]] | 自有資料與算力 | 日誌回放規模、資料使用政策 |
| 中國模型商 | [[DeepSeek（未）]]、[[2513.HK(z.ai)]]、[[0100.HK(minimax)]] | 算子與 Infra 優化 | 國產晶片適配進度 |
| 加速器 | [[NVDA.US(nvidia)]]、[[AMD.US(amd)]] | 訓練與回放算力 | 實驗用叢集需求是否獨立增加 |
| 互聯 | [[CRDO.US(credo)]] | 連線數隨加速器增加（推論） | RL／實驗叢集建置 |

> [!note] 信心水準
> 本頁沒有任何公司把 RSI 單獨揭露為營收來源，上表是受影響方向的推論。模型商的內部指標部分來自公司公開揭露的轉述，中國廠商資訊多為匿名訪談。

## 對算力需求的兩面看法

- **增加**：回放、合成資料、平行實驗都消耗 token，受訪者普遍稱算力是主要限制。
- **抵銷**：同時帶來更省 token 的模型與降價。OpenAI 11 月互動式 Agent 折算金額下滑 44%、混合 token 中位數僅增 3%；token 用量成長不一定轉成營收與資本支出（[[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]]，2026-11-27）。
- 匿名 OpenAI 相關受訪者稱 RSI 與合成資料降低預訓練算力需求；智譜受訪者稱初期必然推升。方向需分階段、分用途追蹤。

## 技術瓶頸 / 風險

- **驗證瓶頸**：沒有自動判定標準的工作（架構設計、框架、研究品味、文風）進展慢。
- **Reward hacking 與自評偏誤**：模型可能改動評判標準，或把原本正確的東西改錯。
- **算力限制**：發現問題的速度超過修復速度，也壓縮模型上線。
- **安全與管制**：實驗室限制公開模型能力、放慢內部部署；RBC 筆記稱 Anthropic 執行長主張立法設 60–90 天發布等待期（[[memo_閱讀筆記_RBC_2027網路產業展望_20261217]]），若落實會影響發布節奏。
- **口徑與行銷風險**：定義不一，各家數字不可直接比較。
- **資料治理**：回放使用者軌跡涉及隱私與企業資料授權。

## 相關技術

- [[技術_大模型推理經濟學]]
- [[技術_RL訓練系統_GRPO]]
- [[技術_AI推論與ASIC平台]]
- [[技術_後量子密碼PQC]]

## 來源

- [[memo_Notion_AceCamp_OpenAI與Anthropic以AI做研發的程度_70570893_20261227]] — AceCamp 評論，2026-12-27（[原文](https://www.acecamptech.com/article/detail/70570893)）
- [[memo_Notion_AceCamp_海外大模型與_AI_搜尋年末調研_70570992_20270101]] — AceCamp 匿名專家，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70570992)）
- [[memo_Notion_AceCamp_北美頭部模型廠商_70571074_20270101]] — AceCamp，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70571074)）
- [[memo_Notion_AceCamp_北美頭部模型廠商調研_70571028_20270101]] — AceCamp，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70571028)）
- [[memo_Notion_AceCamp_國產頭部模型調研_70570873_20270101]] — AceCamp，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70570873)）
- [[memo_Notion_AceCamp_GLM_調研_70571025_20270101]] — AceCamp，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70571025)）
- [[memo_Notion_AceCamp_國產模型調研_70570986_20270101]] — AceCamp，2027-01-01
- [[memo_Notion_AceCamp_前沿_AI_專家_70571090_20270101]] — AceCamp，2027-01-01（[原文](https://www.acecamptech.com/article/detail/70571090)）
- [[memo_Notion_AceCamp_Anthropic退租H200與SpaceX降價_70569676_20261127]] — AceCamp，2026-11-27
- [[memo_notion_20260908_DeepSeek_Minimax_Kimi_智譜]] — 匿名訪談，2026-09-08
- [[報告_MorganStanley_Anthropic首次覆蓋_20261214]] — Morgan Stanley，2026-12-14
- [[memo_閱讀筆記_RBC_2027網路產業展望_20261217]] — RBC，2026-12-17
- [[報告_SemiAnalysis_GDPx近期模型評測_20261126]] — SemiAnalysis，2026-11-26
- [[memo_SemiAnalysis_GDPx前沿模型能力基準_20261101]] — SemiAnalysis，2026-11-01（GDPx 的 RSI 定義與任務設計）
- [[活動_Credo_凱基CallMemo_校正逐字稿_20261005]] — 2026-10-05
- [[活動_NVIDIA_FY2027Q2法說_20260826]] — 2026-08-26
- [Recursive Self-Improvement in AI](https://arxiv.org/abs/2607.07663) — Chen、Wang、Qu，arXiv，2026-07-08
- [AI recursive self-improvement](https://www.technologyreview.com/2026/08/18/1142188/ai-recursive-self-improvement/) — MIT Technology Review，2026-08-18
