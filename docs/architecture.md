# 整体架构方案

## DeepSeek 目标架构（V1.1）

见[规格第 3 节](specs/交易Agent功能与策略规格_V1.1_20261224.md#3-运行结构)与[开发计划附录 A](specs/交易Agent开发计划_V1.1_20261224.md)。以下为分阶段目标。原先的独立部署说明已被取代。

客户端窗口和本机浏览器共用一个由 Rust 宿主管理的服务。网页入口进程仅在 127.0.0.1 上为浏览器提供同一套外壳和受限转发。录入凭据必须回到客户端。旧 3080 是同花顺试验台，暂时保留。

| 业务进程 | 职责 |
| --- | --- |
| Harness | 沙箱内的聊天与工具，不能取得交易所或数据源凭据 |
| 策略 Broker | 从 1A 的公开行情开始，后续扩展草稿、盯盘、模拟与策略引擎 |
| 账户 Broker | 持有账户凭据。当前只读，未来单独检查用户启动授权与限额 |
| 数据源 Broker | 后续管理同花顺等数据源的查询与独立凭据 |

## 历史方案

日期：2026-11-20。本仓库只记录整体方案，不包含产品代码或交易实现。

```text
本地大文件夹（trading-agent：整体文档）
├── README.md / AGENTS.md
├── docs/                        # 整体架构、路线图、决定
├── shared/README.md             # 共享方案入口，无实现
├── trading-core/                # 独立 Git，共享层方案，当前仅文档
├── deepseek-agent/              # 独立 Git，整体仓库忽略
│   └── desktop/                 # Tauri 2 + 官方 Node + Harness 原版 Web
└── claude-client/               # 独立 Git，整体仓库忽略
    └── src/                     # Electron + TypeScript Agent SDK
```

DeepSeek 产品包含既有本机 Harness 部署及独立原版 Web 客户端。Claude 产品由 Electron 主进程运行 SDK，启动打包的 claude 原生子进程；隔离渲染进程负责对话和审批。两个产品独立管理应用数据、凭据、依赖和发布。Claude 已通过无密钥、无模型请求的运行验收；真实模型和密钥交互由使用者测试。

## 未来交易核心

行情 → Agent 分析决策 → Agent 外部风控检查 → 模拟盘执行 → 日志/回测。

数据、执行、风控、回测和日志应为框架无关普通库，避免重复实现。共享仓库现已确定为private trading-core，采用pnpm workspace（TypeScript core＋React ui），通过固定Git提交供两个产品引用；方案已确认，本地 shared/ 不是跨产品运行依赖。Agent 的提示词、工具、编排和记忆不要求统一。

任何真实资金接入必须先人工确认。能下单的 MCP 或 Skill 不能作为绕过风控的执行入口。M1已实现只读连接与资产，不发模型请求。M1仅接只读资产，M2仅规划用户确认与硬风控执行；具体方案见trading-core，检查点1已确认，先更新方案再开发。

## Mac只读连接规划

本地导航UI → 受信Broker中的共享连接/权限/资产模型 → 固定只读请求白名单 → 三交易所。凭据由各App原生面板进入macOS钥匙串，仅Broker可用；不暴露给Harness网页、Claude工具或模型。共享代码不自动共享凭据或应用数据。只做Mac，不发布网页/手机产品，交易所只手动API凭据，不用OAuth。


## Claude 客户端运行位置规则（2026-11-20）

保留 Electron 单实例。按用户新决定，Claude App 可写自己的应用数据目录、Caches/Preferences/Saved Application State/HTTPStorages 下以本 bundle id 命名的条目，以及系统当前用户 $TMPDIR；禁止 Documents、桌面、宿主 ~/.claude、仓库和其他 App 目录。Agent 的 workspace 限制不扩大。原生 claude 使用 ASAR 真正解包后的可执行文件；规则、测试和实现细节由 Claude 产品仓库维护。
