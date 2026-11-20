# Trading Agent 整体方案

本仓库只保存整体目标、跨产品方案、路线图和协作规则，不再保存产品实现代码。目标是做出真正好用的交易 Agent；DeepSeek 与 Claude 是两个独立产品，可以分别使用，也可以在未来组合。对比只是手段，不是目的。

## 产品仓库与本地位置

三个 GitHub 仓库均为私有：

| 仓库 | 职责 | 本地目录 |
| --- | --- | --- |
| https://github.com/meiyaobuyao123-hash/trading-agent | 整体方案文档 | 当前大文件夹根目录 |
| https://github.com/meiyaobuyao123-hash/trading-agent-deepseek | DeepSeek Harness Mac 客户端及原本机部署 | `deepseek-agent/`，位置不变 |
| https://github.com/meiyaobuyao123-hash/trading-agent-claude | Electron + Claude Agent SDK Mac 客户端 | `claude-client/` |

本地产品目录各自有独立 `.git`，根目录 `.gitignore` 忽略整个产品目录；不要在大仓库提交产品文件，也不要把本地目录作为 Git 子模块添加。克隆本方案仓库不会自动下载两个产品。

## 接手指南

先读本文件 → `AGENTS.md` → `docs/roadmap.md` → `docs/decisions/`。产品的启动、构建、配置、日志及已知问题到对应仓库的 README 查阅。`shared/README.md` 只保留共享核心的讨论说明，尚无共享库代码。

## 当前状态

- DeepSeek：独立仓库保留原目录两次提交历史；部署和桌面客户端已存在，本轮旧部署启动/正常停止及构建路径检查通过，代码/功能配置未修改。
- Claude：第一版客户端、八项离线回归及 App/DMG 构建完成；原生程序解包已修复，全新安装、无宿主依赖、真实窗口、无 Key 引导、设置保留、单实例和正常退出验收通过。真实 API Key 与模型对话由使用者自行测试。
- 两边均未接交易数据接口、未开发交易功能。如何共用数据、模拟盘、执行、风控、回测等核心库尚未决定。

默认仅模拟盘，接入真实资金须人工确认；任何实际下单必须通过 Agent 之外的风控和执行层。
