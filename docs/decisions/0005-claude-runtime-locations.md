# 决策 0005：Claude 客户端采用 macOS 标准运行位置

日期：2026-11-20。

## 背景

最初只允许 App 数据目录，无法容纳 Electron 原生单实例机制使用的系统临时 socket。原型还存在原生 claude 留在 ASAR 导致无法启动的问题。

## 决定

按用户要求保留 Electron 单实例。运行允许位置为 Claude App 的应用数据目录、Caches/Preferences/Saved Application State/HTTPStorages 下本 bundle id 条目及系统用户 $TMPDIR。Documents、桌面、~/.claude、仓库、其他 App 目录及其余位置禁止写入，Agent 仍只在本 App workspace 操作文件。

Claude 产品通过 ASAR unpackDir 解包原生程序，pathToClaudeCodeExecutable 指定真实解包路径，构建后检查 0755。工作区、独立配置、settingSources=[] 和关闭自动记忆的要求保持不变。

## 后果

原型的临时 socket 不再作为阻塞。全新安装、无宿主 Node/claude、实际窗口、无 Key 引导、模型保留、正常退出和单实例均可离线验证；真实 Key 和模型对话仍由使用者验收。文件范围检查采用运行配置、源码和句柄快照，不宣称内核全量审计。两个产品独立演进，本次不改 DeepSeek、不开发交易能力。
