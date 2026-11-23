# 给 Claude 的项目交接说明

更新日期：2026-11-23。用途：让 Claude 理解现状、制定开发指令并审核 Codex 的工作。最新一轮已实现两Agent系统回环隔离与Claude联网；具体范围与验收见下方最新交接，历史各节保留各自任务语境。

**一句话现状：两个独立 Mac Agent 客户端及共享只读交易所功能已实现并构建；还不是已完成真实账户、真实模型和全部安全验收的交易产品。没有交易执行功能。**

**最新批准优先：** 用户本人已于 2026-11-23 明确允许两个产品的运行时 Agent 持专用币安实盘可交易 Key 全自动下单、使用受审的官方 CEX Skill，不要求逐笔确认、不强制默认测试网；仍禁止提现。规则已批准，代码尚未开发。本轮不读取真实 Key、不发私有请求/交易、不删数据。先读第 14 节与 trading-core ADR 0006/业务第 11 节/技术第 13 节，不能把旧提案确认或“凭据不给 Agent”当作新路径的永久禁令；原只读连接和 Broker 边界不变。

## 最新交接：联网与回环隔离（2026-11-23）

Claude已开放WebSearch/WebFetch自动放行，双权限入口做字面URL检查；DeepSeek维持官方搜索/抓取默认。两端Agent系统profile拒IPv4回环和全部IPv6出站，用户明确批准后者；IPv6-only不可用、非回环IPv4内网仍有残余风险。Harness普通workspace-write Bash默认不逐条审批，ask针对升级。两端网络12项、Claude 15项离线/7项DOM/typecheck/initialize、DeepSeek cargo/PTY/M1与无KeyGUI检查通过；真实模型搜索、持久会话和全量GUI写入审计未测。没有读取Key、访问3080或其他既有本机服务，trading-core/共享SHA未变。任务与失败修复细节见[ADR0009](decisions/0009-agent-web-loopback-isolation.md)及产品链接；后续不能把历史“仅文档”理解为本轮未改联网代码。

## 1. 目标、角色和当前边界

目标是做出真正好用的交易 Agent。DeepSeek 与 Claude 是两个独立产品，可以各自发展，也可以以后组合；比较两者只是手段，不是目的。各产品的提示词、工具、编排、记忆不要求统一。

用户准备让 Claude 负责理解项目、规划、拆解任务和审核，Codex 执行具体修改。币安 Agent 自动交易政策已有明确批准；本轮文件范围仍仅文档，不授权开发助手读取密钥、改变系统权限或代用户执行交易。

- 只做 Mac 客户端；不做独立网页产品、手机 App、OAuth 或云端 Key 托管。Harness 的网页是桌面 App 内嵌界面，不是另行发布的网页产品。
- M1：导航、只读连接、权限管理、资产查看；已实现。
- 未来交易：新增已批准的币安 Agent 直持 Key 自动模式（第 14 节）；历史 M2 的手动/提案→确认→外部风控模式可选。两种都**没有实现**，不能混用保证。
- 数据、执行、风控、回测、日志核心应是框架无关普通库，放 trading-core；目前只实现其中的只读部分，不能声称模拟盘、风控引擎或回测系统已经建好。
- 新币安路径可给运行时 Agent 专用交易 Key 与受审官方 CEX Skill，无需逐笔人工确认；提现仍禁止。开发助手不能据此读取真实凭据或代执行，其他交易所不自动扩展。

先读各仓库的 `AGENTS.md`。遇到计划外情况汇报，不用降低安全设置换取测试通过。M1 及最新币安自动交易规则均已批准；本次仍只出实施方案，批准不等于已实现或已验收。旧“默认测试网/实盘逐笔确认”的历史条款不覆盖新自动路径。

## 2. 本地位置和四个独立仓库

本地总目录：`/Users/wenruiwei/Desktop/deepseekBUSHU`。

| 仓库 | 本地目录 | 职责 | 本轮文档变更前 main 基线 |
| --- | --- | --- | --- |
| [trading-agent](https://github.com/meiyaobuyao123-hash/trading-agent) | 总目录本身 | 整体方案、跨产品方向和文档 | bb14ea8 |
| [trading-agent-deepseek](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek) | deepseek-agent/ | 旧本机部署与 Tauri Mac 产品 | 5a1a231 |
| [trading-agent-claude](https://github.com/meiyaobuyao123-hash/trading-agent-claude) | claude-client/ | Electron + Claude Agent SDK Mac 产品 | 3b9f919 |
| [trading-core](https://github.com/meiyaobuyao123-hash/trading-core) | trading-core/ | 共享 TS 核心、React UI、原生凭据服务 | ea88dfc |

四仓此前已核实为 private。本轮开始四个工作区均干净，基线如上；本轮会给四仓分别增加规则/方案/路线图文档提交，产品源码、锁文件与现有运行依赖 SHA 不变。

每个目录有自己的 `.git`。总仓库忽略三个子仓库，不是 Git submodule；clone 总仓库不会自动得到其他三仓。`shared/` 只剩历史文档入口，不是共享运行代码。不要挪动本地目录、重复 git init 或把子仓库加回总仓库。

## 3. Codex 已经做过什么

1. 部署官方 `@deepseek-ai/dsh`，用 `harness.py` 管理本地 Harness，建立工作区、缓存、状态和启动说明。
2. 备份及整理目录，保留隐藏运行数据；修复因迁移失效的缓存/文档路径及插件链接。没有自行改外部插件或外部工作区。
3. 把 DeepSeek 拆成独立仓库，通过 `git subtree split` 保留旧提交历史；整体仓库转成文档仓库，本地位置不变。
4. 做出独立 Tauri Mac App：捆绑官方 Node 与 Harness，随机本机端口、HTTP就绪、应用内工作区、单实例、退出清理、App/DMG构建。修正过官方默认工作区落到 Documents 的问题，使用官方 workspaceRegistry 初始化接口；没有改 HOME。
5. 做出独立 Claude Mac App：Electron/TS SDK、流式对话、工具状态、权限审批、模型设置、钥匙串、新会话、停止、持久化与隔离、原生 CLI 打包。
6. 修复 Claude 原生程序 ASAR 解包/执行权限，以及 CLI 临时目录被权限规则拒绝导致的 code 1；加入先脱敏的 stderr/SDK 错误详情和 Key 读取布尔日志。
7. 建立 private trading-core，先写中文业务/技术/UI方案、调研及决定，用户确认后实施 M1。
8. 实现共享只读连接、权限、资产、估算、状态/缓存和 UI，接入两个 Mac 客户端；执行离线、公开契约、原生、界面与发行验证，构建新 App/DMG，四仓提交推送。
9. 如实留下未完成的 GUI 全量写入审计。后续又确认系统审计工具缺少可用的管理员授权；没有关闭 Chromium 安全机制、没有获得或索取管理员密码。
10. 2026-11-23 收紧桌面 Harness 文件白名单，保留 trading/Keychain/Mach/task port/Apple Events 拒绝；合成金丝雀与 PTY、Rust、M1 串行、无 Key 发行窗口验证结果见 DeepSeek ADR 0005。Claude reset 已加显式确认默认拒绝，未执行正式删除。该任务没有修改共享 SHA。
11. 本轮记录用户批准的币安 Agent 实盘自动交易规则，新增实施方案与官方 Skill/CLI 接口审查；没有实现交易代码、读取真实 Key 或执行交易。

以上是历史工作，不代表今天重做了所有步骤或重新确认了外部状态。

## 4. 系统结构和凭据流

```text
DeepSeek：Tauri 本地 React shell ──固定原生命令──┐
          └─独立原生子 Webview：原版 Harness   │
                                              ├─匿名管道─只读 Broker─core适配器─交易所
Claude：Electron renderer─受限 preload─主进程──┘
         └─对话文本/审批；主进程 SDK─原生 claude 子进程─Anthropic API

交易所秘密：原生 NSSecureTextField → 匿名管道 → Broker → 本产品 macOS Keychain
原只读页面/Agent/模型：只有非秘密视图与固定业务方法，没有只读秘密 getter、通用签名或网络代理
```

- 交易所 Broker 独立于 Harness/Claude Agent 子进程；不开放本机服务端口。
- CCXT 只负责币安/OKX受控签名读取；最终网络出口强制 origin、method、path、query 白名单并禁止重定向。不能直接把完整 CCXT 实例暴露出去。
- Hyperliquid 用公开 `/info`，只接受本期读取类型；无 signer、无私钥。
- 两产品使用同一份 React UI 源码。DeepSeek 的 Harness 原生子 Webview不获得本地 shell 的 Tauri 能力；调用方检查 label/origin。备用独立 Harness 窗口已经写入方案与代码，但实际嵌入通过，未切换备用模式。
- Claude 对话仍在受信 renderer 的独立 DOM 区域，**不是与交易所页分开的另一个 WebContents**；模型内容按文本处理，秘密输入另走原生进程。
- 两产品的 Agent 子进程额外被系统 profile 限制 Keychain Mach 服务、私有任务端口/Apple Events 和相关文件访问。已验证的是指定直接访问被拒，不能夸大成抵御全部同用户恶意程序/管理员的绝对保证。

以上是**当前已实现只读通路**。新增 Agent 交易 Key 将从独立 `.agent-trading` service 经宿主启动环境交给 Agent，不穿过原 Broker；文件沙箱与钥匙串直接访问拒绝保留，但无法再声称该新 Key 对 Agent 不可见。架构图与逐项文件映射见 trading-core 技术第 13 节。

## 5. M1已经批准并实现的业务取舍

| 项目 | 当前行为 |
| --- | --- |
| 账户 | 币安现货、币安U本位、OKX交易账户、Hyperliquid永续；不含币本位/期权/杠杆账户 |
| Hyperliquid | 只填主钱包公开地址，固定“观察模式（只读）”；不验证所有权，不收私钥；API钱包授权/到期留M2 |
| 币安测试环境 | 现货和合约测试网允许保存，但固定提示“测试网无法校验权限（测试网无真实资金）” |
| 币安实盘 | 必须取得 `/sapi/v1/account/apiRestrictions` 完整证据，无提现和写权限才保存；未知即拒绝 |
| OKX | 用 `/api/v5/account/config` 的 perm 检查，只读允许；需要Key、Secret、Passphrase，区分注册地区和模拟头 |
| 环境 | 连接创建后不可更改；顶部环境控件只是筛选。换环境重填重验，凭据分开保存 |
| 资产 | 原币余额/负债、持仓、普通挂单、报价币分组、USDT估算；不能当可提现金额 |
| 估算 | Decimal 精确运算，仅同所公开行情，直接/反向/最多两跳；不假定稳定币永远1:1；缺价/过期排除并列出 |
| 刷新/分页 | 前台30秒、后台120秒和手动刷新；串行、有限退避、Retry-After。OKX普通挂单最多100条，满页明确“不完整” |
| 导航/外观 | Agent ⌘1、交易所 ⌘2、资产 ⌘3、设置 ⌘,；可收起二级栏，跟随系统/浅/深；重启回Agent，外观和连接保留 |

原生安全输入最长120秒；其后的网络校验30秒。校验通过先生成短期草稿，用户明确保存后才入钥匙串。支持取消、迟到响应阻断、去重、权限撤销/增权阻断与断开失败重试。

## 6. 关键代码导航

路径均相对总目录，读源代码优先于凭印象重写。

### trading-core

- `packages/core/src/types.ts`：连接、权限、余额/持仓/挂单、估算、错误与接口。
- `adapters.ts`：CEX读取与HL公开info；`network.ts`：端点/权重/出口与重试。
- `permissions.ts`：输入和权限规则；`parsers.ts`：统一字段；`valuation.ts`：USDT估算。
- `service.ts`：连接事务、取消、保存、刷新、权限阻断、断开。
- `storage.ts`：单原子JSON元信息/缓存与安全审计；`native.ts`：原生凭据辅助程序调用。
- `protocol.ts`：固定业务协议；`errors.ts`：安全错误与文案。
- `integrations/broker.ts`、`client.ts`：匿名管道服务/客户端、退出清理。
- `native/exchange-helper.swift`：原生输入和Security.framework操作。
- `packages/ui/src/index.tsx`、`style.css`、`DESIGN.md`：共享页面和设计变量。

Bridge仅有 view/validate/save/cancel/disconnect/refresh/appearance。不要为了方便增加 getSecret、rawRequest 或直接交易方法。

### DeepSeek

- `deepseek-agent/harness.py`：旧部署管理，实际运行官方Node Harness，不是Python Agent实现。
- `desktop/src-tauri/src/main.rs`：官方运行时启动、HTTP就绪、原生视图、锁及进程树清理。
- `desktop/src-tauri/src/trading.rs`：只读Broker和本地调用方边界。
- `desktop/frontend/main.ts`：共享shell与原版Harness显示切换。
- `desktop/runtime/desktop-entry.mjs`：官方工作区初始化与启动适配，不是修改Harness包源码。
- `desktop/scripts/build.py`、`build-mac.sh`：下载校验Node、固定依赖、PTY校验、构建。
- `desktop/src-tauri/tauri.conf.json`：产品名、bundle id、资源与capability。

### Claude

- `src/main/index.ts`：应用路径/单实例/窗口/IPC/SDK与Broker生命周期。
- `agent.ts`、`events.ts`：SDK调用和流式事件；`permissions.ts`：工具边界/审批/系统profile。
- `runtime.ts`：CLI环境白名单；`processes.ts`：自有后代回收。
- `keychain.ts`、`native/keychain.swift`：模型Key；`auth.ts`：请求时取Key，只记录是否取得。
- `diagnostics.ts`、`src/shared/redaction.ts`：分块stderr、嵌套错误与过滤。
- `store.ts`：设置/会话；`preload.ts`、`trading.ts`：固定桥接。
- `src/renderer/`：已有对话/审批接入共享shell。
- `app.config.json`：产品身份、版本、模型选择；`forge.config.cjs`：ASAR解包和DMG。

不要通过普通浏览器直接打开 `claude-client/src/renderer/index.html` 评估完整App：它依赖编译产物与Electron preload/主进程，file://源码页缺少这些能力。

## 7. 冻结版本与共享升级

这些是仓库当前锁定值，不声称是今天的最新版本：Harness `0.2.2-rc.1`（Cordis插件架构），官方Node `24.12.0` arm64，Tauri Rust `2.12.7`（多Webview需unstable），Electron `45.4.1`，Forge `8.0.1`，Claude Agent SDK `0.3.329`，CCXT `4.5.93`，React `19.3.1`，TypeScript `7.0.2`，pnpm `11.25.0`。产品版本为 `0.2.0`。

Claude SDK运行在Electron内置Node，底层使用随官方SDK平台包提供的arm64原生claude，通过 `pathToClaudeCodeExecutable` 指向 `app.asar.unpacked`，不依赖宿主Node或Claude Code。DeepSeek另捆绑官方Node，原生PTY必须匹配。

两产品共享依赖都锁在 `b668a43d38181d4d791d9c48292b912fedb88490`；core main的 `ea88dfc` 另含最终测试/文档。修改本地trading-core不会自动出现在产品中：

1. 在core改实现/测试，提交并推送。
2. 显式更新以下三个package.json的完整Git SHA并重建对应锁文件：
   - `claude-client/package.json`
   - `deepseek-agent/desktop/package.json`
   - `deepseek-agent/desktop/trading-runtime/package.json`
3. 重建/回归两产品，核对发行资源确实引用新提交。不要改成旁边文件夹的file:/link:生产依赖。

Claude模型ID目前配置为 `claude-sonnet-5-5`、`claude-opus-5-5`、`claude-haiku-5-5`。它们是现有配置事实，未由助手带Key验证服务端可用；接手时如涉及模型可用性，应查官方资料或请用户人工实测，不能仅凭旧聊天断言有效。

## 8. 数据、凭据与不能碰的东西

正式应用数据：

- `~/Library/Application Support/com.wenruiwei.tradingagent.deepseek/`
- `~/Library/Application Support/com.wenruiwei.tradingagent.claude/`

各有workspace/logs/cache/tmp及 `trading/`。Claude另有claude-config/sessions/chromium/runtime；DeepSeek另有harness/runtime/agents/webview等。`trading/connections.json`是非秘密连接与24小时内资产缓存，`audit.log`只有事件/时间/随机ID；资产/地址仍属隐私。

现有只读交易所 Keychain service 为各自 bundle id 加 `.trading`；account 含交易所、环境和随机连接 ID。新增计划使用独立 `.agent-trading` service，按环境/市场/随机 ID 保存；不自动迁移只读项。模型 Key、只读 Key、Agent 交易 Key 及另一产品项分开。

Claude 当前保持 `CLAUDE_CONFIG_DIR`、`CLAUDE_CODE_TMPDIR` 在本 App 数据，`settingSources: []`、关闭自动记忆，不加载用户 `~/.claude`；Electron contextIsolation/sandbox 保持开启。未来交易模式用显式打包本地插件，不必启用 user/project 配置源；仅受审 CLI 自动批准，普通写文件/其他命令仍按原策略审批。实际代码尚未调整。

App允许写本App数据、Caches/Preferences/Saved Application State/HTTPStorages下本bundle id条目及用户系统TMPDIR；这不等于Agent工具获准访问全部这些位置。禁止Documents/桌面/仓库/其他App/宿主~/.claude写入。

**助手不要读取、填写、打印真实API Key、Secret、Passphrase或私钥，不读取用户已有Keychain项，不发模型请求。** 合成测试项与用户真实项必须区分。不要把日志原文、签名请求、会话、运行数据、截图中的真实资产/地址提交或发给模型。

### 旧DeepSeek部署的额外约束

旧部署的 `.dsh/` 含凭据，特别是 `.dsh/.credentials.yaml` 禁止读取。`.runtime/` 日志与启动记录可能含本机网页访问令牌；不能分享/Git。官方桌面Harness自己的logs/runtime也可能含短期本机入口，扫描中另计数，不等同交易所Key泄漏，也不应贴原文。

旧部署仍登记外部 `deepbyte-brand` 与工作区，路径见该产品README。不要直接访问、复制或修改那些外部目录。此前只获准既有Harness进程为启动验证读取它们；若启动找不到依赖，停止Harness后汇报，不擅自修外部部署。

旧部署固定127.0.0.1:3080；桌面App是独立数据与随机127.0.0.1端口，不含品牌插件、不导入旧凭据。不能混用或说二者是同一进程。

## 9. 启动、构建和本地交付物

以下是参考命令，不是“接手后全部立即运行”的指令。先读脚本和检查进程/数据范围；不要启动真实模型或导入Key。

```sh
# 旧部署；在 deepseek-agent 下，状态命令也可能输出敏感访问链接，勿直接贴日志
python3 harness.py status
python3 harness.py start
python3 harness.py stop

# DeepSeek桌面完整构建；在 deepseek-agent/desktop 下
bash scripts/build-mac.sh

# Claude开发 / 完整构建；在 claude-client 下
npm start
bash scripts/build-mac.sh
```

两产品完整构建会准备依赖及运行测试，不要为小文档任务重装升级。首次启动App不联网下载运行时；构建机器需要私有Git仓库访问权限。

现有产物（总目录下，Git忽略）：

- `deepseek-agent/desktop/target/aarch64-apple-darwin/release/bundle/macos/DeepSeek Trading Agent.app`
- `deepseek-agent/desktop/dist/DeepSeek Trading Agent_0.2.0_aarch64.dmg`
- `claude-client/out/Claude Trading Agent-darwin-arm64/Claude Trading Agent.app`
- `claude-client/out/make/Claude Trading Agent_0.2.0_arm64.dmg`

历史实测普通文件内容体积约DeepSeek 918MiB / Claude 684MiB，DMG约594MiB / 324MiB；实际磁盘占用更大。瘦身未做。旧版仍运行时先正常退出再开新版，单实例可能把新启动导向旧进程。

`--diagnostic-no-key` 使用本 App 数据下 `diagnostics/`；测试构建另用 `m1-validation/`。**先核对脚本：`release-electron.mjs` 会清理 diagnostics，UI 测试会清理测试 trading 数据。Claude `verify-runtime.py reset` 已在 3b9f919 加保护：不带显式确认参数时以非 0 拒绝，并显示目标与“钥匙串项不会删除，需要先在 App 内断开连接”。这不是批准执行删除；本次仍不运行 reset 或删除正式数据/钥匙串项。**

## 10. 验证证据与不能夸大的结论

历史验收批次主要在2026-11-20～21进行，不是2026-11-23新跑的结果。

| 项目 | 已记录结果 | 局限 |
| --- | --- | --- |
| 核心 | 33项通过，行覆盖率98.77% | 以测试报告和证据JSON为准，不等于无缺陷 |
| 公开契约 | 21项实际无Key接口通过 | 不等于私有账户认证或真实余额验证；早期地区限制已恢复，不保证网络永远可用 |
| 桌面界面 | 两端导航/四账户向导/原生合成输入/14类错误/估算/离线/过期/断开失败/缩放；12张浅深截图 | CEX后端为合成夹具，不能冒称真实Key端到端成功 |
| 原生Keychain | 随机合成项put/get/delete；Agent profile直接Security访问被拒 | 不读用户项，不承诺全部本机攻击面都已证明安全 |
| Harness回归 | 实际发行子Webview、原版设置/快捷键、HTTP就绪、数据目录、退出重启；旧部署start/stop | 没有发送真实模型请求 |
| Claude回归 | 原11项离线测试、合成流式/工具/允许拒绝/停止/新会话、无Key拦截 | 带真实Key的API/模型可用性由用户验收 |
| SDK初始化 | 空配置、禁止网络和Keychain时本地initialize通过 | 不是一次query或模型调用 |
| 发行 | 两端App/DMG校验、自带运行时、无宿主Node/claude PATH、设置重启和自有进程退出、~/.claude元数据 | 未签名、公证；无内核全量GUI写入证明 |

DeepSeek自动化因Mac WebDriver不能枚举多Webview主窗，使用仅测试feature的同UI控制窗口，另检查真实Harness嵌入/边界，发行版再人工观察。控制窗口截图不能描述为已经自动化操作了所有原版Harness页面。正式构建不带测试控制窗口/驱动/可用合成Broker入口。

证据入口（跨仓库链接均在private GitHub）：

- [完整M1报告](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/test-report-m1.md)
- [结构化证据](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/evidence/m1-results.json)
- [人工验收清单](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/manual-acceptance-m1.md)
- [截图](https://github.com/meiyaobuyao123-hash/trading-core/tree/main/docs/screenshots/m1)

## 11. 目前真正没有完成的事

### GUI全量写入审计：未完成，不能标通过

曾在整个Electron GUI外增加目录写入限制，导致Chromium自己的安全机制嵌套初始化报Operation not permitted。失败的是该额外验证方法；没有关闭客户端默认安全机制。现有路径/局部文件权限/元数据检查不能替代全量写入审计。

后续尝试苹果系统审计工具：非交互 `sudo` 返回需要密码；`eslogger` 返回 `ES_NEW_CLIENT_RESULT_ERR_NOT_PRIVILEGED`（需superuser）。**确定的是没有可用的管理员审计通道；是否已经具备完全磁盘访问权限并未成功验证。** 该工具还要求相应系统隐私授权，后续需要用户在本机确认；不得索取密码或代开宽泛权限。没有提交完整的新审计器或新的审计通过报告。

下一位执行者应选不干扰应用内置安全机制的方法，只记录指定测试App及相关进程的文件操作元信息，不读文件内容、环境变量或真实Key；完整覆盖与权限未解决前继续标未完成。

### 正式签名/公证：未实施

此前用户明确第一版本机使用、不做苹果签名公证，所以保留未签名/未公证。后来用户询问原因，但尚未实施新的正式签名流程。不要说已经签名，也不要把未签名当成审计未完成的原因；这是两件事。后续是否纳入范围和开发者身份由用户决定，不读取私钥或账号凭据。

### 真实验收和M2

助手没有收到可验证的完整真实账户/真实模型验收记录；不能推断用户未做过任何手工尝试。请用户按清单反馈，不要求发Key或未脱敏日志。当前模型ID、地区访问、实盘权限组合仍需实际核对。

未实现：新批准的币安 Agent 交易 Key/自动 Skill 通路、手动下单、提案工具、执行器、硬风控引擎、回测、共享行情/执行库、跨 App 实盘协调、HL API 钱包。自动路径见业务第 11/技术第 13 节；历史 M2 提案章节只作可选模式，不能直接当成可调用代码或当前强制确认规则。

## 12. 接手后的阅读和测试顺序

1. 总仓库 `AGENTS.md`、本说明、`docs/roadmap.md`，再读目标子仓库AGENTS和README。
2. trading-core 的 ADR 0006、`docs/business-spec.md` 第 11 节、`tech-spec.md` 第 13 节及接口审查附表；再读原 M1 全文、`research.md`、其他决定和 `packages/ui/DESIGN.md`。
3. `docs/test-report-m1.md` 和人工清单，区分已执行、合成、未执行、阻塞和不适用。
4. 核对Git/锁文件/本机进程；不要相信旧PID、旧端口或旧运行状态一直有效。不要直接查看凭据文件或现有Keychain。
5. 从明确的小任务开始，原 M1 通路保持只读；新自动交易用独立通路实施。真正实施共享代码后才升级产品完整 SHA 并回归，本次文档提交不升级；整体方向同步总仓库。

常用无Key测试（在相应仓库运行）：

```sh
# trading-core；先确认依赖已准备
pnpm run typecheck
pnpm run test:coverage
pnpm run build
pnpm run test:contracts
pnpm run test:security

# claude-client：离线与隔离初始化，先读脚本的数据写入范围
npm run typecheck
npm test
npm run test:initialize
```

原生/系统profile/GUI测试可能需要正常macOS执行权限；受限执行环境的sandbox_apply失败不能直接判产品失败。也不能把所有失败都归咎权限，要记录原始原因后过滤。

图形测试串行，避免抢焦点。Claude `npm run test:package` 输出独立 `.build/m1-forge/`，core中的 `M1_TEST_OUT=.build/m1-forge node scripts/ui-electron.mjs` 用其验收；先准备合成helper。DeepSeek使用 `m1-test` feature及tauri.test.conf.json；正式构建不能带它们。测试脚本有本机路径/产品构建前提，不能在任意cwd盲跑。

`keychain-roundtrip.mjs`、`isolation.mjs`会创建并删除专用合成项，不允许改成读取用户已有项。`security.mjs`做有限模式/AST扫描，不等于全部泄漏、全部执行或全GUI行为证明。

## 13. Claude给Codex的任务格式

每次写清：目标、修改哪个仓库/文件范围、保持什么行为、禁止什么、具体验收、交付和提交要求。不要只说“把所有问题修好”。

建议先列出当前实现与新方案的差距，再按文件范围拆分任务。币安自动交易政策已经批准，无需重新询问是否允许实盘/逐笔确认；本轮仅文档，后续开发要有明确任务范围，不能借交接直接用真实 Key 下单。完整 GUI 审计、用户反馈和签名仍分别跟进。

Codex每次回报应包含：改了什么及原因、运行过哪些测试及准确结果、没测什么、风险/阻塞、受影响仓库的提交和推送状态。每完成任务更新本仓库roadmap，重要决定写ADR，提交并推送；整体方向变化同步总仓库。

本说明不是源码的替代，也不是完整安全认证。若Claude当前只能聊天、没有本机/私有仓库权限，请让用户附上本说明、方案和测试报告；不要假装已读取源码或已执行验证。

## 14. 最新实施交接：Agent 交易 Key

政策：2026-11-23用户批准两个运行时Agent持专用币安交易Key全自动下单，无需逐笔确认，仍禁提现。**同日审核修订为当前实施依据**：testnet/demo可保存/启用、临时权限错误只限新增风险、第一版受控CLI限额和A/B/C分期。四仓AGENTS同名章节一致；实盘政策批准不代表A阶段开放prod。

先读trading-core [ADR0006](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/decisions/0006-approved-agent-live-trading.md)、[业务第11节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/business-spec.md)、[技术第13节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/tech-spec.md)。所有新实现/验收尚未执行：

- 原生安全输入→独立`<bundle>.agent-trading`，局部env三变量。prod首次保存/启用必须SAPI明确无提现、所需权限通过；testnet/demo固定非实盘host、只读鉴权与“测试网无法校验权限（无真实资金）”提示，权限为unknown而非伪造false，不向prod发送测试Key。环境不可原地切换。
- 一级复核429/超时/断网/证据过期：显示“权限暂时无法确认，已暂停开新仓”，保留Agent/env，CLI禁开/加仓和增风险修改，允许纯撤单/已证明减仓。证据恢复不重放旧单、不清次数。已有开仓挂单可能继续成交；网络/交易所限流仍可能阻止撤单/减仓，不显示假成功。
- 二级仅可信提现true/Key失效/认证失败自动触发完整停用；用户主动停用/退出同样回收全后代/PTY、无Key重启，用户修复并明确启用才恢复。模糊HTTP/WAF不是Key失效证据，不自动撤远端订单或平仓；提示用户去交易所核对/撤销Key。
- 建议默认值待用户确认：单笔新增风险100 USDT、U本位3倍、每日新增风险20次（UTC日，单产品/账户/环境，spot/usds合计）；设置可改、受控CLI超限拒绝、计数持久化。可证明减仓/纯撤单免开仓限额，仍审计，口径同样待确认。持Key自编请求可绕过，不能宣称硬风控或完整审计。
- Claude仍由局部Agent.run env注入、显式打包本地插件限定Skill，保留settingSources=[]/配置隔离/记忆关闭；PreToolUse/canUseTool须匹配两级状态，不能把临时降级实现成所有CLI都拒绝。DeepSeek需产品Cordis provider恢复官方清理后的spec.env，资源patch挂载固定Skill，保留文件白名单，不改Harness包源码/旧`.dsh`/HOME。
- 上游审查基线不变：Skill SHA `7d1b1f78d525f9e653b96819f91a549302fda1da`，CLI SHA `f7c7e4ee5e36f27e7712cfa28c91b1bc2597ae87`；历史核对143条REST、拟保留66条。原版仍有提现/划转/任意签名request/profile文件/在线安装，须受限派生。此次没有重新运行Skill/CLI，不能把旧源码审查当新策略运行验证。

实施顺序：**A=core+Claude仅testnet/demo，先完成注入→Skill→模拟订单/撤单/减仓→审计→停用端到端；B=Claude开放prod并专项验收SAPI/两级/限额；C=DeepSeek，前置A/B门槛及DeepSeek沙箱收紧任务完成。** C开工核对产品ADR0005/提交/验收，新增资源/环境适配/PTY仍须回归。当前文档记录沙箱收紧已提交，不等同C通过。

开发助手不读/填/打印真实Key，不运行Skill/CLI/私有请求或交易，不删数据。本轮只提交文档、不改代码/产品共享SHA。实际测试Key和订单由用户自行做，助手只验证合成数据；旧M1通过记录不能替代新功能。只读连接、只读Broker和第15节数据源Key隔离都不改变。

## 15. 最新方案交接：只读数据源 Tool

本节为另一项**只出方案、待用户确认**的任务，不是第14节自动交易的实现，也不撤销其批准。共享仓库[业务第12节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/business-spec.md#12-只读数据源工具层2026-11-23待用户确认后开发)、[技术第14节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/tech-spec.md#14-只读数据源工具层2026-11-23-设计未实施)、[ADR0007](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/decisions/0007-readonly-data-tools.md)为入口。

- `packages/core/src/data/` 拟做普通TypeScript provider/认证/限流/短缓存/错误/归一化，产品只写薄适配器。15个设计工具：GMGN概览/安全/热门/聪明钱/KOL共5个，HT当前分群/历史分群/单币仓位/钱包画像共4个首启，AiCoin费率/OI/强平/多空比/大单/信号共6个仅预留不注册。每项有官方GET路径、输入/输出和模型字节上限。
- 数据Key经原生安全输入保存每产品 `<bundle>.data-providers`，仅受信Broker查询时取用，不进Agent、MCP进程、宿主/renderer、环境/日志/文件。Agent只拿固定 `data.query` 工具，无getKey/rawRequest/管理能力；GMGN不收任何私钥。**币安`.agent-trading`环境变量例外不能套给数据源。** AiCoin的add/del提醒虽GET仍是写操作，始终不实现；GMGN交易/条件单/发币也不实现。
- 用户说两App共用Key；HT先称Basic，后说“好像就是surge”，暂按官方Surge100请求/分钟/150,000 API tokens/月设计，不是后台权益核验。GMGN100U仅用户描述的个人资格，不证明tier/月额度；AiCoin未开通且预算0。仍需实际非秘密套餐/账期信息，不要求用户发送Key。
- 拟40/40/20预算：Surge每App40请求/分钟和60,000 API tokens/月，余量预留；GMGN按权重/秒和burst（非固定请求/分钟）控制，收到429读Reset、两端全部停止，不自动重试。GMGN月上限未知，30,000次是待批准的本地预算建议。跨App拟用TMPDIR内无密钥SQLite协调短期桶/冷却，每产品自己的trading目录保留月计数；协调失败/额度未知暂停，不偷重置或借额。这个设计尚待用户确认，不是新常驻采集服务。
- Claude已核对SDK0.3.329进程内 `createSdkMcpServer`+`tool`，主进程handler调用Broker，精确九工具权限，不放宽普通Bash/settingSources/skills设置。DeepSeek已读已打包 `dsh-tools`/`dsh-mcp-client` **0.2.2-rc.1**公开类型及示例：官方支持Cordis注册和MCP，首选产品Cordis插件+匿名查询管道，官方profile资源patch挂载，不改包源码/旧`.dsh`/HOME。备选stdio MCP需新增relay进程和回归；集成均未实测。
- 将来采集层复用同一服务/预算，本次只有consumer/批次/游标接口预留，无采集任务。测试仅合成，或用户本机录制时在内存先删除地址/金额/认证等再生成synthetic结构样本；禁止先落原文再清洗，助手不读原始数据。预算并发、429、截断、schema、秘密隔离和两端集成的测试门槛已写，但本轮未执行功能验收。

本轮只提交trading-core和整体文档，两个产品仓库、共享依赖SHA和构建产物不动。下一步应先取得用户对工具范围、预算/协调方式和GMGN本地月预算的确认，再按文件映射实施；不要把这一轮文档提交或旧M1测试当成新工具已完成。
