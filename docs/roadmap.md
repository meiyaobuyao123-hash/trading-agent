# 整体路线图

## MoneyAgent 0.10.0 · 交 Claude 审查

桌面及网页使用锁定的 Harness 0.4.0-rc.1。升级和退回路径、工具请求、界面差异、运行时连接及未通过项见 [交付报告](reports/step-0.10.0.md)、[逐条规则](reports/规则对照_0.10.0.md)、[历史回放](reports/历史回放_0.10.0.md)、[双尺寸对比](reports/ui-0.10.0/README.md)。0.9.0 不再单独安装，0.10.0 只打包。暂不运行分批模型测试，不合并主线。

## 2026-12-27 · 交 Claude 审查

[0.4.1 至 0.9.0 六段汇总](reports/总结_0.9.0_20261227.md)。仅安装 0.4.1，0.9.0 仅打包。工具和两个入口已核对，悬停例外、逐条缺口、真实对话与七天观察分开记录。等待用户完成 0.4.1 的指定测试及后续单独授权。

## 0.9.0 · 账户概况分项授权与撤回

工具数 39。仅打包，未安装。测试边界和遗留问题见 [0.9.0 报告](reports/step-0.9.0.md)。

## 0.8.0 · 本地模拟盘、策略与判断记录

工具数 38。仅打包，未安装。测试边界和遗留问题见 [0.8.0 报告](reports/step-0.8.0.md)。

## 0.7.0 · 港美股、基金、链上数据只读入口

工具数 35。仅打包，未安装。测试边界和遗留问题见 [0.7.0 报告](reports/step-0.7.0.md)。

## 0.6.0 · 盯盘、通知和事件

工具数 27。仅打包，未安装。测试边界和遗留问题见 [0.6.0 报告](reports/step-0.6.0.md)。

## 0.5.0 · 双入口草稿与确认

工具数 27。仅打包，未安装。测试边界和遗留问题见 [0.5.0 报告](reports/step-0.5.0.md)。

## MoneyAgent 0.4.1 → 0.9.0

以工具说明与规划能力指令 V2.0 为准。0.4.1 已验证双入口 15 个工具、原始框架提示、隔离回归、旧会话续聊。后续各段只构建，不安装。实测对话等待用户发出明确口令。详见 [阶段报告](reports/step-0.4.1.md)。

## MoneyAgent 0.4.0 · 同花顺接入

[方案](specs/同花顺行情接入与收尾_方案和开发指令_V1.1_20261226.md) · [验收报告](reports/step-0.4.0-ths.md) · [缺陷](reports/bug-list.md)

[12 月 27 日审查指令](specs/0.4.0审查与安装_V1.0_20261227.md) 已登记。共享层 `444850515035aca2b365e54a3be3243808c11254`、客户端 `0b7da6302e20af3f9e72ff2ac4a20b2fc2620529` 已推至 `codex/ths`。选股缺名、长消息、七种状态色及行情时差已修复。合成导入与两端功能回归通过。两项原生悬停无效，不计通过或失败。Chromium 悬停和刷新计时三轮未通过，币安部分公开接口拒绝访问。未生成 DMG，未替换 0.3.1，未迁移真实凭据，未开始自检、MA-1227 或合并。

0.3.1 已审查并通过 2026-12-26 全轮回归。三个仓库 main 和 v0.3.1 均已核对，trading-core 为 5ca7c43，DeepSeek 为 c2fe3d9，总仓库为 ddbf546。0.4.0 在 codex/ths 开发，发布以同花顺 V1.1 和 12 月 27 日补充指令为准。

## MoneyAgent 0.3.1 · 第 1A 步审查修正

[审查原文](specs/0.3.0审查与安装_V1.0_20261225.md) · [测试及一次性安装记录](reports/step-0.3.1.md)

行情工具采用本机时间偏移和百分数，币安概览并发上限为四，已有连接遇到六种模糊认证错误时保留并可恢复。交易会话只继承七个指定工具，宿主外链兼容域名解析出的代理虚拟地址。两端仍共用同一套界面和服务。旧网页部署、Claude、实盘与第 1B 步均不在本轮范围内。

已完成 0.2.3 的完整备份和 0.3.1 一次性安装，启动观察 60 秒通过，会话文件数量不变，保留新版运行。旧版在废纸篓中。

## MoneyAgent 0.3.0 · 第 1A 步交 Claude 审查

- [本轮指令与优先级](specs/README.md)覆盖下方早期安排。[双入口与总回归报告](reports/step-1a-final.md) · [测试清单](specs/测试清单_V1.0_20261225.md) · [缺陷和复现](reports/bug-list.md) · [架构决定](decisions/0010-moneyagent-local-browser-and-market.md)
- 已完成任务 2 的本机网页入口。与 Mac 客户端复用服务、界面、会话和宿主计时。网页不能录入凭据。修正账户临时错误、非英文币名、缺规格仓位、USDT0 换算、挂单语言及规格缓存。
- 已完成任务 3 的公开行情基础能力和提前实施的币安现货、USDT 永续。替身模型看到原有三个工具和四个行情工具，默认使用 Hyperliquid 主市场永续。新一轮三个币安合约探测均返回 200，前次 451 和未请求项保留原记录。
- 0.3.0 只构建 Mac 应用与安装包，未更换已安装版本。正式数据、真实模型与 Safari 由用户后续验收。待处理项包括不能核验归属的旧测试失败目录。旧 3080 和 Claude 客户端保持原样。未开发交易、证券和基金。
- 后续等待 Claude 审查，未开始任务 4。Hyperliquid 现货、策略草稿、确认卡与记录仍在后续阶段。

### 对外发布前必须处理

按项目要求，在向他人提供币安行情前先取得企业数据许可，核对可展示和分发范围。当前仅供本机个人研究。

## 此前里程碑 · 0.2.3

[界面 1.7](reports/step-1.7-ui.md) 和 [品牌 1.8](reports/step-1.8-brand.md) 已通过审查。0.2.3 的一次性安装、备份与退出在本次指令前完成。前次 1.6 与任务 2 的初次失败分别见[升级记录](reports/step-1a.md)和[计时失败记录](reports/step-2.md)。

## DeepSeek 历史分期（规格 V1.1，计划 V1.2，升级与界面补充各 V1.0）

按[界面改造指令](specs/界面改造_方案和开发指令_V1.0_20261225.md)调整第 1A 步。任务 1.5 验收通过后执行 1.6 公开连通测试，再做 1.7 现有页面浅色改造并交付报告与截图。Claude 审查通过后才进入任务 2、3、4。设计稿中的策略、确认卡与记录等未来功能暂不实现。

[规格与计划原文](specs/README.md)优先于下方旧分期。两个入口使用同一服务。实测证据随各步报告补充。

| 步骤 | 状态 | 提交 | 报告 |
| --- | --- | --- | --- |
| 1A 同一服务、两个入口和永续行情 | 任务 1.5 通过。修正分组停用规则，11 个观察包均未加载，跨版本合成回归完成。1.6 重测现货成功，永续接口 451。1.7 已修正标题栏和主按钮对比度，六处收尾及隔离验收通过。更新 22 组并排图与键盘、草稿证据。 | 升级方案 `540cea6`、界面归档 `bdadebf`、DeepSeek `7af6382`、共享层 `087a96d` | [任务 1.5 与 1.6](reports/step-1a.md) · [界面验收及并排图](reports/step-1.7-ui.md) |
| 1A 任务 1.8 改名 | 0.2.3 已安装并正常退出。会话内容、设置和账户仍待用户核对。 | DeepSeek `4c3af76`、共享层 `087a96d` | [界面、品牌与升级验收](reports/step-1.8-brand.md) |
| 1A 任务 2、3 与提前接入的币安公开行情 | 0.3.0 只打包，待审查 | DeepSeek `265e11d`、共享层 `59e6b37` | [最终报告](reports/step-1a-final.md) |
| 1B Hyperliquid 现货、草稿和确认卡 | 待 1A 审查 | — | — |
| 2A 盯盘、通知和面板 | 待 1B | — | — |
| 2B A 股与链上数据 | 待 2A | — | — |
| 3 模拟盘与策略引擎 | 待 2A | — | — |
| 4A 账户和凭据 | 待 3 | — | — |
| 4B Hyperliquid 测试网 | 待 4A | — | — |
| 5 小额实盘 | 待 4B 和用户确认 | — | — |
| 6 OKX 和币安 | 待 5 | — | — |

## 历史进度

更新日期：2026-12-08。

## 两个 Mac 客户端运行故障（2026-12-08）

- Claude仍运行11月20日旧进程，未加载11月23日联网更新；正常退出重开后，新导航和新对话“搜索、读网页自动允许”提示可见。包内工具、15项离线测试、类型检查、无Key初始化已核对；保留会话，不重复填写Key，真实搜索由用户验收。
- DeepSeek新包启动时，官方可选依赖发现向上碰到已升级的根npm部署，现有读白名单正确拒绝。产品profile额外隐藏白名单外node_modules候选，不改Harness包或现有配置、不扩大读写/网络权限、不升级版本/SHA；生产页面、通用设置、新会话草稿、退出清理均已实测恢复，DMG重建校验通过。细节见[产品ADR0009](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/main/docs/decisions/0009-bundled-dependency-discovery.md)。
- Rust6通过/5默认忽略，新增合成依赖发现与PTY分别通过，双产品12项网络探针通过；M1专用构建首跑漏测试配置，按既有配置重测后1 spec/2测试通过，Harness嵌入、App/Harness/Broker退出与端口释放通过。trading-core不改。
- 后续更新先退出旧进程，再打开并验实际页面/工具，不能把唤起窗口或构建成功当成功运行。此次未读取凭据、删除数据、发送模型或交易所私有请求；真实模型/联网与完整GUI写入审计仍不声称通过。
- 对应产品提交：DeepSeek `d307c6d`（代码/测试/文档），Claude `068e36a`（重启核实与说明）；分别推送私有产品仓库，构建产物与应用数据不进Git。

## 本机 Web 跨session审查（2026-12-07，仅审查）

- 已完成rc.5生效配置与官方代码审查：共享登记/投影缓存/附件/上传索引/设置等确实持久化；全文SQLite未打开，没有在四个preset挂载历史检索工具。共享AGENTS/Skill、显式会话引用、fork及主动文件读取仍是跨会话信息路径，不据此声称绝对隔离。
- 活跃外部品牌插件源码未直接读取，仍有审查缺口；详细路径与模块归属见[产品审查报告](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/main/docs/audits/2026-12-07-session-persistence.md)。
- 用户明确取消步骤3/4：没有关闭/卸载插件、修改只读权限或执行A/B模型测试。审查时临时停止的Web已恢复正常运行；配置与审查前一致，无产品代码/依赖改动，不改Mac App/Claude/trading-core。

## 本机 Web 升级确认与执行（2026-12-07）

- 用户在版本核实后明确选择A：仅deepseek-agent根npm部署从0.2.2-rc.1升级到精确0.2.2-rc.5，Node24.12.0保留；Mac App仍rc.1，Claude/trading-core及共享SHA不变。rc.5仍为预发布，不称为正式稳定版。
- 升级前完整备份.dsh、项目workspace、.runtime/agents及部署清单/锁文件/脚本至产品`.runtime/backups/dsh-2026-12-07-041308/`，不跟随外部链接、不读取凭据值。npm安装、CLI版本、原启动脚本、HTTP健康与仅本机3080监听通过，保持服务运行。
- 原8个会话文件及凭据文件元数据保留；49个原有非依赖数据文件中48个元数据不变，官方启动会重写cordis.yml生成空根，原副本保留。不把metadata核对当模型Key有效性或真实会话验收。
- Computer Use官方组件已安装，未启用。已认证插件页GUI验证未完成：浏览器file入口被策略拒绝，普通HTTP入口需认证，没有绕过；用户需自行打开本机完整认证链接检查“插件→更多→实验性”，PTC、辅助功能/录屏与应用授权按官方说明完成。本次未发送模型/私有请求或代授权限。
- 详细范围、备份、生成配置变化、未测项和回退边界见[产品ADR0008](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/main/docs/decisions/0008-local-web-harness-rc5-upgrade.md)。此前的同日调研段落保留历史；alpha升级和Mac客户端更新仍未批准实施。

## DeepSeek升级与Computer Use核实（2026-12-07，仅调研）

- 用户询问是否应为电脑操作能力升级。两个本地Harness依赖清单及桌面实际安装均为`@deepseek-ai/dsh@0.2.2-rc.1`，内置Node24.12.0；所检查的两处`node_modules/@deepseek-ai`没有cua/computer-use组件。未读用户profile、凭据、日志或应用数据，因此不推断用户全部自定义插件状态。
- [rc.1官方Computer Use说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.2-rc.1/packages/experimental/cua-bundle/README.md)已列出macOS实验性、默认关闭、按需安装的官方组件，主要用于PTC会话；“上游已支持”不代表我们的App已打包、启用或验收。
- 只读官方npm元数据核实：latest/next均为0.2.2-rc.5（2026-11-18发布，Node>=24.9.0）；alpha为0.2.3-alpha.4（2026-12-05发布，Node ^24.22.3 || >=26.13.1）。两者仍是预发布，不能把latest称为稳定正式版。[rc.5发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.2-rc.5)、[alpha.4发布记录](https://github.com/deepseek-ai/deepseek-harness/releases/tag/dsh-v0.2.3-alpha.4)。此次没有安装依赖或更新锁文件。
- 新版[官方组件说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.3-alpha.4/packages/experimental/cua-bundle/README.md)覆盖Standard等非PTC会话的cua_run_code及随包原生helper。用户仍须手动授予辅助功能/录屏和应用访问授权；不能宣称升级即有电脑操作权限。
- 兼容阻塞：新版[原生helper说明](https://github.com/deepseek-ai/deepseek-harness/blob/dsh-v0.2.3-alpha.4/packages/experimental/cua-macos/native/README.md)写明嵌套App会复制到`~/Library/Application Support/DeepSeek Harness/Computer Use/<runtime-key>/`，并用`/tmp/dsh-cua-<uid>` Unix socket。与本产品当前仅应用数据子目录可写的边界存在冲突；未实测，不擅自扩大白名单、改HOME或改官方源码。Unix socket不等于被禁止的TCP回环，须分别核实。
- 建议而非已批准的实施决定：先评估默认发行线rc.5升级；Computer Use在独立测试数据/构建中单独接入，若需要最新非PTC等能力，再评估alpha.4并同步升级内置Node。保留现有可回退产物；覆盖启动/设置/工作区/PTY/M1嵌入/退出、文件与网络限制及helper生命周期回归。电脑操作会通过其他App间接访问数据，不能把文件沙箱或只读Broker描述为GUI操作的完整边界。
- 当前状态：只完成只读核实及本路线图记录；产品代码、运行版本、配置、依赖SHA和系统权限均未改，未启用Computer Use、未请求模型/私有接口、未读写Key。升级目标、helper数据范围和可控制应用范围留到具体实施任务确定。

## Agent联网与回环隔离（2026-11-23，已实现）

- Claude已开放WebSearch/WebFetch自动使用；双权限入口校验URL，界面保持textContent，提示词明确外部内容不可信。DeepSeek维持官方deepseek-official搜索/http抓取默认，不改Harness包。
- 两Agent新增系统级IPv4回环和全部IPv6出站拒绝；用户明确批准IPv6限制以封住映射回环。IPv4公网仍可用，IPv6-only网站不可用，非回环IPv4内网仍有残余风险。未改现有文件隔离、审批、宿主/Broker/网页安全机制。
- 最终验收：两profile共12项网络探针通过；Claude typecheck、15项离线测试、7项真实DOM断言和无Key initialize通过；DeepSeek cargo 6通过/4默认忽略，另跑profile导出和PTY均通过，原M1串行回归1 spec/2测试通过，HTTP就绪/原版设置/新会话草稿/退出进程与端口回收通过。网络探针不是带Key的真实模型工具验收。
- 默认Harness workspace-write普通Bash不逐条审批；ask用于升级申请，不能以为所有命令都有人工确认。最初localhost规则漏映射地址、泛型ip/ip6组合漏IPv4，均已修正并重测；SBPL任意数字IP/CIDR写法在本机被拒。
- 真实搜索、读网页和模型会话留用户自行验收；未连接3080/既有本机服务、不读填Key、不请求模型或交易所私有接口、不删用户数据。完整GUI写入审计仍未完成。trading-core及运行依赖SHA不变。
- 细节、命令、费用/注入/未来交易Key叠加风险见[ADR0009](decisions/0009-agent-web-loopback-isolation.md)与两产品ADR。研究/交易Agent是否分离待用户决定。

## 当前状态与交接

### Agent交易Key审核修订：A/B/C均未实施

跨产品修订记录见[ADR0008](decisions/0008-agent-trading-phased-review.md)，具体契约以共享ADR0006/业务11/技术13为准。

- 同日审核修订已同步四仓AGENTS、trading-core ADR0006/业务第11节/技术第13节：testnet/demo允许独立保存/注入，显著提示“测试网无法校验权限（无真实资金）”；prod首次保存/启用仍须新鲜apiRestrictions无提现与所需权限证据，环境不可直接切换。
- 两级复核：临时429/超时/断网/过期仅限制新增风险，Agent不停止，允许纯撤单/可证明减仓；有效证据恢复后接受新请求，不补发旧单。明确提现true/Key失效/认证失败才自动完整停用、回收全后代并无Key重启，用户修复并明确启用才恢复。两级均不自动改变远端挂单/持仓。
- 第一版受控CLI建议默认**100 USDT单笔新增风险名义额、3倍U本位杠杆、20次/UTC日新增风险下单**，数值及减风险豁免待用户确认；设置可改、CLI超限实际拒绝、计数重启不清零。持Key自编请求仍可绕过，不是全局硬风控或跨App统一限额。
- **A：core+Claude，仅testnet/demo。** 实现环境例外、注入/Skill/受控CLI、限额、两级复核、审计/停用；完成合成测试与用户自行的非实盘端到端清单，A不开放prod、不改DeepSeek实现。
- **B：Claude开放实盘。** 前置A验收，补齐prod保存/注入/出口与SAPI严格校验、IP警告、两级恢复/限额/生命周期验收；真实资金仅用户自行验收，不用A通过代替实盘通过。
- **C：DeepSeek。** 前置A/B门槛以及DeepSeek沙箱收紧任务完成、核对ADR0005与对应提交/验收；现有白名单已有历史记录，但新增Skill/CLI资源、环境转发、PTY/退出和原M1仍须重新回归，不扩整个HOME、不改Harness包源码。
- 本轮阶段状态均为**未实施**：只改文档，不升级产品共享SHA，不读填Key，不运行Skill/受控CLI、模型或私有接口，不下单/删除数据。既有M1只读连接/Broker和数据源Key边界不变。历史默认测试/逐笔确认不覆盖上述新自动交易路径，以下历史测试不算本功能验收。

以下为其他方案与已完成历史；本次修订取代旧版测试无SAPI拒绝和临时复核失败即停止Agent的设计。

- 2026-11-23 只读数据源层**方案完成，待用户确认后实施**：trading-core业务第12节/技术第14节和ADR0007列出15个精选Tool，GMGN5与HyperTracker4首启、AiCoin6仅预留；本仓库[ADR0007](decisions/0007-readonly-data-provider-tools.md)记录跨产品方向。Key仍仅各产品Keychain/Broker；与已批准的币安Agent交易Key路径分开。Claude拟用进程内MCP，DeepSeek依据已打包0.2.2-rc.1官方工具API拟用产品Cordis插件，不改Harness包源码。
- 用户说明两个App共用Key、HT“好像Surge”、GMGN个人100U资格、AiCoin未开通；Surge暂按100请求/分钟、150,000 API tokens/月规划，不声称核实后台。40/40/20分配、无密钥临时目录冷却协调器和GMGN本地月预算建议均待确认。逐家官方路径/限流/错误与用户录制自动去敏规范已记录；本轮没有产品实现、Key访问、认证请求、模型/交易调用或固定依赖SHA变更。交接见[第15节](handoff-for-claude.md#15-最新方案交接只读数据源-tool)。
- 2026-11-23 用户已明确批准两个产品运行时 Agent 持币安实盘可交易 Key 全自动下单（含官方 CEX Skill），不强制默认测试网/逐笔人工确认；仍禁提现。四仓 AGENTS 已同步，trading-core 新 ADR 0006 和业务/技术章节记录独立交易 Key、具体文件映射、Skill/CLI 固定源码审计及剩余风险；本仓库交接说明同步。原只读连接/Broker 边界不变。**本轮仅文档，未开发/运行交易、读取真实凭据、删除用户数据或升级产品依赖 SHA。**
- 官方原版 Skill/CLI 存在提现/划转/通用签名 request/profile 文件写 Key 的分支，计划只保留受审现货/U 本位子集；Harness 子命令会清理 KEY/SECRET，需要产品 Cordis 适配。App 内硬限额、完整审计与远端瞬时撤权无法对直持 Key 架构保证；新方案已明确，不用历史 M1 测试冒充自动交易通过。以下旧“默认模拟/逐笔确认/M2仅提案”仅是历史模式，不覆盖新批准路径。
- 2026-11-23 跨产品安全收紧：DeepSeek 桌面 Harness 子进程改用逐项文件白名单（保留 trading/、钥匙串服务、task port、Apple Events 拒绝；动态 bundle 路径）；Claude 验证脚本 reset 默认拒绝，必须显式确认正式数据删除，并提示先在 App 内断开钥匙串连接。两项分别在产品仓库提交；trading-core 与固定运行 SHA 不变。Rust、合成金丝雀/PTY、M1 串行回归及无确认 reset 拒绝验证通过；真实模型、持久会话、确认删除和完整 GUI 写入审计未测，不能标为完成。DeepSeek 白名单详细用途与失败尝试见其 ADR 0005。
- M1只读共享层与两个Mac客户端已实现并构建，历史记录为33项core测试、98.77%行覆盖率和21项公开契约通过；真实Key/模型和完整GUI写入审计不能标为已完成。
- 本轮整理[Claude交接说明](handoff-for-claude.md)，覆盖四仓、架构/代码入口、版本与Git依赖、数据/凭据边界、构建/测试、历史修复、待验收及协作格式。未改产品代码，未重跑完整验收。
- GUI审计后续探测确认：sudo缺少非交互授权，eslogger以普通用户运行报需要superuser；完全磁盘访问是否满足尚未验证。不接收管理员密码、不关闭客户端安全机制。
- 未实施正式签名/公证，历史本机版要求不做；是否改变范围由用户决定。M2仍只有方案。

以下为分阶段历史记录，旧的“待确认/暂停/仅方案”不代表当前状态；接手以本节、交接说明和共享仓库测试报告为准。

## 已完成

- DeepSeek Harness 部署、目录整理及独立 Tauri Mac 客户端基础设施。
- 将 DeepSeek 目录完整备份，清单含隐藏项、不展开 node_modules，共 47171 条；核验无差异。
- 用 git subtree split 保留 DeepSeek 两次原有提交历史，建立私有 trading-agent-deepseek；本地文件位置不变，原代码/功能配置不变，只增加文档和独立忽略规则。
- DeepSeek 本轮 start/status/stop、端口释放及桌面构建路径核验通过；没有缺失外部依赖警告，仅由既有 Harness 进程读取获准的外部依赖。
- 最终 DeepSeek 清单有两项运行时日志/临时目录被程序自动轮换，备份保留旧条目；没有手工删除或恢复，产品源码与功能配置未变，详见该产品 README。
- 新建私有 trading-agent-claude，先写中文方案，再实现 Electron/TypeScript 基础代码；类型、五项离线测试、App/DMG 构建通过。
- 整体仓库改为纯方案文档，忽略两个产品目录，删除旧 Claude 占位；DeepSeek 专属架构、路线图和决定已迁移到其独立仓库。

## Claude 客户端本轮修复与验收

- 原生 claude 已按相对目录从 ASAR 解包，实际文件 0755；无网络/无 Key 的 --version 检查通过。
- 按用户决定保留 Electron 单实例，允许本应用数据、bundle id 标准条目及系统用户临时目录；其他用户目录、仓库与其他 App 目录禁止写入。
- 全新安装、无 Node/claude 的 PATH、真实界面、无 Key 引导、新建对话、模型跨重启保留、单实例与正常关窗退出通过；八项离线回归通过。
- ~/.claude 目录元数据不变；文件句柄和源码核对未见越界，不把此检查描述为内核全量文件跟踪。未填写/读取模型密钥、未调用模型。
- 已完成验收后的最终 App/DMG 重新构建及映像校验、无调试端口启动/正常退出复核和产品文档同步；本次不修改 DeepSeek 产品。

## 下一步

现有模型Key、真实会话、工具审批和停止仍由使用者自行验收。DeepSeek外部依赖、瘦身和签名在产品路线图跟进。新一轮先完成trading-core方案并停在检查点1；用户确认后才开发只读连接与资产，不实现交易执行。

## 待定

交易风格与频率、未来执行/风控/回测接口和跨App实盘协调。共享仓库已定为trading-core，拟采用TypeScript核心与React界面；首批交易所为币安/OKX/Hyperliquid，具体账户范围待确认。Claude已选择TypeScript SDK。默认测试环境，真实交易须人工确认。


## Claude 0.1.1 故障修复（2026-11-20）

修复 CLI 默认临时目录被文件限制拒绝导致的初始化 code 1；使用官方 CLAUDE_CODE_TMPDIR 保持写入应用数据目录，增加先脱敏的 stderr/SDK 错误和 Key 读取布尔日志，固定当前 5.5 模型 ID。无 Key、无提示词、网络与钥匙串服务被禁止的 initialize 和明确错误界面通过；真实 Key 实测仍由使用者进行，没有放宽目录边界或修改 DeepSeek。

## 共享只读功能方案（2026-11-20）

- 已完成：三仓干净基线与GitHub权限检查；建立private trading-core；业务方案、技术方案、UI设计、调研与三篇决定；本仓库同步入口、架构和Mac/手动凭据范围。
- 当前：检查点1已确认，进入开发。两产品代码/文档/依赖不动；尚未接入交易所、构建新版本或执行M1功能测试。
- 需确认：HL主地址观察替代本期私钥输入；币安测试网权限证明缺口；Tauri原生多Webview的unstable风险；首版账户范围/CEX只读/报价桶与独立连接。
- 验证门槛：core行覆盖率≥80%，两端UI/公开契约/安全/回归、发行App和DMG、用户自行测试网及模型验收。未执行项不记通过。
- 未来M2：仅写提案→用户确认→外部硬风控→幂等执行的方案，本次不开发。

## M1确认与启动（2026-11-20）

HL仅主地址只读观察；币安测试允许保存并显著提示权限未知，实盘严格SAPI；环境不能原地切换。支持币安现货/U本位、OKX交易账户、HL永续，同所公开行情计算USDT估算且缺价排除。Tauri多Webview锁版本，独立窗口备用。官方U本位权重已核实，先提交方案修订后开发，两端既有会话回归与严格测试不可省略。

## M1开发暂停（2026-11-20）

确认方案已提交trading-core 464a67a、整体方案0c57d79。共享core/UI/Broker与原生输入面板已有未验收草稿，类型/共享编译通过；币安现货测试和U本位demo公开时间接口复核仍HTTP451，明确限制当前访问地区。OKX公开时间复核200，HL测试meta200。

按用户遇计划外先停要求暂停后续开发/产品接入；两产品未改，没有新App/DMG，覆盖率与完整自动化未验收。需先恢复官方测试环境可访问，或用户另行批准离线继续与保留阻塞，不把mock当公开契约通过。草稿在共享仓库codex/m1-readonly-implementation分支，main保留确认后的方案。

## 恢复实施

用户处理访问后，公开接口初检全部恢复HTTP200。继续M1共享层与两个Mac客户端接入，不读取真实凭据或发送模型请求。

## M1实现与验收（2026-11-20）

- 访问限制已恢复，21项公开测试契约全部通过。
- trading-core普通只读核心、React导航/向导/资产/外观、原生凭据面板和匿名管道Broker已接入两产品；固定Git提交，不依赖相邻目录。
- 33项core测试、98.77%行覆盖率、两产品合成钥匙串往返及Agent系统拒绝读取通过；DeepSeek完整共享页面与真实Harness嵌入回归通过，旧部署start/status/stop通过且3080释放。
- 完整验收结论、构建大小、截图及需用户操作的真实Key/模型项以共享仓库test-report-m1.md为准，不用mock替代人工验收。
- M2仅方案，交易市场/频率、共享回测与执行接口继续待定；签名公证和App瘦身未纳入本次。
