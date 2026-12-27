# MoneyAgent 0.6.0 · 盯盘、通知和事件

仅打包，未安装。研发分支为 codex/agent。旧部署、Claude 和正式数据不参与本轮测试。

## 工具清单（27 个）

`ask_user_question`、`cn_candles`、`cn_dragon_tiger`、`cn_fundamentals`、`cn_limit_up`、`cn_news`、`cn_quote`、`cn_screen`、`cn_search`、`draft_alert`、`draft_dca`、`draft_discard`、`draft_grid`、`draft_order`、`draft_recurring`、`draft_rule`、`draft_update`、`market_candles`、`market_funding_history`、`market_orderbook`、`market_overview`、`strategy_change`、`strategy_pause`、`strategy_status`、`strategy_stop`、`web_fetch`、`web_search`

## 规则和结果

| 范围 | 实现与验证 |
|---|---|
| 盯盘 1–7、规则 1–3、7 | 策略进程按条件边沿、重复间隔、上限、过期和状态处理提醒。合成行情覆盖价格、指标、断网、历史触及、失效和恢复。桌面宿主根据墙钟检测暂停后的长间隔，唤醒后清空旧流并补查。未实测实体 Mac 睡眠半小时。 |
| 来源与延迟 | 公开行情先取元数据，再接入 [Hyperliquid 的活动资产订阅](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/websocket/subscriptions)。无有效订阅或 4 秒无新帧时走同源快照。断线和旧帧拒绝使用假连接测过。A 股只走独立的快照通道，盘中延迟未实测，显示非实时。 |
| 规格 9 与 13 | 只启动提醒，暂停、恢复和停止核对当前状态。两端共享事件、已读和详情。未申请系统通知授权，采用应用内横幅和 Dock 角标，系统通知能力未证明。 |
| 核心与界面 | 224 项核心、9 项界面单元、网页 30 项、类型检查、两条管道和 13 项迁移通过。行 97.04%，分支 87.60%。两个入口的合成组件在 1440×820、960×640 操作通过。浏览器悬停原有例外保留。 |
| 入参与生命周期 | 27 个工具共 21,077 字符，替身对比两端框架提示一致，拒绝无效工具。原生窗口、进程清理、退出与关闭、品牌、升级、隔离及八个敏感串反例通过。Rust 14 加 4 和 1 项。正式版运行中，未比较。 |
| 任务 2 计时 | 等待首信号，前台单入口与双入口各十次有效采样，作废样本不计，每次一个请求。后台 240 秒两次请求，外壳只加载一次。计时在添加实时行情通道前执行，通道不改变账户计时或测试环境的网络访问。 |
| 迁移 | 0.5.0 实际发行包的 Broker 仅对合成草稿建库，0.6.0 跨版本继续操作。库版本 5 → 6，备份回放给 0.5.0 成功。 |

## 断言和规格问题

- 升级基线更新至 0.5.0，两个入口的确认结果按提醒实际启用状态改为“运行中”。保留未确认不可运行、非法方法拒绝和助手指纹检查。迁移测试初稿用了缺少条件的提醒，按规则返回参数错误，已换为允许缺项的模拟单草稿。
- 未完成实盘行情时延、7 天漏报观察、实际通知权限和所有设计图逐像素核对。睡眠通过宿主循环停顿检测，无法区分系统睡眠和主机长时间阻塞。补查范围受最近 300 根分钟线限制。未调用真实模型。

## 交付

- 共享层 3156525d5a44de02128fae902ca0f0a32d46bff3
- 客户端 7a186c11e0ee0a4e1db3e19dc3a4ca8f9c493468
- 整体仓库本阶段首次报告提交 cf7e773174b3e083091f443fcd2b2d234fe9bd4c。本行由末次汇总补录。
- 安装包 deepseek-agent/desktop/dist/MoneyAgent_0.6.0_aarch64.dmg（485233636 字节）
- SHA-256 1764e9de3679ebf17c5dcc553bd6ae584ab9df9ee5384847e8d7918882182622

## 汇总时补核

界面入口覆盖率按 index.tsx 和 format.ts 合计，行 97.36%、分支 86.76%。
