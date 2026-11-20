# 整体路线图

更新日期：2026-11-20。

## 已完成

- DeepSeek Harness 部署、目录整理及独立 Tauri Mac 客户端基础设施。
- 将 DeepSeek 目录完整备份，清单含隐藏项、不展开 node_modules，共 47171 条；核验无差异。
- 用 git subtree split 保留 DeepSeek 两次原有提交历史，建立私有 trading-agent-deepseek；本地文件位置不变，原代码/功能配置不变，只增加文档和独立忽略规则。
- DeepSeek 本轮 start/status/stop、端口释放及桌面构建路径核验通过；没有缺失外部依赖警告，仅由既有 Harness 进程读取获准的外部依赖。
- 最终 DeepSeek 清单有两项运行时日志/临时目录被程序自动轮换，备份保留旧条目；没有手工删除或恢复，产品源码与功能配置未变，详见该产品 README。
- 新建私有 trading-agent-claude，先写中文方案，再实现 Electron/TypeScript 基础代码；类型、五项离线测试、App/DMG 构建通过。
- 整体仓库改为纯方案文档，忽略两个产品目录，删除旧 Claude 占位；DeepSeek 专属架构、路线图和决定已迁移到其独立仓库。

## 进行中／阻塞

- Claude 运行验收未通过：原生 claude 的解包路径不正确，Electron 单实例 socket 指向系统临时目录，违反 App 数据目录限制。
- 本次已停止继续启动，未直接访问外部临时目录；测试进程已清理，~/.claude 目录元数据未变。
- 界面、无 Key 引导、正常退出、重启设置保留和完整全新运行仍待验证；构建产物不能视为可用产品。

## 下一步

- 在用户允许继续后处理 Claude 打包和临时 socket，再完成运行验收；由使用者自行测试真实 API Key 与实际对话。
- DeepSeek 旧部署的外部品牌插件和外部工作区、App 约 839 MiB 的瘦身、签名公证等留在 DeepSeek 产品路线图跟进。
- 根据个人体验决定产品迭代，本轮没有交易开发或模型请求。

## 待定

交易市场、交易风格与频率；两个独立产品如何共用数据、模拟盘、执行、风控和回测核心库。Claude 已选择 TypeScript SDK，不再将 SDK 语言列为待定。默认模拟盘，真实资金须人工确认。
