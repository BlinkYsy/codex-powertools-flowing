# Codex Powertools Flowing

为 Codex 桌面端增加可调的**输入框额度光环**。这是社区衍生版，不是 OpenAI 官方插件。首版面向 Windows，保留上游用量看板、输入框流光和侧栏动效。

[English](README.en.md) · [发布说明](docs/RELEASE.md) · [MIT](LICENSE)

## 额度光环

- **周期**：自动取 5 小时与周限额剩余百分比中的较低项，也可固定为单个周期。
- **外观**：线宽、发光强度、已用轨道不透明度都能单独调整；可用模拟额度预览，不影响真实数据。
- **颜色**：≥50% 青绿，20% 至不到 50% 琥珀，低于 20% 红。光环沿输入框顺时针反映消耗。
- **数据**：能识别独立模型额度时优先显示，否则显示 Codex 共享额度。没有有效额度时不画真实光环；预览始终可以使用。
- 光环跟随输入框尺寸变化，设置区和侧栏动效使用相同的左右留白。它与原有流光独立，默认关闭。

## Windows 安装

需要 Codex 桌面端、Node.js 22+ 和 PowerShell。不需要 `npm install`。如果正在运行上游 Powertools 或旧光环，请先退出或停用它们，避免两个叠层同时工作。

1. 下载 GitHub Releases 中的 ZIP，解压到长期保留的目录。
2. 在含 `package.json` 的目录运行：

   ```powershell
   npm.cmd run setup
   npm.cmd run status
   ```

   如果自动检测不到 Microsoft Store 版 Codex，可显式指定主应用包：

   ```powershell
   npm.cmd run setup -- --app msix:OpenAI.Codex_2p2nqsd0c76g0
   ```

3. 保存工作、完全退出再重新打开 Codex。左侧打开 **Codex Powertools Flowing → 设置 → 输入框额度光环**。

设置和后台文件独立于上游版。工具通过本机回环调试连接接入 Codex 界面，用量看板读取本机 Codex 数据；安装会登记当前用户的后台自启。首版不连接上游自动更新，升级请手动下载本项目新版。上游自带的自动额度周期功能是另外的可选项，只有主动开启才会执行请求。

退出/卸载此改版：

```powershell
npm.cmd run uninstall
```

开发：`node --test`。从 GitHub 的源码 ZIP 而非 Git 仓库运行全量测试时，部分发布元数据测试要求有 Git 历史。

## 致谢

基于 [gaoyang/codex-powertools v0.3.0](https://github.com/gaoyang/codex-powertools/releases/tag/v0.3.0)（MIT）。原始版权声明保留于 [LICENSE](LICENSE)。原流光组件源自 [Agy Powertools](https://github.com/WhiteBr1ck/agy-powertools)，其 MIT 声明保留于 [desktop/vendor/agy/LICENSE](desktop/vendor/agy/LICENSE)。
