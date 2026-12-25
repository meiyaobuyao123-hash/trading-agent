# MoneyAgent 0.3.0　第一阶段总回归

2026-12-25 · 交 Claude 审查 · 分支 `codex/step-1a`

[本轮原令](../specs/全面测试与币安行情_开发指令_V1.0_20261225.md) · [清单](../specs/测试清单_V1.0_20261225.md) · [复现与修复](bug-list.md) · [此前三次计时失败](step-2.md)

## 结论

MoneyAgent 0.3.0 已生成安装包，仅供审查，未安装。单入口、双入口各 10 次有效信号均一对一触发刷新。4 分钟后台观察为 2 次。真实公开行情可访问。最后一轮自动产品验收通过。旧失败目录清理仍有 1 个未解决问题，真实用户环境保留给用户验收。未合并 main。

### 变更范围

- MoneyAgent 客户端和本机网页共用一份界面、会话、交易所视图和宿主计时器。外链用合成点击验证，未拉起外部浏览器。网页断流后一秒重连一次，最多五次，收到 401 立即回到未登录。
- 修复本轮指定的六个问题，另修复旧空资产快照缺少估值来源会导致资产页空白的问题。初次红灯集中于错误码、单项解析、估值、缓存及订单展示，失败证据见缺陷清单。
- 通过独立进程查询公开行情。预设、工具说明都要求行情优先，失败时明确说明没拿到，不换源、不拿网页数字替代。默认 Hyperliquid 主市场永续。用户明确要求时支持币安现货和 USDT 标准永续。Hyperliquid 现货返回“暂不支持”。
- 旧 3080、Claude 产品、官方依赖源码和沙箱规则保持原样。没有实现交易、证券或基金。本轮未安装、未启动正式版。测试只用了独立的 MoneyAgent Test、临时合成目录、替身模型和公开行情。未读取已有钥匙串项，没有向交易所发送私有请求。

## 最后一轮的测试结果

每行注明统计单位。重复运行、同一套件的内嵌子检查不累加成一个总数。覆盖率只代表所列源码。中途失败记录保留，另列未完成事项。

|测试及单位|总数|通过|失败|跳过|
|---|---:|---:|---:|---:|
|共享层构建、共享层与桌面严格类型检查|3|3|0|0|
|核心 Vitest，含原 33 项、行情与 15 项脚本化询价及策略来源场景|116|116|0|0|
|React 资产与数字格式单元用例|9|9|0|0|
|独立 Chrome 组件脚本的场景组，空状态和断网、三向导、交接与卸载|3|3|0|0|
|网页服务与浏览器 VM 单元测试|23|23|0|0|
|公开 FIFO 真实进程套件，含帧长、并发、超时、取消和 EOF|1|1|0|0|
|公开契约，币安测试网 6、OKX 三地区 12、Hyperliquid 测试网 3|21|21|0|0|
|公开主网工具，3 个市场各 4 项，含现货费率不适用|12|12|0|0|
|Rust 常规用例|12|12|0|0|
|Rust 默认忽略，单独运行 4 个 profile 验证及 1 个临时合成钥匙串探针|5|5|0|0|
|网络沙箱，五个回环拒绝与公网 HTTPS|6|6|0|0|
|隔离参数路径负例与正式标识拒绝|10|10|0|0|
|发行资源禁止加载的包|11|11|0|0|
|A2.6 综合流程及 3190 被占用|2|2|0|0|
|A2.6 真实 HTTP 拒绝请求，下方逐项列出|21|21|0|0|
|iframe 越界及沙箱访问网页入口|4|4|0|0|
|静态标识扫描的负例|3|3|0|0|
|配置路径与停用项核验，按停用项计|26|26|0|0|
|未知组件、错误分组与网页缺少方法三个构建或加载反例|3|3|0|0|
|窗口回归，按 WebDriver 用例|2|2|0|0|
|窗口内容区、视图与页面尺寸记录|52|52|0|0|
|替身模型，初始、新旧生成、升级与回退共六段|6|6|0|0|
|旧包合成设置和元信息副本|2|2|0|0|
|宿主切换后退出、关闭两条流程|2|2|0|0|
|跨名称合成探针创建、读取、清理|3|3|0|0|
|本机与浏览器品牌截图流程|2|2|0|0|
|文字像素抽查|4|4|0|0|
|0.2.2 隔离对照和新版品牌页面布局，按区域|4|4|0|0|
|前台单入口与双入口，各 10 个有效信号|20|20|0|0|
|移除发布方法反例、发行包资源及双端清单，按门禁组|3|3|0|0|
|隔离安全扫描，双入口三次、主套件一次、升级两次、新旧品牌三次|9|9|0|0|
|两棵合成测试目录共 9 组 × 8 个密钥反例，按执行次数|72|72|0|0|
|正式目录只读元数据对照，按独立测试轮次|9|9|0|0|
|发生故障时的历史测试根留存清理，按问题计|1|0|1|0|
|手动验证，真实 Safari、真实模型、正式账户与安装升级|4|0|0|4|

|覆盖范围|行|分支|
|---|---:|---:|
|trading-core/packages/core/src，Vitest V8|737 / 747（98.66%）|930 / 1024（90.82%）|
|trading-core/packages/ui/src，合成组件在 Chrome 中执行并按源码映射|235 / 240（97.91%）|368 / 421（87.41%）|
|desktop/web 中的 browser.ts 与 server.mjs，Node VM 精确覆盖|127 / 127（100%）|107 / 116（92.24%）|

核心、共享界面和网页入口三个统计范围都达到 90% 行、85% 分支的目标。没有将这三个比例外推到 Rust、原生辅助程序、品牌插件或打包脚本。后者通过流程、差异、产物与负例验收。未测整个项目统一的跨语言覆盖率。

## 双入口与安全

使用 3190 和随机 Harness 端口。客户端、浏览器的聊天区均为左 72、上 56、右 1240、下 820。连接表 11 项、资产表 23 项非时间字段全部匹配。网页刷新和两个标签同时打开均可用。客户端不刷新即可发现网页创建的合成会话。合成保存跨端同步 76 毫秒，断开同步 374 毫秒。更换请求只在客户端出现确认，取消后原连接保留。两次连续手动刷新均到达 Broker。隐藏窗口后网页可用，退出后网页清除会话令牌并显示停止。综合用例回收 4 个 Node 子进程，占用用例回收 3 个，均释放自有端口。占用时客户端继续可用，未改用其他端口。

刷新信号由 Rust 宿主统一生成，前台 30 秒、后台 120 秒、25 秒去重。仅测试窗口以 960×640 置顶，跨空间显示一角，忽略鼠标和本窗键盘，测量期间阻止空闲睡眠。没有覆写 document.visibilityState。先等一次信号，两段上限各 15 分钟。遮挡或切离时丢弃并重采。

|阶段|信号|有效|作废|账户请求|Broker 调用|外壳加载|
|---|---|---:|---:|---:|---:|---:|
|单入口|2～11|10|0|10|10|1|
|双入口|13～22|10|0|10|10|1|
|网页关闭、窗口隐藏|持续 240 秒|仅观察|—|2|未另计|1|

每一个有效信号都分别核对请求数与 Broker 调用数。两段均没有跳号。结束后回收 4 个 Node 子进程并释放端口。

<details>
<summary>逐个信号的合成结果</summary>

```text
single signal 2 shell loads 1 valid requests 1 broker 1
single signal 3 shell loads 1 valid requests 1 broker 1
single signal 4 shell loads 1 valid requests 1 broker 1
single signal 5 shell loads 1 valid requests 1 broker 1
single signal 6 shell loads 1 valid requests 1 broker 1
single signal 7 shell loads 1 valid requests 1 broker 1
single signal 8 shell loads 1 valid requests 1 broker 1
single signal 9 shell loads 1 valid requests 1 broker 1
single signal 10 shell loads 1 valid requests 1 broker 1
single signal 11 shell loads 1 valid requests 1 broker 1
dual signal 13 shell loads 1 valid requests 1 broker 1
dual signal 14 shell loads 1 valid requests 1 broker 1
dual signal 15 shell loads 1 valid requests 1 broker 1
dual signal 16 shell loads 1 valid requests 1 broker 1
dual signal 17 shell loads 1 valid requests 1 broker 1
dual signal 18 shell loads 1 valid requests 1 broker 1
dual signal 19 shell loads 1 valid requests 1 broker 1
dual signal 20 shell loads 1 valid requests 1 broker 1
dual signal 21 shell loads 1 valid requests 1 broker 1
dual signal 22 shell loads 1 valid requests 1 broker 1
valid signals 10 10
background 240s 2 shell loads 1
```

</details>

|被拒动作|实测结果|
|---|---|
|重复使用一次性码、伪造一次性码、超过 60 秒|各 401|
|错误 API Host、错误静态资源 Host|各 403|
|异源 Origin、缺少 Origin、字面 null Origin|各 403|
|无令牌读取引导、无令牌读取事件流、令牌错误、仅 Cookie|各 401|
|超过 16 KiB 的正文|413|
|直接调用 validate、save、cancel|各 403|
|appearance、未登记方法、constructor|各 403|
|无效交接交易所、非法断开编号|各 403|
|iframe 读取外层 DOM、从内层调用宿主 API|两项均被阻止|
|Harness 内 socket 和 web_fetch 访问本机网页入口|两项均为 EPERM|
|构建时故意移除 refresh|构建检查返回 1|

监测范围内没有网页入口令牌或登录码进入 Harness，网页服务没有设置 Cookie。外链探针验证了客户端宿主和网页各自捕获目标，未真的打开外部网站。客户端只交付解析为公网的 HTTP(S) 目标，浏览器后续解析、跳转及第三方扩展仍属于浏览器侧的风险。

### 同尺寸截图

每幅均为 1240 × 820 的合成测试画面。左侧客户端，右侧 Chrome。账户金额、时间和聊天内容均为测试样本。两端的字体栅格、聊天消息宽度和图标间距有细微差异。位置及数据断言通过，未要求两款浏览器逐像素相同。

|客户端|网页|
|---|---|
|![客户端 Agent](ui-2/mac-agent.png)|![网页 Agent](ui-2/web-agent.png)|
|![客户端交易所](ui-2/mac-exchanges.png)|![网页交易所](ui-2/web-exchanges.png)|
|![客户端资产](ui-2/mac-assets.png)|![网页资产](ui-2/web-assets.png)|
|![客户端设置](ui-2/mac-settings.png)|![网页设置](ui-2/web-settings.png)|

|未登录|服务停止|
|---|---|
|![从客户端打开](ui-2/web-login.png)|![客户端已退出](ui-2/web-stopped.png)|

## 隔离、升级与品牌

- **隔离-10**　一致
- **隔离-11**　静态正式标识扫描核对 6 处原有允许项，3 项负例全部拒绝。测试包只认本次所有权标记、有效测试根和内置合成 Broker 的完整字节。安全扫描覆盖两个隔离根，包括测试会话、运行文件和日志。每轮对两棵树放入 8 个合成反例并验证拒绝。未知归属的旧失败目录没有清理，见末尾。
- **发布检查**　发行二进制无测试参数。devtools 与 Web Inspector 检查通过。沙箱拒绝 IPv4 回环、域名解析至回环、IPv6 回环、IPv4 映射的回环及 curl 回环，公网 HTTPS 通过。文件、模拟主目录、PTY、可选依赖及合成钥匙串隔离测试通过。
- **任务 1.5**　随包 Node 24.24.0 和 Harness 0.3.0-rc.4，运行全新隔离 Harness 返回 HTTP 200。相对 0.2.3，官方包没有新增、升级或删除。rc.1 升级时的组件差异见[早期清单](step-1a.md)。本次通过产品补丁注册工具。合并配置核对 365 条路径。未知路径反例失败符合预期。合并后只有 trading 预设，用户原来的默认选择由启动入口对该项单独更新。
- **停用核对**　以下 26 项全部匹配。cua-runtime 同时为 disabled=true、group=false。移掉 group=false 后，探针检出 `dsh-cua/lib/runtime-group.js`，引入方为 `dsh-web-app/package.json`。正式配置下，11 个观察包均未加载。
- **会话与模型**　替身模型在全新、0.2.0 升级、0.2.2 升级下均收到相同的 7 个工具，注入的合成 MCP 未启动。0.2.0 回退时能读取新建和原来的两条合成会话。旧 0.2.0 对照在本地拦截器中产生 2 次上传尝试，均未出站。新版上传、外发和残留活动项均为 0。两套旧版本合成设置在新模块读取后相同。未用真实凭据断言升级。
- **任务 1.7**　串行窗口回归的 2 个用例通过。尺寸检查 52 组，通过 960×640、1240×820、1440×820、全屏进出和连续缩放。保留 1 像素误差、4.5∶1 文本阈值及按钮切换过程断言。普通 Tab 到达测试窗口，inside、active、keyWindow、focused 均真，altKey 为假。合成草稿 A 到 B 在 x=258…1637、y=603…783 范围变化 10,482 像素，B 与 C 差 0 像素，页面加载计数 2 / 2 / 2。原生对话框、旧深色偏好保留、两档尺寸 28 张截图导出和进程回收均通过。[1.7 历史对照图](step-1.7-ui.md)保留原版本；本轮双端截图见本报告。
- **任务 1.8**　窗口切换、隐藏、恢复后分别走退出和关闭，4 个子进程均退出，端口释放。品牌页采集与中英文切换通过，浏览器外部请求、控制台错误及未捕获异常均为 0。合成 0.2.3 和新包的“新会话”“插件”“自动化任务”“工作区”四处文字像素差均为 0。只编译一次的合成探针分别在旧名与新名测试容器创建、无交互读取、清理，结果均为 0。另复跑 0.2.2 隔离测试包，运行前比对其原有合成助手与测试 Broker 的内置字节，在原编译路径临时切换相符的测试夹具，结束后已按目录身份还原。新旧浏览器对照的折叠按钮、列表框、输入区和标题行高均完全一致。

```text
ui-brand-official  disabled=true
preset-standard  disabled=true
preset-ptc  disabled=true
preset-minimal  disabled=true
preset-cordis  disabled=true
preset-chat  disabled=true
ui-cua  disabled=true
cua-runtime  disabled=true
mcp-manager  disabled=true
mcp-account  disabled=true
ui-connector-account  disabled=true
remote-connection  disabled=true
device-hub  disabled=true
ui-device-info  disabled=true
creation-recommendations  disabled=true
client-ui-creation-recommendations  disabled=true
plugin-recommendations  disabled=true
client-ui-plugin-recommendations  disabled=true
action-cards  disabled=true
client-ui-action-cards  disabled=true
deepseek-chat-import  disabled=true
session-log-deepseek  disabled=true
ui-settings-session-log  disabled=true
session-telemetry-otel  disabled=true
desktop-product-telemetry  disabled=true
product-analytics  disabled=true
```

### 规则、实现与用例

下表 D 为产品仓库的 `desktop/`，C 为共享仓库。每组失败证据另见[缺陷清单](bug-list.md)。

|规则|代码|实际检查|
|---|---|---|
|入口 1～5|D/src-tauri/src/portal.rs、trading.rs、portal_test.rs|D/scripts/test-actions.m、portal-flow.mjs，Rust 计时去重与手动刷新|
|入口 6|D/src-tauri/src/links.rs、browser.m、main.rs，D/web/browser.ts|Rust 目的地址测试，真实合成点击，iframe 权限检查|
|入口 7～8|D/web/browser.ts、server.mjs|D/scripts/test-web-units.mjs、test-portal.py，断流、401、双标签与刷新|
|测试 1～4、缺陷 1～6|C/packages/core/src 和 C/packages/ui/src|regression、storage-recovery、service-storage、orders、test-shell 等，详见清单|
|A3.1|D/src-tauri/src/market.rs、runtime/trading/trading-tools.mjs，C/integrations/public-broker.ts|Rust 重启预算、test-public-pipes.py、test-portal.py、独立产物扫描|
|A3.2～3、币安 4～12|C/packages/core/src/market 下的 common、metrics、hyperliquid、index、binance|market.test.ts、binance-market.test.ts、market-contracts.mjs|
|A3.4～6、币安 14～15|D/runtime/desktop-entry.mjs、trading/trading.patch.yml、trading-tools.mjs|check-trading-profile.py、check-packaged-runtime.py、upgrade-mock.mjs、parity.py 与双入口|
|币安 1～3、13、16|C/integrations/public-broker.ts、行情请求校验、assertStrategySource、三份路线图|market.test.ts、market-dialogs.test.ts、构建包扫描|
|币安补 1～7|C/packages/core/src/market/binance.ts、metrics.ts|binance-market.test.ts、脱敏公开结构重放和真实公开探测|
|总回归 1～4|D/scripts/build.py、check-brand.py、parity.py 与两份锁文件|以下命令、映像校验、三仓库的变更与报告|

### 运行记录

在 Apple 芯片 Mac 使用项目内的 Node 24.24.0、现有依赖和离线 Rust 缓存。以下命令分仓库执行，省略 PATH 和缓存目录前缀。网络命令为已执行记录，不应在某个请求被限制后再次运行来获取成功结果。

共享仓库

```sh
node scripts/build.mjs
node node_modules/typescript/bin/tsc --noEmit
node node_modules/vitest/vitest.mjs run --no-file-parallelism --coverage
node node_modules/vitest/vitest.mjs run --root packages/ui --no-file-parallelism
python3 -B scripts/test-public-pipes.py
node scripts/test-shell.mjs
PROBE_ROUND=20261225 node scripts/contracts.mjs
node scripts/market-contracts.mjs hyperliquid
node scripts/market-contracts.mjs perp
node scripts/market-contracts.mjs spot
```

产品仓库 desktop。先构建供测试的发行资源和独立测试包。下列脚本使用新的隔离目录，窗口脚本串行。Rust 的 5 个忽略用例由隔离脚本分别提供模拟目录和合成探针。安全脚本也由隔离框架传入本轮两个测试根和归属信息，不直接指向正式目录。

```sh
export CARGO_NET_OFFLINE=true DSH_UI_SEPARATE_TARGET=1 DSH_UI_REVIEW=1
node ../../trading-core/node_modules/typescript/bin/tsc --ignoreConfig --noEmit --module ESNext --target ES2023 --lib ES2023,DOM --moduleResolution bundler --strict --skipLibCheck --resolveJsonModule frontend/{main,shared}.ts web/browser.ts
python3 -B scripts/build.py --cached --app-only
node --test scripts/test-web-units.mjs
python3 -B scripts/test-portal.py all busy
python3 -B scripts/test-isolation.py
python3 -B scripts/test-upgrade.py quit close
python3 -B scripts/test-brand.py --brand
python3 -B scripts/test-portal.py clock
python3 -B scripts/test-brand.py --baseline
python3 -B scripts/build.py --cached
```

其中包括 `cargo test --manifest-path src-tauri/Cargo.toml --locked`，限定 profile 的 `--ignored --test-threads=1` 及独立的 harness_keychain_isolation，`build.py --negative-method`、`test-network.mjs`、`test-web-regression.mjs`、`security.mjs --deepseek-only`。图像对比另运行了 `xcrun swift -module-cache-path "$PWD/.build/clang" scripts/check-brand-text.swift`，传入 0.2.3 和本次隔离导出的 mac-expanded.png。

## 行情底座与接口证据

### 模型看见的工具与入口清单

隔离版的替身模型收到了以下列表。新建、预置合成 MCP 和两条升级路径都核对列表，未增加电脑操作、文件、终端或账户工具。工具对比使用预期清单。

```text
fresh 0 {"stage": "complete", "fail": [], "tools": ["ask_user_question", "market_candles", "market_funding_history", "market_orderbook", "market_overview", "web_fetch", "web_search"], "egress": [], "uploads": 0, "active": [], "reply": true, "presets": ["trading"], "auth": true, "received": true}
```

以下是发行资源的双端清单。direct 允许从网页发起，desktop 必须交给本机客户端。两个入口都提供连接和更换入口。录入和保存只能在客户端完成。

```text
mac {"pages": ["agent", "exchanges", "assets", "settings"], "actions": ["connect", "replace", "openBrowser", "openSafari"], "methods": {"view": "direct", "refresh": "direct", "disconnect": "direct", "validate": "desktop", "save": "desktop", "cancel": "desktop"}, "presets": ["trading"], "tools": ["ask_user_question", "market_candles", "market_funding_history", "market_orderbook", "market_overview", "web_fetch", "web_search"]}
web {"pages": ["agent", "exchanges", "assets", "settings"], "actions": ["connect", "replace", "openBrowser", "openSafari"], "methods": {"view": "direct", "refresh": "direct", "disconnect": "direct", "validate": "desktop", "save": "desktop", "cancel": "desktop"}, "presets": ["trading"], "tools": ["ask_user_question", "market_candles", "market_funding_history", "market_orderbook", "market_overview", "web_fetch", "web_search"]}
```

两端的合成对话分别查了 ETH 和 BTC，测试比较处理进程，不使用真实模型。15 个脚本化场景另测了 8 种参数或来源选择与 7 类策略草稿拒绝。覆盖网格、补仓、单笔、分批、移动止损、定投与自定义。这里固定了模型选择的参数，因此不能据此判断真实模型一定会正确选工具。策略来源校验是独立函数。当前没有交易执行器，后续开发草稿和执行层时必须继续接入并复测。

### 公开网络

旧的 1.6 探测与后来获准的本轮测试分开统计。前次出现 451 后已停止当轮请求，见[原记录](step-1a.md)。本轮只对补充指令指定的三个合约地址各做一次独立探测，使用随包 Node 和 `node:https` 直连，不使用代理、镜像或凭据，不重试。后续独立的工具契约用例只在探测成功后执行。

|GET 地址|批次|HTTP|合法 JSON|耗时|一分钟已用权重头|
|---|---|---:|---|---:|---:|
|data-api.binance.vision/api/v3/ticker/price?symbol=BTCUSDT|前次 1.6，未重复探测|200|是|3654 ms|未记录|
|fapi.binance.com/fapi/v1/premiumIndex?symbol=BTCUSDT|币安补-6|200|是|2099 ms|15|
|fapi.binance.com/fapi/v1/fundingRate?symbol=BTCUSDT&limit=1|币安补-6|200|是|1996 ms|无|
|fapi.binance.com/futures/data/openInterestHist?symbol=BTCUSDT&period=1h&limit=1|币安补-6|200|是|2229 ms|无|

真实公开工具回归共 17 次 HTTP 200。下表按请求顺序写出服务端响应头 `X-MBX-USED-WEIGHT-1M`，短横线表示没有返回。该值是当前地址一分钟内的累计权重，受其他请求和计时边界影响，不能把差值当作某条请求的权重。没有响应头的调用仍扣本地预算。本轮按代码扣减的币安现货、永续权重分别为 49 和 19，后者包含 3 次按每次 1 预留的费率相关调用。

|来源|请求次序|已用权重头|
|---|---|---|
|Hyperliquid|metaAndAssetCtxs、candleSnapshot、l2Book、fundingHistory|不适用|
|币安 USDT 永续|exchangeInfo、ticker/24hr、premiumIndex、openInterest、fundingInfo、fundingRate、klines、depth、fundingRate|17、18、19、20、—、—、22、34、—|
|币安现货|exchangeInfo、ticker/24hr、klines、depth|24、26、28、53|

公开结构样本在共享仓库 `packages/core/test/samples/`，共 19 份。包括 4 份 Hyperliquid、4 份现货、8 份永续、3 份独立连通探测。两次资金费率查询共用一种结构。另从公开 spotMeta 核实 USDC 和 USDT0 的资产编号是 0 和 268，对应交易对 @166。资产页对 USDT0 作估值别名，按返回报价换算，写明来源，不假定 USDC 等于 1 USDT。

- 公开行情请求与账户服务隔离。Rust 创建两条匿名管道，复用同一对端点，60 秒内重启上限 3 次。仅允许四个固定动作和按请求编号取消，帧限 16 KiB、并发 4、时限 20 秒。合成子进程及 PTY 未继承行情管道。真实管道测试覆盖取消、帧长、并发、超时和宿主退出。崩溃预算用短生命周期子进程测，不在用户进程上注入故障。
- Hyperliquid 永续以每分钟 720 权重控制。币安按每分钟现货 1200、永续 480 控制，统计 5 分钟 200 次，资金费率与周期另设 5 分钟 100 次。429 进入冷却，418 停止币安请求。上游不可达时不会换源或把过期缓存冒充最新行情。通过合成响应测试 403、418、429、451、超时、断网、跳转及格式变化。
- 币安仅接受白名单 10 个币种与可交易、USDT 报价的市场。永续还要求 PERPETUAL 和 USDT 保证金。现货给成交价，合约给标记价。持仓美元值是数量乘标记价的计算值。不支持 TRADIFI_PERPETUAL、币本位及 Hyperliquid 现货。
- K 线每次请求上限 499，工具计算最多 300 根，返回最近 30 根。仅以收盘数据计算 EMA、RSI、ATR、高低点和相对成交量。费率统计分开处理 Regular 和 Special，周期未列出时暂按 8 小时，最近两次常规结算的间隔不同则按实际间隔标注。现货费率不发请求，明确返回不适用。
- 预算和网络实现依据见共享层 ADR 0009 及[币安合约文档](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-usd-s-m-futures/api/rest-api/market-data)、[币安现货文档](https://developers.binance.com/docs/binance-spot-api-docs/rest-api/market-data-endpoints)、[Hyperliquid 限流说明](https://hyperliquid.gitbook.io/hyperliquid-docs/for-developers/api/rate-limits-and-user-limits)。

## 发行物、审查和回退

|项目|结果|
|---|---|
|版本及平台|MoneyAgent 0.3.0，macOS arm64，`com.wenruiwei.tradingagent.deepseek`，未做开发者证书签名及公证|
|应用|产品仓库 `desktop/target/aarch64-apple-darwin/release/bundle/macos/MoneyAgent.app`，磁盘占用 945.59 MiB（du -sk）。Tauri 报告的包大小为 827.63 MiB|
|安装包|产品仓库 `desktop/dist/MoneyAgent_0.3.0_aarch64.dmg`，475,899,961 字节，453.85 MiB。相对 0.2.3 的 464,509,065 字节增加 10.86 MiB，约 2.45%|
|安装包 SHA-256|`5259f7d53b5e09c6a891a189f65ebee0447b5d879e0be209f08262916c5e6063`|
|打包后检查|hdiutil verify 返回 VALID。制作映像的副本再次核对标识、版本与助手完整字节。未挂载试装。旧的 0.2.2 临时打包树改名保留在 desktop/.build/pre030-dmg-root-022，旧安装包保留|
|exchange-helper|110,544 字节，和 0.2.2-task15 对照包逐字节一致，SHA-256 为 `a0d022795cebad9fce16f2f0c5366e7f262c9655f53f1ddd7f6345265ac62978`|
|Harness 对照|0.2.3 的 43,469 个原有文件或链接中 43,467 项未变。修改 `desktop-entry.mjs` 和 `trading/trading.patch.yml`，只增加 `trading/trading-tools.mjs`。三项与产品源码相同|
|共享层锁定|两处 package.json 与对应 package-lock.json 指向 `59e6b37fb0b6bd521ac32b50fe70ba3abd5bb280`。核对桌面、运行资源、发行应用中账户与行情 Broker 产物和共享仓库 dist 的摘要|

### 提交与差异

所有仓库保持 `codex/step-1a`。范围中的前一提交是比较基线。可在各仓库用 `git diff --stat 起点 终点` 展开文件明细。报告自身的提交号随交付消息提供，避免在提交内容中自引用。

|仓库|起点 → 终点|差异小计|
|---|---|---|
|trading-core|`087a96df4cd23dad0355fdb2b53c6b2b269650ef` → `59e6b37fb0b6bd521ac32b50fe70ba3abd5bb280`|59 文件，+2432 / −74|
|trading-agent-deepseek|`4c3af76d95f057bbc4257d9f3a157af5cfa089eb` → `265e11d07ccbd1b51128e2542a4fce3f8d2e7228`|45 文件，+2266 / −72|
|trading-agent|`d0fd7b72016f2d9b3db389376d71b7d44e785c3d` → 本报告所在提交|21 文件，+702 / −14，含 10 张 PNG|

共享层按双入口 `3f773fd`、账户修复 `399ac5b`、行情底座 `80af174`、币安 `cddc1e1`、旧快照 `82d0766`、按钮回归 `4bf7fb5`、声明文件 `59e6b37` 分开。产品先提交双入口 `5680919`，再提交行情宿主与锁定。无需改动 Claude 的锁。

### 规格问题、未解决项及处理

1. A2.6 原先用五分钟固定窗口计数，容易被系统遮挡或首个信号落点干扰。本轮按新指令以有效信号为准。后台 4 分钟单记观察，不作为通过条件。外观同步根据界面改造第 10 节改为断开同步。Safari 遵循升级文档第 9 节，不申请远程自动化。
2. 早期三个工具的验收口径只适用于旧对照包。0.3.0 按 A3.6 必须恰好七个。当前默认配置和预放的合成 MCP 均验证。插件页仍存在。随包 `dsh-plugin-manager/lib/index.js` 的 installBundle 可安装包，`dsh-tools/lib/index.js` 的 register 和全局候选合并机制允许无作用域的插件贡献工具。推断用户另装插件有机会改变清单，不能把当前实测当作任意第三方插件安装后的保证。没有安装第三方插件。建议后续单独决定是否限制安装或强制运行时工具白名单。
3. 测试目录留存触发上限后，清理器找不到足够的可核验归属目录。它报“缺少可核验归属的失败目录，保留现场”。达到本轮三次上限后跳过清理旧目录，保留无法确认归属的目录。影响是失败现场可能多占磁盘，并在下一次有其他错误时附加清理告警。最后成功轮次的独立测试根均按自己的归属信息清理。
4. 首个集合式公开测试命令被自动审批拒绝，原因是遇到访问限制后仍可能继续发请求。改为直接访问、失败即停止相关探测并记录，未要求开放完全访问。没有切换网络出口。接口连通仅代表测试时点。
5. 覆盖率按模块汇总。单文件中 parsers.ts 分支 80.64%、service.ts 分支 78.89%、行情 hyperliquid.ts 行 89.65%，对应文件单独看仍有缺口。storage.ts 行 100%、分支 94.87%。保留原阈值及失败用例。
6. 只在隔离环境运行。未测真实 Safari、生产设置和账户、真实模型的选工具行为、系统默认浏览器打开后的行为及实际交易。未测试已安装 0.2.3 的真实数据在新版升级或回退后的兼容性。未制作用户验收助手，未进入后续任务。币安行情给其他用户使用前须完成企业数据许可审查。

### 交 Claude 审查后，由用户决定是否执行

1. 当前无需更换安装。先核对 DMG 的摘要。后续确需尝试新版时，先正常退出应用，保留 0.2.3 应用和安装包，并在应用完全退出后另建带时间戳的数据目录备份。禁止覆盖以前的备份。
2. 用户决定试用后，在设置的“网页版”分别选择默认浏览器和 Safari，预期网页标题为 MoneyAgent。新建一条无敏感信息的会话，另一侧无需刷新即可看到。刷新后能继续使用。登录链接不发给他人。
3. 用户自行测试三个询价场景。直接问 BTC 价格应默认 Hyperliquid 永续，指定币安 BTC 现货应看到最新成交价，指定币安 BTCUSDT 永续应看到标记价。对照同一时刻官网的对应字段和计价币。明确要求 Hyperliquid 现货应提示暂不支持。上游失败时应告知没有数据，不得改用别家价格。
4. 在两个入口核对相同的账户与资产。如果出现凭据授权弹窗或数据数量减少，不授权、不输入、不覆盖数据，退出后保留现场。关闭窗口后网页应可继续使用，⌘Q 后显示服务停止。
5. 本轮没有安装操作，不需要现在回退。将来若只遇到程序兼容问题，正常退出新版后移开新版应用，恢复保留的 0.2.3 应用或从已验证的 0.2.3 映像重新复制。不要在新版运行时更换应用，不自动还原或删除数据。怀疑数据异常时先停止并核对独立备份，再决定是否恢复。
