# MoneyAgent 0.14.1 复查顺序

**先看安装条件 6。** 最后一轮隔离应用隐藏且触发一条模拟提醒，角标为 1，系统通知中心计数为 0，通知游标未落盘。首轮据此暂停，用户随后要求立刻安装。已备份、安装并打开 0.14.1，通知结论不变，线上官网未替换。0.15.0 没有开工，也没有任何真实下单代码可审。下面的模拟盘逻辑不能用于判断实盘执行能力。

1. 客户端工作分支 `codex/0.14.1` 的 `desktop/scripts/qa-recovery-141.py`、`desktop/src-tauri/src/browser.m` 和 `notifications.rs`。对照[验收记录](MoneyAgent0.14.1验收报告_V1.0_20261231.md)三轮数据。区分提醒事件、角标、系统返回和实际投递，不以角标充当通知。
2. 同一仓库 `desktop/src-tauri/src/main.rs`、`market.rs`、`trading.rs`。先读两套服务监督逻辑，再读通知轮询与重试。核对出错时仍保留行情服务，且不对持仓进行真实操作。
3. 授权看 `desktop/scripts/prepare-license.py`、`build.py`、`deployment.py`、`test-lease-keychain.py` 和官网 `src/store.ts`。核对个人版标识、永久票据、固定助手及退款顺序。
4. 共享层 `4b33500` 的 `packages/core/src/strategy/paper.ts`、`data/tracker.ts` 及 `packages/ui/src`。用[对照页](ui-0.14.1/README.md)看确认卡、策略详情、连接和官网页面。官网代码在 `codex/license-v2`，没有生产变更。

## 最需要复核的三处

- 目前没有证据区分 macOS 的授权状态、投递失败与观察范围。下一轮应只记录本次测试应用的授权枚举和发送结果码。不能用其他程序绕过明确拒绝，也不能把发送命令返回成功记为投递成功。
- 单次恢复证据是服务就绪与原策略服务继续运行。没有做连续崩溃、长时间断网、重启后通知去重或真实模型对话验收。
- 原 0.4.1 数据没有策略账本。副本升级与退回只证明现有数据集合的数量与元数据保持一致，不能外推为非空策略库或真实交易账户已通过迁移。
