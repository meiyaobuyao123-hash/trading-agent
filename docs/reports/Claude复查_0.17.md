# Claude 复查 · MoneyAgent 0.17

交易相关文件和相邻改动。增删采用 git diff --numstat。主查试单落盘与异常撤平、未知订单归属、本机触发、环境绑定、限额及更新退回不得覆盖最新账本。仅模拟平台实测。详见[验收记录](MoneyAgent0.17验收报告.md)。

路径缩写：C 为 trading-core，D 为 deepseek-agent/desktop。T 为 C/packages/core/src/trade，A 为 T/adapters，M 为 C/packages/core/src，U 为 C/packages/ui/src，R 为 D/src-tauri/src。

| 文件 | 新增/删除 | 文件 | 新增/删除 |
|---|---:|---|---:|
| `C/integrations/fund-lock.ts` | +27/−0 | `A/trial-recovery.ts` | +84/−0 |
| `C/integrations/holdings.ts` | +6/−5 | `T/broker.ts` | +13/−6 |
| `C/integrations/public-broker.ts` | +27/−11 | `T/desktop.ts` | +28/−19 |
| `C/integrations/trade-broker.ts` | +67/−9 | `T/fund-desktop.ts` | +163/−0 |
| `M/adapters.ts` | +5/−1 | `T/funding.ts` | +66/−0 |
| `M/data/fund.ts` | +16/−1 | `T/ledger.ts` | +22/−1 |
| `M/market/common.ts` | +2/−2 | `T/limits.ts` | +2/−2 |
| `M/market/index.ts` | +8/−6 | `T/opend-desktop.ts` | +204/−0 |
| `M/market/okx.ts` | +131/−0 | `T/scheduler.ts` | +6/−6 |
| `M/registry.ts` | +2/−2 | `T/session.ts` | +66/−17 |
| `M/strategy/engine.ts` | +24/−8 | `T/types.ts` | +8/−5 |
| `M/strategy/entitlement.ts` | +2/−2 | `M/types.ts` | +1/−1 |
| `M/strategy/paper.ts` | +36/−3 | `U/connections.tsx` | +23/−1 |
| `M/strategy/plans.ts` | +175/−0 | `U/fund-trading.tsx` | +46/−0 |
| `M/strategy/preview.ts` | +5/−1 | `U/index.tsx` | +53/−15 |
| `M/strategy/program.ts` | +22/−3 | `U/license.tsx` | +45/−6 |
| `M/strategy/validate.ts` | +8/−4 | `U/paper.tsx` | +1/−1 |
| `M/strategy/venue.ts` | +6/−0 | `U/planning.tsx` | +96/−0 |
| `T/activation.ts` | +28/−2 | `U/strategy.tsx` | +29/−16 |
| `A/allowance.ts` | +60/−0 | `U/trade.tsx` | +135/−47 |
| `A/binance-channel.ts` | +36/−23 | `D/frontend/main.ts` | +2/−1 |
| `A/binance-spot.ts` | +8/−6 | `D/license/ReleaseKeys.swift` | +58/−0 |
| `A/binance.ts` | +3/−3 | `D/license/UpdateV3.swift` | +66/−0 |
| `A/demo-trial.ts` | +5/−5 | `D/license/install-update.mjs` | +141/−0 |
| `A/fund.ts` | +17/−3 | `D/runtime/trading/trading-tools.mjs` | +5/−3 |
| `A/futu.ts` | +6/−6 | `R/execution.rs` | +146/−41 |
| `A/hl-channel.ts` | +87/−25 | `R/license.rs` | +28/−9 |
| `A/hyperliquid.ts` | +15/−3 | `R/main.rs` | +2/−0 |
| `A/okx-channel.ts` | +47/−7 | `R/market.rs` | +3/−0 |
| `A/okx.ts` | +6/−2 | `R/portal.rs` | +8/−2 |
| `A/opend-orders.ts` | +69/−10 | `R/trading.rs` | +1/−0 |
| `A/read-window.ts` | +42/−0 | `R/updater.rs` | +88/−0 |

范围为 469f4e8 至 b385d19、77bf90f 至 e7792cd。0.17.1 不改交易路径。
