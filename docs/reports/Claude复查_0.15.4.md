# Claude 复查 · 0.15.4 计划的第三关存档

Mac 仍为 0.15.1，未发布。所有改动都在 codex/0.15.0。先读[验收报告](MoneyAgent0.15.4验收报告_V1.0_20270101.md)和[逐画面对照](ui-0.15.3/对照表.md)。

1. trading-core 174632f。由 packages/core/test/review33.test.ts 的原始 9 条进入 packages/core/src/trade/broker.ts、session.ts、adapters 和 integrations/trade-broker.ts，核对丢请求、恢复和退出时序。guard33、functions33 是新增边界测试。
2. 看 packages/ui/src/trade.tsx、ticket.tsx、strategy.tsx、style.css、scripts/visual33.mjs。素材逐字节相同，首批 51 个画面与弹窗扫描已留证。没有为场景差异修改原检查项。
3. deepseek-agent 1f12e58。先看 desktop/scripts/trade-drive-qa.js 和 qa-trade-app.py，再看 desktop/src-tauri/src/main.rs、trading.rs 和 desktop/frontend/main.ts。按钮走隔离包，最近一次包内矩阵对应共享层 6e4f4d7。

## 最需要复查的三处

- 现货请求丢失并逾有效期期间的保护缺口、重复发单防护及外部仓位核对。独立测试不能替代每一种打包故障。
- 本地可取消和已送出不能承诺取消的分界。图 05d 的停止启动只在本地阶段有效。图 33 的敏感输入保留安全窗口。
- 退出时复核、定时轮询和未完成凭据输入的竞争。尚未在锁定 174632f 的最终版中重新点击全部操作和演练升级回退。本机模拟服务不代表平台提供的模拟账户或实盘。

下一步仍是第三关的设计差异。保留富途显示，交易助手等第七关再改，实盘继续关闭。
