> 历史记录，已由 V3.1 取代。旧测试不能证明平台下单可用。见 [当前进度](进度_0.15.0.md)。

# 0.15.0 复查提要

请先检查未开放的原因。0.14.1 继续使用，0.15.0 无安装标签。三个仓库均看 `codex/0.15.0`。本轮 [验收表](MoneyAgent0.15.0验收报告_V1.0_20261231.md) 和 [测试时间](测试时间_0.15.0.md) 区分了不同层次的证据。

## 建议阅读顺序

1. trading-core 的 `packages/core/src/trade/{types,ledger,broker}.ts`。看策略版本、意图编号、累计成交、隔离账本、未知结果、未保护仓位与止损补挂。对照 `packages/core/test/trade15.test.ts` 和 `scripts/trade-crash.mjs`。
2. 同目录 `activation.ts`、`session.ts`、`adapters/` 和 `integrations/trade-broker.ts`。重点核对身份、限额、确认有效期、平台差异、模拟和实盘的隔离。策略侧看 `strategy/ports.ts`、`strategy/trade-draft.ts`、`integrations/public-broker.ts`。
3. 客户端 `desktop/src-tauri/src/{execution,market,trading,main}.rs` 和共享层 `native/trade-helper.swift`。交易服务以独立进程启动，当前仅提供两种查询。检查 `desktop/scripts/{parity,check-trade-package}.py` 和交易助手指纹。
4. 界面见 `packages/ui/src/trade.tsx` 与 [四组组件对照](ui-0.15.0/)。演示状态来自合成测试，正式版未增加开通按钮。

## 请优先审查的三处

- 受保护钥匙串需要有资格的签名身份。随机合成写入失败，状态 -34018。不能为了解除阻塞改用明文、旧凭证或削弱身份核对。
- 会话至交易服务的生产写通路、协议级断点、到期后的真实减仓、平台核对及删除授权仍缺完整闭环。避免将通用模拟响应当作五家真实协议验收。
- 富途的加密连接和基金授权有外部前提。还需验证极端时段的止损与部分成交、协议变化、订单冲突及人工接管。
