# Trading Agent 整体方案

DeepSeek 客户端现名 **MoneyAgent**，仓库、目录和应用标识保留原值。任务 1.7 的[界面报告](docs/reports/step-1.7-ui.md)和 1.8 的[改名报告](docs/reports/step-1.8-brand.md)分别记录验收范围与用户检查项。原有独立网页版未改名。

MoneyAgent 0.3.0 按[最新指令](docs/specs/README.md)将同一服务提供给 Mac 客户端和本机浏览器。四个公开行情工具支持 Hyperliquid 主市场永续、币安现货和 USDT 标准永续。网页登录从客户端发起，旧 3080 部署保留。此版本只打包，安装和真实账户检查由用户决定。见[最终报告](docs/reports/step-1a-final.md)及[缺陷清单](docs/reports/bug-list.md)。

本仓库只保存整体目标、跨产品方案、路线图和协作规则，不再保存产品实现代码。目标是做出真正好用的交易 Agent；DeepSeek 与 Claude 是两个独立产品，可以分别使用，也可以在未来组合。对比只是手段，不是目的。

## 产品仓库与本地位置

四个 GitHub 仓库均为私有：

| 仓库 | 职责 | 本地目录 |
| --- | --- | --- |
| https://github.com/meiyaobuyao123-hash/trading-agent | 整体方案文档 | 当前大文件夹根目录 |
| https://github.com/meiyaobuyao123-hash/trading-agent-deepseek | DeepSeek Harness Mac 客户端及原本机部署 | `deepseek-agent/`，位置不变 |
| https://github.com/meiyaobuyao123-hash/trading-agent-claude | Electron + Claude Agent SDK Mac 客户端 | `claude-client/` |
| https://github.com/meiyaobuyao123-hash/trading-core | 两端共享的只读连接、权限、资产、React界面及原生凭据服务 | `trading-core/` |

本地产品和共享仓库目录各自有独立 `.git`，根目录 `.gitignore` 忽略这些目录；不要在大仓库提交它们的文件，也不要把本地目录作为 Git 子模块添加。克隆本方案仓库不会自动下载其他三个仓库。

## 接手指南

交给 Claude 规划和审核时，先读[完整交接说明](docs/handoff-for-claude.md)；其中区分了实现、历史验收、未完成项与不能盲跑的测试脚本。

先读本文件 → `AGENTS.md` → `docs/roadmap.md` → `docs/decisions/`。产品的启动、构建、配置、日志及已知问题到对应仓库的 README 查阅。新功能先读 trading-core 的 `docs/business-spec.md`、`docs/tech-spec.md` 和 `packages/ui/DESIGN.md`；旧 `shared/README.md` 仅为方案入口，不是运行依赖。

## 当前状态

2026-11-23 新增**只读数据源工具层方案，等待确认，尚未开发**：GMGN 与 HyperTracker 通过 trading-core 的框架无关库供两端 Agent 查询，AiCoin 仅预留；数据 Key 仍只在各产品 Keychain/Broker，不使用已另批准的币安交易 Key 环境通路。见共享仓库[业务第12节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/business-spec.md#12-只读数据源工具层2026-11-23待用户确认后开发)、[技术第14节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/tech-spec.md#14-只读数据源工具层2026-11-23-设计未实施)和[ADR0007](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/decisions/0007-readonly-data-tools.md)。不改产品或固定共享SHA。

M1已实现：两个Mac客户端有统一的Agent/交易所/资产/设置导航、三所只读连接、原生安全输入和钥匙串、环境隔离及USDT估算。支持币安现货/U本位、OKX交易账户、Hyperliquid永续地址观察。DeepSeek保留原版Harness子视图，Claude保留现有对话和工具审批；旧部署未改。

核心33项测试、21项无Key公开接口契约和两种Agent系统钥匙串拒绝检查已通过；最终构建、界面回归、截图、覆盖率和人工清单见 [M1测试报告](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/test-report-m1.md)。真实测试网凭据和真实模型会话由使用者操作，助手未读取真实秘密或发送模型请求。

## 范围与安全

只做Mac客户端，不做独立网页、手机App、OAuth或云端Key托管。M1没有下单、撤单、划转、提现调用；M2仅设计Agent提案→人工确认→外部硬风控→执行。

币安测试网允许保存并明确提示权限无法校验；实盘无法取得完整权限证据就拒绝。环境不可原地切换。HL只填主地址观察，不收私钥。两个产品的凭据分别只存各自bundle id的钥匙串项，不给Agent、模型、日志或连接文件；共享代码不共享秘密或账户。

默认只用测试网/模拟盘。未来真实资金能力必须人工确认；风险限制在Agent之外执行。
