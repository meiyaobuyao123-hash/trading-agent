# Claude 复查 0.18.1

基准为四仓的 installed/0.18.0。下表只统计新提交中代码、测试与依赖版本变化，不包括运行文件、报告和发布清单。交易、限额、凭据助手和付款逻辑没有改动。上一版改动见 [0.18.0 复查](Claude复查_0.18.0.md)。

| 仓库 | 文件 | 新增行 | 删除行 | 提交 |
| --- | --- | ---: | ---: | --- |
| trading-core | `integrations/data-broker.ts` | 7 | 0 | 224179a |
| trading-core | `integrations/providers.ts` | 1 | 0 | 224179a |
| trading-core | `integrations/public-broker.ts` | 16 | 1 | 224179a |
| trading-core | `packages/core/src/data/securities.ts` | 47 | 0 | 224179a |
| trading-core | `packages/core/src/strategy/plans.ts` | 13 | 3 | 224179a |
| trading-core | `packages/core/test/plan-history-v5.test.ts` | 71 | 0 | 224179a |
| trading-core | `packages/ui/src/planning.tsx` | 4 | 2 | 224179a |
| trading-core | `scripts/test-plan-pipes-v5.py` | 72 | 0 | 224179a |
| trading-agent-deepseek | `desktop/package-lock.json` | 2 | 2 | 53e8dd2 |
| trading-agent-deepseek | `desktop/package.json` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/scripts/deployment.py` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/scripts/qa-trade-app.py` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/src-tauri/Cargo.lock` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/src-tauri/Cargo.toml` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/src-tauri/tauri.conf.json` | 1 | 1 | 53e8dd2 |
| trading-agent-deepseek | `desktop/trading-runtime/package-lock.json` | 2 | 2 | 53e8dd2 |
| trading-agent-deepseek | `desktop/trading-runtime/package.json` | 1 | 1 | 53e8dd2 |

优先核对日线完整性、已收盘价格的时间边界、USDC 备用报价的模块权限以及账户数据不会进入外部行情请求。新增内部用途 planDays，没有给模型新增工具。真实 OpenD 权限和基金历史净值仍需区分。
