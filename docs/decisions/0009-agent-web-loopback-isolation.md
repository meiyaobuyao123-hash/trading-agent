# ADR 0009：开启Agent联网，以系统profile阻断回环

日期：2026-11-23。用户批准两个产品自主搜索/读网页，无需逐次审批；同日明确接受Agent全部IPv6出站禁止的代价。交易功能仍仅方案，本次不修改trading-core或升级共享SHA。

## 决定与原因

Claude加入WebSearch/WebFetch，工具层对字面本机/内网/链路本地/.local和非http(s)地址给出拒绝；两个SDK权限入口共用校验。网页/搜索结果为不可信数据，UI继续textContent。DeepSeek保持官方deepseek-official/http和Agent preset默认开启，不改包、不换抓取器、不加插件。

修复前DeepSeek发行版默认可访问本机回环，合成测试已确认。两产品只给Agent/后代profile加入同一条显式地址族规则：`deny network-outbound`下`require-any(remote ip4 localhost:*, remote ip6 *:*)`。macOS26.6.2的泛型localhost规则漏IPv4映射，泛型ip/ip6组合还会漏IPv4；最终显式规则对两profile12项网络测试全部通过。任意数字IP/CIDR过滤编译不支持，不假称全面内网防火墙。

## 代价与边界

禁止Agent访问IPv6-only网站；IPv4公网HTTPS仍可用。非回环IPv4私网、域名解析到私网/本机其他网卡、其他未验证通道仍有残余风险。限制不套在宿主、Broker、WKWebView/renderer，不关闭现有文件沙箱、审批或内置隔离。Harness普通workspace-write命令默认不逐条审批，ask主要用于升级申请，必须依赖外层系统边界而非模型自觉。

与共享ADR0006交易Key方案叠加：未来同Agent联网及持Key会增加提示注入、误交易和公网泄漏风险；回环拒绝不是硬风控或防泄漏保证。是否分研究/交易Agent待用户决定。只读连接/Broker/数据源Key边界不变。搜索/辅助处理及内容上下文可能增加API费用，未做真实请求或账单测试。

## 验收入口

产品详见[Claude ADR0006](https://github.com/meiyaobuyao123-hash/trading-agent-claude/blob/main/docs/decisions/0006-web-tools-loopback-isolation.md)、[DeepSeek ADR0007](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/main/docs/decisions/0007-web-loopback-isolation.md)。结果区分通过、失败修复、未测，不以网络探针代替真实模型会话；真实Key由用户自行输入验收，助手不访问3080或既有本机服务、不读填Key。发布包重建状态以产品记录为准。

## 本轮产品提交与安装包

- Claude：`0e40855a2c3ce32a39c1d508a2953e2cc0433975`，已推送main；App/DMG重新构建、映像校验通过，逻辑大小683.58/326.18 MiB。
- DeepSeek：`7ebbe2c4ed12f69f6f3ff71df50253ddff31f0d7`，已推送main；生产App/DMG重新构建、映像校验通过，逻辑大小918.40/581.91 MiB。

两产品仍为未签名0.2.0，安装包不提交Git。没有启动有用户凭据的正式发行目录；当前已运行旧实例需用户退出后重开新App才会使用新规则。没有停止任何其他既有服务。
