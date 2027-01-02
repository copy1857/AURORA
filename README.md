<p align="center"><img src="images/banner.png" alt="AURORA：Windows 掌機與 PC 的遊戲強化中心" width="100%"></p>

<p align="center"><b>繁體中文</b> | <a href="README.en.md">English</a></p>

<p align="center">
<b>Windows 掌機的遊戲強化中心，不是啟動器。</b><br>
啟動器負責打開遊戲；AURORA 讓遊戲更好玩：畫質、補幀、凍結切換、修改器與存檔備份，都能用一支手把操作。
</p>

<p align="center">
<a href="https://github.com/copy1857/AURORA/releases/latest"><b>⬇ 下載最新版</b></a> ‧
<a href="#30-秒看懂">30 秒看懂</a> ‧
<a href="#實測數據與工程標準">實測數據</a> ‧
<a href="#安裝與更新">安裝與更新</a> ‧
<a href="#功能總覽">功能總覽</a> ‧
<a href="#回報問題">回報問題</a> ‧
<a href="授權與來源.md">授權與來源</a>
</p>

> [!IMPORTANT]
> AURORA 是個人製作的測試工具，**不是任何廠商的官方產品**。所有實測都在 **ONEXPLAYER X2 Mini PRO（AMD Radeon 8060S）** 上完成，其他機器沒有驗證過。
> **認得出反作弊的遊戲不提供一鍵強化、修改器與凍結**，AURORA 也絕不繞過反作弊。AURORA 依遊戲資料夾裡的檔案與名單辨認反作弊，不保證每一款都認得出來；線上競技遊戲請不要開啟強化。所有對遊戲的改動都會先備份，可以一鍵還原。

## 30 秒看懂

| | 一般啟動器 | AURORA |
|---|---|---|
| 主要工作 | 列出遊戲並打開 | 開遊戲前、遊戲中、切換到別款後，都提供強化與備份功能 |
| 畫質與幀數 | 使用遊戲內建的設定 | 一鍵安裝超解析度與補幀，不需要時一鍵還原 |
| 切換遊戲 | 先存檔、關閉遊戲，再開另一款 | 凍結目前的遊戲再開另一款，切回的實測中位數是 0.78 秒 |
| 移植版與 Recomp | 只當成捷徑 | 接進同一套遊戲庫、前端面板、RESUME、修改器與存檔備份 |
| 修改器與存檔 | 需要另外找工具 | 內建修改器開關，並在開遊戲前、結束後自動備份存檔 |
| 找遊戲、安裝與更新 | 自己查價、找檔案、逐款更新 | 用一句話交給 AI 代理。推薦與查價在公開版可以使用；Recomp 安裝與更新在開發版各成功過一次 |
| 功耗與風扇 | 另外開啟原廠軟體 | 在遊戲中叫出前端面板調整，寫入後會讀回確認（目前只在實測機開放） |

<details>
<summary><b>English overview</b></summary>

**AURORA is a game enhancement center for Windows handhelds, not just a launcher.** A launcher opens your game; AURORA improves how it looks and runs, lets you suspend it and switch to another, and keeps your saves backed up, all from a controller. The interface is in Traditional Chinese.

Measured on the one device it is tested on, **ONEXPLAYER X2 Mini PRO**:

- **AURORA RESUME**: three heavy games switched in turn for 10 rounds, **30 of 30 switches succeeded**; median **0.78 s** back to the foreground, slowest 1.52 s; suspending itself took a median of 95 ms (54-294 ms depending on the game; 3 Nov 2026, 30 suspends, read from the program's own log).
- **Online game kept connected while suspended**: Diablo II: Resurrected, 30 minutes suspended, 276 automatic "breaths", no disconnect.
- **Launch cover animation**: the game loads behind a full-screen animation and is shown once it is ready. Steam dialogs, PIN prompts and store launchers are deliberately left visible.
- **Recomp bridge**: native PC ports are brought into the same library, overlay, quick resume, trainer and save backup. Of 27 projects tested, 5 currently install from start to playable in one press; only those show the install button.
- **Performance target**: sub-millisecond AURORA processing per input, reported as median / 95% / slowest. **Not reached yet**: the measured median is about 2 ms.
- **Safety**: games with recognised anti-cheat are left alone, but recognition relies on files and a name list and **is not guaranteed for every game**, so please do not enable enhancement in competitive online games; power limits are read back after writing; 24 fault drills run on simulated hardware; downloads are checked by hash.

Features:

- **One-click upscaling and frame generation**: installs and removes [OptiScaler](https://github.com/optiscaler/OptiScaler) per game, with **AMD FSR 4.1.1**, DLSS-to-FSR and XeSS frame generation, plus **Magpie** window upscaling for games without upscaler support. Every change is backed up and can be undone.
- **MFG SUPER MOTION frame generation** (v2.1.22: engine 1.1.3): capture-based frame generation that works with any game, switched on from the panel; AURORA downloads the engine from its official GitHub release on request (it is not bundled), checks the published SHA-256, and updates an installed 1.1.1 automatically.
- **Handheld frontend panel (L3+R3)**: a GPU-drawn overlay to change TDP, fan, brightness, resolution and refresh rate, switch games and shut down with a controller only; on the tested device it takes over from the vendor's control software.
- **AURORA RESUME (quick resume)**: suspends the current game in place when you start another one, so you can switch between several games, and keeps them through a shutdown via hibernation.
- **Themes and live wallpapers**: two styles (paper and ink) shared by Console mode, the panel, sounds and button glyphs, with your own Wallpaper Engine wallpapers shown behind the interface when Wallpaper Engine is installed.
- **AI agents: say one thing, let the rest run, come back and play.** That is the goal; here is where it stands. *Game picks (public version)*: your own assistant (Claude, Meta Muse, ChatGPT) looks up prices, discounts and historical lows from IsThereAnyDeal.com (tested 3 Jan 2027) and can send a game to the AURORA shop. It never buys or touches payment. *Recomp install (development build only)*: project lookup is tested; one direct install succeeded in 17 s and the game was played after one manual setup press (3 Jan 2027); the step that makes that press unnecessary is built but not yet tested on a real device. *Regular updates (development build only)*: update checks every 6 hours are tested, one update through Meta Muse finished 7 s after confirmation, one direct update with no confirmation finished in 43 s and reported back (3 Jan 2027, game not launched afterwards), and bulk updates are planned. Only you can enable direct execution or change the daily limit, and you supply your own game files.
- **Adaptive triggers** (off by default): on a PS5 DualSense, AURORA passes the game's own trigger effects through, including over Bluetooth, or adds its own feel when a game has none. Tested with one game so far: The Witcher 3, 5 of 5 LT pulls had resistance. Xbox pads with trigger motors and Steam Controller 2 get short vibration instead, which is not adaptive resistance and has only been tested automatically. Pads bridged through SISR are untested.
- **One-click trainer**, **automatic save backups** (Ludusavi), **SCSKiller shader pre-compilation**, a unified game library (Steam, Xbox, Epic, GOG, EA, Ubisoft, Battle.net, Rockstar, PC ports), download acceleration and a diagnostics report.
- Games with recognised anti-cheat are excluded from enhancement, trainers, suspending and Magpie; AURORA never bypasses anti-cheat. The public v2.1.30 recognises EasyAntiCheat, BattlEye, Call of Duty and Battlefield 6; EA anti-cheat, XIGNCODE and GameGuard block enhancement and Magpie but not yet suspending. The next version adds more anti-cheat types and a name list of online games.
- Core and UI written in **Rust** (egui), with Python glue.

Tested only on **ONEXPLAYER X2 Mini PRO (AMD Ryzen AI Max, Radeon 8060S)**; other handhelds such as ROG Ally, Legion Go, MSI Claw or GPD have not been verified. Not affiliated with AMD, NVIDIA, Intel, Valve, Microsoft or any hardware vendor.

[Download the latest release](https://github.com/copy1857/AURORA/releases/latest)

</details>

---

## 目錄

- [30 秒看懂](#30-秒看懂)
- [什麼是 AI 代理安裝遊戲](#什麼是-ai-代理安裝遊戲)
- [AURORA 是什麼](#aurora-是什麼)
- [畫面](#畫面)
- [實測數據與工程標準](#實測數據與工程標準)
- [功能總覽](#功能總覽)
  - [一鍵強化：FSR 4.1.1、補幀、DLSS5、Magpie](#一鍵強化fsr-411補幀dlss5magpie)
  - [掌機前端面板（L3＋R3）](#掌機前端面板l3r3)
  - [AURORA RESUME：隨開隨關](#aurora-resume隨開隨關)
  - [大圖模式](#大圖模式)
  - [開遊戲的覆蓋動畫](#開遊戲的覆蓋動畫)
  - [紙雕與水墨](#紙雕與水墨)
  - [手把](#手把)
  - [遊戲庫與移植版](#遊戲庫與移植版)
  - [Recomp 橋接](#recomp-橋接)
  - [AI 代理](#ai-代理)
  - [一鍵修改器](#一鍵修改器)
  - [存檔備份](#存檔備份)
  - [下載加速與自動更新](#下載加速與自動更新)
  - [診斷與回報](#診斷與回報)
  - [安全防護](#安全防護)
- [開發中與下一版](#開發中與下一版)
- [常見問題](#常見問題)
- [安裝與更新](#安裝與更新)
- [回報問題](#回報問題)
- [授權與來源](#授權與來源)

---

## 什麼是 AI 代理安裝遊戲

> AI 代理安裝遊戲，是指使用者用一句話說出想玩什麼，由 AI 代理下達指令，再由電腦上的程式完成找檔、核對、下載、安裝與設定，最後回報結果。

一般啟動器會列出遊戲，但每一步都要自己按。一般 AI 推薦會告訴你玩什麼、怎麼裝，但不會動手。AI 代理安裝遊戲把兩邊接起來：AI 代理負責聽懂需求與下達指令，電腦上的程式負責實際執行、核對檔案，並擋下不該做的事。使用者控制能不能直接執行；遇到購買、付款、移除、同意授權或來源未驗證時，一定停下來詢問。原版檔要使用自己擁有的，AI 代理不提供、也不協助取得。

AURORA 把這件事分成五條鏈。實測都在 ONEXPLAYER X2 Mini PRO 上完成：

| 鏈 | 提供範圍 | 完成度 | 實測日期 | 限制 |
|---|---|---|---|---|
| 一、遊戲推薦 | 公開版 | 查價**已實測** | 2027-01-03 | 依收藏庫推薦已做未實測；不代購、不碰付款 |
| 二、Recomp 安裝 | 開發版 | **已實測一次**，17 秒裝好 | 2027-01-03 | 裝好後要按一次「一鍵設定」，那次花了 1 分 47 秒；需要建置的大型遊戲還沒實測 |
| 三、定期更新 | 開發版 | **已實測一次**，43 秒更新 307 MB | 2027-01-03 | 更新後沒有開遊戲檢查；按確認後更新的回報**修復中**；全部更新規劃中 |
| 四、一鍵中文化 | 還沒開發 | 規劃中 | 無 | AI 代理還不能下達 |
| 五、一鍵強化控制 | 還沒開發 | 規劃中 | 無 | AI 代理還不能下達 |

每一步的完成度請見 [AI 代理](#ai-代理)。

---

## AURORA 是什麼

### 為什麼取名「AURORA」

最初的發想來自作者女兒的英文名字。

AURORA 在拉丁文的原意是**黎明的曙光**，古羅馬神話裡的黎明女神也叫這個名字；它也指**黑夜裡美麗的極光**，兼具白天與黑夜的含義。

希望玩家不論白天或黑夜，都能享受最直覺的極致遊戲體驗，因此取名 AURORA。

### 它做什麼

AURORA 是**遊戲強化中心**，啟動遊戲只是其中一步。它把 Windows 掌機和一般 PC 上原本要自己動手的事，集中到同一個介面：

| 你原本要做的事 | 在 AURORA 裡 |
|---|---|
| 尋找 OptiScaler、FSR、補幀外掛，照教學逐一放檔案、修改 ini | 在遊戲頁選擇方案，按「一鍵安裝」；不需要時按「還原」 |
| 開啟原廠軟體，調整 TDP、風扇、亮度、解析度 | 在遊戲中按 **L3＋R3** 叫出前端面板，用手把調整 |
| 想換一款遊戲，必須先存檔、關閉，之後再重開 | 開啟另一款時，AURORA 會**凍結目前的遊戲**，隨時可以切回原本的畫面 |
| 另外尋找修改器、背熱鍵 | 在遊戲頁打開修改器開關，開遊戲後自動套用 |
| 擔心存檔被雲端覆蓋或損壞 | 開遊戲前、結束後自動備份存檔，可以選擇版本還原 |
| Steam、Xbox、Epic、GOG、移植版遊戲要分別開啟 | 集中在同一個遊戲庫，使用同一套手把操作 |

主要的介面（大圖模式、前端面板、常駐、硬體小幫手）和核心（手把、遊戲庫掃描、記憶體搜尋、下載、存檔備份）都用 **Rust** 撰寫，介面由 GPU 繪製，按下後立即開啟。

---

## 畫面

<p align="center">
<img src="images/panel-games.png" width="19%" alt="前端面板：遊戲頁與 AURORA RESUME">
<img src="images/panel-options.png" width="19%" alt="前端面板：細項設定與一鍵強化">
<img src="images/panel-trainer.png" width="19%" alt="前端面板：修改器">
<img src="images/panel-perf.png" width="19%" alt="前端面板：效能（TDP）">
<img src="images/panel-settings.png" width="19%" alt="前端面板：快速設定">
</p>
<p align="center"><sub>前端面板（由左到右）：遊戲頁與 AURORA RESUME、細項設定與一鍵強化、修改器、效能、快速設定。<br>v2.1.30 的畫面，使用示範資料（遊戲、溫度、功耗、電量都是示意）；封面為各遊戲商店圖，著作權屬原權利人。</sub></p>

---

## 實測數據與工程標準

以下數據都在 **ONEXPLAYER X2 Mini PRO** 上測得，其他機器沒有驗證。

| 項目 | 結果 | 測量方式 |
|---|---|---|
| 三款高負載遊戲交叉切換 | **10 輪 30／30 成功** | 同時開著影之刃 零、電馭叛客 2077、赤血沙漠，輪流切換，2026-11-03 |
| 切回前景所需時間 | 中位數 **0.78 秒**，最快 0.67、最慢 1.52 | 同一次測試 |
| 凍結所需時間 | 中位數 **95 毫秒**，最快 54、最慢 294 | 同一次測試的 30 次凍結，數字讀自程式的紀錄。影之刃 零 54～98、電馭叛客 2077 68～110、赤血沙漠 161～294。不含凍結後釋放記憶體的 79～244 毫秒 |
| 線上遊戲凍結時不斷線 | D2R 凍結 **30 分鐘**，自動呼吸 **276 次**，沒有斷線 | 2026-11-16 凌晨，在線上私人房間，角色站著不動，只測過這一款 |
| 冷開機後掃描遊戲庫 | 從 26.2 秒降到 5.7 秒 | 71 款遊戲，2026-11-07，修改前後各測一次 |
| 重開機後仍保留更新率 | 2 次重開機都維持 **120 Hz** | 1920×1200。2026-12-27 與 12-31 開機後 22～25 秒讀到的值 |

**已做未實測的項目**
- 可提交記憶體低於 6 GB 時，自動關掉最久沒玩的那款：2026-11-03 到 2027-01-03 的紀錄裡，一次都沒有發生過。
- 存檔被平台雲端換成較舊版本時，發現並鎖住備份：只在沙箱用假存檔測過。
- 更換解析度後，15 秒內沒有按「保留」就自動換回：只有自動測試。

**效能標準：以 1 毫秒內為目標，目前還沒達到**
- 目標是按鍵後 AURORA 自己的處理時間在 1 毫秒內，不含螢幕更新與遊戲本身。
- 目前實機中位數約 2 毫秒，最慢的幾次仍超過一格畫面。
- 一律公布中位數、95% 和最慢值，不只公布平均值；沒有達標就寫明沒有達標。

**四層驗證，2027 年起採用**
1. 在沙盒中測試，包含斷電、斷線等不適合用真實遊戲測試的情況。
2. 逐份檢查真實的遊戲庫，只讀取、不修改。
3. 在實機上操作，看到遊戲畫面才算通過。
4. 由沒有參與開發的人從頭操作一次。

前一層沒有通過，就不進入下一層。

---

## 功能總覽

標有「v2.1.22」「v2.1.21」的項目，是在該版本加入或改進的。

### 一鍵強化：FSR 4.1.1、補幀、DLSS5、Magpie

<img align="right" width="260" src="images/panel-options.png" alt="細項設定：一鍵強化">

**一鍵安裝、套用更新、還原**
- 在遊戲頁選好方案後，按「一鍵安裝」。修改方案、倍率或比例後，按「套用更新」，AURORA 只補上這次需要的檔案，不更換使用中元件的版本。
- 按「還原」會換回原本的檔案。換下的外掛會移到遊戲資料夾的 `.optiscaler-restored-*`，不會直接刪除。
- 安裝前要先關閉遊戲。AURORA 只複製外掛檔案，不附加到正在執行的遊戲。

**FSR 4.1.1 超解析度（OptiScaler）**
- OptiScaler 會攔截遊戲對 DLSS／FSR／XeSS 的呼叫，改用 AMD FSR 4.1.1（INT8）。
- 安裝包附有 OptiScaler 1.12.2 與 AMD FidelityFX SDK 2.3.0（超解析度 4.1.1、補幀 4.0.1），打包時用雜湊確認版本固定不變。

**補幀**
- 補幀選項合併成一格。遊戲有 DLSS 幀生成時使用遊戲原生的補幀，沒有時使用 OptiFG；這一格會寫明目前的遊戲使用哪一種。
- 倍數用滑桿選擇：XeFG 2～30 倍、Arturs 2／3／6 倍、Nukem 2 倍、NeuralHub 2～4 倍。
- 選擇 10 倍以上時，AURORA 會提醒。在 8060S 上用巫師 3 實測，8 倍以內的操作手感較好。
- XeFG 需要無邊框視窗，AURORA 會自動設定。

**MFG SUPER MOTION 補幀（v2.1.22：引擎 1.1.3）**
- 這是 NODIX-TECH 的擷取式補幀：擷取遊戲畫面並產生中間幀，任何遊戲都能使用，包括不支援 FSR／DLSS 的遊戲；延遲比上面的補幀高一些。
- 位置在前端面板的遊戲選項「MFG 補幀」。第一次按 Ⓐ 時，AURORA 會從官方 GitHub 下載（約 134 MB），核對官方公布的 SHA-256 後才安裝；引擎授權不允許隨包散布，所以 AURORA 的安裝包裡沒有附。
- 可選倍率（×2～×4 或自動，只補到螢幕更新率）、生成方式（SMFG、SMFG AI、XeSS；有 RTX 才列 DLSS MFG）、擷取方式（自動：DXGI 抓不到改 WGC）、平均節奏、超順暢、VRR、HDR；「一鍵最佳設定」會依電腦的顯示卡與螢幕自動設定。
- 可以為指定的遊戲設定「進遊戲自動開補幀」；AURORA RESUME 凍結遊戲時，補幀會跟著停止，解凍後自動重新開啟。
- v2.1.22 更新為 1.1.3：畫格節奏更平順、負擔更低，也修正了關閉 VRR 時鎖幀會掉幀的問題。已安裝 1.1.1 的使用者打開前端面板時，AURORA 會自動下載新版並沿用設定；更新完成前繼續使用舊版。AURORA 沒有整合官方 App 的 F1 快速選單、超解析度效能模式與主機串流。
- 實測（8060S、但丁神曲）：遊戲從 30 FPS 補到約 119 FPS，1.1.1 與 1.1.3 的結果相同，沒有出現錯誤。

**DLSS5（社群版神經渲染）**
- AURORA 會偵測你下載的 Daniel 官方安裝程式，再自動尋找電腦裡的 `nvngx_dlssnr.dll`，完成安裝與匯入。
- 授權不允許隨包散布，所以需要你自己從官方下載。還沒設定 DLSS5 時，FSR 4.1.1 與補幀仍可正常使用。

**自動帶入建議方案**
- 選擇有實測紀錄的遊戲時，AURORA 會自動帶入建議方案，例如人中之龍 極2、維新！極、FF7 重生、巫師 3、鬼武者、赤血沙漠。
- 已安裝強化的遊戲會帶入目前的設定，不會被更改。

**OptiScaler Wiki 相容資料**
- 內建 708 款遊戲的相容表，自動選擇正確的安裝檔名（winmm.dll／d3d12.dll…）。
- Rockstar 啟動器的遊戲會自動改用 d3d12.dll。
- 在遊戲頁的「相容說明」可以看到 Wiki 原文。

**超解析度偵測與狀態標籤**
- 掃描遊戲庫時，AURORA 會在背景檢查每款遊戲的主程式，並在卡片標示「已強化／可強化／不支援／已有其他外掛／反作弊」。
- v2.1.21：EXE 只是暫時被占用時，標示「稍後再分析」，不再誤判成加密。

**不支援超解析度的遊戲**
- **Magpie 全螢幕放大（FSR 4.1.1 版）**：開始遊戲時自動放大；切回遊戲後如果沒有放大，會自動重新啟用。第一次使用時才下載 Magpie，並核對 sha256。
- **Luma**：替原本沒有超解析度的 DX11 舊遊戲，補上超解析度需要的輸入。相容表有 133 款，其中 103 款可用；例如勇者鬥惡龍 XI S 搭配 FSR 4.1.1 已實測。
- **替代強化**：Unreal 遊戲可以一鍵啟用或還原引擎內建的超解析度（UE4 TAAU、UE5 TSR）。AURORA 也提供 AFMF 2、Lossless Scaling、RSR 的使用說明。

**其他**
- **SCSKiller 著色器預編譯專區**：大圖模式與前端面板兩個入口都有。勾選後才會預編譯並開啟錄製器，遊戲頁會顯示預編譯進度。
- **開遊戲前自動切 HDR**：每款遊戲可以選擇「不切換／開 HDR／切 SDR」，遊戲結束後改回原本的設定。遊戲執行中一律不切換。
- **自動改無邊框（實驗）**：Unreal、Unity 遊戲使用獨占全螢幕時，AURORA 會在開遊戲前改成無邊框，先備份原檔並通知你。可以在設定中關閉。
- **OptiPatcher**（FF7 重生）、**REFramework**（Capcom RE 引擎遊戲開修改器時）、**ReShade 併存**、**清理手動安裝的 OptiScaler**（移到備份資料夾，不刪檔）。
- **FPS 顯示開關**：可以關閉 OptiScaler 在遊戲內的小視窗，適合想改用 Steam 監控的使用者。

<br clear="right">

### 掌機前端面板（L3＋R3）

<img align="right" width="260" src="images/panel-perf.png" alt="效能頁：TDP">

**v2.1.21：新設計**
- 版面重新設計，排列更緊湊，每一列都不會壓到外框。
- 狀態列依序顯示手把、藍牙、提醒、Wi-Fi、電量、時間；主題按鈕在狀態列左邊。
- 長按 Ⓐ 時，整個選單會一起反應；在功能列長按 Ⓐ，會套用設定並回到遊戲。短按時的聲音、震動與畫面回饋都保留。

**叫出面板**
- 遊戲中同時按下左右搖桿（**L3＋R3**）叫出或收起前端面板。沒有開啟 AURORA 主程式時也能叫出。
- 有些移植版（Bloodborne、Uncharted…）本身用 L3＋R3 開啟選單，這些遊戲改成按住 0.8 秒才叫出前端面板。
- Xbox Nano 手把用分享鍵叫出前端面板（見[手把](#手把)）。

**常駐執行，異常時自動重開**
- 前端面板意外結束時，0.5 秒內重新開啟；3 秒沒有回應時，會關閉再重新開啟。
- 前端面板被 Windows 隱藏時，會自動重新開啟（實測 0.34 秒）。
- v2.1.21：新增 AURORA 心跳偵測，介面停住但視窗仍有回應時，也能偵測到。

**遊戲頁**
- 遊戲依平台分頁。「開始遊戲」按鈕是綠色，「關閉遊戲」按鈕是紅色，都有呼吸燈效果。
- 「強制結束」會確認遊戲程式已經結束。
- 可以直接在前端面板套用或還原已知問題的修正，例如八方旅人 2 的「改成無邊框」。

**遊戲選項**
- 一鍵強化、修改器、存檔備份各是一個可收起的專區。
- 可以直接在前端面板調整強化方案、還原強化、立即備份存檔、還原存檔版本。

**快速設定**
- 可以調整亮度、音量與靜音，開啟螢幕小鍵盤，截圖（不含前端面板），並查看電池剩餘時間。
- v2.1.21：按「藍牙耳機」，會強制切換到藍牙耳機的立體聲。

**效能與硬體（目前只在 ONEXPLAYER X2 Mini PRO 實測開放）**
- **TDP**：插電與使用電池時的設定分開記住，也能分辨 DC-IN 和 USB-C 供電。切換電源、從睡眠喚醒或設定被韌體改回時，會自動重新套用。寫入後會讀回確認，超過上限一律拒絕。
- **處理器加速（v2.1.30 的畫面顯示為「睿頻」）、CPU 最高頻率、啟用核心數**：依插電／電池分開設定。
- **風扇**：原廠自動、低轉速、平衡、效能，或自訂 8 點的溫度與轉速曲線（可以用手把或手指調整）。AURORA 結束或沒有回應時，0.03 秒內交回原廠自動控制。
- **電池保護**：充電上限、旁路供電。
- **燈光（RGB）**：25 色、原廠燈效、呼吸燈、亮度。
- **震動**：選單震動強度、機身手把遊戲震動強度。
- **解析度與更新率**：更換後 15 秒內沒有按「保留」，就會自動換回。v2.1.21：按「保留」後，設定會寫入 Windows，重開機不會再變回 60 Hz。
- **遊戲內電量與時間**：顯示在右上角，可以選擇大、中、小三種尺寸。
- **充電監看**（v2.1.21）：供電瞬間中斷、遊戲中斷電或充電太慢時，會顯示提示。

**和原廠控制軟體共存**
- OneXConsole 等原廠軟體執行時，效能、燈光、震動由原廠軟體控制，AURORA 只顯示狀態。
- 關閉原廠軟體後，由 AURORA 接手控制，也可以只使用 AURORA。

**其他**
- 開機自動啟動：常駐程式只占用幾 MB，開機時會重新套用 TDP、電池保護、解析度與亮度。
- 可以從前端面板打開平台程式、回到桌面或關機。
- AURORA 的確認訊息也會顯示在前端面板，可以用手把回應。

> 機型表另外列了 ROG Ally／Xbox Ally、Legion Go、GPD、AYANEO、MSI Claw 等約 30 款，目前**只顯示、不寫入**，等實機驗證後才開放。

<br clear="right">

### AURORA RESUME：隨開隨關

<img align="right" width="260" src="images/panel-games.png" alt="AURORA RESUME 卡片">

和家用主機一樣，可以同時開著好幾款遊戲並隨時切換，切回時會回到離開前的畫面。這項功能預設關閉，要在前端面板的「設定 → 隨開隨關」打開。

**切換遊戲**
- 開啟另一款遊戲時，AURORA 會凍結目前的遊戲。在前端面板的遊戲頁選擇 AURORA RESUME 卡片，就能切回；卡片顯示凍結當下的截圖，等遊戲畫面準備好才收起。
- 實測數字：
  - 三款高負載遊戲（影之刃 零、電馭叛客 2077、赤血沙漠）交叉切換 10 輪，**30／30 成功**，切回前景的時間中位數是 **0.78 秒**。
  - 凍結所需時間的中位數是 95 ms，三款實測範圍是 54～294 ms。

**螢幕關掉也會凍結**
- 螢幕關閉（包含閒置自動關閉）或電腦進入待命時，AURORA 會凍結最後在前景的遊戲。
- 電腦喚醒後，等手把可以完全控制才解凍遊戲並切回前景。可以設定喚醒後不經過登入畫面。

**關機後保留遊戲進度**
- 前端面板的「關機」會先凍結遊戲，再讓電腦休眠；開機後按一下卡片，就能回到原本的進度。

**結束與容量**
- 每張凍結卡片右上角有 ✕，不用先切回就能結束遊戲，修改器也會一起結束。
- **容量滑桿**：選擇要保留幾款凍結的遊戲，AURORA 會自動設定分頁檔和休眠檔，也可以還原。
  - 分頁檔可以放到其他磁碟（v2.1.21）。
  - 整顆硬碟至少保留 50 GB 可用空間（v2.1.21）。

**自動呼吸**（v2.1.21）
- 凍結沒有反作弊的線上遊戲時，AURORA 會觀察連線、找出心跳週期，並定時短暫解凍，防止斷線。
- 實測：D2R 凍結 30 分鐘，自動呼吸 276 次，沒有斷線；單機遊戲是 0 次。

**隨遊戲一起凍結與解凍的項目**
- 修改器會跟著遊戲一起凍結、一起解凍。
- 凍結期間重新連接手把或耳機，切回後手把仍可使用，耳機也有聲音（v2.1.21）。
- SISR 的搖桿回到中央後才凍結，避免切回時視角一直轉動。

**各種情況的處理**
- **適用平台**：Steam、Xbox、Epic、Ubisoft、Battle.net、GOG、EA、Rockstar 與移植版。AURORA 不會凍結啟動器和反作弊程式。
- **管理員權限的遊戲**：由提權小幫手代為凍結。
- **不能凍結的遊戲，切換時會關閉**：包括有反作弊的遊戲，以及使用獨占全螢幕、凍結後會卡死的遊戲。切換前，前端面板會先說明，可以取消。
- **記憶體**：記憶體足夠時不會關閉任何遊戲；可提交記憶體低於 6 GB 時，才關閉最久沒玩的那款。
- **安全網**：
  - 不凍結已經當掉的遊戲。
  - 遊戲造成 GPU 卡死時，自動關閉遊戲。
  - 長按 L3＋R3 五秒強制關閉前景遊戲。

> 目前只在掌機與內顯筆電開放；桌機和獨顯筆電的進度請見[開發中與下一版](#開發中與下一版)。並不是每個平台的每款遊戲都實測過，已實測的包含 Steam、Epic（Dead Island 2）、Rockstar（GTA SA DE）、GOG。

<br clear="right">

### 大圖模式

大圖模式是全螢幕介面，所有操作都能用手把完成。首頁、遊戲庫、遊戲頁、商城、Recomp、下載、成就、設定都在同一排分頁，用 LB／RB 切換，☰ 是選單。

- 開啟方式：按前端面板最上方的「大圖模式」或桌面捷徑，也可以設定開機後直接進入。
- 按鍵提示會依目前使用的手把更換圖示。

> 桌面版在這一版暫停提供，重新製作後再開放。原本使用桌面版的人，更新後會直接進入大圖模式，原有設定都會保留。

### 開遊戲的覆蓋動畫

在大圖模式按下「開始」後，動畫會覆蓋在最上層，**遊戲在後面載入**，準備好才切換到遊戲畫面，減少看到桌面與黑畫面的時間。

- AURORA 依讀檔量、處理器使用情況和遊戲是否發出聲音，判斷遊戲是否準備好，最多等 45 秒。
- 遊戲在載入時當掉或卡死：AURORA 會關閉遊戲、留在大圖模式，並提示可以再開一次。
- Steam 對話框、家長 PIN、各平台啟動器出現時，動畫**不會覆蓋**，讓你看得到也能操作。

### 紙雕與水墨

兩套風格從開機動畫到每一頁都不同：預設是紙雕，可以在設定中換成水墨。**大圖模式、前端面板、聲音與按鍵圖示會一起更換。**

- **Wallpaper Engine**：你訂閱的桌布直接透在介面後面，不是另開一個視窗。要自己安裝 Wallpaper Engine，它是 Steam 上的付費軟體。
- 首頁桌布也可以放自己的影片。
- 覺得動畫太多時，可以在設定中減少動態效果。

> 舊的 12 種主題在這一版暫停提供，你原本的選擇會保留。

### 手把

- **Steam Controller 2（SC2）**：可以操作大圖模式、前端面板與修改器熱鍵，也能用於非 Steam 遊戲。
- **SISR 搖桿橋接**：用 SC2 開非 Steam 遊戲時，AURORA 會自動開啟 SISR（虛擬 Xbox 手把）。
  - SISR 會跟著前景遊戲開啟或關閉，也會跟著遊戲一起凍結，切回後約 0.1 秒重新連上。
  - Windows 沒有出現虛擬手把時，AURORA 會提示重新啟動。
- **依目前使用的手把選擇連接方式**：Xbox、PS 手把直接連接遊戲，只有 SC2 透過 SISR。每款遊戲可以用 🎮 標籤指定連接方式。
- **Xbox Nano 手把**（v2.1.21）：在「Xbox 配件」把分享鍵設成 Scroll Lock（不要勾「啟用多重按壓」）後，可以當成 Logo 鍵使用：短按叫出前端面板，按住開啟大圖模式。
- **Ren'Py 遊戲＋Nano**（v2.1.21）：連接 Nano 手把時，Ren'Py 遊戲一開啟就會出現錯誤；AURORA 會在開遊戲前自動修正。
- **按鍵圖示依手把更換**：SC2／Xbox／PS 各有對應的按鍵圖示。
- **優先使用你的 Steam 按鍵設定**：已經自訂按鍵的遊戲，會照你的設定。
- **手把測試頁**：列出每顆鍵、扳機、搖桿的讀值，方便排查。

**自適應扳機（扳機手感）**

這項功能預設關閉，要在大圖模式的「選單 → 聲音與震動 → 扳機手感」打開。強度可以調整為 1～10，也可以單獨關閉某一款遊戲。

- **遊戲原本就支援 PS5 手把**：AURORA 會讓遊戲偵測到一支有線連接的 PS5 手把，再把遊戲送出的扳機效果傳給實際的手把，藍牙連接也適用。
- **遊戲不支援 PS5 手把**：AURORA 依你扣扳機的方式補上手感。判斷可能出錯，出錯時可以單獨關閉那一款遊戲。
- **無法判斷遊戲是否支援**：遊戲繼續使用原本的手把，AURORA 只另外送出扳機效果，不更換手把。
- **不使用這項功能的遊戲**：決勝時刻、戰地風雲 6，以及認得出反作弊的遊戲。
- 離開遊戲、手把斷線或 AURORA 當掉時，扳機會恢復放鬆。

| 手把 | 支援的效果 | 完成度 |
|---|---|---|
| PS5 DualSense | 扳機有實際阻力 | 已實測，見下表 |
| Xbox（扳機有馬達的）、Steam Controller 2 | 短促震動，**不是**自適應扳機 | 已做未實測，只有自動測試 |
| Xbox Nano | 扳機沒有馬達，不支援 | 不支援 |
| 經過 SISR 橋接的手把 | 沒有測試過，不保證有效果 | 沒有測試 |

| 實測遊戲 | 手把 | 結果 |
|---|---|---|
| 巫師 3 | PS5 DualSense | 2026-12-28，按 LT 5 次，5 次都有阻力 |

其他遊戲還沒有完整的實測紀錄，所以沒有列出。

### 遊戲庫與移植版

- **多平台**：Steam（所有收藏庫）、Epic、GOG、Xbox、Battle.net、Ubisoft、EA、Rockstar。
  - 也會列入 Steam 裡的非 Steam 捷徑、桌面與開始功能表的捷徑，以及單機遊戲資料夾。
  - AURORA 只讀取安裝紀錄，並自動找出實際的遊戲 EXE。
- **分頁與貨架**：全部｜最常玩｜平台｜分類｜已強化｜可強化。
- **分類**：Steam 的收藏分類會全部匯入並同步，在 Steam 隱藏的遊戲也會隱藏。AURORA 自己的分類（想玩、正在玩、已破關、最愛…）也能放非 Steam 遊戲。
- **遊玩時數**：「最常玩」依時數排序。Steam 用 Steam 的時數，其他平台由 AURORA 記錄。
- **即時顯示新安裝的遊戲**：AURORA 接收 Windows 的變更通知，不反覆查詢，並在背景以低優先權重新掃描。
- **開機快速掃描**：冷開機實測從 26.2 秒降到 5.7 秒（71 款）。
- **封面**：依序使用你自選的封面、Steam 直式封面、微軟商店海報、平台圖，最後才用自動產生的海報。
- **移植版／重編譯版遊戲**：以正式名稱列入遊戲庫，使用正確的啟動程式，並辨認實際執行的程式。
  - RecompLauncher 安裝的遊戲會直接列入（v2.1.21）。
  - 修正寶可夢、Bayonetta 3、魔物獵人等移植版的啟動與關閉問題（v2.1.21）。
- **從前端面板直接開 Steam 遊戲**：開機後 Steam 還沒完成登入時，AURORA 會等登入完成再開遊戲。
- **加到 Steam**：AURORA 自己和非 Steam 遊戲都能加到 Steam，讓 SC2 可以套用按鍵設定。

### Recomp 橋接

Recomp 是把主機遊戲重新編譯成 PC 原生程式的專案。AURORA 不只把它列出來，而是**接進同一套流程**：

- 從同一個遊戲庫與前端面板開啟，使用同一套手把操作。
- 和其他遊戲一樣可以使用 AURORA RESUME、修改器與存檔備份；實際支援依遊戲而定。
- 原版檔要使用你自己擁有的。AURORA 會先使用電腦裡已有的原版檔，不用為每個專案重新指定。AURORA 不提供、也不協助取得原版檔。
- **目前的範圍**：實測 27 個專案，其中 5 個可以一鍵從頭安裝到能玩，只有這些專案會出現安裝按鈕；其他專案要照各自的步驟安裝，AURORA 會辨認安裝好的版本。

### AI 代理

> **說一句話，剩下的自己跑完。回去就能玩。**

這是 AI 代理五條鏈的目標。**目前第一條可以使用，第二、三條在開發版各成功過一次，第四、五條還在規劃**，下面逐步標示完成度。

把你自己的 AI 代理（Claude、Meta Muse、ChatGPT）接上 AURORA，就能用一句話下達指令。在大圖模式的「選單 › AI 代理」照著三個步驟設定即可。

完成度標示：**已實測**＝在實機上成功過；**已做未實測**＝程式已完成並通過自動測試，還沒在實機上確認；**修復中**＝在實機上試過，沒有成功；**規劃中**＝還沒開始製作。

**一、遊戲推薦**（公開版已開放）

| 步驟 | 完成度 |
|---|---|
| 說出喜歡的遊戲，AI 代理依收藏庫、遊玩時數與類型，推薦你還沒有的遊戲 | 已做未實測。遊戲庫同步**已實測** |
| 查現價、折扣、歷史最低價 | **已實測**，2027-01-03。來源 [IsThereAnyDeal.com](https://isthereanydeal.com)，以查詢當下為準 |
| 不推薦已擁有的遊戲；親友共享的遊戲另外標示「不是你買的」 | 已做未實測，自動測試通過 |
| 把推薦與理由送到 AURORA 商城，按一下就能打開購買頁 | 舊做法**已實測**，2026-12-14；改成打開商城就會收到推薦後，已做未實測 |

**不代購、不加購物車、不碰付款**，付款由你自己確認。

**二、Recomp 一鍵安裝**（只在開發版，公開版還沒開放）

| 步驟 | 完成度 |
|---|---|
| 查專案：可玩程度、玩家回報數、已知問題、大小 | **已實測**，2027-01-03。大小不是每個專案都有 |
| AURORA 掃描電腦，找出可以安裝的專案 | **修復中**，對應結果還不夠準確 |
| AI 代理告訴你是否找到對應的原版檔 | 規劃中 |
| 選定後直接安裝：尋找原版檔、核對版本、下載、建置、設定 | **已實測一次**，2027-01-03：由 Meta Muse 下達指令，17 秒安裝完成，沒有按確認。那一款不需要建置；需要建置的大型遊戲還沒實測 |
| 在背景準備著色器：沒有在玩遊戲且接上電源時進行，不出聲、不跳出畫面，完成後自動關閉 | 已做未實測。目前要自己按一次「一鍵設定」，實測那次花了 1 分 47 秒 |
| 安裝後直接玩 | 按一次「一鍵設定」後可以玩，**已實測一次**，2027-01-03；完全不用按的流程還沒做到 |

**三、定期更新**（只在開發版，公開版還沒開放）

| 步驟 | 完成度 |
|---|---|
| AURORA 每 6 小時檢查已安裝的專案有沒有新版 | **已實測** |
| 請 AI 代理更新一款 | **已實測一次**，2027-01-03：由 Meta Muse 提出，在 AURORA 按確認後 7 秒完成。更新後沒有開遊戲檢查 |
| 不用按確認，直接更新 | **已實測一次**，2027-01-03：由 Meta Muse 下達指令，43 秒更新完 307 MB，全程沒有按確認。更新後沒有開遊戲檢查 |
| 更新完成後回報給 AI 代理 | 直接更新的回報**已實測一次**；在 AURORA 按確認後更新的回報**修復中** |
| AI 代理定期回報新版、一次更新全部專案、某一款失敗時繼續更新其他款 | 規劃中 |

**四、一鍵中文化**（規劃中，還沒開發，不能使用）

| 步驟 | 完成度 |
|---|---|
| 說「幫我中文化這款」，AI 代理尋找現成的中文化補丁，核對版本、來源與雜湊 | 規劃中，還沒開發 |
| 沒有現成補丁時，用本機模型翻譯，再由 Claude 校對 | 規劃中 |
| 備份原檔後安裝到遊戲，確認遊戲能開、文字沒有溢出；失敗時自動還原 | 規劃中 |
| 標明譯文是機器翻譯、已校對或人工翻譯 | 規劃中 |

只處理你自己擁有的遊戲，譯文不公開散布，除非授權允許。有反作弊的遊戲不套用。

**五、一鍵強化控制**（規劃中，還不能用）

| 步驟 | 完成度 |
|---|---|
| 說出目標（順暢、畫質、省電或平衡），AI 代理選擇一組設定 | 規劃中 |
| 比較套用前後的幀數、延遲、溫度與功耗 | 規劃中 |
| 結果變差時自動還原上一組設定，並記住你的偏好 | 規劃中 |

有反作弊的遊戲不套用。目前可以在 AURORA 裡自己使用「一鍵強化」。

**由你控制的**
- 「允許直接執行」和每日額度只有你能在 AURORA 裡改，AI 代理不能自己打開或提高。
- 遇到移除、購買、付款、同意授權、更換版本頻道、來源未驗證，或找到多份原版檔時，一律停下來等你決定。
- 原版檔要使用你自己擁有的。AURORA 和 AI 代理都不提供、也不協助取得。
- 讀取遊戲庫的權限預設關閉。打開後，遊戲名稱、平台、時數、類型會傳到 AURORA 的轉發站，不會傳送路徑、帳號、存檔；關閉後就會刪除。
- 連接網址裡有你的鑰匙，請當密碼保管。

### 一鍵修改器

<img align="right" width="260" src="images/panel-trainer.png" alt="細項設定：修改器">

**只限單機使用。** 有反作弊的遊戲不提供修改器；有線上功能的遊戲，要先同意只在單機模式使用。

**風靈月影（FLiNG）一鍵接入**
- 在修改器選單打開開關後，AURORA 才從官網下載那一款遊戲的修改器。安裝包不附修改器，著作權屬原作者。
- 遊戲開啟後，修改器會自動啟動（縮小執行，不會搶到前景），並套用上次儲存的開關。

**兩個入口，按下就生效**
- 大圖模式與前端面板都能開關每一項功能，約 0.5 秒內生效。
- 數值用滑桿調整，遊戲中立即生效。v2.1.21：滑桿上限採用修改器建議的最大值。

**開遊戲前就選好**
- 還沒開遊戲時也能先選好開關，進入遊戲後自動套用，下次開同一款遊戲也會自動恢復。
- 修改器會在遊戲主選單出現前啟動完成。

**熱鍵**
- 鍵盤用 Ctrl＋數字，手把用「按住檢視鍵＋按鈕」。

**和其他功能的關係**
- 兩款遊戲的修改器互不影響。
- 修改器可以和 FSR 4.1.1、DLSS5、XeFG、SCSKiller 一起使用。

> AURORA 自製修改器（無限血量、體力、一擊必殺、金錢、物品、遊戲速度）的選單與 Rust 記憶體掃描引擎（比舊版快 13 倍）都已完成。但每個遊戲版本的寫入項目，都要有遊戲內驗收紀錄才開放，**目前公開版只能讀取**。

<br clear="right">

### 存檔備份

- **本機備份（Ludusavi）**：第一次使用時從官方下載 Ludusavi 並核對雜湊。
  - 存檔位置依據 PCGamingWiki 的位置表，以及 AURORA 補充的規則。
  - 用公開版的安裝包驗證過：還原後，67 個檔案的雜湊完全相同。
- **自動備份**：存檔有變動時才在背景備份；備份失敗不影響開遊戲。
- **平台雲端監看**：開遊戲時，如果平台雲端把存檔換成較舊的版本，AURORA 會發現並鎖住替換前的那份備份。AURORA 只會提醒，不會覆蓋平台雲端的存檔。
- **版本還原**：在大圖模式與前端面板都能選擇版本還原。還原前會先詢問，預設選項是「取消」，目前的存檔會先另外備份。
- **移植版存檔**（v2.1.21）：依各移植版的存放位置，找到存檔並備份。
- **一款出錯不影響其他遊戲**（v2.1.21）：Ludusavi 處理某一款遊戲而當掉時，AURORA 會自動分批重試，只跳過那一款，其他遊戲照常備份。

### 下載加速與自動更新

- **下載加速**：替各啟動器（Steam、Xbox、Battle.net、Ubisoft…）的下載網域尋找最快的節點。
  - 只接受下載網域與公開 IP；授權一次後會自動執行。
  - 可以「檢查目前速度」，隨時還原。
- **程式內自動更新**：啟動時檢查新版，按下就下載差異更新並自動重啟。例如 v2.1.19 → v2.1.20 只下載 2.5 MB。
- **舊版都能更新到新版**：每次發布前，會用實際的更新程式測試各舊版的更新路徑。儲存庫改名為 AURORA 後，舊版仍可透過 GitHub 轉址收到更新。
- **解除安裝**：從 Windows「應用程式」移除時，會清除排程、程式與捷徑，並保留你的資料。

### 診斷與回報

- **回報問題**：寫一句話描述問題就能產生報告，使用者名稱與電腦名稱自動遮蔽。可以直接開 GitHub 回報，或存到桌面傳給提供工具的人。
- **測量效能**：進遊戲按 Ctrl＋Shift＋P 測 20 秒，報告附上補幀前後的 FPS、1% low、延遲（PresentMon）。
- **自動判斷**：報告最前面列出自動找到的異常與建議修正。GitHub 上的回報也會由機器人自動回覆判斷結果。
- **卡住時自動保留紀錄**：AURORA 沒有回應，或遊戲關閉時卡住，都會自動保留診斷資料。

### 安全防護

- **不更動認得出反作弊的遊戲**：不提供一鍵強化與修改器，不凍結、不開啟 Magpie，絕不繞過反作弊。
  - **目前公開的 v2.1.30**：可以辨認 EasyAntiCheat、BattlEye，以及下面的決勝時刻與戰地風雲 6。對於 EA 反作弊、XIGNCODE、GameGuard，只會阻擋強化與 Magpie，還不會阻擋凍結。
  - **下一版起**：增加辨認 Anti-Cheat Expert、HoYoverse、PunkBuster、EQU8 等，並多搜尋遊戲資料夾裡的三層子資料夾；另外增加一份線上遊戲名單，例如 CS2、Dota 2、VALORANT、英雄聯盟、Fortnite、Apex、PUBG、虹彩六號、天命 2、原神、Roblox。
  - **仍有認不出來的情況**：主程式改過名稱、不在名單上的新遊戲，或反作弊檔案放在其他位置。除了決勝時刻，Battle.net 的其他遊戲要先同意免責聲明才能安裝強化，AURORA 沒有阻擋整個平台。
- **決勝時刻、戰地風雲 6 一律不更動**：不凍結、不開修改器、不安裝 OptiScaler、不開 Magpie。
- **有封號風險的遊戲要先同意免責聲明**：例如 Battle.net 的線上遊戲。
- **暫不相容名單**：已知安裝強化會出問題的遊戲（例如 D2R），AURORA 不會套用，並說明原因。
- **硬體寫入的保護**：
  - 寫入 TDP 後會讀回確認，超過上限就拒絕。
  - 硬體通道沒有回應時會停用，風扇交回原廠自動控制。
  - 通過 24 項故障演練。演練使用模擬的硬體，沒有在實機上製造故障。
- **提權小幫手只接受 AURORA 簽章的新版**，不提供「跳過提權」的後門開關。
- **下載都核對雜湊**：執行時才下載的元件（Ludusavi、Magpie、Luma、PresentMon…）都核對 sha256。
- **所有改動都可還原**，對外請求不帶個人資料。

---

## 開發中與下一版

以下項目**還沒有**放進公開版：

| 項目 | 狀態 |
|---|---|
| 一鍵中文化（跨引擎原生中文化、本機翻譯環境自動安裝、術語庫） | 開發版測試中，公開版不顯示 |
| AI 代理的 Recomp 一鍵安裝與定期更新 | 開發版測試中，公開版的按鈕是灰色，不能使用。各步驟的完成度請見 [AI 代理](#ai-代理) |
| WebDAV 雲端存檔同步 | 預定下一版開放，要先完成實際上傳與換機驗證 |
| 桌機與獨顯筆電的 AURORA RESUME | 預定下一版開放，獨顯記憶體的規則還在測量 |
| 自動視窗化＋Magpie（改成視窗模式的遊戲，都用 Magpie 放大） | 預定下一版開放 |
| ROG Ally 等其他掌機的 TDP／風扇寫入 | 等待實機驗證 |
| AURORA 自製修改器的寫入項目逐款開放 | 每款遊戲完成遊戲內驗收後才開放 |
| 程式碼簽章 | 等待取得憑證 |
| 復古收藏整合（讀取天馬 Pegasus 收藏）與 AI 代理一鍵設定。模擬器與原版檔使用你自己的，AURORA 不內建模擬器 | 規劃中 |

---

## 常見問題

**AURORA 和啟動器差在哪？**
啟動器負責打開遊戲。AURORA 也能開遊戲，但重點是強化：超解析度與補幀、凍結切換、修改器、存檔備份、功耗控制，還有把 Recomp 接進同一套流程。

**AURORA 是免費的嗎？**
是，AURORA 是個人製作的免費工具，可以從 [Releases](https://github.com/copy1857/AURORA/releases/latest) 下載。

**支援哪些機器？**
AURORA 為 Windows 11 的掌機與一般 PC 設計，但目前只在 ONEXPLAYER X2 Mini PRO（AMD Radeon 8060S）上實測過。ROG Ally、Legion Go、MSI Claw 等其他掌機還沒有驗證，這些掌機的 TDP／風扇寫入要等實機驗證後才開放。

**一鍵強化做了什麼？可以還原嗎？**
可以還原。一鍵強化會在那款遊戲的資料夾放入 OptiScaler 與對應的 FSR 4.1.1、補幀或 DLSS5 元件，並寫入設定；不支援的遊戲可以改用 Magpie 放大視窗。所有改動都會先備份，按「還原」就會換回原本的檔案。

**AURORA RESUME 和 Xbox 的快速繼續一樣嗎？**
概念相同，但不是同一個功能。開啟另一款遊戲時，AURORA 會凍結目前的遊戲，切回時回到原本的畫面；從前端面板關機時，電腦會改成休眠，開機後遊戲仍在原本的進度。

**會不會被反作弊封鎖？**
無法保證不會。AURORA 對認得出反作弊的遊戲（EAC、BattlEye、決勝時刻、戰地風雲 6 等）不提供一鍵強化、修改器與凍結，也不繞過反作弊。但 AURORA 不一定認得出每一款，線上競技遊戲請不要開啟強化，帳號風險由使用者自己承擔。

**需要另外裝原廠控制軟體嗎？**
在實測的機器上不需要。前端面板可以調整 TDP、風扇、亮度、解析度與更新率，AURORA 開機後會在背景待命。其他掌機的 TDP／風扇控制還沒開放，請繼續使用原廠軟體。

**動態桌布要另外買嗎？**
需要。動態桌布使用 Wallpaper Engine（Steam 上的付費軟體），桌布也要自己在它的工作坊訂閱。沒有安裝時，AURORA 仍可正常使用，只是背景不會顯示動態桌布。

**主題會影響遊戲效能嗎？**
主題只改 AURORA 自己的畫面（大圖模式、前端面板），不碰遊戲。覺得動畫太多，可以在設定裡減少或關掉氛圍動畫。

**介面有英文嗎？**
沒有，目前只有繁體中文。

---

## 安裝與更新

1. 到 [Releases](https://github.com/copy1857/AURORA/releases/latest) 下載 `…-win-Setup.exe`（安裝版），或 `…-Portable.zip`（可攜版，解壓後執行裡面的主程式）。
2. 目前還沒有程式碼簽章。Windows 跳出 SmartScreen 時，按「其他資訊 → 仍要執行」。
3. 跳出「**智慧型應用程式控制已封鎖**」時（只有「確定」可按），代表這台電腦已開啟「智慧型應用程式控制」。它會阻擋沒有簽章的程式，而且不能個別放行。
   - 請參考安裝包內「使用說明.md」的步驟，自行決定是否關閉。
   - 這個步驟只會關閉這一項功能，Microsoft Defender 仍會保護電腦。
4. 之後每次啟動都會自動檢查新版，有新版時按「有新版本」就會更新。

> 安裝識別碼仍是舊名 `OptiScaler-OneClick-8060S`（改名會讓舊版無法更新），安裝位置是 `%LOCALAPPDATA%\OptiScaler-OneClick-8060S`。

## 回報問題

- 在 AURORA 裡選擇有問題的遊戲，按「回報問題」產生報告，再選「複製並開啟 GitHub 回報」。需要 GitHub 帳號，內容會公開。
- 也可以直接到 [Issues](https://github.com/copy1857/AURORA/issues) 回報，附上畫面截圖與遊戲資料夾裡的 `OptiScaler.log`。

## 授權與來源

AURORA 隨包附帶或執行時下載的第三方元件（OptiScaler、AMD FidelityFX、Intel XeSS、Magpie、Luma、Ludusavi、SCSKiller、PawnIO 等）、來源與授權，以及 DLSS5 為什麼不能隨包散布，請見 **[授權與來源.md](授權與來源.md)**。

各版本的完整更新內容見 [Releases](https://github.com/copy1857/AURORA/releases)。
