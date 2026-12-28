# MoneyAgent 0.11.0 验收记录

**未交付。系统按域名隔离尚未通过。** 从 0.10.0 分支对应提交独立创建三个 codex/binance 工作树。[规则与结果](规则对照_0.11.0.md)随实际测试更新。正式数据、密钥及主线保持原状。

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
