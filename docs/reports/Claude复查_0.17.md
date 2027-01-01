# Claude 复查 · V4.2

0.16.0 的生产包与隔离包采用相同业务代码。模拟验签不等于交易所实盘核准。用户必须手动激活、设限和确认。未代开账户或下单。

## 交易文件变更行数

计数采用 git diff --numstat。表内路径分别相对两个工作区。加、删是行数，平台适配与执行需连同界面和宿主边界一起复查。

| 仓库 | 文件 | + | − |
|---|---|---:|---:|
| trading-core | `integrations/trade-broker.ts` | 23 | 7 |
| trading-core | `packages/core/src/strategy/program.ts` | 22 | 3 |
| trading-core | `packages/core/src/trade/activation.ts` | 24 | 2 |
| trading-core | `packages/core/src/trade/adapters/allowance.ts` | 60 | 0 |
| trading-core | `packages/core/src/trade/adapters/binance-channel.ts` | 30 | 23 |
| trading-core | `packages/core/src/trade/adapters/binance-spot.ts` | 8 | 6 |
| trading-core | `packages/core/src/trade/adapters/binance.ts` | 3 | 3 |
| trading-core | `packages/core/src/trade/adapters/demo-trial.ts` | 5 | 5 |
| trading-core | `packages/core/src/trade/adapters/hl-channel.ts` | 76 | 25 |
| trading-core | `packages/core/src/trade/adapters/hyperliquid.ts` | 14 | 3 |
| trading-core | `packages/core/src/trade/adapters/okx-channel.ts` | 41 | 7 |
| trading-core | `packages/core/src/trade/adapters/okx.ts` | 5 | 1 |
| trading-core | `packages/core/src/trade/adapters/read-window.ts` | 42 | 0 |
| trading-core | `packages/core/src/trade/adapters/trial-recovery.ts` | 84 | 0 |
| trading-core | `packages/core/src/trade/broker.ts` | 9 | 5 |
| trading-core | `packages/core/src/trade/desktop.ts` | 25 | 17 |
| trading-core | `packages/core/src/trade/ledger.ts` | 22 | 1 |
| trading-core | `packages/core/src/trade/limits.ts` | 2 | 2 |
| trading-core | `packages/core/src/trade/scheduler.ts` | 6 | 6 |
| trading-core | `packages/core/src/trade/session.ts` | 56 | 15 |
| trading-core | `packages/core/src/trade/types.ts` | 7 | 5 |
| trading-core | `packages/ui/src/index.tsx` | 18 | 11 |
| trading-core | `packages/ui/src/paper.tsx` | 1 | 1 |
| trading-core | `packages/ui/src/strategy.tsx` | 3 | 2 |
| trading-core | `packages/ui/src/trade.tsx` | 64 | 40 |
| deepseek-agent | `desktop/frontend/main.ts` | 1 | 0 |
| deepseek-agent | `desktop/src-tauri/src/execution.rs` | 122 | 41 |
| deepseek-agent | `desktop/src-tauri/src/license.rs` | 23 | 8 |
| deepseek-agent | `desktop/src-tauri/src/trading.rs` | 1 | 0 |

优先核对试单的持久恢复、未知订单归属、本机触发与全量对账的顺序、环境绑定及恢复时不回滚账本。实测范围与未覆盖项目见验收报告。
