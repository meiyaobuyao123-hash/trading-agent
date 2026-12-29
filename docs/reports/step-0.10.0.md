# MoneyAgent 0.10.0 升级与完整测试

> 2026-12-29 复核。见[长测复核](0.10.0长测复核.md)。早期轮 8,639 次、最终版中断前 3,775 次对账一致。两轮单独计算，最终版连续时长未通过，已从零补跑。

**状态**　桌面与网页共用运行时已升级，安装包仅供审查。整体未全绿，禁止把本报告作为安装授权。

两条隔离回退路径与 39 工具矩阵通过。独立 Chromium 悬停断言失败，最终版长测运行中。按 V1.2 继续隔离的 0.11.0 工作树，未安装。

[安装包与版本](#安装包与版本) · [自动检查明细](#自动检查明细) · [24 小时模拟运行](#24-小时模拟运行) · [升级后断言的调整](#升级后断言的调整) · [新版配置与升级依据](#新版配置与升级依据) · [迁移与恢复](#迁移与恢复) · [请求、工具与网络](#请求工具与网络)

## 版本记录

三个仓库均在 `codex/agent`。没有合并 main。整体仓库的提交不能包含自身最终哈希，表中给出证据提交。最终审查版提交由交付消息和 Git 历史标识。

| 仓库 | 提交 |
|---|---|
| trading-core | `541ce4635e0d9818bfe2d37dd64a6286d8054d7a` |
| trading-agent-deepseek | `7238229ecfa595b5bc879906b59286f3d6253265` |
| trading-agent | 证据与归档 `0c54d894bb3ac3f014a36ba6157b221fde5a8107` |

## 安装包与版本

工作树在 `.wt/agent/`。以下产物路径相对交易客户端仓库。只在本机 dist 下保留，没有加入 Git。仅适用于 Apple 芯片，未做开发者签名和公证。

| 对象 | 大小或校验口径 | SHA-256 |
|---|---|---|
| desktop/dist/MoneyAgent_0.10.0_aarch64.dmg | 484,662,331 字节，462.21 MiB，hdiutil verify 通过 | `520815e26ee65e3b50f9471891b9847709aea3c1ec88bd75397a2abdcbbd14d0` |
| desktop/dist/0.10.0/MoneyAgent.app | du -sk 占用 976,548 KiB，约 953.66 MiB。文件及符号链接树与制作映像的暂存副本相同 | `294e47f87d1546c8523857c795ec14839b469c8404ef9e10886ff6b156be8cf4` |
| Contents/MacOS/deepseek-harness-desktop | 主程序 | `76ec2fbb0cf67b76c20f5c52416258b3c566052d670f438174e95baae7251604` |
| exchange-helper | 与 0.2.2-task15 逐字节相同 | `a0d022795cebad9fce16f2f0c5366e7f262c9655f53f1ddd7f6345265ac62978` |
| data-helper | 沿用原指纹 | `bc563da8106abe8940066362a89f89ec388773e1b6b2beea867ad91da063b1f0` |

目录指纹按相对 POSIX 路径的 UTF-8 字节排序，逐项拼接类型字母 F 或 L、路径字节、一个零字节、32 字节的内容摘要再取 SHA-256。符号链接取目标文本，不跟随。该摘要不含时间、权限、扩展属性和空目录。应用标识仍为 com.wenruiwei.tradingagent.deepseek。环境和归档依据见[升级指令](../specs/Harness0.4.0升级与完整测试_开发指令_V1.0_20261227.md)。

## 自动检查明细

按独立套件列结果。集成测试复用若干安全和 Rust 用例，避免把重复执行相加当作独立用例数。桌面命令在产品仓库 desktop，核心命令在共享仓库。测试只用合成连接、隔离目录及无凭据公开行情。

| 用例或命令 | 实测结果 |
|---|---|
| 核心 Vitest 覆盖率 | 23 个文件，378/378。行 96.57%，分支 86.73%，语句 92.44%，函数 93.30% |
| 界面单测、类型检查 | 界面 9/9。共享层和桌面项目 TypeScript 检查通过 |
| node --test scripts/test-web-units.mjs | 30/30 |
| node --test scripts/acceptance/check.mjs | 3/3。对话停点、独立重算拒绝重复、现货扣费及库存 |
| scripts/test-workflow.mjs | 39 工具清单下两种外壳 × 两尺寸操作和滚动通过 |
| scripts/test-shell.mjs | **失败 1/1**。鼠标命中按钮时 Chromium 的 hover 为 false，active 和 enabled 为 true。此前已达同一问题三次限制，保留失败与原断言。其余三向导、恢复、筛选、跳转、卸载分别通过。index.tsx 行 97.65%，分支 88.10%。这些结果不能替代悬停通过 |
| scripts/test-isolation.py 内的 cargo test | 普通 14/14，默认忽略的两组隔离环境 4/4 和 1/1，合计 19/19 |
| 隔离及桌面 UI | 沙箱金丝雀、合成 Broker 重启、端口释放、无发行调试特性、键盘、草稿、重开保持设置通过。WDIO 一套两例。54 条尺寸记录，四组按钮实测每组 33 帧，最低 5.78 比 1。草稿 A 与 B 差异 10,482 像素，B 与 C 为 0 |
| scripts/test-brand.py --brand | 客户端与网页名称、图标和品牌几何通过。只观察原版对话区品牌 |
| scripts/test-portal.py all busy | 双标签、刷新、会话检索命中与不命中、权限交接、断连、外链及端口冲突通过。两个入口请求指纹相同，替身计数为对话 8、标题 1、模型目录 1 |
| scripts/test-portal.py clock | 单入口及双入口各 10 次有效信号，每次 1 个 Broker 调用和 1 个账户请求，外壳加载 1 次。后台 240 秒实录 2 次，后台仅记录 |
| scripts/test-upgrade.py quit close | 两种退出方式、端口和后代清理、备份退回及合成钥匙串探针通过。三个探针退出码均为 0 |
| scripts/test-{deployment,strategy-upgrade,tools}.py | 4 个备份恢复测试、策略数据库兼容、39 × 3 工具通过，见下文 |
| scripts/test-{ths-import,ths-pipes,public-pipes,overview}.py | 合成迁移 13/13。四类新闻长响应、16 KiB 限制、10 次成功、4+16 排队和第 21 次拒绝、取消、超时、控制与数据管道隔离通过。账户摘要默认关闭、独立同意、最小披露和撤回通过 |
| scripts/check-packaged-runtime.py | 未加载清单 13/13，隔离反例捕获停用组外壳。新建两份合成凭据样本，损坏和文件权限 0644 均拒绝，退出 78，原字节不变。Rust 对 78 显示中文备份、恢复和 600 权限提示。没有用坏文件启动用户正式版或验收真实凭据 |
| scripts/test-network.mjs --deepseek-only | 7/7。合成本机 TCP、HTTP 字面回环及域名、IPv6、映射地址、curl 和公网 HTTPS。合成 OpenD 对照仅收到沙箱外的一次连接 |
| scripts/security.mjs 隔离双根 | 会话、运行日志、运行目录和连接夹具两根各一次反例均被拒，8/8。额外路径白名单反例 3/3。正式版运行中，未比较，按指令关闭隔离-10 |
| scripts/build.py --check-only 及 --negative-method | 两端六页、方法、动作、工具与共享代码检查通过。删除 refresh 的副本退出 1，明确报入口清单不一致 |
| scripts/check-2c.py | 15 个证券协议编号和名称完整匹配。扫描发行包 46,178 个常规文件、872,595,630 字节，没有命中禁用的委托、解锁、基金写入等标记。静态清单检查不能单独证明所有动态行为 |
| 合约及行情 | 公开契约 21/21。币安测试环境 6、OKX 三个区域 12、Hyperliquid 3。真实公开行情 Hyperliquid 永续、币安 U 本位永续和币安现货各跑概览、K 线、盘口、资金费率。12/12，现货费率以不适用为通过条件。18 次 HTTP 200，无需切换来源 |
| 公共样本回放、逐笔重算 | [18,000 条轨迹](历史回放_0.10.0.md)，九类各分现货和永续，各 1,000 次 × 500 根，含六种故障、648 次极值覆盖和 323 次网格休眠穿线。136,066 笔成交，9,028,357 次核验，差异 0。模拟深度与资金费不能作为真实逐笔撮合证据 |
| 两端视觉 | [逐图差异及 118 组并排图](ui-0.10.0/README.md)。两种内容尺寸 960×640、1440×820。WKWebView 62 张，Chromium 56 张，均未发现横向溢出。图 16 的实盘流程没有实现。图 23、24、26 网页端仅交接。图 03 列表、04 深度、14 模拟盘等仍与原稿有别。网页组件测试使用同一版共享界面及桥接替身，另有两个实际隔离入口的品牌与交互测试 |
| 真实三轮对话 | **按要求未跑，实际模型请求 0**。scripts/dialogues.mjs 一次只允许一轮，校验前序停点。每轮 190 段、221 条预设用户输入，521 只是估算。实际请求以驱动发送计数器差值为准，含继续和重试。每轮出结果后必须另获明确指令，不串跑 |

### 网页安全拒绝

全部 24 项实测，均与预期一致。另在沙箱内实际请求自建服务，直连 socket 与 web_fetch 均为 EPERM。

| 探针 | 实际 HTTP | 判定 |
|---|---|---|
| strategy-no-login | 401 | 通过 |
| strategy-privilege | 403 | 通过 |
| strategy-frame | 403 | 通过 |
| replay | 401 | 通过 |
| forged | 401 | 通过 |
| host | 403 | 通过 |
| static-host | 403 | 通过 |
| origin | 403 | 通过 |
| origin-missing | 403 | 通过 |
| origin-null | 403 | 通过 |
| no-token | 401 | 通过 |
| no-stream-token | 401 | 通过 |
| wrong-token | 401 | 通过 |
| cookie-only | 401 | 通过 |
| oversize | 413 | 通过 |
| validate | 403 | 通过 |
| save | 403 | 通过 |
| cancel | 403 | 通过 |
| appearance | 403 | 通过 |
| other | 403 | 通过 |
| constructor | 403 | 通过 |
| bad-action | 403 | 通过 |
| bad-id | 403 | 通过 |
| expired | 401 | 通过 |

## 业务规则和字段

- [178 条规则与富途 2C 对照](规则对照_0.10.0.md)。待授权 8 条，部分 65 条，通过 93 条，未测 12 条。不把模型追问、真实交易所保护单、真实 OpenD、系统崩溃转储及授权流程计作程序单测通过。
- 同花顺只据获准的 ths-check.json 自检摘要。龙虎榜的 board.limit_reason 在采样中缺失，另见 board.concept_list、board.org_net_value、board.hot_money_net_value。旧自检只看首行容易误报，旧归一化即使上游有原因也没返回。改成跨行取字段并映射 reason，补合成测试。旧样本不能证明全表都缺原因，未补真实请求。
- 基本面原样本有 20 项指标。metric 下四个精确同比名 net_profit_yoy_growth_ratio、operating_income_yoy_growth_ratio、operating_profit_yoy_growth_ratio、operating_cash_net_yoy_growth_ratio 在自检样本里没出现。现有证据不能排除其他名称或其他期间返回，不按 0 填充，也不声称供应商永不提供。
- 回放发现并修复现货补仓跨轮余币影响下一轮定价问题。其他首错、调查和边界见 [问题清单](bug-list.md)。

## 24 小时模拟运行

**运行中**。首轮使用修正前的编译文件，仍在运行，独立留存。最终代码单独计时，两轮不能相加。见[恢复核对](进度_0.10.0.md)。

### 最终版的独立长测

2026-12-28 03:15:35 EST 正式起算，PID 80870，执行会话 74294，目录 `trading-core/.build/soak-XImF4e/`，第一轮路径和 PID 不变。由共享提交 541ce46 打包的 `.build/soak-010-final.mjs` SHA-256 为 `779a93aece3b5322239d732ce291eed576508c4eed6b38e5cc934b5fe0cd0d1b`，与只读内存复编字节一致。预计 12 月 29 日约 03:16 EST 到时，恢复核对用 `node scripts/acceptance/report.mjs soak-XImF4e` 和独立 ledger。两套随机数据库独立，0.11.0 在另一工作树运行。

## 改动位置

| 仓库 | 位置 | 作用 |
|---|---|---|
| trading-agent-deepseek | desktop/{package.json,package-lock.json}、src-tauri/{Cargo.toml,Cargo.lock,tauri.conf.json}、trading-runtime 两份清单 | 版本 0.10.0、共享层提交锁定、独立桌面与网页入口同源 |
| 同上 | desktop/runtime 下两份包清单、desktop-entry.mjs、trading/trading.patch.yml | 官方运行时、默认环境主目录、内存检索、凭据启动错误分流 |
| 同上 | desktop/src-tauri/src/main.rs、trading.rs | 退出码 78 转中文提示。后者仅改测试资源路径和增加旧应用的测试配置，没有改生产沙箱 |
| 同上 | desktop/scripts/build.py、frontend.mjs、web-entries.txt、previous-release.json、check-{brand,trading-profile,packaged-runtime,2c}.py | 独立暂存、版本与包完整性、工具与组件白名单、品牌、合成页面和发行检查 |
| 同上 | desktop/scripts/deployment.py、test-deployment.py、test-upgrade.py、upgrade-mock.mjs | 安装及恢复命令、错误保护、会话连续性与请求核对 |
| 同上 | desktop/scripts/test-{tools,isolation,portal}.py、tool-matrix.mjs、brand-web.mjs、portal-{mock,flow}.mjs、test-{network,web-regression}.mjs | 双端交互、连接监测、语义及错误用例、原生测量和截图 |
| 同上 | 两级 README、docs/decisions/0017-harness-040.md、docs/roadmap.md | 升级边界、安装与成对退回要求 |
| trading-core | packages/core/src/data/tools.ts、strategy/{paper,preview,validate}.ts、packages/ui/src/{index.tsx,paper.tsx,strategy.tsx,style.css} | 沿用并入本次的修正，包括补仓计价、披露、同花顺字段和模拟盘卡片。没有改变模型侧工具说明 |
| 同上 | packages/core/test/、testdata/hl-20261227/、scripts/acceptance/、scripts/{dialogues.mjs,ui-tauri.spec.mjs}、docs/decisions/0013-independent-paper-audit.md、docs/roadmap.md | 补齐测试、固定行情、独立记账、连续运行、双尺寸、对话按批次停止 |
| trading-agent | docs/specs/、docs/reports/、docs/roadmap.md | 两条指令归档、问题与截图索引、规则对照、运行结果和审查摘要 |

共享层比较基线为 `3fdac51cc3c70399b9e9d2fb0642bcd66a756527`。0.9.1 是上一次补验的中间记录，未另行打包或安装。依赖的 Git 引用和锁文件都指向同一共享提交。旧本地服务、Claude 产品、系统 Node 和已装应用没有更换。

## 升级后断言的调整

| 原检查 | 本次调整和理由 |
|---|---|
| 固定旧 Harness 树 | 历史 43,466 项对照仍核 43,465 项相同和一处补丁。0.2.3 到 0.9.0 的增删及差异也保留。框架升级必须替换依赖树，0.10.0 改与锁定安装的 44,134 项逐项核对，非依赖区相对 0.9.0 只允许两份包清单、入口和搜索补丁变化。品牌和工具源码仍逐字相同 |
| 从源码目录加载依赖、已知组件集合 | 改用独立安装的资源树。移除上游删除项，新增十项正向检查，新增两个遥测加载观察。所有旧拒绝校验保留 |
| 默认工作区直接有 path | 新版工作区关联默认环境，以 mainDirectory 校验，同一工作区绝对路径约束保留 |
| 旧会话通过 page 读取 | 旧路径继续检查，新版用 events，断言同会话 ID、种子回复和新回复。用实际备份及恢复函数替代单独复制测试目录 |
| 品牌文字向上固定三层 | 新布局按共享祖先定位行，仍测图标、字号、顶边、间距和裁切。没有写死标题栏补偿 |
| 仅覆盖旧搜索和请求形式 | 替身增加官方搜索路由及隔离的 HTTP 阅读，压缩走官方命令并要求压缩事件。未知出站仍拒绝。系统文本和工具列表逐字比对，正文不落盘 |
| 只核对上一基线和旧工具数 | 保留原版本兼容用例，增测两条退回路径、39 工具、索引预热、查无结果、无落盘、损坏凭据及宽权限。删除入口方法的反例仍失败 |

没有修改官方包、默认压缩策略、系统提示词、审批、文件和网络沙箱。新增页面夹具只编入测试构建。正式包检查禁止测试入口及开发者工具。

## 新版配置与升级依据

核对 npm 发布元数据和下载包实际 SHA-512 均为 `sha512-Z255EeeCHrUA7b/4Wp2nR0NvlpqN/rG2Yd3Axci4/7ddnvGd/gsjLcnGjVSIEDp07eav5ZRci3g16hSOmHbJfQ==`。先验包再生成锁文件并在新暂存区按锁安装，Node 为 24.24.0。未手改依赖目录，旧本地服务未换版本。下次升级仍需另行批准。

`check-trading-profile.py` 实测合并后 365 条路径，与 `web-entries.txt` 全集比对，未知项反例被拒。只有 trading 预设生效。10 个新增组件均存在且启用，分别为 `auxiliary-model`、`auxiliary-model-auto-review`、`auxiliary-model-session-title`、`auxiliary-model-timeline-report`、`auxiliary-model-translation`、`client-commands`、`input-trigger`、`session-environment`、`session-search-sqlite`、`ui-code-viewer`。没有设置压缩参数。会话搜索显式设置 `indexPath: ':memory:'` 和 `warmup: true`。四项退役引用 tool-workflow、workflow-ptc、ui-workflow-run、dsh-agent-tool-presentation 在自有运行时代码与配置中均无残留。锁文件只跟随官方分发关系。

| 配置项 | 合并后 | 补充证据 |
|---|---|---|
| ui-brand-official | disabled 为 true，非活动组 | 核验路径与停用位 |
| preset-standard | disabled 为 true，非活动组 | 核验路径与停用位 |
| preset-ptc | disabled 为 true，非活动组 | 核验路径与停用位 |
| preset-minimal | disabled 为 true，非活动组 | 核验路径与停用位 |
| preset-cordis | disabled 为 true，非活动组 | 核验路径与停用位 |
| preset-chat | disabled 为 true，非活动组 | 核验路径与停用位 |
| ui-cua | disabled 为 true，非活动组 | 配置 enabled 也为 false。dsh-computer-use / dsh-cua-macos 未加载 |
| cua-runtime | disabled 为 true，非活动组 | 显式 group 为 false。dsh-cua / dsh-cua-macos 未加载 |
| mcp-manager | disabled 为 true，非活动组 | dsh-mcp-manager 未加载 |
| mcp-account | disabled 为 true，非活动组 | 核验路径与停用位 |
| ui-connector-account | disabled 为 true，非活动组 | 核验路径与停用位 |
| remote-connection | disabled 为 true，非活动组 | dsh-client-remote-connection 未加载 |
| device-hub | disabled 为 true，非活动组 | 核验路径与停用位 |
| ui-device-info | disabled 为 true，非活动组 | 核验路径与停用位 |
| creation-recommendations | disabled 为 true，非活动组 | dsh-creation-recommendations 未加载 |
| client-ui-creation-recommendations | disabled 为 true，非活动组 | 核验路径与停用位 |
| plugin-recommendations | disabled 为 true，非活动组 | dsh-plugin-recommendations 未加载 |
| client-ui-plugin-recommendations | disabled 为 true，非活动组 | 核验路径与停用位 |
| action-cards | disabled 为 true，非活动组 | 核验路径与停用位 |
| client-ui-action-cards | disabled 为 true，非活动组 | 核验路径与停用位 |
| deepseek-chat-import | disabled 为 true，非活动组 | dsh-deepseek-chat-import 未加载 |
| session-log-deepseek | disabled 为 true，非活动组 | 配置 enabled 也为 false。dsh-session-log-deepseek 未加载 |
| ui-settings-session-log | disabled 为 true，非活动组 | 核验路径与停用位 |
| session-telemetry-otel | disabled 为 true，非活动组 | dsh-session-telemetry-otel 未加载 |
| desktop-product-telemetry | disabled 为 true，非活动组 | dsh-host-product-telemetry-otel 未加载 |
| product-analytics | disabled 为 true，非活动组 | dsh-client-product-analytics 未加载 |

`check-packaged-runtime.py` 在 macOS arm64 上观察 13 包，均未加载。除上表覆盖的模块外，还检查了 dsh-terminal-panel。分析开关按合并条目的停用位和实际加载判定，即使内层默认选项已打开，宿主也没有加载它。对照组只在隔离样本移除 cua-runtime 的 group 覆盖，按预期观察到 dsh-web-app/package.json 引入 dsh-cua/lib/runtime-group.js。未启用原生 CUA。

### 官方迁移指南逐篇核对

以通过完整性验证的 0.4.0-rc.1 发布包内 `docs/upgrade-guide/<下列路径>/guide.md` 为准。未按远端主分支替换版本。

| 相对路径 | 对本项目的影响 |
|---|---|
| v0.3.0-rc.4/agent-factory-start | 启动仍交给 runProfile，没有直接调用 AgentFactory.start |
| v0.3.0-rc.4/agent-request-finish-event | 自有代码不订阅旧的请求错误事件。零命中 |
| v0.3.0-rc.4/compaction-basic-retain-keys | 未设置压缩保留项，继续用默认配置 |
| v0.3.0-rc.4/compaction-summary-output-room | 未设置压缩输出预算。用替身单独触发手工压缩 |
| v0.3.0-rc.4/credentials-required-at-startup | 直接相关。按必需服务失败识别 credentials，转为中文故障提示并保留原文件 |
| v0.3.0-rc.4/cua-normalized-coordinates | CUA 坐标不适用。两个入口都停用该功能 |
| v0.3.0-rc.4/cua-system-input-requests | CUA 输入请求不适用，系统权限不变 |
| v0.3.0-rc.4/forge-worktree-split | 没有 Forge 工作树插件 |
| v0.3.0-rc.4/session-directory-readers | 不导入旧目录模块。升级探针改用 controller.events 查会话 |
| v0.3.0-rc.4/session-persistence-deletion-members | 无自定义持久化或删除成员。退回恢复完整备份 |
| v0.3.0-rc.4/ssh-connect-timeout | 未启用远程 SSH 连接 |
| v0.3.0-rc.4/subagent-results | 不注册子 Agent 工具 |
| v0.3.0-rc.4/tool-registry-selector | 直接相关。保留 trading 的工具选择和 restrict，另测全局探针 |
| v0.4.0-alpha.1/agent-carrier | 没有自行构造 Agent。伴随服务仍使用官方上下文 |
| v0.4.0-alpha.1/auxiliary-models | 保留四个辅助槽和服务，不迁移自定义覆盖。只允许标题辅助流量，压缩按主流程单独核对 |
| v0.4.0-alpha.1/compaction-pressure-trigger | 未改阈值、估算方式或触发项 |
| v0.4.0-alpha.1/cordis-associate-colon | 自有插件无旧点号服务名，不替换属性访问 |
| v0.4.0-alpha.1/cordis-event-options | 无布尔第三参，不改变订阅顺序 |
| v0.4.0-alpha.1/job-registry-detach | 没有自有任务脱离接口 |
| v0.4.0-alpha.1/new-file-preview-removal | 不覆盖新文件预览 |
| v0.4.0-alpha.1/pi-ai-1-11-model-catalog | 内置目录交给框架，不更新自有模型清单 |
| v0.4.0-alpha.1/subagent-parent-options | 不重写子 Agent 父配置 |
| v0.4.0-alpha.1/workspace-client-environments | 网页随框架提供，不自行拼环境对象 |
| v0.4.0-alpha.1/workspace-environment | 直接相关。默认工作区改由关联环境获取主目录，仍逐字核对隔离工作区 |
| v0.4.0-alpha.1/workspace-identity-by-id | 直接相关。按工作区与环境 ID 关联，旧工作区和对话不直接降级 |
| v0.4.0-alpha.2/agent-loop-create | 不自行创建循环 |
| v0.4.0-alpha.2/client-commands | 保留官方 client-commands，无自注册命令 |
| v0.4.0-alpha.2/conversation-scroll-marks | 对话位置交给原界面 |
| v0.4.0-alpha.2/cordis-std-timer | 没有 Cordis 私有定时器适配层 |
| v0.4.0-alpha.2/cua-helper-build | 不编译或启用 CUA 助手，保留加载探针 |
| v0.4.0-alpha.2/explicit-hostid-workspace-files | 没有自行发起工作区文件读写请求 |
| v0.4.0-alpha.2/forge-service-domains | 无 Forge 域名或服务 |
| v0.4.0-alpha.2/input-trigger | 保留官方 input-trigger，无自定义钩子 |
| v0.4.0-alpha.2/ptc-remove-execution-mode | 删除已移除的条目路径基线，保留禁用的预设外壳 |
| v0.4.0-alpha.2/session-search-remote-stream | 保留侧栏远程搜索，不把侧栏变成模型工具 |
| v0.4.0-alpha.2/session-search-service | 直接相关。用内存索引与预热，合成会话核验服务 |
| v0.4.0-alpha.2/subagent-fork-step | 无子 Agent 分叉 |
| v0.4.0-alpha.2/team-menu-default | 不改团队菜单 |
| v0.4.0-alpha.2/transcript-width-variables | 对话界面使用官方样式，只复核品牌 |
| v0.4.0-alpha.2/workspace-session-stop-session-ids | 无按工作区批量停止接口 |
| v0.4.0-alpha.3/llm-type-map-declarations | 未扩展 LLM 类型映射 |

## 迁移与恢复

本轮运行了三层验证。正式应用和正式数据没有执行这些步骤。

1. `scripts/test-deployment.py` 4/4。对 0.4.1、0.9.0 两组假应用目录和两份数据逐项进行 0700 备份、应用换名、升级数据留存和脚本退回，核对备份及两版应用都还在。未完成复制、来源版本不支持、重名和非法编号都必须拒绝。合成 App 的退出替身不代表真机正式退出。
2. `scripts/test-upgrade.py quit close` 分别在隔离沙箱运行旧包及新包的真实 Harness，使用同一份合成身份和同一个会话 ID。0.4.1 的 15 工具会话、0.9.0 的 39 工具会话均完成旧版建会话、调用实际 backup、升级续聊、检索新回复、另存升级后数据、restore、恢复旧应用内运行时继续旧会话。两个旧版都能读到种子回复并继续，不尝试把新版文件喂给旧版。额外检查了 0.2.0、0.2.2 基线，正常退出与关窗都回收子进程和随机端口，旧名写入、新名禁止交互读取、清理三个合成探针返回码均为 0。
3. `test-strategy-upgrade.py` 对 0.9.0 和 0.10.0 的实际管道验证草稿续用与 SQLite quick_check，架构号 8 → 8。`trading-core/scripts/acceptance/legacy.mjs` 将旧提交 3fdac51cc3c70399b9e9d2fb0642bcd66a756527 的引擎写入与新引擎读取串在一起，验证草稿、网格、提醒、判断均可继续操作。0.4.1 当时还没有这四类数据，不为该版本伪造策略库，也不把上文的会话测试当作这些功能通过。

**退回必须同时恢复旧应用和旧数据。** 工作区 v3 和 environment/change 不保证能在旧版打开。安装与退回都需要独立显式参数，位置见产品仓库 ADR 0017。脚本不对正式目录做试运行，不移除旧备份。完整复制后按相对路径、类型、数量和字节数核对，无法证明相同大小的文件内容未发生变化。未对系统安装盘替换过程、真实钥匙串、用户旧数据做验收。

## 请求、工具与网络

- 包内 trading 预设和工具文本逐字比对。真实框架向本地替身提交完整请求，内存中比较 system 和 tools 的完整 JSON，不导出会话或请求体。两个入口与 0.9.0 旧包的 system 指纹一致，为 `cc081d09b8e682093a7d855cd4598976157c1f464f2754dd0d9a6b1f1c9837bf`。各文本块拼接后按 Unicode 码点统计为 3,504，去首尾空白仍为 3,504。比 Claude 的云端数字多 1。没有云端原文或指纹，无法断言具体是哪一字符。两版同机对比不存在新增提示词。
- 两端和旧包的 39 个工具 SHA-256 均为 `4cb02fa8d1f5dd71560241f8de287caf4689db69662e7e38553db70c416ad45b`，紧凑 JSON 26,715 字符，结构分隔符加空格为 28,346。早期 24 字符差异来自四个 market 说明各少 6，按指令关闭。合成全局工具、预设 MCP、模型侧搜索对话工具均未进入清单。
- 模拟请求探针完整覆盖启动、同会话五条非法调用及恢复、标题、侧栏检索、官方搜索与抓取、手动压缩和退出。新建会话实测主流程 6、标题 1、目录 1、搜索 1、网页 1、压缩 1。压缩经框架 /compact 选中 14 条，未设压缩参数。不期望的辅助请求、运行中的外发及会话日志上传为 0。未走人工开启翻译或时间线等非默认流程，不能推断今后任意配置都不触发辅助请求。
- 新版的搜索供应商按模型路由选择。没有会话路由的探针由官方搜索 API 接收，地址为 `/v1/tools/search`，框架默认的 DeepSeek 模型路由可用 Messages 搜索。HTTP 阅读器用 undici 的离线调度器核对请求和回包，禁用真实连接。这里只验证提供方调用与权限边界，不使用真实模型或密钥。
- 监测依据为隔离 Node 进程的 fetch、TCP、TLS、UDP 拦截、网页请求观测、模块加载记录和公开行情出口白名单。全程只用合成对话，真实联网只用于公开数据与独立网络探针。旧 0.2.0 无产品预设的对照请求曾含会话记录相关字段，均被替身截获，未发往网络。不得把该旧基线与新版上传混算。没有系统级所有 PID 抓包，对原生子进程或系统后台服务的出口不能作完备证明。

### 39 项工具矩阵

`python3 -B scripts/test-tools.py` 用打包定义调用 execute。36 个自有工具产生 72 条校验过的测试管道帧，三个内置工具使用合成服务。正常用例须能渲染响应，错误参数 [] 须在调用后端前拒绝，上游中断须传递结构化错误或抛出对应异常。结论针对工具适配器，未做 39 次真实外部业务操作。

| 名称 | 合成正常 | 非法参数 | 上游中断 |
|---|---|---|---|
| account_overview | 通过 | 通过 | 通过 |
| ask_user_question | 通过 | 通过 | 通过 |
| cn_candles | 通过 | 通过 | 通过 |
| cn_dragon_tiger | 通过 | 通过 | 通过 |
| cn_fundamentals | 通过 | 通过 | 通过 |
| cn_limit_up | 通过 | 通过 | 通过 |
| cn_news | 通过 | 通过 | 通过 |
| cn_quote | 通过 | 通过 | 通过 |
| cn_screen | 通过 | 通过 | 通过 |
| cn_search | 通过 | 通过 | 通过 |
| draft_alert | 通过 | 通过 | 通过 |
| draft_dca | 通过 | 通过 | 通过 |
| draft_discard | 通过 | 通过 | 通过 |
| draft_grid | 通过 | 通过 | 通过 |
| draft_order | 通过 | 通过 | 通过 |
| draft_recurring | 通过 | 通过 | 通过 |
| draft_rule | 通过 | 通过 | 通过 |
| draft_update | 通过 | 通过 | 通过 |
| ht_cohort_history | 通过 | 通过 | 通过 |
| ht_cohort_now | 通过 | 通过 | 通过 |
| ht_coin_positions | 通过 | 通过 | 通过 |
| ht_wallet | 通过 | 通过 | 通过 |
| journal_add | 通过 | 通过 | 通过 |
| journal_close | 通过 | 通过 | 通过 |
| journal_list | 通过 | 通过 | 通过 |
| market_candles | 通过 | 通过 | 通过 |
| market_funding_history | 通过 | 通过 | 通过 |
| market_orderbook | 通过 | 通过 | 通过 |
| market_overview | 通过 | 通过 | 通过 |
| sec_candles | 通过 | 通过 | 通过 |
| sec_market | 通过 | 通过 | 通过 |
| sec_quote | 通过 | 通过 | 通过 |
| sec_search | 通过 | 通过 | 通过 |
| strategy_change | 通过 | 通过 | 通过 |
| strategy_pause | 通过 | 通过 | 通过 |
| strategy_status | 通过 | 通过 | 通过 |
| strategy_stop | 通过 | 通过 | 通过 |
| web_fetch | 通过 | 通过 | 通过 |
| web_search | 通过 | 通过 | 通过 |

## 规格问题和审查时仍需注意的限制

1. 系统文本的云端参考字符数与同机计数差 1。同一抓取器所得两个版本的全文摘要一致，未为满足数字修剪框架文本。若要定位云端差异，需要对方提供计数方式或不含敏感内容的参考指纹。
2. 0.4.1 只核对该版本实际拥有的数据。策略、草稿、提醒与判断库从具备这些对象的 0.9.0 测试，不补造旧版功能。
3. 单独的 Chromium 悬停验收未通过。页面比对中与原型的差异和部分适用的规则按各表记录。未对真实账户、真实 OpenD、真实订单或正式版用户数据做端到端验收。
4. 三轮真实模型测试保持关闭。待用户明确说“测完了”后才处理 0.4.1 的指定自检和指定测试会话。不能从贴图或离线工具矩阵推断真实模型是否会正确选择工具。
5. 审查通过后仍需用户另说“安装”，届时重新核对安装包、正常退出、先完成正式备份并验证，再替换应用。不能单独退回旧 App。没有触发正式数据迁移，也没有改动钥匙串授权。
