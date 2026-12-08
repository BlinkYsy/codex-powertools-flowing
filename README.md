<div align="center">

# Codex Powertools Flowing

**在输入框边缘看额度。查用量，不用离开 Codex。**

[![GitHub Release](https://img.shields.io/github/v/release/BlinkYsy/codex-powertools-flowing)](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest)
[![Windows](https://img.shields.io/badge/Platform-Windows-0078D4)](#windows-快速开始)
[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-43853D)](package.json)
[![MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

[下载最新版](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest) · [English](README.en.md) · [版本说明](docs/RELEASE.md)

</div>

## Flowing 有什么不同？

Flowing 是基于 [Codex Powertools v0.3.0](https://github.com/gaoyang/codex-powertools/releases/tag/v0.3.0) 的社区衍生版，不是 OpenAI 官方插件。原版的用量看板、工作时流光、侧栏动效和像素浪潮继续保留。**Flowing 新增的是独立的额度光环：仅在 Codex 空闲时从输入框边缘显示剩余额度；工作时不与原流光叠加。**

| 功能 | 怎么用 |
| --- | --- |
| 输入框额度光环 | 在 **设置 → 输入框额度光环** 中开启，默认关闭；与工作时流光独立 |
| 额度周期 | 可固定显示 **5 小时**或**周限额**；**自动**取两者中剩余百分比较低的一项 |
| 外观微调 | 可调线宽、发光强度和已用轨道不透明度。拖动预览滑块只改变示例，不消耗额度 |
| 本机用量看板 | 从左侧的 Flowing 图标进入，查看请求、用量和已采样的额度 |

## 效果预览

![额度光环机制示意：5 小时剩余 62%，周限额剩余 35%，自动模式因此显示琥珀色。](docs/assets/quota-halo-preview.svg)

*示意图使用模拟数据，不是账户截图。*

### 实际设置界面

![输入框额度光环设置截图：周期、线宽、发光强度、轨道透明度和模拟额度。](docs/assets/quota-halo-settings.png)

在 **设置 → 输入框额度光环**，用右上角开关控制实际输入框的光环。周期下拉框选择要跟踪的额度；三个外观滑块从上往下是线宽、发光强度、已用轨道不透明度。最下面的 **模拟剩余额度** 只控制预览：图中的 **51%** 因高于 50% 显示为青绿色，并非账户真实余额。

| 剩余额度 | 显示颜色 |
| --- | --- |
| 50% 及以上 | 青绿 |
| 20% 至不到 50% | 琥珀 |
| 低于 20% | 红色 |

边框随输入框高度和圆角变化。能匹配到当前模型独立额度时优先显示；没有匹配时显示 Codex 共享额度。没有可用数据或数据已过重置时间时，不显示真实光环，设置里的预览仍可用。

### 动效实录

下面的 GIF 由 Flowing 自带的设置预览录制，不含真实会话或账户数据。需要看清参数时，可以展开高清截图。

#### 输入框：工作流光与空闲像素浪潮

左边是 Codex 工作时沿输入框边缘移动的流光，可以调整配色和速度；右边是空闲时的像素浪潮，粒子会跟随鼠标，悬停发送按钮时会向按钮聚拢。**额度光环是另一项功能，只在空闲时显示，不与工作流光叠加。**

![输入框预览动图：左侧为工作流光，右侧为像素浪潮。](docs/assets/composer-effects-preview.gif)

<details>
<summary>查看输入框动效设置截图</summary>

![输入框动效设置：工作与空闲开关、配色、速度及预览。](docs/assets/composer-effects-settings.png)

</details>

#### 侧栏：正在工作的会话

给正在工作的会话加上底部扫光、内发光脉冲或外光晕脉冲。可跟随输入框配色，也可以单独设颜色和速度。下图演示的是**内发光脉冲**。

![侧栏会话的内发光脉冲动图。](docs/assets/sidebar-thread-effects-preview.gif)

<details>
<summary>查看侧栏会话动效设置截图</summary>

![侧栏会话动效设置：流光样式、配色和速度。](docs/assets/sidebar-thread-effects-settings.png)

</details>

#### 模型选择器：滑动块粒子

拖动推理档位滑块，观察渐变光晕和粒子随档位变化；预览里的**极速模式**按钮也可以试效果，不会切换实际模型设置。

![模型选择器滑块动图：切换推理档位并预览极速模式。](docs/assets/power-slider-effects-preview.gif)

<details>
<summary>查看滑动块粒子动效设置截图</summary>

![滑动块粒子动效设置：四个推理档位和极速模式预览。](docs/assets/power-slider-effects-settings.png)

</details>

## Windows 快速开始

**需要：** Codex 桌面端、Node.js 22+ 和 PowerShell。无需运行 `npm install`。

1. 在 [GitHub Releases](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest) 下载 Flowing 的 ZIP，解压到准备长期保留的目录。
2. 如果上游 Powertools 或其他输入框光环正在运行，先停用旧工具，避免两层边框同时绘制。
3. 在含 `package.json` 的目录打开 PowerShell：

   ~~~powershell
   node --version
   npm.cmd run setup
   npm.cmd run status
   ~~~

4. **保存工作，完全退出并重新打开 Codex。** 从左侧打开 **Codex Powertools Flowing → 设置 → 输入框额度光环**，先试预览，再开启真实光环。

### 想让 Codex 帮你安装？

可把下面这段交给有本机终端权限的助手：

~~~text
请在这台 Windows 电脑上安装 BlinkYsy/codex-powertools-flowing。
从 GitHub Releases 下载正式版 ZIP，验证 SHA256SUMS.txt 中对应包的校验值。
检查 Node.js 版本，在解压后的项目目录执行 npm.cmd run setup 和 npm.cmd run status。
不要清理我的 Codex 会话，不要强制退出当前 Codex。若要重开客户端，请先通知我。
~~~

## 常见问题

**安装后没有侧栏图标？** 先确认 Codex 已完全退出并重开，不是只关掉窗口。再运行 `npm.cmd run status`，检查后台和目标应用。

**Microsoft Store 版没有被识别？** 如果应用包是 `OpenAI.Codex_2p2nqsd0c76g0`，可显式指定：

~~~powershell
npm.cmd run setup -- --app msix:OpenAI.Codex_2p2nqsd0c76g0
npm.cmd run status -- --app msix:OpenAI.Codex_2p2nqsd0c76g0
~~~

**有预览、没光环？** 检查实际光环开关，再去 **额度** 页看是否有有效数据。选定的周期没有有效额度时，可以切到 **自动**检查另一个周期。预览使用模拟值，不代表已经拿到真实额度。

**怎么升级或卸载？** 升级时下载本项目的新 Release，再运行安装命令。卸载时在项目目录执行 `npm.cmd run uninstall`。Flowing 不跟随上游版本自动更新。

## 数据与权限

- 使用本机回环调试连接接入 Codex 界面，并读取本机 Codex 用量记录。后台以当前用户运行，安装会尝试登记当前用户自启。
- 看板反映本机能读取到的数据，不是跨设备汇总；配置里选了另一份日志目录时，数据范围也相应变化。Node.js 22.15+ 或 24+ 推荐用于读取压缩历史。
- 额度环是显示功能，不发送请求。上游保留的「自动开启下一轮 5 小时额度」是独立功能，只在主动启用后才会请求，不是光环所需。

## 开发与许可

从 Git 检出源码后运行 `npm test`。发布包保留 [MIT 许可证](LICENSE)。感谢 [gaoyang/codex-powertools](https://github.com/gaoyang/codex-powertools) 和 [Agy Powertools](https://github.com/WhiteBr1ck/agy-powertools)；后者的许可声明见 [vendor LICENSE](desktop/vendor/agy/LICENSE)。
