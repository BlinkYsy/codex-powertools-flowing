# v1.1.2 · 修复 Windows 登录后插件入口偶发消失

- 修复 Windows 登录时 Codex 比 Flowing 后台更早打开导致入口缺失的问题：只识别登录时刚启动的单个 Codex，尝试正常关闭并重开一次。关闭失败时不会强制结束进程，仍可在保存工作后手动重开 Codex。
- 在 Codex 窗口尚未准备好时等待下一次挂载，避免启动期间报错。
- 保留 v1.1.1 的额度光环和工作流光互斥行为。

Windows 用户：下载下方的 `codex-powertools-flowing-v1.1.2.zip` 和 `SHA256SUMS.txt`，解压到独立目录后重新运行 `npm.cmd run setup`，以更新登录启动入口。已有 `--home` 或 `--app` 参数请继续使用。

完整改动：[v1.1.1 → v1.1.2](https://github.com/BlinkYsy/codex-powertools-flowing/compare/v1.1.1...v1.1.2)
