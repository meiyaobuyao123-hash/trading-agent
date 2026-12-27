# MoneyAgent 0.5.0 · 双入口草稿与确认

仅打包，未安装。研发分支为 codex/agent。旧部署、Claude 和正式数据不参与本轮测试。

## 工具清单（27 个）

`ask_user_question`、`cn_candles`、`cn_dragon_tiger`、`cn_fundamentals`、`cn_limit_up`、`cn_news`、`cn_quote`、`cn_screen`、`cn_search`、`draft_alert`、`draft_dca`、`draft_discard`、`draft_grid`、`draft_order`、`draft_recurring`、`draft_rule`、`draft_update`、`market_candles`、`market_funding_history`、`market_orderbook`、`market_overview`、`strategy_change`、`strategy_pause`、`strategy_status`、`strategy_stop`、`web_fetch`、`web_search`

## 规则对照和结果

| 范围 | 做法与证据 |
|---|---|
| 规格 5、6 | 对话来源由插件从本会话取，核对金额、方向、杠杆。缺项合并追问，冲突用中文返回。用户通过宿主看卡确认，工具不能代点。确认只记录，不执行。 |
| 规格 8、9 | 共享层计算预估、检查互斥字段和精度，网格与补仓有固定算例。预估只使用 Hyperliquid，现货核对代币编号。实际行情可用性仍取决于网络。 |
| 入口与升级 | 两入口替身模型拿到同一系统提示和 27 个工具，清单序列化 21,021 字符。宿主及网页共用草稿，网页确认同步。覆盖上版本合成会话、全局工具注入、非法参数、缺失工具后继续和数据库迁移备份。 |
| 自动测试 | 核心 213 通过，行 97.25%，分支 88.17%。界面单元 9、网页 30 通过，类型检查、公开行情管道、同花顺管道与 13 项迁移通过。Rust 14 加独立 4 和 1 项通过。品牌、隔离、窗口、合成敏感数据反例通过。 |
| 刷新 | 前台单入口和双入口各 10 个有效信号，每次仅一笔合成请求。后台 240 秒两次请求，全程外壳加载一次。 |

## 断言变化与规格问题

替身清单由 15 更新至 27，升级播种按上一版名单验证。隔离构建核对共享层锁定提交、两端编译后的组件和新增宿主管道。保留原有凭据、沙箱、菜单、拒绝对照和助手指纹检查。迁移前仅有合成会话，首次建库没有旧策略库可迁移，另用合成库验证备份。

浏览器悬停路径仍有失败，按用户指令不阻断，本轮原生四种切换均通过。隔离-10 未比较（正式版运行中）。界面已做窗口和组件检查，尚未完成新增设计图逐像素对照。120 段对话已备题，真实模型未运行，语义红线通过率待验证。

## 交付

- 共享层 bc3352e43170cb9f14976abd6c573cf411d58e53
- 客户端 dba54f219fc0ef22385e4e950248f3cb2d250b87
- 整体仓库本阶段首次报告提交 f145643cb2bd147bba80c932f7fe734a0bdd028b。本行由末次汇总补录。
- 安装包 deepseek-agent/desktop/dist/MoneyAgent_0.5.0_aarch64.dmg（484858771 字节）
- SHA-256 cbb18d78ec03dca4e3a7f62c7df8896e6a3f61a6e77c543261ca6f084f86439f

## 汇总时补核

界面入口覆盖率按 index.tsx 和 format.ts 合计，行 98.10%、分支 87.19%。
