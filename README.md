# 交易 Agent

项目目标是做出真正好用的交易 Agent，同时沿 DeepSeek 和 Claude Agent SDK 两条路线开发。最终可能选其中一条，也可能组合使用，例如用 DeepSeek 做低成本初筛、用 Claude 做深度分析。对比只是手段，不是目的。

当前已完成目录整理、既有 DeepSeek Harness 的迁移验证、方案文档和独立 Mac 客户端第一版，尚未开始交易功能开发。以下交易分层是后续设计方向，不代表已经具备行情、风控、模拟盘或回测能力。

## 目录说明

```text
.
├── README.md
├── AGENTS.md
├── .gitignore
├── deepseek-agent/          # 已部署的 DeepSeek Harness
│   ├── README.md
│   ├── harness.py          # 启动、停止和状态管理
│   ├── package.json
│   ├── package-lock.json
│   ├── .npmrc
│   └── desktop/            # 独立 Mac 客户端，使用原版界面与独立数据目录
├── claude-agent/            # Claude Agent SDK 方案，尚未开始
├── shared/                  # 共用的数据、模拟盘、风控、回测与日志，尚未开始
└── docs/                    # 架构、路线图与决策记录
    ├── architecture.md
    ├── roadmap.md
    └── decisions/
        └── 0001-repo-structure.md
```

依赖、运行数据和凭据保留在本机，不进入 Git，具体见 [DeepSeek 部署说明](deepseek-agent/README.md)。

## 接手指南

新人依次阅读：本文件 → [AGENTS.md](AGENTS.md) → [路线图](docs/roadmap.md) → [决策记录](docs/decisions/)。分层设计见 [架构说明](docs/architecture.md)。

DeepSeek 使用官方 `@deepseek-ai/dsh@0.2.2-rc.1`，基于 Cordis 插件架构。在项目根目录进入其子目录后管理服务：

```sh
cd deepseek-agent
python3 harness.py start
python3 harness.py status
python3 harness.py stop
```

服务仅绑定 `127.0.0.1:3080`。打开启动命令打印的完整访问链接；网页访问令牌不应提交到 Git。本次验证结束后服务保持停止状态。

Harness 凭据由它自己的配置管理，位置为 `deepseek-agent/.dsh/.credentials.yaml`，不通过本仓库的 `.env` 配置。需要设置模型时，由使用者自行操作 Harness 网页的“设置 → 模型”。不要查看、复制或提交凭据内容。

现有 Web profile 和工作区登记仍依赖本机项目外目录，换电脑或 clone 后不能直接运行，详见 [已知外部依赖](deepseek-agent/README.md#已知外部依赖)。

Claude Agent SDK 和共享库均尚未开始，当前没有可运行入口，也没有选定 SDK 语言、交易市场或交易频率。

独立 Mac 客户端的构建、运行与数据位置见 [客户端说明](deepseek-agent/desktop/README.md)。客户端自带 Node 和 Harness，不读取原部署的数据或加载品牌插件；默认工作区在应用数据目录内。第一版仅支持 Apple 芯片，未做 Developer ID 签名或公证，当前 App 约 839 MiB。

## 协作原则

交易数据、模拟盘执行、风控、回测与日志统一放在 `shared/`，两个 Agent 通过薄适配器调用；提示词、工具接入、流程与记忆可以各自设计。风控必须在 Agent 之外强制执行，默认只用模拟盘，接入真实资金前必须人工确认。
