# 第 1A 步进度与验收报告

后续以[0.3.0 总回归](step-1a-final.md)为准。下方早期 451 记录按当时的限制保留。新指令批准的新一轮三个合约公开地址均为 200。

## 任务 1.6 重测 · 1.8 审查通过后

2026-12-25 16:28:38 UTC，随包 Node 24.24.0 直接 GET，未带凭据或 Cookie，无重试、代理、镜像或重定向。依照升级补充方案第 11 节，第二项返回 451，立即停止全部后续币安请求。此项限制不影响任务 2。

| 地址 | HTTP | 合法 JSON | 耗时 |
| --- | --- | --- | --- |
| `https://data-api.binance.vision/api/v3/ticker/price?symbol=BTCUSDT` | 200 | 是 | 3,654 ms |
| `https://fapi.binance.com/fapi/v1/premiumIndex?symbol=BTCUSDT` | 451，访问受限 | 是 | 1,226 ms |
| `https://fapi.binance.com/fapi/v1/fundingRate?symbol=BTCUSDT&limit=1` | 未请求，上项 451 | — | — |
| `https://fapi.binance.com/futures/data/openInterestHist?symbol=BTCUSDT&period=1h&limit=1` | 未请求，上项 451 | — | — |

## 任务 1.6 · 币安公开连通性（上轮）

使用上一步随包的 Node 24.24.0，在 Harness 沙箱外清空继承环境后发起公开 GET，不含认证、Cookie 或代理，不跟随跳转。第一个请求未得到 HTTP 响应便断开。按用户决定暂停此项，未重试、未用镜像，不据此推断地区限制或永续接口的可用性。此项影响 1B，不阻止界面改造。

| 请求 | HTTP | JSON | 耗时 |
| --- | --- | --- | --- |
| 现货价格 `data-api.binance.vision/api/v3/ticker/price` | 无，ECONNRESET | 无响应可解析 | 7,166 ms |
| 永续标记价 `fapi.binance.com/fapi/v1/premiumIndex` | 未发出 | 未测 | — |
| 永续资金费率 `fapi.binance.com/fapi/v1/fundingRate` | 未发出 | 未测 | — |
| 永续持仓量 `fapi.binance.com/futures/data/openInterestHist` | 未发出 | 未测 | — |

任务 1.7 按用户批准的新方法通过了收尾文档第 5.1 节验收。[界面验收报告](step-1.7-ui.md)含键盘五项、草稿像素与三次加载计数、隔离复测和截图。按 MoneyAgent 开发包 V2.0 的顺序，改名和 Claude 审查后才重测公开连通性。本轮未重测，也未进入任务 2。

## 任务 1.5 · 修正分组停用规则后的验收

用户确认的修订已写入[规格索引](../specs/README.md)，未改动归档原文。旧版 0.2.0 和上一次的对照包均保留。这次重建的 0.2.2 仅作测试，不交付安装。下方旧记录仅供追溯。

### 失败原因与对照

`@deepseek-ai/cordis-plugin-loader/lib/index.js:712` 的 `Entry.disabled` 在条目是分组时直接返回 false。只给父项设置 `disabled: true` 会阻止子项按原方式运行，分组模块自身仍能加载。按用户确认的修正，`desktop/runtime/trading/trading.patch.yml` 只给 `cua-runtime` 增加了 `group: false`。未改变 `ui-cua` 的停用设置、任何其他条目、Harness 包源码、文件及网络沙箱或权限。

- 升级-7、12。合并确认 363 个路径，25 个停用项逐一匹配，具体名称、组件增删和原默认状态见下方“核对结果”和“组件差异”。`scripts/check-trading-profile.py` 同时检查分组属性、明确关闭的父项、未知组件反例。
- 升级-14。`scripts/check-packaged-runtime.py` 在加载时只记录模块相对名和解析来源。仅在单独的隔离目录去掉这一个属性，关闭原生 UI，反例得到 `dsh-cua/lib/runtime-group.js ← dsh-web-app/package.json`。右侧为 Node 解析钩子给出的父模块标识。修正后的 11 个观察包全部未加载，原有断言保留。无原生组件启用操作。
- 升级-1～4、13、16。重新执行 `bash scripts/build-mac.sh`，客户端使用 0.3.0-rc.4 和随包 Node 24.24.0。App 825.66 MiB，磁盘映像 475,968,530 字节，比 0.2.1 的 844,323,745 字节减少 368,355,215 字节，约 43.6%。独立 Harness 认证后 HTTP 200，工作区位于测试根，资源、二进制测试参数检查通过。
- `python3 -B -u scripts/test-isolation.py` 全程通过。启动参数 9 项拒绝，静态正式路径 3 个反例通过，Rust 7+4+1、网络 5 拒绝和 1 个公网对照、共享层 33/33 通过。合成 Broker 重启通过，正式 Broker 未启动。M1 窗口 2 项通过，进程和端口释放。两根扫描 48、16 个文件，历史 406 个文件对象，合成密钥 8/8 命中，移除反例后无发现。隔离-10 一致。

### 本地替身与双向兼容

升级-5、6、8、11。用 `python3 -B -u scripts/test-upgrade.py quit` 运行 `scripts/upgrade-mock.mjs`。在 macOS 用包内真实运行时和沙箱，进程内拦截模型请求并回复合成事件，禁止实际对外连接。下方是两次模型请求中的工具名，按名称排序。

```text
fresh   ["ask_user_question","web_fetch","web_search"]
upgrade ["ask_user_question","web_fetch","web_search"]
```

全新目录和已预置 stdio MCP 服务的升级目录均只有 trading 预设。未启动预置服务，未注册额外工具。0.2.0 的包内 Harness 写入合成凭据和会话，新版读取旧会话并用原合成凭据取得替身回复，退回旧 Harness 后可读两次会话的提问和回复。两次新版检查的请求中未见会话日志或遥测字段，未发现额外出站请求、受监测的上传或遥测模块。旧版种子阶段有 2 次请求带有关联字段，均已在本地拦截，没有实际外发。结果只覆盖测试路径，不代表所有未来操作。

首轮替身返回的模型清单缺少 `api_capabilities.anthropic_messages`，两版均在选模型时拒绝。按两版 listing 解析器补齐测试响应后通过。未使用任何真实凭据、真实模型、私有账户接口或交易能力。

### 设置页、关窗与安全检查

升级-8～11。执行 `python3 -B -u scripts/test-upgrade.py close`，在临时 Chrome 配置中通过独立测试版自己的本机页面观察原版界面，不注入脚本或样式。启动页的聊天区未见推荐卡片，逐个打开设置的三个分区，未见指定的远程登录、电脑操作、账号连接器、聊天导入、日志上传和推荐入口。补充测试不涵盖真实登录后的第三方内容。

- 前两次 UI 探针没有找到设置导航。改为识别首次提示、等待页面就绪、使用页面自身的菜单与按键路径。第二次关窗前因测试窗口焦点条件未满足而超时，测试进程由测试脚本终止，当次两个子进程与端口已经回收。调整测试助手，在关闭前重新聚焦自身窗口，复测通过。未修改正式版行为。
- 测试 App 启动后切到后台再返回，分别通过自身主菜单派发 ⌘Q 和执行主窗口关闭。最终两次均正常退出，退出码 0，两个 Node 子进程均已退出，端口释放。两轮补充扫描均检出 8 个反例，复扫文件数分别为 40/17、175/17，历史 406 项，均通过。隔离-10 一致。
- 产品分支 `codex/step-1a` 推送到 `24e6f6d55df97e1c92f30d5088273d96077bdfc4`，28 个文件，新增 5,863 行、删除 4,029 行。共享层当前分支仍为 `8a892d19dee641d7fbbb53a309e7bc81bf7144bb`，产品运行依赖仍为 `b668a43`。未合并 main。
- 升级-15 的验收助手、双入口一致性和 0.3.0 交付留待任务 2～4。正式目录启动、DMG 页面、真实会话和模型、Safari 验证均为**待用户验收**。无需安装本轮对照包，无须回退。

## 历史记录 · 任务 1.5 发行资源加载检查失败（已解决）

**当前停在任务 1.5。** [界面文档及设计稿](../specs/README.md)已归档，提交 `bdadebf31ccdb7909e95037322d74d741be5cdf7`。核对了原文和解压后的 46 个设计文件，其中有 21 张图、21 个示例页、两套字体文件、许可证和说明。新顺序为 1.5 → 1.6 → 1.7 → Claude 审查 → 2 → 3 → 4。以下为本轮结果，后面的旧报告只供追溯。

### 失败证据与规格问题

在独立测试目录，用发行资源内的 Node 和产品入口加载相同补丁，沿用实际沙箱。工作区正确，认证后 HTTP 200。加载探针在 11 个观察包中命中 1 个。原始失败信息如下。

```text
dsh-computer-use not loaded
dsh-cua loaded
dsh-cua-macos not loaded
AssertionError: 有可选组件被加载
```

- `desktop/runtime/trading/trading.patch.yml:12–17` 设置了 `ui-cua.disabled=true`、`ui-cua.config.enabled=false` 和 `cua-runtime.disabled=true`。合并配置的断言通过。
- `desktop/scripts/check-packaged-runtime.py:44–47,60–65,110–115` 保留了原有的包级拒绝断言。Node 加载钩子只记录包名，同包的不同入口会得到相同结果。现有记录无法确定加载了哪个文件、由谁引入，也不能证明电脑操作已向模型开放或被完全隔离。没有把运行时失败归为测试误报。
- 建议下一轮在独立测试中仅增加包内相对模块名和导入来源的记录，保留拒绝断言，先定位再决定是否需调整产品补丁。若确实需要改变验收定义，先提交证据供用户和 Claude 审查。本轮没有移除观察项、修改沙箱或尝试绕过。

### 改动与验收对照

命令从 `deepseek-agent/desktop/` 执行。测试版的前端、原生录入助手、内存 Broker 与 Tauri 构建按顺序准备。自动验收只使用新建的隔离目录。隔离-10 结果为**一致**。

| 规则 | 代码或命令 | 结果 |
| --- | --- | --- |
| 升级-1～3、16 | `runtime/node-version.json`、`runtime/package*.json`、`scripts/test_paths.py`、`bash scripts/build-mac.sh` | 已构建 0.2.2 对照版，Harness 0.3.0-rc.4，Node 24.24.0。App 825.66 MiB，DMG 473,212,864 字节。未启动正式 App |
| 隔离-1、7、13 | `node scripts/prepare-test-fixture.mjs`、`node scripts/frontend.mjs --m1-test`、`node node_modules/@tauri-apps/cli/tauri.js build --debug --features m1-test --config src-tauri/tauri.test.conf.json --target aarch64-apple-darwin --bundles app --no-sign --no-binary-patching --ci -- --locked` | 独立测试版构建成功。发行二进制不含两项测试参数。构建后恢复正式前端资源 |
| 升级-5～12 | `scripts/check-trading-profile.py`、`scripts/web-entries.txt` | 合并配置 363 个组件路径，25 个停用项全部匹配。配置里仅启用 trading 预设。模拟新增未知项触发失败，负例通过。运行时工具清单仍待验证 |
| 隔离-2～6、11、14 | `python3 -B -u scripts/test-isolation.py` 的静态检查、启动负例及串行 Rust 测试 | 静态负例 3 项、非法启动 9 项、验证助手拒绝正式标识均通过。常规 Rust 7 项通过，另 5 项分别由下两项执行 |
| 升级-13、隔离-6～7 | `cargo test --manifest-path src-tauri/Cargo.toml --locked trading::profile_tests -- --ignored --test-threads=1`，另运行 `harness_keychain_isolation` | 模拟目录金丝雀、依赖隐藏、PTY、导出规则共 4 项通过。合成钥匙串隔离 1 项通过，仅清理本轮合成项 |
| 升级-13 | `node scripts/test-network.mjs --deepseek-only`、共享层 `node node_modules/vitest/vitest.mjs run --no-file-parallelism` | 回环拒绝 5 项和公网 HTTPS 对照通过。共享层 4 个测试文件共 33 项通过 |
| 升级-4、7、14 | `runtime/desktop-entry.mjs`、`scripts/check-packaged-runtime.py` | 构建清单 43,453 个常规文件均核对通过，发行资源共 43,466 个。独立 Harness 可就绪，但命中 dsh-cua，整个隔离套件退出码 1。独立子进程已退出，端口已释放 |
| 升级-15 | 任务 4 验收助手 | 未开始，沿用新凭据元数据核对规则 |

已解决上次的锁文件缺项。在 `desktop/package-lock.json`、`desktop/trading-runtime/package-lock.json` 各补一条 `bufferutil@4.1.0`，复用已锁定的 `node-gyp-build@4.8.4`。共享层依赖保持 `b668a43`。三处 npm ci 均成功。未修改旧 3080 部署、系统 Node、Claude 客户端或 Harness 包源码。

### 尚未执行与交付状态

- 同一套件后续的合成 Broker 设置重启、M1 窗口回归及退出检查、两个隔离目录安全扫描和反例未执行。按隔离-12 保留失败现场。
- macOS 替身模型实际工具名、预置 MCP 反例、设置页入口和推荐卡片、合成会话和凭据跨版本往返、外发拦截、切换应用及关窗和 ⌘Q 回收均未验收。没有模型工具清单或双入口对照输出可交付。
- 任务 1.6 未发出币安请求。任务 1.7 未改页面、未生成验收截图。任务 2～4 未开始。**待用户验收**的正式数据启动、DMG 安装页面和 Safari 留到后续交付。不要安装本轮对照包，原 0.2.0 已保留，本轮无须回退。
- DeepSeek `codex/step-1a` 仍为 `b0394e13f7ea1a399fff96c287c34c48d49412dc`。未通过的升级留在本地，`git diff --stat` 为 15 个已跟踪文件，新增 4,642 行、删除 4,004 行。另有未跟踪的产品补丁、配置检查脚本和组件清单。共享层 `codex/step-1a` 仍为 `8a892d19dee641d7fbbb53a309e7bc81bf7144bb`，无差异。总仓库仅提交归档、进度与报告。

## 历史记录 · 任务 1.5 第一次构建中断（锁文件问题已解决）

用户批准的[补充方案 V1.0](../specs/币安行情与Harness升级_方案和开发指令_V1.0_20261224.md)已按原文核对并归档到 `540cea632f318348fee157c33876961d57c0dadf`。下方 Safari 预检为历史记录。后续 Chrome 自动验收，Safari 交用户手动验收，无需修改系统权限。

**构建失败，尚未启动新版 App。** 升级改动仅在客户端工作树，未提交。DeepSeek 分支仍为 `b0394e13f7ea1a399fff96c287c34c48d49412dc`，共享层仍为 `8a892d19dee641d7fbbb53a309e7bc81bf7144bb`。产品工作树 `git diff --stat` 统计 14 个文件，新增 4,612 行，删除 4,004 行，另有未跟踪的产品补丁。已在 dist/0.2.1 保留旧 App，原 DMG 为 844,323,745 字节。没有新包可比较。

### 新发现的依赖问题

`bash scripts/build-mac.sh` 在 desktop 根目录第一条 `npm ci` 退出 1，报错 `EUSAGE` 和 `Missing: bufferutil@4.1.0 from lock file`。新随包 npm 为 11.21.3，旧版为 11.6.2。desktop/package-lock.json 和 desktop/trading-runtime/package-lock.json 的 CCXT 4.5.93 都声明该精确版本的可选依赖。两份锁均未收录它，既有安装也没有该模块。两份锁的依赖记录与 HEAD 一致。第二处只做静态核对，构建未执行到该处。

这涉及账户依赖树及原生模块，超出单纯测试改动。待用户决定是否允许只补齐两份锁中缺失的可选依赖及必要的最小传递依赖，保持现有版本和共享层提交不变。未绕过锁校验，未更换版本。

### 核对结果

- 升级-1～4、16。arm64 包与 [Node 官方校验清单](https://nodejs.org/dist/v24.24.0/SHASUMS256.txt) 相符，`node -v` 输出 `v24.24.0`。核对官方 npm 元数据及 `@deepseek-ai/dsh@0.3.0-rc.4` 完整性。已修改客户端入口的事件收集及唯一入口检查，Rust 地址检查未改。0.2.2 仅为源码版本。
- 升级-5～12。全新隔离目录执行 `--profile web --dump-config` 及产品 `--patch` 对照。旧配置 202 个顶层项，新配置 232 个，加入产品预设后 233 个。以下仅为合并配置证据，运行时行为与升级防回归测试待验收。
- 默认预设为 trading。以下各项均核对为 disabled，ui-cua 和 session-log-deepseek 同时为 enabled false。`preset-standard`、`preset-ptc`、`preset-minimal`、`preset-cordis`、`preset-chat`、`ui-cua`、`cua-runtime`、`mcp-manager`、`mcp-account`、`ui-connector-account`、`remote-connection`、`device-hub`、`ui-device-info`、`creation-recommendations`、`client-ui-creation-recommendations`、`plugin-recommendations`、`client-ui-plugin-recommendations`、`action-cards`、`client-ui-action-cards`、`deepseek-chat-import`、`session-log-deepseek`、`ui-settings-session-log`、`session-telemetry-otel`、`desktop-product-telemetry`、`product-analytics`。
- 升级-13～15。沙箱、权限和正式目录未修改。包内观察名单调整尚未验收。验收助手留在任务 4。

### 组件差异

按两个 Web 配置的顶层标识比较，新增 36 项。未声明停用的 33 项为 `action-cards`、`authentication-token`、`cli-account`、`client-ui-action-cards`、`client-ui-creation-recommendations`、`client-ui-plugin-recommendations`、`creation-recommendations`、`cua-runtime`、`deepseek-auth`、`deepseek-chat-import`、`device-hub`、`mcp-account`、`plugin-recommendations`、`preset-chat`、`remote-connection`、`script-realm`、`script-realm-iframe`、`session-data-persisted`、`shared-texture`、`tool-registry-native`、`ui-connector-account`、`ui-device-info`、`ui-directory-picker-browse`、`ui-directory-picker-native`、`ui-dockkit`、`ui-primitives`、`ui-react`、`ui-responsive`、`ui-session-panel`、`ui-session-status`、`ui-slots`、`upstream-skills`、`working-directory-context`。ui-cua 在 macOS 和 Windows 默认启用，tool-registry-ptc 和 tool-session-control 默认停用。配置中有条目不保证实际加载。

移除的 6 项为 `cordis-inspect-providers`、`tool-executor-native`、`tool-executor-ptc`、`tool-working-directory`、`ui-settings-plugin-inventory`、`ui-settings-plugins`。

### 尚未执行

新版完整隔离、macOS 替身模型工具清单、MCP 反例、界面入口、合成会话与凭据往返、遥测拦截、退出回收均未执行。任务 1.6 的四个币安请求均未发出，无状态码、JSON 或用时结果。任务 2～4 未继续，0.3.0 七项及 Safari 检查均待用户验收。当前无须安装或回退，0.2.0 保留。下面的通过记录仅属于升级前的任务 1。

依据为[功能与策略规格 V1.1 和开发计划 V1.2](../specs/README.md)。沿用既有备份及 0.2.0，0.2.1 仅作内部对照。未改变旧 3080 部署。验收完成前不发布。

## 任务 1 收尾的用户决定与证据

- 模拟家目录补建 Desktop，每个写入用例先断言父目录存在。原断言仍要求 EPERM 或 EACCES。沙箱规则不动。
- 两个本轮测试目录的数据都参与扫描，包括 sessions、logs、runtime、connections.json。登录网址仅对宿主对应的启动描述文件及日志文件、独立 Harness 的启动描述文件按精确路径格式豁免该单一规则。其他规则照常执行。仅扫描合成环境。
- M1 串行回归后、清理前调用 `security.mjs --deepseek-only`。在上述四种位置分别注入临时合成密钥，两个目录共 8 个反例，必须逐一检出；移除反例后必须无发现。
- 跑测试前提醒退出 0.2.0。运行中记“未比较”，允许继续。进入任务 4 前必须有“一致”；“不一致”立即暂停，先询问用户是否打开过正式版。
- 最多留三个失败目录。轮换仅对测试根下有失败凭单、名称、随机所有权标记、属主、权限及目录标识均可核对的旧目录执行，优先保留无法证明归属的目录。仅测试代码问题保留原验收标准，同一问题修复三次仍失败则暂停。
- 两仓任务 1 先提交并推送到 `codex/step-1a`，不合入主线。推送完成后才进入任务 2。

### 隔离规则对照

| 规则 | 代码位置 | 验收 |
| --- | --- | --- |
| 隔离-1、2、3、4 | desktop/src-tauri/tauri.test.conf.json、src/test_isolation.rs、desktop/scripts/test_paths.py | test_app、reject_invalid 九个负例、verify-runtime 正式标识拒绝 |
| 隔离-5、6 | desktop/src-tauri/src/trading.rs 测试模块 | real_path_denials_are_literal_strings_only、sandbox_canary_access、sandbox_hides_external_optional_dependencies |
| 隔离-7 | desktop/scripts/prepare-test-fixture.mjs、test-isolation.py | 原生符号核对、harness_keychain_isolation、合成 Broker 重启 |
| 隔离-8、9 | scripts/deepseek-run.mjs、wdio.conf.mjs、release-broker-deepseek.mjs、security.mjs | test-web-regression.mjs、security 反例及复扫；网页入口端口在任务 2 验收 |
| 隔离-10、11、12 | desktop/scripts/test_paths.py、check-isolation.py、test-isolation.py | metadata_digest、静态注入负例、retain_failure 和 clean_success |

### 自动验收记录

从 deepseek-agent/desktop 运行 `python3 -B -u scripts/test-isolation.py`。首次失败来自模拟 Desktop 未准备。修复后首次公网 HTTPS 对照返回 curl 35，五个回环拒绝均通过。公开对照固定为 IPv4，忽略用户 curl 配置，仅握手错误最多尝试三次，仍要求证书有效、退出码 0、HTTP 200。所有拒绝测试不重试。

最终串行执行退出码为 0。静态负例 3/3，启动负例 9/9，verify-runtime 拒绝正式标识。Rust 常规 7 项、另行运行 4 项沙箱探针及 1 项临时钥匙串测试全部通过。网络 6/6，公网对照首试通过。共享层 33/33，M1 界面 2/2，App、Harness、合成账户 Broker 及端口全部回收。两目录分别扫描 36、17 个文件，历史 350 个文本对象，3 个符合路径规则的启动网址文件。8 个反例检出后复扫通过。仅清理本次成功目录。

发行版未启动。0.2.1 二进制不含测试参数，构建清单 95,354 个常规文件均匹配。独立启动包内 Node 和 Harness，HTTP 200，退出后端口释放。电脑操作、CUA 及其资源和 macOS 实验组件、终端面板、聊天导入六个可选模块均未观察到加载。合成 Broker 重启保留外观设置。

隔离-10 一致。

### 提交与差异统计

| 仓库 | 分支、提交 | 本轮提交统计 |
| --- | --- | --- |
| trading-agent | main，归档 `54620e7bc3c2e7d16a118d779a220701852cd3eb` | 3 个文件，新增 589 行，删除 3 行 |
| trading-agent-deepseek | codex/step-1a，`b0394e13f7ea1a399fff96c287c34c48d49412dc` | 13 个文件，新增 777 行，删除 102 行 |
| trading-core | codex/step-1a，`8a892d19dee641d7fbbb53a309e7bc81bf7144bb` | 7 个文件，新增 127 行，删除 19 行 |

两产品相关分支推送后已核对上游提交，未合入 main。Claude 仓库未改动。任务 1 中间版本的提交为 `08a46e13d7bb46f18e31b6d60f106495101756dc`。

## 任务 2 预检与规格问题

V1.1 真实目录验收冲突已按 V1.2 分离。真实数据启动、安装和模型验证均留给用户。任务 2 的 A2.6 要求在真实 Safari 和 Chrome 各做一次自动验收。两款浏览器均已安装。使用 `/usr/bin/safaridriver -p <本轮随机端口>`，确认 Apple WebDriver 服务监听后，以空白会话请求 `POST /session`。Safari 26.6.2 返回 HTTP 500，`session not created`，提示须启用远程自动化。已停止本轮驱动，未修改任何权限。需用户按 [Apple 的 Safari WebDriver 说明](https://developer.apple.com/documentation/safari-developer-tools/macos-enabling-webdriver)决定是否临时启用。未用其他浏览器代替 Safari。

依用户要求在权限变动前暂停。尚未修改任务 2 产品代码，Chrome 页面、两端一致性、真实模型可见工具清单的替身验证、任务 3、任务 4 均未执行，无相应测试输出。0.3.0 尚未交付。附录 A4.2 七项全部待用户验收，当前无需安装或恢复。保留 `desktop/dist/0.2.0/` 下原客户端，需回退时退出新版后打开原客户端。
