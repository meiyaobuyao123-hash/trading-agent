# Claude 复查 0.18.0

对照两个产品代码仓库中的 installed/0.17.2，包含交易、工具、界面、平台模拟、构建、更新和回归用例。新增与删除按 git diff --numstat 统计，未列后续发行记录。

| 仓库 | 文件 | 新增 | 删除 | 当前提交 |
| --- | --- | ---: | ---: | --- |
| trading-core | `integrations/public-broker.ts` | 18 | 3 | 0bc6894 |
| trading-core | `integrations/trade-broker.ts` | 14 | 9 | 0bc6894 |
| trading-core | `native/renew-helper.swift` | 206 | 0 | 0bc6894 |
| trading-core | `packages/core/src/market/catalog/monitor.ts` | 1 | 1 | 0bc6894 |
| trading-core | `packages/core/src/strategy/engine.ts` | 21 | 6 | 0bc6894 |
| trading-core | `packages/core/src/strategy/program.ts` | 51 | 23 | 0bc6894 |
| trading-core | `packages/core/src/strategy/resting.ts` | 1 | 1 | 0bc6894 |
| trading-core | `packages/core/src/strategy/signal.ts` | 100 | 0 | 0bc6894 |
| trading-core | `packages/core/src/strategy/trade-draft.ts` | 1 | 1 | 0bc6894 |
| trading-core | `packages/core/src/strategy/validate.ts` | 3 | 3 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/binance-channel.ts` | 11 | 3 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/binance-spot.ts` | 6 | 1 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/binance.ts` | 1 | 1 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/futu.ts` | 11 | 6 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/hl-channel.ts` | 12 | 5 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/okx-channel.ts` | 13 | 3 | 0bc6894 |
| trading-core | `packages/core/src/trade/adapters/opend-orders.ts` | 2 | 2 | 0bc6894 |
| trading-core | `packages/core/src/trade/broker.ts` | 93 | 4 | 0bc6894 |
| trading-core | `packages/core/src/trade/desktop.ts` | 98 | 5 | 0bc6894 |
| trading-core | `packages/core/src/trade/opend-desktop.ts` | 87 | 14 | 0bc6894 |
| trading-core | `packages/core/src/trade/scheduler.ts` | 83 | 13 | 0bc6894 |
| trading-core | `packages/core/src/trade/session.ts` | 68 | 7 | 0bc6894 |
| trading-core | `packages/core/src/trade/types.ts` | 2 | 1 | 0bc6894 |
| trading-core | `packages/core/test/opend-v5.test.ts` | 84 | 0 | 0bc6894 |
| trading-core | `packages/core/test/platform-v5.test.ts` | 245 | 0 | 0bc6894 |
| trading-core | `packages/ui/src/index.tsx` | 1 | 1 | 0bc6894 |
| trading-core | `packages/ui/src/license.tsx` | 22 | 4 | 0bc6894 |
| trading-core | `packages/ui/src/strategy.tsx` | 52 | 7 | 0bc6894 |
| trading-core | `packages/ui/src/trade.tsx` | 41 | 20 | 0bc6894 |
| trading-core | `scripts/binance-demo.mjs` | 22 | 3 | 0bc6894 |
| trading-core | `scripts/binance-spot-demo.mjs` | 1 | 1 | 0bc6894 |
| trading-core | `scripts/build.mjs` | 2 | 0 | 0bc6894 |
| trading-core | `scripts/hyperliquid-demo.mjs` | 11 | 3 | 0bc6894 |
| trading-core | `scripts/okx-demo.mjs` | 11 | 3 | 0bc6894 |
| trading-core | `scripts/opend-demo.mjs` | 14 | 7 | 0bc6894 |
| deepseek-agent | `desktop/package-lock.json` | 2 | 2 | d889949 |
| deepseek-agent | `desktop/package.json` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/runtime/trading/trading-tools.mjs` | 13 | 12 | d889949 |
| deepseek-agent | `desktop/scripts/apple_release.py` | 107 | 0 | d889949 |
| deepseek-agent | `desktop/scripts/build.py` | 18 | 2 | d889949 |
| deepseek-agent | `desktop/scripts/deployment.py` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/scripts/qa-trade-app.py` | 62 | 1 | d889949 |
| deepseek-agent | `desktop/scripts/rehearse-v42.py` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/scripts/stage_core.py` | 10 | 0 | d889949 |
| deepseek-agent | `desktop/scripts/test-apple-release.py` | 86 | 0 | d889949 |
| deepseek-agent | `desktop/scripts/trade-drive-qa.js` | 6 | 0 | d889949 |
| deepseek-agent | `desktop/src-tauri/Cargo.lock` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/src-tauri/Cargo.toml` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/src-tauri/src/execution.rs` | 48 | 6 | d889949 |
| deepseek-agent | `desktop/src-tauri/tauri.conf.json` | 1 | 1 | d889949 |
| deepseek-agent | `desktop/trading-runtime/package-lock.json` | 2 | 2 | d889949 |
| deepseek-agent | `desktop/trading-runtime/package.json` | 1 | 1 | d889949 |

## 请重点复查

- signal.ts 与 scheduler.ts 的边沿、时间、已确认参数、持仓归属。
- broker.ts 的轮次、现货保护缺口、手续费与资金费以及部分成交。
- session.ts、trade-broker.ts、execution.rs 的升级暂停、对账恢复及跨账户换证拒绝。
- OpenD 的当日保护单恢复、合成测试对真实通道的覆盖边界。
- 开发者身份切换后旧凭证与授权的系统访问行为仍需有证书时验证。
