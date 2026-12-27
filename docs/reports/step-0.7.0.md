# MoneyAgent 0.7.0 · 港美股、基金、链上数据只读入口

仅打包，未安装。研发分支为 codex/agent。旧部署、Claude 和正式数据不参与本轮测试。

## 工具清单（35 个）

`ask_user_question`、`cn_candles`、`cn_dragon_tiger`、`cn_fundamentals`、`cn_limit_up`、`cn_news`、`cn_quote`、`cn_screen`、`cn_search`、`draft_alert`、`draft_dca`、`draft_discard`、`draft_grid`、`draft_order`、`draft_recurring`、`draft_rule`、`draft_update`、`ht_cohort_history`、`ht_cohort_now`、`ht_coin_positions`、`ht_wallet`、`market_candles`、`market_funding_history`、`market_orderbook`、`market_overview`、`sec_candles`、`sec_market`、`sec_quote`、`sec_search`、`strategy_change`、`strategy_pause`、`strategy_status`、`strategy_stop`、`web_fetch`、`web_search`

## 规则和结果

| 范围 | 实现与证据 |
|---|---|
| 数据源 14.6 | HyperTracker 四个工具由数据源 Broker 处理，按本产品每分钟 40、每月 60,000 次记账，超额停止。请求合并、分钟限流、合成钱包脱敏及响应结构通过本地夹具。未确认实际套餐或真实在线响应。 |
| 富途 2C | 按[官方协议](https://openapi.futunn.com/futu-api-doc/en/ftapi/protocol.html)限定本地 OpenD、握手和只读查询。构建从已核对摘要的包提取 3 个公共定义和 15 组只读协议，协议表另验摘要。模拟端口覆盖半包、粘包、损坏、长度、断开重连、长编号及代码歧义。未启动、连接用户 OpenD，未使用任何交易能力。 |
| 基金和权限 | [官方基金客户端参考](https://github.com/Hithink-Tech-Org/ThsFund-Skill)用于核对只读流程。扫码确认后保存、七类合并、过期、取消与断开用合成网关验证。新原生助手单独管理授权，原两助手不变。网页只给状态和持仓，连接交接给客户端。 |
| UI 和入口 | 入口清单 35 个，24,895 字符，两端工具与框架提示一致。合成组件两尺寸操作、窗口、回收、独立端口、升级、品牌、隔离、安全反例通过。0.6.0 合成草稿升级后可继续操作，库版本 6 不变。正式版运行中，未比较。 |
| 测试 | 核心 235，行 96.28%，分支 85.54%。界面单元 9，网页 30，Rust 14 加 4 和 1，两条管道和 13 项迁移通过。计时双段各 10 个有效信号，后台 240 秒两次请求。更名后重新验证功能、隔离与安全，未重复相同计时。 |

## 问题、断言变化和未测项

- 构建首轮因登录短变量名和汇总货币变量冲突，打包器在浏览器一端改写局部名，两端字节不同。改为明确的登录变量名，保留字节断言。锁定清单增至 35 个，升级仍核对 27 个旧工具。
- 安全扫描把基金取工作票据的旧方法名判为交易调用，改用专名 obtainReadTicket，未豁免扫描。首次失败留存时遇到无法核验归属的旧目录，保留未删。测试助手和键盘用例按新页面查找“连接账户”，继续断言弹窗可见、焦点和草稿。网页验证交接操作及无输入框。浏览器悬停仍有已知例外。
- 未做真实扫码、真实账户、实机 OpenD、港美股交易时段延迟或外部套餐验证。合成测试不覆盖全部 2C 故障组合和设计逐图验收。40 段证券和 10 段链上对话已备题，未发送真实模型请求。

## 交付

- 共享层 726a43bee0c94ca616c77e752d5d755534737919
- 客户端 d01ab1aa4c0316cf00235ea744231b4896236562
- 整体仓库本阶段首次报告提交 0c4aaba4f0a4c5a80a41d4037a58992702bb1d5a。本行由末次汇总补录。
- 安装包 deepseek-agent/desktop/dist/MoneyAgent_0.7.0_aarch64.dmg（480340667 字节）
- SHA-256 4ceabbd32b1ef9a622462b3ab4366578823f4c1fa9211dfbc4acd22631fc4e50

## 汇总时补核

原始浏览器组件套件除悬停外，index.tsx 与 format.ts 分支 83.39%，未达 85%。0.9.0 补充场景后，取本版已提交源码副本，保留本版全部原断言，增加只读账户环境切换、错误恢复与空状态测试，行 97.82%、分支 88.28%。运行器仍因悬停退出 1。未更改本版 DMG。
