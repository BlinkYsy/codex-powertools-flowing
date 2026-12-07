# Codex Powertools Flowing

An unofficial community fork adding a configurable composer quota halo to Codex Desktop. The first release targets Windows and retains the upstream local dashboard, composer beam, and sidebar effects.

[中文说明](README.md) · [MIT license](LICENSE)

The halo is off by default. In Settings, choose the 5-hour limit, weekly limit, or the lower remaining allowance. Adjust stroke width, glow, and used-track opacity; simulate any remaining percentage without changing actual usage. The halo uses an exact model quota when available, otherwise the shared Codex allowance. Invalid or expired data is not displayed.

## Windows
Use Node.js 22+ and the Codex desktop application. Extract the release ZIP, open PowerShell in the directory containing `package.json`, run `npm.cmd run setup` and `npm.cmd run status`, then fully quit and reopen Codex after saving your work. Run only one Codex desktop effect tool at a time. Uninstall with `npm.cmd run uninstall`.

Uses a local loopback debugging connection to the desktop renderer and reads local Codex usage data. Setup registers a user-level background launcher. This edition uses manual updates from its own releases rather than the upstream updater.

Forked from [gaoyang/codex-powertools v0.3.0](https://github.com/gaoyang/codex-powertools/releases/tag/v0.3.0). Its license and the separate [Agy vendor notice](desktop/vendor/agy/LICENSE) are preserved.
