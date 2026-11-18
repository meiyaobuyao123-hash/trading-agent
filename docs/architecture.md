# 架构说明

日期：2026-11-18。

当前仅完成目录整理、既有 DeepSeek Harness 的迁移验证和方案记录。以下是后续开发约定；共享交易库和 Claude Agent 均尚未实现。

## 分层

```text
仓库根目录
├── deepseek-agent/             # DeepSeek Harness 与本路线的 Agent 设计
│   └── 薄适配器（待设计）       # 将本路线的工具调用映射到共享库
├── claude-agent/               # Claude Agent SDK 路线，尚未开始
│   └── 薄适配器（待设计）       # 将本路线的工具调用映射到共享库
├── shared/                     # 不依赖任何 Agent 框架的环境与交易能力
│   ├── 数据获取（待设计）
│   ├── 风控（待设计）
│   ├── 模拟盘执行（待设计）
│   └── 日志与回测（待设计）
└── docs/                       # 架构、路线图和决策
```

共享层统一处理数据、执行、风控、回测和日志，避免两套实现产生重复工作和不同错误。两个 Agent 仅以薄适配器调用共享库；提示词、工具接入、流程编排和记忆管理可以各自设计。

## 计划中的数据流

行情 → Agent 分析并提出决策 → 共享层风控检查 → 通过后进入模拟盘执行 → 记录日志并供回测评估。

风控是 Agent 之外的硬限制，检查不通过时不得执行。默认只使用模拟盘；任何接入真实资金的改动必须先经人工确认。交易市场、风格、频率、共享接口与 Claude SDK 语言尚待决定。

## 既有 DeepSeek 部署

使用官方 DeepSeek Harness（`@deepseek-ai/dsh@0.2.2-rc.1`），基于 Cordis 插件架构。`deepseek-agent/harness.py` 管理后台进程并调用本地 Node.js 包。在 `deepseek-agent/` 下运行：

```sh
python3 harness.py start
python3 harness.py status
python3 harness.py stop
```

服务只监听 `127.0.0.1:3080`，启动时生成网页访问链接。启动、停止和浏览器打开已验证，本次验证结束后保持停止状态。

本机目录 `.dsh/` 保存配置、凭据、会话、附件和工作区登记；`.runtime/` 保存后台进程记录、访问令牌日志、临时输出和缓存；`.npm-cache/` 保存 npm 缓存；`workspace/` 保存本地工作区文件。上述目录及 `node_modules/` 均不进入 Git。凭据通过 Harness 自己的 `.dsh/.credentials.yaml` 管理，不使用 `.env`。

Web profile 仍依赖项目外的品牌插件，工作区登记也仍指向项目外目录，详见 [DeepSeek 部署说明](../deepseek-agent/README.md#已知外部依赖)。本次仅将搬家后失效的相对符号链接改为指向原目标的绝对链接，没有复制外部目录或更改功能配置。这些本机依赖尚未解决，因此当前仓库不能在另一台电脑 clone 后直接运行。
