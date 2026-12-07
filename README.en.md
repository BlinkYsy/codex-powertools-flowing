<div align="center">

# Codex Powertools Flowing

**See remaining quota around the composer, without leaving Codex.**

[![GitHub Release](https://img.shields.io/github/v/release/BlinkYsy/codex-powertools-flowing)](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest)
[![Node.js 22+](https://img.shields.io/badge/Node.js-22%2B-43853D)](package.json)
[![MIT](https://img.shields.io/badge/License-MIT-blue)](LICENSE)

[Latest release](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest) · [简体中文](README.md)

</div>

## What's different?

Flowing is an unofficial community fork of [Codex Powertools v0.3.0](https://github.com/gaoyang/codex-powertools/releases/tag/v0.3.0). It retains the local dashboard and existing motion effects, and adds a separate composer quota halo that appears only while Codex is idle, never on top of the working beam.

![Illustration: a 62% five-hour allowance and a 35% weekly allowance give an amber halo in Auto mode.](docs/assets/quota-halo-preview.svg)

*Illustration with simulated data, not an account screenshot.*

### Settings screenshot

![Settings panel showing the quota period, stroke width, glow, used-track opacity, and simulated remaining allowance.](docs/assets/quota-halo-settings.png)

Open **Settings → Composer quota halo** and use the top-right switch to enable the actual halo. The period picker selects the allowance to track. The three appearance sliders adjust stroke width, glow, and used-track opacity. The last slider changes the preview only: the **51%** shown here is simulated and produces a teal halo.

| Control | Behavior |
| --- | --- |
| Quota period | Choose the five-hour limit, weekly limit, or the lower remaining percentage in Auto mode |
| Appearance | Adjust stroke width, glow and used-track opacity, or simulate a quota in the preview |
| Color | Teal at 50% or above, amber from 20% to under 50%, red below 20% |
| Source | Uses a matching model limit when available, otherwise the shared Codex allowance; missing or expired data is not shown |

## Windows quick start

You need Codex Desktop, PowerShell, and Node.js 22+. No `npm install` is needed. Disable other composer overlays or the upstream Powertools agent first to avoid drawing two effects.

1. Download the Flowing ZIP from [Releases](https://github.com/BlinkYsy/codex-powertools-flowing/releases/latest) and extract it to a permanent directory.
2. In the directory containing `package.json`, run:

   ~~~powershell
   npm.cmd run setup
   npm.cmd run status
   ~~~

3. Save your work, fully quit Codex, and reopen it. Go to **Codex Powertools Flowing → Settings → Composer quota halo**. It is off by default; the preview works without enabling it.

### Troubleshooting and updates

- **No sidebar icon:** Make sure Codex was fully restarted, then check the background agent and target app with `npm.cmd run status`.
- **Store build wasn't detected:** For the `OpenAI.Codex_2p2nqsd0c76g0` package, use `npm.cmd run setup -- --app msix:OpenAI.Codex_2p2nqsd0c76g0`.
- **Preview works but no real halo:** Check the toggle and the Quota page. If the selected period has no current reading, try Auto.
- **Upgrade or uninstall:** Download a new release from this repository and run setup, or run `npm.cmd run uninstall`. Flowing does not update itself from upstream.

## Data and permissions

The tool connects to the local desktop renderer over loopback and reads local Codex usage records. The dashboard does not aggregate activity from other devices. Setup runs a user-level background agent and attempts to register it for startup. The halo itself does not send requests; upstream's optional auto-start for the next five-hour window is separate and only acts when enabled.

Run `npm test` from a Git checkout. [MIT](LICENSE), with credit to [Codex Powertools](https://github.com/gaoyang/codex-powertools) and the [Agy beam components](desktop/vendor/agy/LICENSE).
