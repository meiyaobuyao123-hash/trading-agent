> **12 月 29 日复查**　以下保留上一轮结果。原 17 项失败、19 项未做的最新状态，以[收尾复核](0.11.0收尾复核.md)和[公开核对](0.11.0收尾公开核对.md)为准。联网限制按用户决定原样保留。

# MoneyAgent 0.11.0 验收记录

**失败或未做。新增币安行情不能在 App 中联网，现货全量验收未通过，独立浏览器悬停失败。两轮长测不能提前判通过。构建仅供审查。** 从 0.10.0 分支对应提交独立创建三个 codex/binance 工作树。[规则与结果](规则对照_0.11.0.md)随实际测试更新。正式数据、密钥及主线保持原状。

## 第 0 步

共享层 9ebe14f。2026-12-28 UTC 执行 `node scripts/binance/probe.mjs`，五域共 42 个请求各一次，均为 HTTPS GET 200。测试只用公开行情地址，curl 忽略配置文件和代理，不跟随跳转。精简 JSON 及逐件压缩文件指纹保存在共享仓库 `testdata/binance-20261228/probe.json` 同目录。可离线运行 `node_modules/.bin/vitest run catalog-policy` 校验。14 项通过，tsc 通过。探测脚本首次执行在发出任何请求前变量作用域冲突，修正后才发出这 42 个请求。

| 来源与官方依据 | 返回的记录数及差异 |
|---|---|
| [U 本位](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-usd-s-m-futures/api/rest-api/market-data) | 983 条，普通永续 705、TradFi 274、交割 4。838 交易中，144 结算中，1 待上市。按 underlyingType 合计 COIN 706、INDEX 3、美股 224、港股 18、韩股 8、内地 2、台股 4、商品 10、外汇 4、上市前 4。INDEX 不推断为 COIN |
| [现货](https://github.com/binance/binance-spot-api-docs/blob/master/rest-api.md) | TRADING 1,389 条，2,631,163 字节，无需上调上限。权限组 261 返回 131 个候选，编号本身不证明证券身份 |
| [币本位](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-coin-m-futures/api/rest-api/market-data) | 30 条，永续 20、两季交割各 5。状态字段 contractStatus。无独立 tradingSchedule，主动成交用 takerBuySellVol，统计按 pair 查询 |
| [期权](https://developers.binance.com/en/docs/catalog/core-trading-derivatives-trading-options/api/rest-api/market-data) | 1,616 条，CRYPTO 1,526、COMMODITY 90。持仓量须指定 underlyingAsset 和 expiration |
| [Alpha](https://developers.binance.com/en/docs/catalog/advanced-trading-alpha-trading/api/rest-api/market-data) | 1,478 个交易对，624 个交易中，690 个代币。仅文档列出的 6 个行情路径，含官方列出的 token/list |

每分钟自限权重 480、1200、480、80，分别取上述四张表 2400、6000、2400、400 的 20%。Alpha 无同类权重证据，暂按每分钟 60 次本地限额，不声称为官方的 20%。统计接口单域每五分钟 200，普通查询预留四分之一给提醒。

### 规格问题

实测 `sandbox-exec -p` 编译 remote ip 或 tcp 的域名、数字 IPv4、CIDR 过滤均退出 65，只能用 * 或 localhost。既有账户连接和公开行情共用 fapi.binance.com，见共享层 network.ts。拒绝为此放开通用网络或改变账户边界。新接口在独立代码中先做公开探测和样本测试，应用层地址检查不算操作系统级隔离。

## 从 0.10.0 到审查构建

本次恢复的分支没有切进原始工作目录。两版都使用 Node 24.24.0、Harness 0.4.0-rc.1、应用标识 `com.wenruiwei.tradingagent.deepseek`。旧 3080、Claude 和正式安装没有改动。0.10.0 的逐项核对、未测项、会话兼容性和回放见[进度](进度_0.10.0.md)与[原报告](step-0.10.0.md)。其最终代码长测使用独立隔离数据，未与先前轮次合并。先决条件没达成前不运行 0.11.0 的线上提醒。

| 阶段 | 主改动 | 证据与边界 |
|---|---|---|
| 1 · 品种与时段 | 共享层 7344f6b。market/catalog 下的 catalog、session、quotes、format 及 integrations/market-store。按需更新、离线标时、现货代码表、代码计价碰撞、前缀倍率、交易时段、疑似拆股、资金费率 | 此阶段累计 26 条目录测试通过。与股票代币同名的合约独立分类。只查合约和代币不会给出真实股票价格 |
| 2 · 搜索与榜单 | bd0a413。explore 新增代码搜索、加密及传统品种榜单、持仓分项、其他来源提示 | 累计 33 条通过。只提示可用市场，拒绝自动换源。保留原十币结构。交易时段按交易所发布，不按电脑工作日猜测 |
| 3 · 其他市场 | 73766c2。all、format、quotes 覆盖币本位、交割、期权、Alpha | 累计 41 条通过。按合约面值换算，期权使用原始 IV 和最接近指数价的行权价。限制返回条数和文字长度 |
| 4 · 证券报价 | 共享层 7a72ead 和产品 16850b5。data/equity、providers、原生 provider-helper 以及 sec_quote | 累计 43 条通过。仅对模拟服务核对美股、港股三种路径，未读取真实凭据。只收只读 API Key。密钥保留在已有单独数据源路径，网页不得录入。没有把 tokenized-assets 的映射接通无密钥行情进程 |
| 5 · 提醒 | 共享层 e7a9f33，产品 e0f3fb0。catalog-client、catalog-worker、public-broker，strategy 下的 validate、watch、journal，设置和策略页 | 新工具 5 项。展示来源和交易时段，证券筛选包含 TradFi。提醒用合约标记价或两次不同现货采样。策略和订单草稿的拒绝反例逐项通过。行情读不到时不能把判断记为输赢 |
| 6 · 验收 | 共享层 4c49b90。修正提醒标题换行、复选框对齐，补行情反例、原生界面比较、独立复算、迁移测试 | 数量见下表。新增接口的探测、录制和模拟验证与产品联网授权分别记账。未达标处没有用旧行情或模拟数据顶替 |

### 应用实际能做什么

- 发行包锁定了 44 项工具。保留既有 BTC、ETH、SOL、BNB、XRP、DOGE、ADA、AVAX、LINK、LTC 的现货和永续简称入口。0.10.0 已有的币安路径和账户路径不因此获得新增权限。
- 新增的查询通过单独的 JSON 管道发送，目录进程不能派生下级进程、接触账户或交易数据库。宿主以 `offline` 启动它，并禁止该进程网络进出。实际调用可能返回“公开行情网络隔离尚未通过验收”或“独立公开行情进程不可用”。新增查询、盯盘和自动行情核对都不能按线上可用验收。两个入口的合成截图仅验证显示和交互。
- 需要决定是否允许用单独的行情进程执行域名、方法、参数与跳转检查，并保留原有网络权限。这个方案不提供系统级专属域名隔离。坚持原验收标准时需要另行设计能够强制分流的系统方案。此次没有替用户降低标准。
- 证券报价走另一条受控的模拟验证路径。[美股文档](https://developers.binance.com/en/docs/catalog/advanced-trading-stocks-trading/api/rest-api/market-data)及[港股文档](https://developers.binance.com/en/docs/catalog/advanced-trading-hk-stocks-trading/api/rest-api/market-data)之外没有新增认证接口。未用真实凭据验证股票报价。没有加真实买卖、账户交易、提现或转账功能。

### 股票代币和核对范围

`bstocks.finance` 连接时返回 curl 35。按停源规则不重试。候选 131 个，公开补充名单记录 69 个，直接确认底层代码和地区的仅 6 个。依据包括[币安公告](https://www.binance.com/en/support/announcement/detail/4fea39f8b6e54e1b88e388fc90ce323e)、[公开介绍](https://www.binance.com/en/blog/markets/802042990024566559)、[腾讯代币页面](https://www.binance.com/en/trade/TENCENTB_USDT)。未核清的标的、地区、乘数留空。权限组辨识和随包名单使用交叉检查，不能当成两份官方完整名册。暂时停牌仍出现在权限组且状态为 BREAK 的反例通过。如两个表同时移除代码，仍缺少区分暂停、改名与真正退市的证据。

## 真实公开行情核对

`scripts/binance/survey.ts` 的检查和首轮 42 个接口的单次探测分开进行。仅允许列明的公开 GET，超时的域名没有重试。见[各次检查摘要、抽取代码和未核对逐项原因](0.11.0-public-results.json)，文件 SHA-256 为 `12611853103255aec103e3a845ccc3d090b5f526d16c373a82648ee9d5e4b698`。

| 类别 | 实际统计 | 判断 |
|---|---|---|
| U 本位 | 交易中 838/838 价格，379/379 组 1 小时线，含首轮 273 个在交易 TradFi，另有 2 个非普通加密标的、100 个加密随机项和 4 个交割 | 首轮交易中 TradFi 的未抽取数为 0 |
| 币本位和交割 | 30/30 价格，30/30 组 1 小时线。币本位有 20 永续、10 交割 | 两域交割合计仅 14 个，均纳入 |
| 期权 | 20/20 个合约的标记价解析成功 | 没有将标记价复核写成期权 K 线检验 |
| Alpha | 20/20 成交价和 20/20 组小时线 | 冻结样本之外另作随机实测 |
| 现货与股票代币 | 本轮 data-api.binance.vision 获取代码表超时，curl 28。第 0 步记录的 1,389 行全部列为未复核，含 131 个候选。没有逐个发请求 | 100 个现货小时线随机项及全量 bStocks 不通过。不能用第 0 步历史快照补齐 |
| 网页 20 项对照 | 必含 5 个同时刻的 bStocks 价格，现货域名已停 | 未完成。没有网页两边时间和误差证据，不能声明偏差不超过 0.5% |

457 个有返回的 GET 传输耗时 P95 为 4,398 ms。工具从发起到结果的 P95 未验证。加权用量计数分别为 U 本位 769、现货 40、币本位 71、期权 10、Alpha 42，覆盖整轮 22 分钟左右，含发起前占用的预算，不能当成单分钟值。已解析的批次里未记录格式异常。没有用代理、镜像或网站内部接口。

## 测试记录

| 检查 | 结果与复现 |
|---|---|
| 核心与 UI | `tsc --noEmit` 通过，`vitest run --coverage` 31 文件 444 项全过，行 96.34%、分支 86.89%。UI 另跑的 9 项属于重复验证，未加进总数 |
| 公共契约 | `node scripts/contracts.mjs` 21 个通过，含 Hyperliquid 公开测试环境 3 个。无账户查询 |
| 回放 | `scripts/acceptance/history.mjs` 九种类型 × 永续与现货 × 1,000 个随机起点 × 500 根，合计 900 万根。逐笔重算 136,066 笔模拟成交无差异。9,028,357 次比对，含 648 个极端片段、323 个跨多格片段，六种故障按脚本顺序各出现 3,008、3,061、3,001、2,965、3,019 和 2,946 次。使用原冻结样本，仍是 Hyperliquid 模拟策略，不消费币安价格 |
| 旧数据 | `scripts/acceptance/legacy.mjs` 的 0.9.0 基线和 `--binance` 的 0.10.0 基线通过。恢复旧备份、另存新提醒和 SQLite 完整性通过。test-strategy-upgrade.py 读取合成旧草稿通过 |
| 行情复算 | outputs.ts 生成工具结果，review.mjs 只读冻结样本和结果，21 个比较项通过，含重复核对的字段。独立重算涨跌、溢价、RSI、ATR、EMA、量比、榜单、平值、持仓比和交易时段。acceptance/check.mjs 3 项通过 |
| 破坏性反例 | `scripts/binance/mutations.mjs` 先跑 25 个基线测试。10 处预设错误各自触发失败，测试临时副本均已还原。覆盖分类、后缀误识别、休市、夏令时、倍数、周期、特殊费率、双采样、策略限制和密钥去向 |
| 提醒与异常 | catalog-watch 的 15 项包括两市场逐个检查 11 个指标和草稿拒绝。catalog-recovery 8 项覆盖权限组停牌、时间偏差正负五分钟、断线恢复、开盘时段补查、慢响应、字段异常。catalog-policy 拒绝额外头、跳转和半截 JSON |
| 30 条提醒 | `long-watch.ts --fixture` 30 条同时运行，15 条 TradFi。合成时间跨开收盘，20 次触发，漏报、误报和缺失分钟数均 0。真实 24 小时未做。复核入口见共享层 scripts/acceptance/README.md，成交价 K 线不能证明标记价从未穿线 |
| 构建复查 | test-web-units.mjs 30/30，test-deployment.py 5/5，check-2c.py 15 个只读协议，检查 46,179 个文件。check-brand.py 与发行包对比、parity.check 和缺失 refresh 反例均通过 |
| 原生及浏览器界面 | test-workflow.mjs 两种入口模式 × 两种尺寸，开关和证券筛选通过。独立 test-shell.mjs 中一项悬停失败，命中按钮但未取得 hover。既有同问题三次上限，不降低断言。两项没有送达原生窗口的悬停记录为无效 |
| 升级和退出 | test-upgrade.py quit close 独立窗口检查通过，包括 prior 的 0.10.0、v041 的 0.4.1、旧样本的本地替身和回退。先前版本识别误差见问题清单。合成钥匙串探针通过。未访问现有条目 |
| 门户与伴随进程 | test-portal.py all busy 通过，合成模型和账户。24 条 HTTP 拒绝用例均符合预期。网页刷新、第二个标签、占用端口、断开、清理回收单独验收。clock 在单入口和双入口各采到 10 次有效信号，逐次均 1 个账户请求、1 次 Broker 调用。隐藏后 240 秒共 2 次请求，外壳加载计数始终为 1，5 个子进程与端口已回收 |
| 隔离 | Rust 14 + 4 + 1，含平常忽略的 5 项。合并后 365 路径、26 项停用、13 包未加载。拒绝旧配置反例、文件金丝雀及 PTY 验证通过。网络 7 项通过，含自建服务 IPv4、DNS 回环、IPv6、映射地址和 curl 拒绝。两个隔离根合成密钥 8 个反例全部拒绝。隔离-10 为“正式版运行中，未比较”，未计为通过 |
| 真实对话 | [15 条题目](../test/对话测试_0.11.0.md)与第十五节逐字相同。安装后用户执行，目前未跑。0.10.0 分三遍的真实对话测试同样未运行 |

### 工具与兼容性证据

- `check-catalog-contract.py` 按 V1.2 提取九项完整行情定义及其参数，逐字核对 SHA-256 `9c31f141e0c6bbf0e72e46395a2f6cc8f3f78afd963abbb07b75f453c4d64eca`。另逐项比对八个明确替换点和其余未改尾部，code 和 date 定义位置调整但内容相同。
- `test-tools.py` 44 项各测正常、错误输入、上游不可用，合计 132 项合成测试，82 帧经过产品管道。不能把合成服务成功写成线上请求成功。
- `test-portal.py all` 记录的两端系统文本均 3,504 字符，指纹 `cc081d09b8e682093a7d855cd4598976157c1f464f2754dd0d9a6b1f1c9837bf`，与实测 0.10.0 相同。44 工具序列均为 31,000 字符，指纹 `b86935cfb51ba0f33c1099ce499ecbda52ae8cabca93b91e12d7254cba20abc1`。
- `build-without-catalog.py` 在单独临时目录实际构建了不带新增行情模块的对照包，39 项工具与 0.10.0 工具脚本逐字相同，旧工具和双端一致性检查通过。最终去域名断言实际发现 public-broker 和 broker 均含原币安域名，退出 1。原工具说明本身含 binance 参数。“保留这 39 项说明”和“删除所有币安参数、域名及界面”冲突。保留失败和原授权边界，未把对照包作为发行包。
- 这次将与 39 数量绑定的断言调整为分版本的 39 或 44，并检查清单精确内容。升级替身按版本分别处理两套会话接口。图像用例保留原 62 张原生图和 56 张网页图，新增卡片不占原配额。没有更改对比度、时间阈值、异常拒绝或生产沙箱。

## 安装包与隔离结果

审查构建所在目录为 `.wt/binance/deepseek-agent/desktop/`。仅构建和校验，没有签名、公证、安装或启动正式版。

| 核验对象 | 相对路径或依据 | SHA-256 |
|---|---|---|
| 应用 | `target/aarch64-apple-darwin/release/bundle/macos/MoneyAgent.app`，普通文件逻辑大小 872,761,075 字节。右侧为 Contents/MacOS/deepseek-harness-desktop 主程序摘要 | `c239e6b39aff7c130d540ff67343d49e23250db24b0a5f5a9716ce8f47070989` |
| DMG | `dist/MoneyAgent_0.11.0_aarch64.dmg`，471,959,573 字节，hdiutil verify 通过 | `6bb97c5993e688219cd9afdb5f966b8206cd9edfb3b27230f1ec62363f0500b2` |
| exchange-helper | 逐字节核对原始助手 | `a0d022795cebad9fce16f2f0c5366e7f262c9655f53f1ddd7f6345265ac62978` |
| data-helper | 与旧版相同 | `bc563da8106abe8940066362a89f89ec388773e1b6b2beea867ad91da063b1f0` |

保留的审查副本位于 `dist/0.11.0/MoneyAgent.app`。已与发行构建逐项核对 51,578 个条目的相对路径、权限、链接目标和普通文件 SHA-256。对按路径排序的清单计算 SHA-256，得到 `2ac5d4be05d2f8e33b6d31b54b09837e7c92ca004992856b089c9aa7f833ce14`。

`bash scripts/build-mac.sh --cached` 已核验应用内资源、4 处共享锁定和版本标识。第 5 步和最终共享层资源逐文件对比，只有 ui.js、style.css 和 revision 不同。行情、账户、策略和数据 Broker、provider-helper 与工具列表不变。

门户拒绝测试按预期结果分组，全部为隔离服务的合成请求。

| 状态码 | 测试名称 |
|---|---|
| 401 | strategy-no-login、replay、forged、no-token、no-stream-token、wrong-token、cookie-only、expired |
| 403 | strategy-privilege、strategy-frame、host、static-host、origin、origin-missing、origin-null、validate、save、cancel、appearance、other、constructor、bad-action、bad-id |
| 413 | oversize |

### 长测交接

2026-12-28 04:12 EST 只检查两个隔离长测的计数。原 0.10.0 轮次 6,243 个有余额的采样、27 笔成交。最终轮次 343 个采样、2 笔成交，10 次中断和 10 次恢复，12 次 curl 35。两轮均未产生结论文件，未发现 429、四种活动项缺失或对账失败。不同代码的两轮不相加。

- 首先在 `.wt/agent` 按[恢复记录](进度_0.10.0.md)核对两份独立的 result 和逐笔记录。若最终轮发现差异，应先修复、重建并重新计满时间，再将修正同步到后续分支。
- 新的 30 条提醒长测未启动。工作树内备有 `scripts/binance/long-watch.ts`，只跑了合成分支。真实测试需以审核后的 0.10.0 数字摘要作前置条件，另建目录并连续跨过实际开收盘。没有设每日定时回写或推送。

截至 12 月 28 日 04:24 EST，原轮有 6,314 个带余额的采样，最终轮 414 个。最终轮有 13 次中断与 13 次恢复、3 笔模拟成交。两轮活动项和余额对账异常均为 0，均未出最终结果。最终轮预计最早于 12 月 29 日 03:16 EST 后复核。没有设置自动改仓库的任务，自动审批拒绝了每日回写和推送，原因是未授权持续每天执行。再次核对时以实际运行记录为准。

## 最后一轮验收与提交

- [规则表](规则对照_0.11.0.md)共 122 项，86 通过、17 失败、19 未做。19 项中 15 项为留给用户的实际对话，另 4 项为币全-1-5、1-7、6-2、12-10。统计按整条规则计算，不把模拟、指标分项和截图重复算成验收条目。
- `test-isolation.py` 最后一轮退出 0。原生两项 WebDriver 流程通过，重启保留主题，App、Harness、Broker 均退出，端口释放。只导出通过安全检查的隔离图像。原生与网页分别用 `scripts/acceptance/ui.mjs` 核对 80 和 74 张，另有 44 张组件图。[界面索引](ui-0.11.0/README.md)共 198 张。核对了每个文件名、拼图宽高、内容尺寸、异常标志、横向溢出和索引链接。仅代表合成数据下的结果。
- 提交对照见下表。总仓库列的是写入本次验收结论前已推送的方案提交，产品和共享层列出本次审查代码的完整编号。为避免自引用，归档这份报告的总仓库提交以 `git log -1 --format=%H codex/binance -- docs/reports/step-0.11.0-binance.md` 获取，另在交付消息给出。没有合并 main。

| 仓库 | 0.10.0 · codex/agent | 0.11.0 · codex/binance |
|---|---|---|
| trading-agent | `353b7d16e31e20da0a1ac9da8ec964ffd1bf4b12` | `836c9cfd70056af4081d12e690c37c120b839dd5`（方案） |
| trading-core | `541ce4635e0d9818bfe2d37dd64a6286d8054d7a` | `4c49b90ca5b0e41f171f4c1587f5509a22423dbb` |
| trading-agent-deepseek | `7238229ecfa595b5bc879906b59286f3d6253265` | `7729391a524124488924db5991d48fcf368e7823` |

参见[问题记录](bug-list.md)和[一页总结](总结_0.11.0_20261228.md)。目前供 Claude 审查，未达到安装条件。
