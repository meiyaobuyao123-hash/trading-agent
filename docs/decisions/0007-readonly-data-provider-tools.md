# ADR 0007：两产品复用只读数据源 Tool 层

- 日期：2026-11-23
- 状态：方案待用户确认；没有产品实现或共享依赖升级。

## 背景

用户要求GMGN、HyperTracker查询能力及AiCoin预留，两App共用供应商Key，但Key只在本产品Keychain/Broker。需要避免重复provider实现、供应商Skill扩大权限及两App分别请求导致封禁。

## 方案决定（待确认）

共享仓库设计框架无关provider和15个精选Tool，首批GMGN5+HyperTracker4、AiCoin6预留。Claude进程内MCP、DeepSeek产品Cordis插件通过受限通道调用Broker，不改Harness包源码；数据Key不进Agent环境。拟40/40/20预算，TMPDIR无密钥协调器同步短期额度/冷却，月计数各产品自己保存。GMGN429立即停止同组出站，不自动重试；不做任何供应商写接口或采集器。

细节和研究依据以共享仓库[业务第12节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/business-spec.md)、[技术第14节](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/tech-spec.md)与[ADR0007](https://github.com/meiyaobuyao123-hash/trading-core/blob/main/docs/decisions/0007-readonly-data-tools.md)为准，不在总仓库复制实现。工具固定schema/路径/截断便于强制只读，Skill指令本身不能做权限边界。

## 后果

减少重复认证、归一化和限流逻辑，未来采集复用接口；新增跨进程协调和两产品适配成本。共享Key的第三方调用不受本机控制，套餐/账期未知须暂停或核对，不能保证本机估计等于供应商余额。HT暂称Surge，GMGN100U资格不证明套餐，AiCoin未开通；不得以猜测填额度。数据、商业许可和模型隐私风险见共享ADR，测试仅合成或用户自行录制且先自动去敏。

已另批准的币安`.agent-trading`持Key自动交易政策保持，不适用于本数据源service；原M1只读连接/Broker保持。下一步等待用户确认工具范围、预算/协调和GMGN本地月预算，然后另行开发，不能把文档审查算作新功能验收。
