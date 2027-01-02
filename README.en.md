# AURORA

[繁體中文](README.md) | **English**

**Not a launcher. An enhancement center for Windows handheld PCs, with an AI agent that installs games for you (in testing).**

[Download](https://github.com/copy1857/AURORA/releases/latest) · [Report a problem](https://github.com/copy1857/AURORA/issues) · [Licenses and sources](授權與來源.md)

> **Before you install**
> - The interface is in **Traditional Chinese only**. An English interface is planned; work has not started.
> - Everything was tested on **one device**: ONEXPLAYER X2 Mini PRO (AMD Radeon 8060S). ROG Ally, Legion Go, MSI Claw and others are **not verified**.
> - AURORA is a personal project, not an official product of any vendor.
> - There is no code signature yet, so Windows SmartScreen will warn you, and Smart App Control may block it.

## At a glance

| | A typical launcher | AURORA |
|---|---|---|
| Main job | List games and open them | Help before, during and after you play |
| Image and frame rate | The game's own settings | One-click upscaling and frame generation, one-click restore |
| Switching games | Save, quit, start again | Suspend in place, back in 0.78 s (median) |
| Recomp and native ports | A shortcut | Same library, overlay, resume, trainer and save backup |
| Trainers and saves | Separate tools | Built-in switches, automatic backups |
| Power and fan | Vendor software | Adjust in game, verified by reading back (tested device only) |
| Finding games | Check prices yourself | Ask your AI agent, then open the pick in AURORA |

Other tools also offer suspend and resume, FSR 4.1, frame generation and Recomp downloads. AURORA ties them into one controller-driven flow and publishes its measurements.

## What is AI agent game installation?

> AI agent game installation means you say what you want to play in one sentence, an AI agent gives the order, and a program on your PC finds the files, checks them, downloads, installs and configures the game, then reports the result.

A typical launcher lists games, but you press every button. A typical AI recommendation tells you what to play or how to install it, but does nothing on your PC. With AI agent game installation, the agent understands the request and gives the order, while a local program does the work, verifies the files and blocks what should not happen. You decide whether orders may run directly. Purchases, payment, removal, license agreements and unverified sources always stop and ask. You supply your own game files; the agent never provides them or helps obtain them.

AURORA splits this into five flows. All tests ran on the ONEXPLAYER X2 Mini PRO:

| Flow | Available in | Status | Tested on | Limits |
|---|---|---|---|---|
| 1. Game picks | Public | Price lookup **tested** | 3 Jan 2027 | Picks from your library are built, not yet tested; never buys or touches payment |
| 2. Recomp install | Development build | **Tested once**, installed in 17 s | 3 Jan 2027 | One manual setup press afterwards, 1 min 47 s that time; large games that need a build are untested |
| 3. Regular updates | Development build | **Tested once**, 307 MB in 43 s | 3 Jan 2027 | Game not launched afterwards; reporting back after a confirmed update is **being fixed**; update all is planned |
| 4. One-click Chinese localization | Not built | Planned | None | Agents cannot order it yet |
| 5. One-click enhancement control | Not built | Planned | None | Agents cannot order it yet |

## Measured results

All on the ONEXPLAYER X2 Mini PRO.

| What | Result | How |
|---|---|---|
| Switching between three heavy games | **30 of 30** succeeded | Phantom Blade Zero, Cyberpunk 2077, Crimson Desert, 10 rounds, 3 Nov 2026 |
| Back to the foreground | Median **0.78 s**, fastest 0.67, slowest 1.52 | Same test |
| Suspending a game | Median **95 ms**, 54 to 294 ms depending on the game | Same test, 30 suspends, from the program's log |
| Online game stays connected while suspended | 30 minutes, 276 keep-alive releases | Diablo II: Resurrected, private game, 16 Nov 2026. The only online game tested |
| Library scan after a cold boot | 26.2 s down to 5.7 s | 71 games, one run before and after, 7 Nov 2026 |
| Kept refresh rate after a reboot | 120 Hz after 2 of 2 reboots | 27 and 31 Dec 2026 |

**Not proven on a real device yet**: closing the longest-unplayed game when memory runs low, locking a backup when a cloud save is replaced by an older one, and reverting an unconfirmed resolution change after 15 seconds. The code exists.

**Input latency**: the target is under 1 ms of AURORA processing per input. It is **not reached**; the measured median is about 2 ms.

## Features

### One-click enhance
- Installs [OptiScaler](https://github.com/optiscaler/OptiScaler) per game with AMD FSR 4.1.1, frame generation and community DLSS5. Changes are backed up and can be restored.
- Magpie window upscaling for games without upscaler support, and Luma for some DX11 games.
- Frame generation makes motion look smoother, but input still follows the rendered frame rate.

### Overlay (L3+R3)
- TDP, fan, brightness, resolution, refresh rate and game switching with a controller.
- TDP and fan control are enabled only on the tested device. Values above the limit are refused.

### AURORA RESUME
- Suspends the current game when you start another, and switches back from its card.
- Can keep suspended games through a shutdown by hibernating. Tested with two games.
- Trainers are suspended and resumed with their game.
- Available on handhelds and laptops with integrated graphics for now.

### Console mode
- A full-screen, controller-first home with your library, a shop with price comparison, Recomp projects, downloads and achievements, in Papercut and Ink wash styles.
- Live wallpapers need your own copy of Wallpaper Engine, which is paid.

### Recomp
- Brings native PC ports into the same library, overlay, resume, trainer and save backup.
- 27 projects tested; 5 install from start to playable in one press, and only those show an install button.
- **You supply your own game files.** AURORA does not provide them or help obtain them.

### AI agent
The goal: say one thing, let the rest run, come back and play. Connect your own assistant (Claude, Meta Muse, ChatGPT).

| Flow | Status |
|---|---|
| **Game picks**: prices, discounts, historical lows, suggestions, send to the AURORA shop | **In the public version.** Price lookup tested. Price data from [IsThereAnyDeal.com](https://isthereanydeal.com) |
| **Recomp install** | Development build only. Tested once: installed 17 s after the order, and the game was played after one manual setup press |
| **Recomp update** | Development build only. Tested once: updated in 43 s with no confirmation |
| Automatic shader preparation | Built for the development build, not yet tested on a real device |
| Update all, scheduled reports | Planned |
| **One-click Chinese localization**: find a patch or translate locally, back up, verify, roll back on failure, label the translation quality | Planned |
| **Retro collection integration**: read your Pegasus collection, launch from AURORA, set up by agent. No emulators or game files are built in | Planned |
| **One-click enhancement control**: name a goal (smooth, quality, battery or balanced), compare before and after, roll back if worse | Planned |

- It never buys, adds to the cart or touches payment.
- Removal, license agreements and unverified sources always stop and ask you.
- Only you can allow direct execution or change the daily limit.
- Library sharing is off by default. When on, game names, platforms, play time and genres go through AURORA's relay so your assistant can read them; paths, accounts and saves do not.

### Trainers and saves
- Connects FLiNG trainers for **single-player use only**.
- Backs up saves before and after you play, with versions you can restore.

### Controllers
- Xbox, PlayStation and Steam Controller 2, with matching button icons.
- Adaptive triggers are off by default and need a PS5 DualSense. Tested with one game, The Witcher 3: 5 of 5 pulls had resistance.

## Safety
- Games with recognized anti-cheat get no enhancement, trainer, suspend or Magpie. **Recognition is not guaranteed for every game**, so do not use enhancement in competitive online games. v2.1.30 has a narrower list; the next version widens it.
- AURORA never bypasses anti-cheat.
- Downloaded components are checked by SHA-256.

## Install
1. Download the installer or the portable zip from [Releases](https://github.com/copy1857/AURORA/releases/latest). Windows 11, free.
2. Open AURORA and let it scan your games.
3. Press L3+R3 in a game to open the overlay.

## Feedback
Open an [issue](https://github.com/copy1857/AURORA/issues). Reports from other handhelds are especially useful, since only one device has been tested.

Third-party components and their licenses are listed in [授權與來源.md](授權與來源.md).
