# 共享核心库讨论

**尚未开始实现。** 共享方案已移到独立私有仓库 [trading-core](https://github.com/meiyaobuyao123-hash/trading-core)，本地目录为大文件夹下的 trading-core/；本处只保留入口，不作为产品运行依赖。规划框架无关TypeScript core和React ui，先做只读连接/资产；方案待检查点确认。数据、模拟盘、执行、风控、回测与审计的后续代码也遵循框架无关原则，风控在Agent之外强制执行，真实资金接入须人工确认。
