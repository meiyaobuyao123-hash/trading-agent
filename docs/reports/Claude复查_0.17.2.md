# Claude 复查 0.17.2

以下为与上一已发布版本比较的新增和删除行。共享层从 b385d19 到 9692f6d，客户端从 0bc2bd4 到 1a81d4e。

| 仓库 | 文件 | 新增 | 删除 |
| --- | --- | ---: | ---: |
| trading-core | packages/core/src/market/okx.ts | 20 | 0 |
| trading-core | packages/core/src/strategy/engine.ts | 1 | 1 |
| trading-core | packages/core/src/strategy/plans.ts | 49 | 0 |
| trading-core | packages/core/src/strategy/program.ts | 7 | 3 |
| trading-core | packages/core/src/trade/activation.ts | 1 | 1 |
| trading-core | packages/core/src/trade/adapters/hl-channel.ts | 4 | 3 |
| trading-core | packages/core/src/trade/adapters/hyperliquid.ts | 2 | 1 |
| trading-core | packages/core/src/trade/adapters/trial-recovery.ts | 34 | 9 |
| trading-core | packages/core/src/trade/broker.ts | 20 | 8 |
| trading-core | packages/core/src/trade/desktop.ts | 2 | 2 |
| trading-core | packages/core/src/trade/scheduler.ts | 21 | 2 |
| trading-core | packages/core/src/trade/session.ts | 5 | 1 |
| trading-core | packages/core/src/trade/types.ts | 1 | 1 |
| trading-core | packages/ui/src/index.tsx | 13 | 9 |
| trading-core | packages/ui/src/paper.tsx | 1 | 1 |
| trading-core | packages/ui/src/planning.tsx | 136 | 36 |
| trading-core | packages/ui/src/style.css | 23 | 6 |
| trading-agent-deepseek | desktop/src-tauri/src/execution.rs | 16 | 12 |
| trading-agent-deepseek | desktop/src-tauri/src/portal.rs | 2 | 1 |

先核对本机触发的限额与步长、换向保护、无回执试单及恢复。再核对连续错误的计数按策略隔离，持仓对不上时不会重复下单。

平台验收只接本机模拟服务。未授权真实账户，未触碰交易凭据。复查前请勿投入资金。
