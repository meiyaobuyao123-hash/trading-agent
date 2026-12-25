# MoneyAgent 0.2.4 · 任务 2 初次中断记录

> 下文保留旧计时方法的失败证据。2026-12-25 用户批准使用宿主有效信号重新验收，后续实测、拒绝用例与最新截图见[第 1A 步总报告](step-1a-final.md)。下文“已停止”是当时的处理。

**未通过，已停止。** A2.6 的单入口和双入口各 5 分钟定时刷新对比连续三轮未通过。按用户要求，不做第四轮、不提交、不更新共享层锁定、不合并、不进入任务 3。已安装的是 0.2.3，未安装或启动正式版 0.2.4。

[0.2.3 安装与备份](step-1.8-brand.md) · [1.6 连通性记录](step-1a.md) · [原图](ui-2/)

## 需要审查的阻塞项

| 轮次 | 观测 | 处理与结论 |
| --- | --- | --- |
| 1 | 两个 300 秒都跑完，单入口 8 次，双入口 9 次。出现超过 45 秒的间隔 | 未通过。两个视图自行定时存在延迟。改成宿主以单调时钟每 30 秒向两个入口发信号，页面按前台或后台决定是否请求。保留 25 秒定时去重、并发合并及手动刷新。 |
| 2 | 单入口 30 秒累计 1 次，下一次采样找不到“新连接”。当时窗口活跃、文档可见，聊天区可见。合成账户端已有初始化和 1 次定时请求 | 未完成。页面已切到 Agent，无法确认切换原因。下一轮在每段开始时明确选中交易所，两端每 5 秒检查可见性与合成连接。测量中不切回、不补发。 |
| 3 | 单入口第 5,104 毫秒，窗口不活跃，文档为 `hidden`，交易所页仍在，聊天区隐藏，加载计数 2，测量段内账户请求 0 | 未完成。尚未到首个 30 秒周期。退出码 1，未继续执行同一命令排在后面的占用场景。 |

首轮每 30 秒读取的累计次数如下。只有这一轮跑满两段。后两轮没有取得足以证明修复有效的结果。

```text
秒       30  60  90 120 150 180 210 240 270 300
单入口    1   2   3   4   4   5   5   6   7   8
双入口    1   2   3   4   5   6   7   8   8   9
```

**规格问题与建议。** 产品规定前台 30 秒、后台 120 秒。测试要求比较相同的前台负载。应用不可见时，两段数据不能直接比较。第三轮能确认的是页面可见性变化，原因未确认。建议 Claude 审查后再决定是否安排一段测试窗口可保持可见、页面不切换的时间重测。保留真实时钟、前台断言、界面与合成账户端的双重计数和两段次数相等要求。未改动系统权限、沙箱或页面可见状态。

## 范围和实现

客户端使用一个 Rust 宿主启动原有 Harness、只读 Broker 和独立的本机网页服务。两端从同一份 `mountTradingShell` 挂载。网页标签为 MoneyAgent，网页静态资源由同源提供，聊天使用不同端口的 Harness iframe。菜单包含“在浏览器中打开”和“用 Safari 打开”。登录码经 URL 片段交付，页面随即移除片段。状态流携带请求头。网页登录和录入权限在服务端校验。连接和更换操作交给客户端，网页不接收录入内容。

已核对随包 Harness 0.3.0-rc.4 与 0.2.3 对照包的 43,469 项，文件摘要和符号链接目标一致。随包 Node 24.24.0。构建脚本在编译助手后和打包后都检查 `exchange-helper`，隔离套件启动前另查测试包。与任务 1.5 旧版逐字节相同，共 110,544 字节，SHA-256 为 `a0d022795cebad9fce16f2f0c5366e7f262c9655f53f1ddd7f6345265ac62978`。发行包静态检查运行于调整时钟前，最终源码的发行包尚未重建。

## 自动验收与依据

路径以 deepseek-agent/desktop 为起点，另标共享层的路径以 trading-core 为起点。A2.6 按界面改造第 10 节用断开合成连接代替外观切换，按升级方案第 9 节由 Chrome 自动验证，Safari 留到任务 4。

| 规则 | 实现和测试 | 结果 |
| --- | --- | --- |
| A2.1 · 共用服务 | `src-tauri/src/{main,portal}.rs`、`web/server.mjs`、`frontend/shared.ts`、`scripts/test-portal.py all` | 通过。隔离版只用 3190 与随机 Harness 端口，客户端和 Chrome 共用实例。 |
| A2.2 · 打开、登录和退出失效 | `src-tauri/src/{portal.rs,browser.m}`、`web/browser.ts`、Rust 登录单测及 Chrome | 一次性登录、地址栏清理、退出后清除网页数据通过。测试专用继承管道把实际生成的代码交给独立 Chrome，未调用用户的默认浏览器。 |
| A2.3 · 连接和更换 | 共享层 `packages/ui/src/index.tsx`、`portal.rs`、`portal-flow.mjs` | 通过。网页连接在客户端打开向导，合成保存 29 ms 同步到网页。更换在窗口显示先断开的确认，取消后原连接保留。 |
| A2.4 · 窗口及退出 | `main.rs`、`scripts/test-actions.m` 和 `test-portal.py` | 通过。关闭窗口后接口 200，网页仍能刷新。恢复窗口后 ⌘Q，页面提示停止，移除 iframe、账户页和本地会话。宿主正常退出，3 个随包 Node 结束，3190 和本轮随机端口释放。恢复测试调用与 Dock 共用的宿主函数，未操作系统 Dock。 |
| A2.5 · 一致性 | 共享层 `packages/core/src/entrances.json`、`scripts/{parity,build,check-brand}.py` | 两端编译产物、方法、预设、工具、字体、CSS 和页面校验通过。临时网页清单删去 refresh 后构建检查退出 1。原有双端规则已在产品 AGENTS.md。 |
| A2.5 · 去重 | `src-tauri/src/trading.rs`、`portal.rs` 和 `entrance_tests` | 并发、定时复用、范围区分、25 秒到期和手动绕过已完成缓存的单元测试通过。两次手动刷新均到达合成 Broker。五分钟实测未通过。 |
| A2.6 · 会话和工具 | `scripts/portal-mock.mjs` 和 `scripts/portal-flow.mjs` | Chrome 新建会话发合成消息，客户端无需刷新即可检索到。客户端加载计数保持 2，原图见下。模型替身报告 3 项工具。 |
| A2.6 · 页面和账户 | `scripts/portal-flow.mjs` 的 snapshot、disconnect | 通过。交易所 11 个非时间单元格、资产 23 个单元格均无差异。网页确认断开，客户端 366 ms 后显示空状态。两端聊天区四边同为 [72, 56, 1240, 820]，误差 0 px。 |
| A2.6 · 占用 | `scripts/test-portal.py busy` | 此前独立运行通过。模拟占用 3190 时菜单和设置均显示“网页入口不可用：端口被占用”，不签发登录码，聊天可用。2 个随包子进程退出。改时钟后未重跑到该用例。 |
| A2.6 · 刷新 | `scripts/test-portal.py clock` 和 `scripts/prepare-test-fixture.mjs` | **未通过**。详见首表。 |
| 隔离-1 至 9、12、14 | `scripts/test_paths.py`、`test-portal.py`、隔离助手、`security.mjs --deepseek-only` | 本轮仅使用 .test 隔离 App、全新测试目录和合成 Broker，Chrome 使用独立配置。未运行正式目录诊断。未跑真实钥匙串或其他产品。未重跑整套 1.5。 |
| 隔离-10 | 元数据摘要 | 一致 |
| 隔离-11、13 | `check-isolation.py`、`build.py` | 6 处明确例外，静态反例拒绝 3/3。此前 0.2.4 发行包检查未含测试参数及管道标记。 |

## 安全拒绝明细

以下取自退出码为 0 的 Chrome 综合流程。所有拒绝均符合预期。

| 用例 | 实测 |
| --- | --- |
| 重放已兑换代码 | 401 |
| 等待至少 61 秒再兑换 | 401 |
| 伪造代码 | 401 |
| 数据接口 Host 错误 | 403 |
| 静态首页 Host 错误 | 403 |
| 写操作 Origin 指向 Harness | 403 |
| 写操作缺少 Origin | 403 |
| 写操作 Origin 为 null | 403 |
| 引导接口未携带令牌 | 401 |
| 事件流未携带令牌 | 401 |
| 令牌错误 | 401 |
| 只带 Cookie | 401 |
| 请求体超过 16 KiB | 413 |
| 直接调用 validate | 403 |
| 直接调用 save | 403 |
| 直接调用 cancel | 403 |
| 已取消的 appearance | 403 |
| 未知方法 other | 403 |
| 属性名 constructor | 403 |
| 非法交易所交接 | 403 |
| 非法断开编号 | 403 |
| iframe 读取外壳 DOM | 浏览器拒绝 |
| iframe 请求外层数据 | 无法取得数据 |
| 沙箱内工具进程连接本轮 3190 | EPERM |
| 沙箱内官方 web_fetch 连接本轮 3190 | EPERM |

浏览器检查所观察到的 Harness 请求，未发现由网页入口签发的登录码或会话令牌。网页入口响应未设置 Cookie。测试还检查了来源策略、禁止外部嵌入、iframe 仅限本次 Harness、样式和字体仅限同源以及无跨域许可头。综合流程及最后一次计时退出后，两处合成目录的密钥反例各轮均拒绝 8/8，清理反例后安全扫描通过。最后一轮 3 个随包子进程退出，端口释放。

## 同尺寸截图

每张原图均为 1240 × 820。左列是隔离客户端，右列是 Chrome。均使用合成消息及模拟账户。字体栅格、细线和按钮位置在两种引擎下存在轻微差异。合成挂单时间来自测试样本，不代表真实下单。

| Mac 客户端 | Chrome 网页版 |
| --- | --- |
| ![Agent 客户端](ui-2/mac-agent.png) | ![Agent 网页](ui-2/web-agent.png) |
| ![交易所 客户端](ui-2/mac-exchanges.png) | ![交易所 网页](ui-2/web-exchanges.png) |
| ![资产 客户端](ui-2/mac-assets.png) | ![资产 网页](ui-2/web-assets.png) |
| ![设置 客户端](ui-2/mac-settings.png) | ![设置 网页](ui-2/web-settings.png) |

| 网页未登录 | 服务已停止 |
| --- | --- |
| ![从客户端打开](ui-2/web-login.png) | ![停止提示](ui-2/web-stopped.png) |

## 执行记录

共享层执行 `node scripts/build.mjs`、`node node_modules/typescript/bin/tsc --noEmit`、`node node_modules/vitest/vitest.mjs run --no-file-parallelism`、`node node_modules/vitest/vitest.mjs run --root packages/ui --no-file-parallelism`。构建与类型检查通过，核心 33/33，界面格式 3/3。

在 desktop 下使用随包 Node 及项目内 Cargo 缓存。测试构建独立使用 target/ui-review。主要命令如下。

```sh
python3 -B scripts/check-isolation.py
cargo test --manifest-path src-tauri/Cargo.toml --locked -- --test-threads=1
python3 -B scripts/build.py --cached --app-only
node scripts/prepare-test-fixture.mjs
node scripts/frontend.mjs --m1-test
node node_modules/@tauri-apps/cli/tauri.js build --debug --features m1-test --config src-tauri/tauri.test.conf.json --target aarch64-apple-darwin --bundles app --no-sign --no-binary-patching --ci -- --locked
node scripts/frontend.mjs
python3 -B scripts/build.py --check-only
python3 -B scripts/build.py --negative-method
DSH_UI_SEPARATE_TARGET=1 python3 -B scripts/test-portal.py busy
DSH_UI_SEPARATE_TARGET=1 python3 -B scripts/test-portal.py all
DSH_UI_SEPARATE_TARGET=1 python3 -B scripts/test-portal.py clock
DSH_UI_SEPARATE_TARGET=1 python3 -B scripts/test-portal.py clock busy
```

Rust 普通测试 10 通过、0 失败。默认忽略的 5 项是专用钥匙串、导出网络规则、PTY、文件金丝雀、外部可选依赖隐藏。最初受限环境不允许 ps，进程树断言失败，按批准范围重跑成功。早期退出测试遇到前台焦点问题，补充测试窗口激活和退出观测后通过。综合流程先因同时匹配提示页和主界面而中断，限定主界面选择器后整轮通过。第一轮计时失败后的目录轮换曾因缺少足够可验证的失败标记停止，后续仅按原归属检查处理本轮已扫描并退出的早期测试目录。未改动原有用户预览。

受共享层未提交的先后顺序限制，本机用当前源码编译出的共享资源验证，验收通过前保持原有 Git 锁定。未进行全新机器的依赖安装验证。未改变交易逻辑、文件沙箱及权限。未接入富途、基金、行情工具，未启动旧的 3080 或访问其端口。

### 工具与构建检查原始输出

```text
tools [ 'ask_user_question', 'web_fetch', 'web_search' ]
function Shell 7fe150f2c6ded3dc105de7d3497d7793b98df86fdc738701527a5a9c9616b0ef
function mount 79aaa57433dc7ed574944c9750288e0c7bd60af259a8a1c26efbfcf5543f2bf5
mac {"pages": ["agent", "exchanges", "assets", "settings"], "actions": ["connect", "replace", "openBrowser", "openSafari"], "methods": {"view": "direct", "refresh": "direct", "disconnect": "direct", "validate": "desktop", "save": "desktop", "cancel": "desktop"}, "presets": ["trading"], "tools": ["ask_user_question", "web_fetch", "web_search"]}
web {"pages": ["agent", "exchanges", "assets", "settings"], "actions": ["connect", "replace", "openBrowser", "openSafari"], "methods": {"view": "direct", "refresh": "direct", "disconnect": "direct", "validate": "desktop", "save": "desktop", "cancel": "desktop"}, "presets": ["trading"], "tools": ["ask_user_question", "web_fetch", "web_search"]}
构建反例删除 refresh，退出码 1
```

## 待用户验收和回退

- 当前请保留已安装的 0.2.3。正式会话内容、真实连接和设置仍待用户验收。任务 2 只在隔离版上验证，未安装 0.2.4，无需回退程序或覆盖数据。
- 任务 4 再由用户在已批准安装的版本中点“网页版 → 在浏览器中打开”。默认浏览器不是 Safari 时，另点“用 Safari 打开”。应能看到相同会话和四个页面。关闭窗口后页面应仍能刷新，从 Dock 恢复窗口，⌘Q 后网页应提示服务已停止。异常时退出客户端，保留数据，先反馈现象。无需打开 Safari 的远程自动化。

## 分支与改动统计

三个仓库均在 `codex/step-1a`。下表是工作前的 HEAD，未产生本轮提交。

| 仓库 | 提交 |
| --- | --- |
| trading-agent | `d0fd7b72016f2d9b3db389376d71b7d44e785c3d` |
| trading-agent-deepseek | `4c3af76d95f057bbc4257d9f3a157af5cfa089eb` |
| trading-core | `087a96df4cd23dad0355fdb2b53c6b2b269650ef` |

以下为写本报告前的 `git diff --stat` 和未跟踪路径。统计不含未跟踪的文件。

```text
.
 docs/reports/step-1.8-brand.md | 18 ++++++++++++++----
 docs/reports/step-1a.md        | 13 ++++++++++++-
 docs/roadmap.md                | 10 +++++-----
 3 files changed, 31 insertions(+), 10 deletions(-)
docs/reports/ui-2/
deepseek-agent
 README.md                                |  6 +--
 desktop/README.md                        | 20 +++++++--
 desktop/frontend/main.ts                 | 38 ++++++++---------
 desktop/package-lock.json                |  4 +-
 desktop/package.json                     |  2 +-
 desktop/scripts/build.py                 | 40 ++++++++++++++++-
 desktop/scripts/check-brand.py           |  9 ++--
 desktop/scripts/frontend.mjs             |  7 +++
 desktop/scripts/prepare-test-fixture.mjs |  6 ++-
 desktop/scripts/test-actions.m           | 65 +++++++++++++++++++++++++++-
 desktop/src-tauri/Cargo.lock             |  2 +-
 desktop/src-tauri/Cargo.toml             |  2 +-
 desktop/src-tauri/build.rs               |  9 ++++
 desktop/src-tauri/src/main.rs            | 41 ++++++++++++++++--
 desktop/src-tauri/src/trading.rs         | 73 +++++++++++++++++++++++++++++---
 desktop/src-tauri/tauri.conf.json        |  2 +-
 docs/roadmap.md                          |  6 +++
 17 files changed, 284 insertions(+), 48 deletions(-)
desktop/frontend/shared.ts
desktop/scripts/parity.py
desktop/scripts/portal-flow.mjs
desktop/scripts/portal-mock.mjs
desktop/scripts/test-portal.py
desktop/src-tauri/src/browser.m
desktop/src-tauri/src/portal.rs
desktop/src-tauri/src/portal_test.rs
desktop/web/
docs/decisions/0013-local-web-entry.md
trading-core
 docs/roadmap.md           |   4 ++
 package.json              |   1 +
 packages/ui/src/index.tsx | 105 +++++++++++++++++++++++++++++++++++++---------
 packages/ui/src/style.css |   7 ++++
 tsconfig.json             |   2 +-
 5 files changed, 98 insertions(+), 21 deletions(-)
docs/decisions/0008-entrance-contract.md
packages/core/src/entrances.json
```
