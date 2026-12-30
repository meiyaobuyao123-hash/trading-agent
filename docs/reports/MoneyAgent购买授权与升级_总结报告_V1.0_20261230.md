# MoneyAgent 购买授权与升级 · 2026-12-30

**不安装。** 安装前后都是 0.4.1。只生成了 0.12.0 本机测试构建。没有替换程序、建立正式备份、访问正式数据、核对真实持仓或给安装打标签。未合并 main，未连接云服务器、部署、使用原负责人凭据或推送。未向模型、真实收款或交易服务发请求。

第八节按整项计数，9 项通过，1 项失败，23 项未做。未做包括已有部分测试但缺必要子项。第九节有任何一关未通过就不安装。本机体验只涉及模拟服务。下文各模块计数不能相加成完整产品通过率。

- [第八节逐项证据](验收33项_V1.0_20261230.md)
- [问题和修正](问题清单_购买授权与升级_V1.0_20261230.md)
- [旧版 17 项失败和 19 项未做的逐条复核](旧版36项复核_V1.0_20261230.md)
- 仓库分工见各自 docs/reports/规则对照_购买授权与升级_V1.0_20261230.md。网页设计稿、实际图和叠图在官网 docs/reports/comparison-v6，差异见《视觉对照_V1.0_20261230》。基线见客户端《基线_购买授权与升级_V1.0_20261230》。

## A 至 E

|阶段|结果|证据和边界|
|---|---|---|
|A 归档与基线|通过|官网 388d9a9、方案 a6c3404、核心 5dc0dbd、客户端 0e0d547、暂停的 Claude 4f70133。Node 24.12.0，Rust/Cargo 1.100.0，Apple clang 17.0.0。网站 37，核心 450 加 1 跳过，Rust 14 加 5 忽略。工作树分离。|
|B 网站和授权服务|失败|本机完成访客购买、存码、续费退款、设备绑定、到期、发版资格和管理测试。V6 比图三轮仍有超限。真实支付与邮件未接入。|
|C 桌面和浏览器|未做|已接入通行证、状态显示、权限保护、独立本地服务和受限的恢复测试。整机更新、守护、自检、签名还原和五个客户端设计页验收不完整。|
|D 加量测试|失败|见下表。没有把局部的连续三次通过当作全量三轮。|
|E 安装|未做|关卡未满足，已提供本机演示入口，未改旧版。|

## 逐组实测

|组别|结果|数量、方法及复现位置|
|---|---|---|
|官网与数据库|通过|官网 scripts/local-tests.sh 启动独立 PostgreSQL。早期 43 项，补测后 47/47 连续 3 次。覆盖门槛只对实测文件计算。|
|浏览器和付款|通过|scripts/check-v2.sh 三轮，分别有 355 档浏览器、报价、入库和模拟付款核对，4、5、6 天拒绝。keyboard.mjs、manual-ui.mjs、verify-ui.mjs 和 14 个负向改动；另用 local-browser.mjs 本机新订单走三轮。首次无订单的领取请求按预期拒绝。|
|共享层|通过|类型检查、打包、TZ=America/New_York npm run test:coverage。增加换机、待核对委托、模块撤回和时段四项后，33 文件 487/487，三轮相同。checkpoint 1/1，public、ths、overview 管道通过，模拟导入 13/13。|
|原生及网页入口|通过|cargo test --offline --locked 每轮 18 通过 5 忽略。另跑 4 个隔离用例，含文件金丝雀、网络规则导出、依赖隐藏和内置终端。三轮通过。涉及系统钥匙串的用例未执行。浏览器入口单元 30/30，临时目录恢复 5/5，各三轮。|
|授权与隔离|通过|license-smoke.py、license-faults.py、check-license-portfolio.mjs、check-license-negative.mjs。模拟激活、复核、第二设备、双份损坏后恢复、永久、查询更新，到期 5 类状态 × 冷热 × 两种退出共 20 种。命令伪造 20 例，客户端 3 个改坏实现的反例。check-isolation.py 5 行逐项核准、3 个错误路径拒绝。|
|视觉|失败|48 个尺寸检查，24 张对照中 16 通过、8 失败。没有放宽 2% 阈值。静态激活页不是原生窗口验收。|

## 加量测试 22 至 33

|编号|结果|证据|
|---|---|---|
|22|未做|见旧版36项复核。只核对允许的本地测试，未使用云端和真实交易源，保留旧限制。|
|23|未做|独立审查先看执行、保护和对账，后看凭据隔离、授权、升级、付款。覆盖关键路径，尚未覆盖所有历史变更。见下节。|
|24|未做|以上分组各自三轮，整套仍受视觉、更新和长测阻塞。|
|25|未做|已测部分覆盖见下表。未取得 Swift、Rust 对应授权路径及真正原生更新器的完整覆盖数据。|
|26|通过|随机种子 20261230。价格、时长和状态各 100000 组。模拟交易 10000 轮，完整成交 2074、部分成交 1946、断线 1970、拒绝 2014、重复回报 1996，逐轮断言数量、订单、回报和保护。另有 2304 个状态组合。|
|27|通过|五类各 50 次中断。付款、激活、续费见 tests/restart.test.ts，模拟策略见 scripts/license-faults.ts，更新仅为临时副本事务，见 scripts/test-recovery.mjs。没有杀正式进程。|
|28|未做|假授权服务 10 次中 3 次断开，延迟 3 秒，异常字节，429、500、502、503，48 小时、31 天、370 天和联网恢复。未验证系统逐包丢包或所有行情源。|
|29|未做|模拟时间变化、时区、语言、空间不足及中断。未对真实 Mac 关机、睡眠或双开。|
|30|未做|模拟访客购买可领取，登录及存码的局部路径已有测试。步骤 1–12 未通过同一个已打包程序串联。第 3–12 步不以独立模块代验。|
|31|未做|未启动打包 App 的 2 小时测试，未安装，亦无安装后 24 小时轮。没有可交付的内存变化或完成时刻。|
|32|未做|未取得隔离整机的充分证据，未碰正式数据或复制正式业务库。|
|33|未做|审查快照做文件和敏感格式检查，不等于全依赖漏洞、全历史、完整二进制和所有错误路径的扫描。|

### 覆盖率

|模块|行|分支|尚缺|
|---|---:|---:|---|
|共享层最后一轮|96.56%|87.14%|按该轮统计，不与网站合并|
|entitlement.ts|100%|90.82%|时间校正与个别可选字段分支|
|engine.ts|99.17%|87.79%|批量暂停分支。原分支 82.55%，补充换机、撤权测试后达标|
|execution.ts|96.92%|93.51%|两条异常出口|
|paper.ts|97.61%|87.15%|少数边界处理|
|网站 src 顶层 TS|94.55%|89.17%|不含浏览器和原生程序|
|store.ts|98.02%|91.06%|少数入账异常|
|users.ts|97.35%|90.08%|存入空账户及模拟邮件详情。补测前 73.45%|
|api.ts|98.92%|94.64%|未走到一条异常返回|
|terms.ts|100%|94.74%|日期边界|
|离线恢复模块|100%|96.61%|仅临时目录。未计入实际原生安装链路|

### 自查和修正

- 核心 packages/core/src/strategy/ 的 entitlement、engine、watch、paper 和 execution。复现限制期继续开仓或反向穿零、部分成交后续接、设备迁移未核对、模块取消和监控恢复。修复后重跑模拟填单、停止、确认和中断测试。对账限模拟成交数量及费用，未核对真实账户。
- 客户端 src-tauri/src 的 license、trading、market、portal、main 及 license/License.swift。处理辅助通道结束后状态保留、时间复核、前台状态更新、隔离账户不读取生产凭据。更新事务测试含备份中断和重试。未接触已有钥匙串项。
- 官网 src/store.ts、users.ts、api.ts、web/app.ts。核对同设备重装、手工退款、补发只继承剩余期限、账户归属、多个订单领取和键盘。已绑定与首次冒领的区别见问题清单。所有付款为本地模拟。
- 规则冲突时优先保护当前持仓和数据。没有因为服务端故障强行撤销有效离线通行证，也没有把临时目录交换成功当作能更新系统安装。

## 9.1 安装关卡

|门槛|结果|阻塞|
|---|---|---|
|关键操作全部验证|未做|缺系统凭据隔离的整机闭环、实际更新和恢复。|
|连续三次完整通过|失败|8 组视觉断言仍失败，尚有未执行项。|
|没有影响主要功能的严重问题|未做|实际版本签名、独立更新助手和失败回滚不可用。|
|副本、2 小时和安装包走通|未做|三项均无完整结果。|

## 交付物和版本

- 官网 codex/license-v2，07eeadfcb1118e30f56bb978d4c796b2fa5e5ea1。核心 codex/license，65f73f2256265227ef38b8f1a3fe49a8ee4ed63b。客户端 codex/license，bddf0aa41bcb5e997c2f1d23e2f004939faf42ee。方案归档 5f8dd23，文档提交号见审查清单。后续纯文档提交不改变构建来源。
- 本机保留 0.4.1。体验标识为 com.wenruiwei.tradingagent.deepseek.licensetest。构建命令为 desktop 目录内的 `python3 -B scripts/build.py --cached`。本次仅用本机已备依赖。随包 Node 24.24.0，Harness 0.4.0-rc.1。未正式签名或公证，禁止销售。未安装，无正式备份和安装标签。
- 安装镜像相对本工作树的路径为 `deepseek-agent/desktop/dist/MoneyAgent_0.12.0_aarch64.dmg`，468,930,052 字节，约 447.21 MiB。hdiutil verify 通过。SHA-256 为 `dfe2300b1c8f4d69b852d95aef360f326837b4db0233d8e87277f8907625f68b`。
- App 在 `deepseek-agent/desktop/target/aarch64-apple-darwin/release/bundle/macos/MoneyAgent.app`，占盘约 954 MiB。内置 exchange-helper SHA-256 为 `a0d022795cebad9fce16f2f0c5366e7f262c9655f53f1ddd7f6345265ac62978`，原助手校验通过。两端资源一致性检查通过，不能由此推断原生授权实测通过。
- 桌面 MoneyAgent体验 文件夹有两页使用说明和启动、关闭入口。独立体验库只监听回环地址，客户端页面用 41871，后台用 41872。两端页面响应正常，实测关闭后本机服务停止。用模拟资料试购，勿把体验码用于 0.4.1。操作说明含专用体验码，不入库，不放入审查包。
- 将来改正式标识需要同步应用标识、用户数据及本地网页状态、钥匙串服务与签名权限、设备绑定、回调、构建辅助程序、更新产品标识与验签目标。不能只修改显示名称或沿用体验身份。

## 最大的 20 个文件

按打包 App 的文件长度排序，不跟随符号链接。容量列为完整移除时的原始上限，压缩后不可等量推算。没有一项具备删后整体验证，所以全部保留，本轮保守可确认节省为 0 MiB。

|相对路径|MiB|用途、取舍|
|---|---:|---|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/libreoffice-kit-darwin-arm64/bin/dsoffice|141.32|办公文档处理。需确认插件依赖|
|Contents/Resources/runtime/node/bin/node|117.16|随包运行时，必需|
|Contents/Resources/runtime/harness/node_modules/sherpa-onnx-darwin-arm64/libonnxruntime.dylib|27.66|本地推断运行库，需核对引用|
|Contents/Resources/runtime/harness/node_modules/@img/sharp-libvips-darwin-arm64/lib/libvips-cpp.8.18.7.dylib|17.39|图片处理，不能直接删|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-experimental-inspector/lib/devtools/entrypoints/lighthouse_worker/lighthouse_worker.js|8.78|网页性能组件，候选|
|Contents/Resources/runtime/trading/node_modules/ccxt/dist/ccxt.browser.min.js|8.17|交易所浏览器发行文件，候选|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-client-ui-primitives/lib/client.js.map|7.59|前端调试映射，候选|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-client-ui-sidebar-documentpreview/lib/client.pdf.js|6.54|文档预览，需回归|
|Contents/MacOS/deepseek-harness-desktop|6.12|桌面主程序，必需|
|Contents/Resources/runtime/harness/node_modules/node-pty/prebuilds/win32-x64/conpty.pdb|6.02|Windows 调试符号，候选|
|Contents/Resources/runtime/harness/node_modules/node-pty/prebuilds/win32-arm64/conpty.pdb|5.64|Windows 调试符号，候选|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-client-ui-sidebar-documentpreview/lib/client.excel.js|5.35|电子表格预览，需回归|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-client-ui-sidebar-documentpreview/lib/client.excel.js.map|4.83|调试映射，候选|
|Contents/Resources/runtime/harness/node_modules/@vscode/ripgrep-darwin-arm64/bin/rg|4.32|文本搜索，依赖待核对|
|Contents/Resources/runtime/harness/node_modules/node-pty/prebuilds/win32-x64/conpty_console_list.pdb|4.12|Windows 调试符号，候选|
|Contents/Resources/runtime/harness/node_modules/sherpa-onnx-darwin-arm64/libsherpa-onnx-c-api.dylib|4.08|语音运行库，需回归|
|Contents/Resources/runtime/harness/node_modules/node-pty/prebuilds/win32-arm64/conpty_console_list.pdb|4.04|Windows 调试符号，候选|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-cua-macos/native/bin/darwin-x64/9312ddacad6c48481b6d492c2978de43172e6da66eb3877b3917a38a7906dcf3/DSH Computer Use.app/Contents/MacOS/dsh-cua-native|2.56|电脑操作组件，虽停用仍受资源一致性约束|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/dsh-cua-macos/native/bin/darwin-arm64/51a1ac3a0e923bb078580147ec14b9937ec3a79825ace08c22fdc3f2274b04e4/DSH Computer Use.app/Contents/MacOS/dsh-cua-native|2.41|电脑操作组件，虽停用仍受资源一致性约束|
|Contents/Resources/runtime/harness/node_modules/@deepseek-ai/libreoffice-kit-darwin-arm64/program/LibreOfficeDev.app/Contents/Resources/registry/main.xcd|1.89|LibreOffice 配置，随办公组件保留|

## 各轮结果摘录

数字从本次各轮测试汇总提取，未收入进程原始输出。整套发行门槛另计。

|轮次|服务项目|金额比对|共享层|行覆盖率|分支覆盖率|Rust 默认|Rust 另跑|离线更新|本地网页|
|---|---|---|---|---|---|---|---|---|---|
|1|47|355|487|96.59%|87.15%|18|4|5|30|
|2|47|355|487|96.59%|87.15%|18|4|5|30|
|3|47|355|487|96.56%|87.14%|18|4|5|30|
