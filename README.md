# Trading Agent 整体方案

本仓库只保存整体目标、跨产品方案、路线图和协作规则，不再保存产品实现代码。目标是做出真正好用的交易 Agent；DeepSeek 与 Claude 是两个独立产品，可以分别使用，也可以在未来组合。对比只是手段，不是目的。

## 产品仓库与本地位置

四个 GitHub 仓库均为私有：

| 仓库 | 职责 | 本地目录 |
| --- | --- | --- |
| https://github.com/meiyaobuyao123-hash/trading-agent | 整体方案文档 | 当前大文件夹根目录 |
| https://github.com/meiyaobuyao123-hash/trading-agent-deepseek | DeepSeek Harness Mac 客户端及原本机部署 | `deepseek-agent/`，位置不变 |
| https://github.com/meiyaobuyao123-hash/trading-agent-claude | Electron + Claude Agent SDK Mac 客户端 | `claude-client/` |
| https://github.com/meiyaobuyao123-hash/trading-core | 两端共享的只读连接、资产与界面方案，当前仅文档 | `trading-core/` |

本地产品和共享仓库目录各自有独立 `.git`，根目录 `.gitignore` 忽略这些目录；不要在大仓库提交它们的文件，也不要把本地目录作为 Git 子模块添加。克隆本方案仓库不会自动下载其他三个仓库。

## 接手指南

先读本文件 → `AGENTS.md` → `docs/roadmap.md` → `docs/decisions/`。产品的启动、构建、配置、日志及已知问题到对应仓库的 README 查阅。新功能先读 trading-core 的 `docs/business-spec.md`、`docs/tech-spec.md` 和 `packages/ui/DESIGN.md`；旧 `shared/README.md` 仅为方案入口，不是运行依赖。

## 当前状态

- DeepSeek：独立仓库保留原目录两次提交历史；部署和桌面客户端已存在，本轮旧部署启动/正常停止及构建路径检查通过，代码/功能配置未修改。
- Claude：第一版客户端、八项离线回归及 App/DMG 构建完成；原生程序解包已修复，全新安装、无宿主依赖、真实窗口、无 Key 引导、设置保留、单实例和正常退出验收通过。真实 API Key 与模型对话由使用者自行测试。
- 两边均未接交易数据接口、未开发交易功能。新建 trading-core 保存共享方案，规划 TypeScript 核心与 React 界面；**检查点1已确认，先提交方案修订，再开发只读M1**。

## 新一轮范围与检查点

只做 Mac 客户端；交易所由用户手动创建并粘贴 API Key，不做独立网页、手机 App、OAuth 或云端托管。里程碑1拟做导航、币安/OKX/Hyperliquid只读连接与资产；里程碑2仅写手动交易、Agent提案→用户确认→硬风控→执行的方案，本次不实现交易。

交易所凭据只存各产品的 macOS 钥匙串，不传给 Agent/模型、不进文件/日志/Git；提现权限一律拒绝。共享代码不自动共享凭据或数据。Hyperliquid公开地址观察、币安测试网权限缺口、Tauri多Webview与首版覆盖范围均在方案列为待确认项。具体测试计划已写，尚未执行功能验收。

默认仅模拟盘，接入真实资金须人工确认；任何实际下单必须通过 Agent 之外的风控和执行层。
