# 第 1A 步中断报告与手动验收清单

**状态为暂停，未通过第 1A 步。** 已构建任务 1 的 0.2.1 中间包。任务 2 的浏览器入口、任务 3 的行情工具及 0.3.0 均未实施。旧 3080 部署未重启、未更换依赖。本文只记录现场和待决事项，不改动 [V1.1 归档](../specs/README.md)。

## 规格问题，提交 Claude 在 V1.2 修正

1. **自动化测试的目录边界冲突。** 开发计划 A.1 要求空数据启动。用户补充说明，自动化不能读写正式应用数据根目录的任何位置，也不能使用固定的 `diagnostics/`。现有测试脚本 [test-web-regression.mjs 第 12–19 行](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/143d001/desktop/scripts/test-web-regression.mjs#L12-L19) 在正式根目录下创建 `web-regression-<随机编号>/`。[main.rs 第 226–240 行](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/143d001/desktop/src-tauri/src/main.rs#L226-L240) 要求该目录是正式根目录的直接子目录，传系统临时目录会触发断言。不传参数时，测试构建也会使用根目录下的 `m1-validation/`。
2. **现有金丝雀与 PTY 探针也涉及该目录。** [trading.rs 第 260–360 行](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/143d001/desktop/src-tauri/src/trading.rs#L260-L360) 会创建随机测试目录，并在正式 `trading/` 创建、清理一枚专用金丝雀。禁止将这些测试原样重跑并宣称符合新范围。
3. **正式目录与 DMG 的验收主体冲突。** [verify-runtime.py 第 18 行](https://github.com/meiyaobuyao123-hash/trading-agent-deepseek/blob/143d001/desktop/scripts/verify-runtime.py#L18) 固定使用正式路径。旧版 [存储层](https://github.com/meiyaobuyao123-hash/trading-core/blob/b668a43/packages/core/src/storage.ts#L16-L26) 启动时加载连接元数据。[界面](https://github.com/meiyaobuyao123-hash/trading-core/blob/b668a43/packages/ui/src/index.tsx#L74-L81) 有定时、恢复联网与窗口可见时的刷新，[服务层](https://github.com/meiyaobuyao123-hash/trading-core/blob/b668a43/packages/core/src/service.ts#L94-L108) 刷新时可能访问账户凭据和私有接口。按用户本次选择，真实数据启动、元数据对比和 DMG 安装后页面都交用户验收。
4. **备份顺序。** 收到补充要求以前，执行者检查到客户端已退出，直接执行了计划中的备份，没有先发出请用户退出的提示。这是流程偏差。后续备份要先提示用户退出，确认进程退出后才复制，目标已存在时不覆盖。

建议 V1.2 明确授权只调整测试构建、测试脚本和合成探针。由测试脚本为每次运行创建独立临时根，限定所有权、权限和真实路径，拒绝符号链接越界和已有目录。测试构建使用单独的标识，测试用的模拟正式目录也放在临时根内。保留针对真实根的拒绝规则，区分合成路径验证和真实路径实测。发行版的数据选址、沙箱和权限维持原样。以上建议尚未实施。

## 已发生的操作和边界

- 备份在 `~/Library/Application Support/com.wenruiwei.tradingagent.deepseek.backup-20261224/`，权限 0700。备份前确认没有运行中的目标客户端。原目录与副本均为 209 个条目、2,671,694 字节，核对仅用元数据。未执行恢复，也没有重复备份。
- 在用户补充边界前，检查过正式和固定诊断目录的文件存在性、会话文件数量，未打开这些文件。M1 在正式根内创建新的随机子目录并使用合成数据，未加载原正式或诊断配置。测试目录留在原位。金丝雀测试创建并移除自己的合成文件，PTY 使用新建测试子目录。钥匙串探针只创建、检查并清理自己的随机 selftest 项。没有读取既有钥匙串项。
- 收到补充要求后，没有再启动任何 App、探针或正式数据验证程序，没有清理上述目录。未运行 `verify-runtime.py`。没有发送模型请求、交易所私有请求或交易指令。
- 0.2.1 仅将客户端 Harness 从 `0.2.2-rc.1` 锁到 `0.2.2-rc.5`，同步版本与锁文件，让网络探针从运行时清单取版本。Node 保持 24.12.0，Tauri 和账户 Broker 依赖保持原锁定版本。复用与锁文件摘要一致的本机公开依赖缓存。未改 Harness 包源码、沙箱和正式数据目录选择逻辑。

## 证据与规则对照

以下命令均在 `deepseek-agent/desktop/` 运行。表格记录已经发生的测试，涉及旧目录规则的命令不要重跑。

| 规则 | 代码或产物 | 运行命令或测试名 | 结果 |
|---|---|---|---|
| A.1、总则-6 | runtime/package.json、package-lock.json、src-tauri/tauri.conf.json | `CARGO_NET_OFFLINE=true /bin/bash scripts/build-mac.sh` | 退出码 0，发行 App 1.29 GiB，未签名，DMG 844,323,745 字节，约 805.21 MiB |
| A.1 资源核对 | 两个发行包的 Contents/Resources/runtime/harness | `python3 -B .build/check-packaged-harness.py 0.2.1`，本地一次性比较脚本 | 包名 583 → 590，新增 16、缺失 9、另有 364 个同名包的版本集合变化。两个 Node 二进制的 SHA-256 相同 |
| A.1 原有测试 | src-tauri/src/main.rs、trading.rs | `cargo test --manifest-path src-tauri/Cargo.toml --locked -- --test-threads=1` | 6 通过，5 默认忽略，后者分别单跑 |
| A.1 隔离 | trading.rs | `sandbox_canary_access`、`sandbox_hides_external_optional_dependencies`、`export_network_profile` | 原测试断言 3 通过。金丝雀未满足新目录条件 |
| A.1 钥匙串及终端 | main.rs、trading.rs | `harness_keychain_isolation`、`sandbox_bundled_pty` | 原测试断言 2 通过。合成项已清理，PTY 退出码 0。PTY 未满足新目录条件 |
| A.1 网络 | scripts/test-network.mjs | `.build/node-v24.12.0-darwin-arm64/bin/node scripts/test-network.mjs` | 12/12 通过。每个 profile 各 5 个拒绝测试和 1 个公网 HTTPS 对照 |
| A.1 新目录、嵌入和退出回收 | scripts/test-web-regression.mjs | 下方 M1 串行命令 | 原断言 1 个测试文件、2 项通过，耗时 26.6 秒。**新范围下的全新隔离目录验收阻塞** |
| A.1 真实数据启动 | 发行 App | 真实会话数量、凭据文件元数据前后对照 | **待用户验收** |
| A.1 DMG | 0.2.1 DMG | 镜像校验、复制 App、打开对话、交易所、资产 | **待用户验收** |
| 总则-4、结构-1、4.1、14.1、19.3 | 任务 2、3 | 浏览器一致性、预设工具清单与四个行情工具 | 未开发、未执行，无实际工具清单或一致性输出 |

M1 串行命令使用打包用 Node，Cargo 使用项目缓存并离线运行。最后恢复生产前端。

```sh
node scripts/frontend.mjs --m1-test
CARGO_HOME="$PWD/.build/cargo" CARGO_TARGET_DIR="$PWD/target" CARGO_NET_OFFLINE=true \
  .build/node-v24.12.0-darwin-arm64/bin/node node_modules/@tauri-apps/cli/tauri.js \
  build --debug --features m1-test --config src-tauri/tauri.test.conf.json \
  --target aarch64-apple-darwin --bundles app --no-sign --no-binary-patching --ci -- --locked
node scripts/test-web-regression.mjs
node scripts/frontend.mjs
```

本次测试输出中的退出检查原文

```json
{"appExited":true,"harnessExited":true,"brokerExited":true,"portReleased":true,"noKey":true}
```

失败与限制单列。单独核查公共 npm 连通性时出现一次 TLS 连接超时，原构建进程随后自行恢复，完整构建返回 0。没有已运行断言失败。构建保留未使用的导入和可变变量警告。未运行 Office 转换，只确认相关资源存在。未检查用户会话内容、私有账户或模型可用性。

## 用户手动验收清单

本次仅检查中间版。升级前请保留旧版 App、两个 DMG 和备份。**暂时不要联网试用 0.2.1**，此版本仍用原版预设，计划中的日志上传和遥测关闭尚未实施。已有连接可能在前台自动刷新。若不方便离线操作，可等隔离问题解决后再验收。

1. **退出并准备回退。** 用 ⌘Q 退出所有 DeepSeek Trading Agent 窗口，在“活动监视器”确认没有 `deepseek-harness-desktop`。确认下表中的旧版和备份存在。缺任一项就暂停，不覆盖任何文件。
2. **记录初始状态。** 在终端运行下方只看元数据的命令一次，自己保留结果。会话文件数和凭据元数据都能显示才继续，无需把结果发到对话。若无法读取元数据，保留现场。
3. **校验和安装。** 在 Finder 打开项目的 `deepseek-agent/desktop/dist/`。在终端输入 `hdiutil verify `，将 0.2.1 DMG 拖入后按回车，校验成功后再双击挂载。将 App 拖到新建的空文件夹，避免覆盖旧版，弹出镜像。用 ⌘I 查看新副本，版本应为 0.2.1。若校验失败或版本不符，不打开。
4. **断网启动。** 暂时断开无线、有线和其他外部网络，保留本机回环。只打开上一步复制出的 App。若系统安全设置拦截，暂停并记录提示，不关闭系统防护。应看到主窗口和原版对话界面，无持续白屏或启动失败提示。不要发消息、修改模型配置或新建会话。
5. **检查三个页面。** 依次用 ⌘1、⌘2、⌘3、⌘1 切换。对话页应显示正常的聊天控件，交易所页应显示连接列表或空状态，资产页应显示资产布局或空状态。离线提示可以接受，页面崩溃或持续空白不通过。只观察页面，不点刷新、连接、断开或保存。
6. **退出并复查。** ⌘Q 退出，确认活动监视器里该 App 及所属子进程退出后再恢复联网。重复第 2 步，前后会话文件数、凭据文件大小、修改时间和权限应相同。任一不一致即停止，记录发生变化的项目名，不分享内容。

用户可在启动前和退出后各运行一次

```sh
python3 -B - <<'PY'
from pathlib import Path
import os, stat
root = Path.home() / 'Library/Application Support/com.wenruiwei.tradingagent.deepseek/harness'
sessions = root / 'sessions'
if not sessions.is_dir():
    raise SystemExit('未找到正式会话目录，请暂停')
def stop_on_error(error):
    raise SystemExit('无法统计会话文件，请暂停')
print('会话文件数', sum(len(files) for _, _, files in os.walk(sessions, onerror=stop_on_error)))
info = (root / '.credentials.yaml').lstat()
if not stat.S_ISREG(info.st_mode):
    raise SystemExit('凭据文件类型异常，请暂停')
print('凭据文件大小、修改时间和权限', info.st_size, info.st_mtime_ns, oct(stat.S_IMODE(info.st_mode)))
PY
```

### 回退到 0.2.0

| 项目 | 位置 |
|---|---|
| 备份 | `~/Library/Application Support/com.wenruiwei.tradingagent.deepseek.backup-20261224/` |
| 旧 App | `deepseek-agent/desktop/dist/0.2.0/DeepSeek Trading Agent.app` |
| 旧 DMG | `deepseek-agent/desktop/dist/DeepSeek Trading Agent_0.2.0_aarch64.dmg` |
| 本次 DMG | `deepseek-agent/desktop/dist/DeepSeek Trading Agent_0.2.1_aarch64.dmg` |

发现异常先保持离线，⌘Q 退出 0.2.1。若元数据未变且只出现界面故障，可从上表的旧 App 启动，或将旧 DMG 中的 App 复制到另一空目录再打开。用 ⌘I 确认 0.2.0，检查旧界面和页面切换。切换程序不会回退数据格式。若元数据变化、提示迁移、旧版无法打开或无法确认是否兼容，先不要再启动任何一版，不用备份直接覆盖现有目录。保留现状与原备份，再另行确认恢复方案。

## 仓库状态

| 仓库 | 基线与已推送主分支归档 | 归档变更统计 |
|---|---|---|
| trading-agent | `1e6d913` → `6509ce1` → `be271e0` | 前一笔 1 文件 +9/-1，归档 7 文件 +1617 |
| trading-agent-deepseek | `d307c6d` → `143d001` | 4 文件 +10 |
| trading-core | `a76acd4` → `1b46571` | 5 文件 +20 |
| trading-agent-claude | `068e36a` → `4f70133` | 2 文件 +6，仅文档 |

DeepSeek 和 trading-core 已开本地 `codex/step-1a`。暂停时前者有下列未提交变更，后者无产品变更。没有升级共享 SHA 或合并功能。下列统计不含本报告与路线图本次记录。

```text
desktop/package-lock.json                    4 +-
desktop/package.json                         2 +-
desktop/runtime/package-lock.json         6324 +++++----
desktop/runtime/package.json                 2 +-
desktop/scripts/test-network.mjs             4 +-
desktop/src-tauri/Cargo.lock                 2 +-
desktop/src-tauri/Cargo.toml                 2 +-
desktop/src-tauri/tauri.conf.json            2 +-
desktop/trading-runtime/package-lock.json    4 +-
desktop/trading-runtime/package.json         2 +-
10 files changed, 3321 insertions(+), 3027 deletions(-)
```

## Harness 发行包资源对照

同名包按名称合并版本号。资源范围为两个 App 中的 `Contents/Resources/runtime/harness`。两个版本自带 Node 的 SHA-256 一致。

### 新增 16

- `@deepseek-ai/dsh-agent-team` 0.2.2-rc.5
- `@deepseek-ai/dsh-client-ui-account-notifications` 0.2.2-rc.5
- `@deepseek-ai/dsh-client-ui-agent-team` 0.2.2-rc.5
- `@deepseek-ai/dsh-computer-use` 0.2.2-rc.5
- `@deepseek-ai/dsh-cua` 0.2.2-rc.5
- `@deepseek-ai/dsh-cua-bundle` 0.2.2-rc.5
- `@deepseek-ai/dsh-deepseek-chat-import` 0.2.2-rc.5
- `@deepseek-ai/dsh-error` 0.2.2-rc.5
- `@deepseek-ai/dsh-experimental-cua-macos` 0.2.2-rc.5
- `@deepseek-ai/dsh-mcp-manager` 0.2.2-rc.5
- `@deepseek-ai/dsh-office-kit` 0.2.2-rc.5
- `@deepseek-ai/dsh-terminal-panel` 0.2.2-rc.5
- `@deepseek-ai/dsh-tool-agent-team` 0.2.2-rc.5
- `@deepseek-ai/dsh-tool-office` 0.2.2-rc.5
- `@deepseek-ai/dsh-util-ripgrep` 0.2.2-rc.5
- `@deepseek-ai/libreoffice-kit-wasm` 0.2.3

### 缺失 9

- `@deepseek-ai/dsh-api-account-controller` 0.2.2-rc.1
- `@deepseek-ai/dsh-deepseek-account-platform` 0.2.2-rc.1
- `@deepseek-ai/dsh-experimental-agent-team` 0.2.2-rc.1
- `@deepseek-ai/dsh-experimental-agent-team-profile` 0.2.2-rc.1
- `@deepseek-ai/dsh-experimental-client-ui-agent-team` 0.2.2-rc.1
- `@deepseek-ai/dsh-experimental-tool-agent-team` 0.2.2-rc.1
- `@deepseek-ai/dsh-office-to-pdf` 0.2.2-rc.1
- `@stablelib/base64` 1.0.1
- `fast-sha256` 1.3.0

### 原生模块、PTY 辅助程序和 WASM

| 资源 | 0.2.0 | 0.2.1 |
|---|---|---|
| `node_modules/@deepseek-ai/libreoffice-kit-wasm/assets/dsoffice.wasm` | 无 | 有 |
| `node_modules/@deepseek-ai/libreoffice-kit/frame-forwarding/prebuilds/darwin-arm64/frame-forwarding.node` | 无 | 有 |
| `node_modules/@deepseek-ai/libreoffice-kit/frame-forwarding/prebuilds/darwin-x64/frame-forwarding.node` | 无 | 有 |
| `node_modules/@deepseek-ai/libreoffice-kit/frame-forwarding/prebuilds/win32-arm64/frame-forwarding.node` | 无 | 有 |
| `node_modules/@deepseek-ai/libreoffice-kit/frame-forwarding/prebuilds/win32-x64/frame-forwarding.node` | 无 | 有 |
| `node_modules/@deepseek-ai/node-addon-system-darwin-arm64/bin/system.node` | 有 | 有 |
| `node_modules/@img/sharp-darwin-arm64/lib/sharp-darwin-arm64-0.35.5.node` | 有 | 有 |
| `node_modules/@img/sharp-libvips-darwin-arm64/lib/libvips-cpp.8.18.7.dylib` | 有 | 有 |
| `node_modules/@img/sharp-wasm32/lib/sharp-wasm32-0.35.5.node.wasm` | 有 | 有 |
| `node_modules/@koromix/koffi-darwin-arm64/darwin_arm64/koffi.node` | 有 | 有 |
| `node_modules/node-addon-require-builtin-darwin-arm64/prebuilt/darwin-arm64-napi-v9.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/darwin-arm64/pty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/darwin-arm64/spawn-helper` | 有 | 有 |
| `node_modules/node-pty/prebuilds/darwin-x64/pty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/darwin-x64/spawn-helper` | 有 | 有 |
| `node_modules/node-pty/prebuilds/linux-arm64/pty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/linux-x64/pty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/win32-arm64/conpty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/win32-arm64/conpty_console_list.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/win32-x64/conpty.node` | 有 | 有 |
| `node_modules/node-pty/prebuilds/win32-x64/conpty_console_list.node` | 有 | 有 |
| `node_modules/sherpa-onnx-darwin-arm64/libonnxruntime.dylib` | 有 | 有 |
| `node_modules/sherpa-onnx-darwin-arm64/libsherpa-onnx-c-api.dylib` | 有 | 有 |
| `node_modules/sherpa-onnx-darwin-arm64/libsherpa-onnx-cxx-api.dylib` | 有 | 有 |
| `node_modules/sherpa-onnx-darwin-arm64/sherpa-onnx.node` | 有 | 有 |
