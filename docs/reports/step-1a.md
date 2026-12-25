# 第 1A 步进度与验收报告

依据为[功能与策略规格 V1.1 和开发计划 V1.2](../specs/README.md)。沿用既有备份及 0.2.0，0.2.1 仅作内部对照。未改变旧 3080 部署。验收完成前不发布。

## 任务 1 收尾的用户决定与证据

- 模拟家目录补建 Desktop，每个写入用例先断言父目录存在。原断言仍要求 EPERM 或 EACCES。沙箱规则不动。
- 两个本轮测试目录的数据都参与扫描，包括 sessions、logs、runtime、connections.json。登录网址仅对宿主对应的启动描述文件及日志文件、独立 Harness 的启动描述文件按精确路径格式豁免该单一规则。其他规则照常执行。仅扫描合成环境。
- M1 串行回归后、清理前调用 `security.mjs --deepseek-only`。在上述四种位置分别注入临时合成密钥，两个目录共 8 个反例，必须逐一检出；移除反例后必须无发现。
- 跑测试前提醒退出 0.2.0。运行中记“未比较”，允许继续。进入任务 4 前必须有“一致”；“不一致”立即暂停，先询问用户是否打开过正式版。
- 最多留三个失败目录。轮换仅对测试根下有失败凭单、名称、随机所有权标记、属主、权限及目录标识均可核对的旧目录执行，优先保留无法证明归属的目录。仅测试代码问题保留原验收标准，同一问题修复三次仍失败则暂停。
- 两仓任务 1 先提交并推送到 `codex/step-1a`，不合入主线。推送完成后才进入任务 2。

### 隔离规则对照

| 规则 | 代码位置 | 验收 |
| --- | --- | --- |
| 隔离-1、2、3、4 | desktop/src-tauri/tauri.test.conf.json、src/test_isolation.rs、desktop/scripts/test_paths.py | test_app、reject_invalid 九个负例、verify-runtime 正式标识拒绝 |
| 隔离-5、6 | desktop/src-tauri/src/trading.rs 测试模块 | real_path_denials_are_literal_strings_only、sandbox_canary_access、sandbox_hides_external_optional_dependencies |
| 隔离-7 | desktop/scripts/prepare-test-fixture.mjs、test-isolation.py | 原生符号核对、harness_keychain_isolation、合成 Broker 重启 |
| 隔离-8、9 | scripts/deepseek-run.mjs、wdio.conf.mjs、release-broker-deepseek.mjs、security.mjs | test-web-regression.mjs、security 反例及复扫；网页入口端口在任务 2 验收 |
| 隔离-10、11、12 | desktop/scripts/test_paths.py、check-isolation.py、test-isolation.py | metadata_digest、静态注入负例、retain_failure 和 clean_success |

### 自动验收记录

从 deepseek-agent/desktop 运行 `python3 -B -u scripts/test-isolation.py`。首次失败来自模拟 Desktop 未准备。修复后首次公网 HTTPS 对照返回 curl 35，五个回环拒绝均通过。公开对照固定为 IPv4，忽略用户 curl 配置，仅握手错误最多尝试三次，仍要求证书有效、退出码 0、HTTP 200。所有拒绝测试不重试。

最终串行执行退出码为 0。静态负例 3/3，启动负例 9/9，verify-runtime 拒绝正式标识。Rust 常规 7 项、另行运行 4 项沙箱探针及 1 项临时钥匙串测试全部通过。网络 6/6，公网对照首试通过。共享层 33/33，M1 界面 2/2，App、Harness、合成账户 Broker 及端口全部回收。两目录分别扫描 36、17 个文件，历史 350 个文本对象，3 个符合路径规则的启动网址文件。8 个反例检出后复扫通过。仅清理本次成功目录。

发行版未启动。0.2.1 二进制不含测试参数，构建清单 95,354 个常规文件均匹配。独立启动包内 Node 和 Harness，HTTP 200，退出后端口释放。电脑操作、CUA 及其资源和 macOS 实验组件、终端面板、聊天导入六个可选模块均未观察到加载。合成 Broker 重启保留外观设置。

隔离-10 一致。

### 提交与差异统计

| 仓库 | 分支、提交 | 本轮提交统计 |
| --- | --- | --- |
| trading-agent | main，归档 `54620e7bc3c2e7d16a118d779a220701852cd3eb` | 3 个文件，新增 589 行，删除 3 行 |
| trading-agent-deepseek | codex/step-1a，`b0394e13f7ea1a399fff96c287c34c48d49412dc` | 13 个文件，新增 777 行，删除 102 行 |
| trading-core | codex/step-1a，`8a892d19dee641d7fbbb53a309e7bc81bf7144bb` | 7 个文件，新增 127 行，删除 19 行 |

两产品相关分支推送后已核对上游提交，未合入 main。Claude 仓库未改动。任务 1 中间版本的提交为 `08a46e13d7bb46f18e31b6d60f106495101756dc`。

## 任务 2 预检与规格问题

V1.1 真实目录验收冲突已按 V1.2 分离。真实数据启动、安装和模型验证均留给用户。任务 2 的 A2.6 要求在真实 Safari 和 Chrome 各做一次自动验收。两款浏览器均已安装。使用 `/usr/bin/safaridriver -p <本轮随机端口>`，确认 Apple WebDriver 服务监听后，以空白会话请求 `POST /session`。Safari 26.6.2 返回 HTTP 500，`session not created`，提示须启用远程自动化。已停止本轮驱动，未修改任何权限。需用户按 [Apple 的 Safari WebDriver 说明](https://developer.apple.com/documentation/safari-developer-tools/macos-enabling-webdriver)决定是否临时启用。未用其他浏览器代替 Safari。

依用户要求在权限变动前暂停。尚未修改任务 2 产品代码，Chrome 页面、两端一致性、真实模型可见工具清单的替身验证、任务 3、任务 4 均未执行，无相应测试输出。0.3.0 尚未交付。附录 A4.2 七项全部待用户验收，当前无需安装或恢复。保留 `desktop/dist/0.2.0/` 下原客户端，需回退时退出新版后打开原客户端。
