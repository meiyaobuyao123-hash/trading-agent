# 整体架构方案

日期：2026-11-20。本仓库只记录整体方案，不包含产品代码或交易实现。

```text
本地大文件夹（trading-agent：整体文档）
├── README.md / AGENTS.md
├── docs/                        # 整体架构、路线图、决定
├── shared/README.md             # 核心复用讨论，无实现
├── deepseek-agent/              # 独立 Git，整体仓库忽略
│   └── desktop/                 # Tauri 2 + 官方 Node + Harness 原版 Web
└── claude-client/               # 独立 Git，整体仓库忽略
    └── src/                     # Electron + TypeScript Agent SDK
```

DeepSeek 产品包含既有本机 Harness 部署及独立原版 Web 客户端。Claude 产品由 Electron 主进程运行 SDK，启动打包的 claude 原生子进程；隔离渲染进程负责对话和审批。两个产品独立管理应用数据、凭据、依赖和发布。Claude 已通过无密钥、无模型请求的运行验收；真实模型和密钥交互由使用者测试。

## 未来交易核心

行情 → Agent 分析决策 → Agent 外部风控检查 → 模拟盘执行 → 日志/回测。

数据、执行、风控、回测和日志应为框架无关普通库，避免重复实现。但共享的打包方式、独立仓库、服务接口或其他复用方案尚未决定；本地 shared/ 不是已实现的跨产品依赖。Agent 的提示词、工具、编排和记忆不要求统一。

任何真实资金接入必须先人工确认。能下单的 MCP 或 Skill 不能作为绕过风控的执行入口。本次不接行情、不下单、不发模型请求。


## Claude 客户端运行位置规则（2026-11-20）

保留 Electron 单实例。按用户新决定，Claude App 可写自己的应用数据目录、Caches/Preferences/Saved Application State/HTTPStorages 下以本 bundle id 命名的条目，以及系统当前用户 $TMPDIR；禁止 Documents、桌面、宿主 ~/.claude、仓库和其他 App 目录。Agent 的 workspace 限制不扩大。原生 claude 使用 ASAR 真正解包后的可执行文件；规则、测试和实现细节由 Claude 产品仓库维护。
