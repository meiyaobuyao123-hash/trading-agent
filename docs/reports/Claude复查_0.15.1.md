# Claude 复查 · MoneyAgent 0.15.1

基线为 9951dac 与 e070eb1，工作分支 codex/0.15.0。按 installed/0.15.0、installed/0.15.1 对照，不合并主线。先看[第 11 关的分项记录](进度_0.15.0.md)与[界面并排图](ui-0.15.1/)。

## 建议复查顺序

1. 先看 trading-core 的 packages/core/test/review31*.test.ts、fund15.test.ts，回到 packages/core/src/trade 的 broker.ts、ledger.ts、limits.ts 和 adapters。重点核对到账后的数量、现货锁定余额、触发后子订单、保护替换、让价、单向持仓和手续费。
2. 从 packages/ui/src/trade.tsx 沿 deepseek-agent/desktop 的 frontend/main.ts、src-tauri/src/execution.rs 追到 trading-core/integrations 的 public-broker.ts 和 trade-broker.ts。核对用户确认、绑定意图、持久化、重启与过期后只减风险。审核 native/trade-helper.swift、客户端决定 0020 和打包时助手指纹。实盘开关必须保持关闭。
3. 复核 strategy/program.ts、trade/scheduler.ts、trade/desktop.ts 的本机时钟、错过的触发、账户隔离及暂停。对照 desktop/scripts/qa-trade-app.py 及 trade-drive-qa.js 的步骤和 trading-core/scripts/binance-pipe.py 的故障入口。qa11v0–5 是独立 App，g11fault0–5 是交易进程故障测试。不要用 sim15 代替平台。
4. 看 src-tauri/src/notifications.rs、panel.inc、packages/ui/src/index.tsx 的定位与确认卡并存，和 [隐藏窗口提醒](ui-0.15.1/原生提醒.png)。展示层和交易层均不可启用实盘。

## 最需要复核的三处

- 平台回执的时间差。模拟服务器可以证明已知格式和顺序，不能证明外部模拟站的账号类型、限流和保护单状态完全一致。尤其注意现货撤保护再挂的时间窗口和条件单部分成交。
- 本机策略的中断处理。Hyperliquid 现货、本机分批与移动保护在断网和睡眠时不推进。核对正常止盈挂单与调整保护的并发和未知结果。未做长测。
- 证券和基金边界。富途 TCP 验证未解决独立助手身份及 OpenD 的实际加密策略，入口不开放。基金只看草稿，提交禁用。不要为这两项解锁实盘或替换封存助手。

安装后另看共享层 84013a9、a0a2175、8752a1b 和客户端 2bbf679、9b0984b。重点是基金放弃后的卡片、模拟额度计算和证券限价。见[补测与 16 项边界](MoneyAgent0.15.1验收报告_V1.0_20270101.md)。这些提交不在本机安装标签内。官网复核 c62a763 只在本地。
