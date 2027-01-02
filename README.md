<p align="center"><img src="images/banner.png" alt="AURORA：Windows 掌機與 PC 的遊戲強化中心" width="100%"></p>

<p align="center"><b>繁體中文</b> | <a href="README.en.md">English</a></p>

<p align="center">
<b>Windows 掌機的遊戲強化中心，不是啟動器。</b><br>
啟動器幫你把遊戲打開；AURORA 讓遊戲變得更好玩：畫質、補幀、凍結切換、修改器、存檔，一支手把做完。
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
> **認得出反作弊的遊戲不提供一鍵強化、修改器與凍結**，AURORA 也絕不繞過反作弊。辨認靠遊戲資料夾裡的檔案與名單，不保證每一款都認得出來；線上競技遊戲請自己不要開強化。所有對遊戲的改動都會先備份，可以一鍵還原。

## 30 秒看懂

| | 一般啟動器 | AURORA |
|---|---|---|
| 主要工作 | 列出遊戲、把它打開 | 打開之前、玩的時候、切走之後都在幫忙 |
| 畫質與幀數 | 用遊戲自己的設定 | 一鍵裝升頻與補幀，不要了一鍵還原 |
| 換一款玩 | 存檔、關掉、再開 | 凍結在原地，實測中位數 0.78 秒切回 |
| 移植版與 Recomp | 當成一個捷徑 | 接進同一套遊戲庫、前端、RESUME、修改器與存檔備份 |
| 修改器、存檔 | 另外找工具 | 內建開關，開遊戲前後自動備份 |
| 找遊戲、裝遊戲、更新 | 自己查價、自己找檔、自己一款一款更新 | 跟 AI 代理說一句。推薦與查價現在能用；Recomp 安裝與更新在開發版各成功過一次 |
| 功耗與風扇 | 另外開原廠軟體 | 遊戲中叫出前端直接調，寫入後讀回確認（目前只在實測機開放） |

<details>
<summary><b>English overview</b></summary>

**AURORA is a game enhancement hub for Windows handhelds, not just a launcher.** A launcher opens your game; AURORA improves how it looks and runs, lets you suspend it and switch to another, and keeps your saves backed up, all from a controller. The interface is in Traditional Chinese.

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
- **Themes and live wallpapers**: two styles (paper and ink) shared by Big Picture, the panel, sounds and button glyphs, with your own Wallpaper Engine wallpapers shown behind the interface when Wallpaper Engine is installed.
- **AI agents: say one thing, let the rest run, come back and play.** That is the goal; here is where it stands. *Game picks (public version)*: your own assistant (Claude, Meta Muse, ChatGPT) looks up prices, discounts and historical lows from IsThereAnyDeal.com (tested 3 Jan 2027) and can send a game to the AURORA shop. It never buys or touches payment. *Recomp install (development build only)*: project lookup is tested; one direct install succeeded in 17 s and the game was played after one manual setup press (3 Jan 2027); making that press unnecessary is in progress. *Regular updates (development build only)*: update checks every 6 hours are tested, one update through Meta Muse finished 7 s after confirmation, one direct update with no confirmation finished in 43 s and reported back (3 Jan 2027, game not launched afterwards), and bulk updates are planned. Only you can enable direct execution or change the daily limit, and you supply your own game files.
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

## AURORA 是什麼

### 為什麼取名「AURORA」

最初的發想來自作者女兒的英文名字。

AURORA 在拉丁文的原意是**黎明的曙光**，古羅馬神話裡的黎明女神也叫這個名字；它也指**黑夜裡美麗的極光**，兼具白天與黑夜的含義。

希望玩家們不論白天或黑夜，都能享受最直覺的極致遊戲體驗，故名之。

### 它做什麼

AURORA 是**遊戲強化中心**，啟動遊戲只是其中一步。它把 Windows 掌機和一般 PC 上「要自己動手的事」集中成一個前端：

| 你原本要做的事 | 在 AURORA 裡 |
|---|---|
| 找 OptiScaler、FSR、補幀外掛，照教學一個個放檔案、改 ini | 遊戲頁選方案，按「一鍵安裝」；不想要了按「還原」 |
| 開著原廠軟體調 TDP、風扇、亮度、解析度 | 遊戲中按 **L3＋R3** 叫出前端面板，用手把直接調 |
| 想換一款遊戲，就得存檔、關掉、再重開 | 開別款時目前這款**凍結在原地**，隨時切回原本的畫面 |
| 另外找修改器、記熱鍵 | 遊戲頁打開修改器開關，開遊戲就自動套用 |
| 擔心存檔被雲端蓋掉或壞掉 | 開遊戲前、結束後自動備份，可選版本還原 |
| Steam、Xbox、Epic、GOG、移植版遊戲各開各的 | 同一個遊戲庫、同一套手把操作 |

主要的介面（大圖模式、前端面板、常駐、硬體小幫手）和核心（手把、遊戲庫掃描、記憶體搜尋、下載、存檔備份）都是 **Rust** 寫的，GPU 繪圖、隨按隨開。

---

## 畫面

<p align="center">
<img src="images/panel-games.png" width="19%" alt="前端面板：遊戲頁與 AURORA RESUME">
<img src="images/panel-options.png" width="19%" alt="前端面板：遊戲選項與一鍵強化">
<img src="images/panel-trainer.png" width="19%" alt="前端面板：修改器">
<img src="images/panel-perf.png" width="19%" alt="前端面板：效能（TDP）">
<img src="images/panel-settings.png" width="19%" alt="前端面板：快速設定">
</p>
<p align="center"><sub>前端面板（由左到右）：遊戲頁與 AURORA RESUME、遊戲選項與一鍵強化、修改器、效能、快速設定。<br>截圖用示範資料產生（遊戲名稱、凍結時間、TDP、電量都是示意）；封面為各遊戲商店圖，著作權屬原權利人。</sub></p>

---

## 實測數據與工程標準

以下都在 **ONEXPLAYER X2 Mini PRO** 上量到，其他機器沒有驗證。

| 項目 | 結果 | 怎麼量的 |
|---|---|---|
| 三款重遊戲交叉切換 | **10 輪 30／30 成功** | 影之刃 零、電馭叛客 2077、赤血沙漠同時開著輪流切，2026-11-03 |
| 切回到前景 | 中位數 **0.78 秒**，最快 0.67、最慢 1.52 | 同一次測試 |
| 凍結本身 | 中位數 **95 毫秒**，最快 54、最慢 294 | 同一次測試的 30 次，從程式自己的紀錄讀出。影之刃 零 54～98、電馭叛客 2077 68～110、赤血沙漠 161～294。不含之後騰出記憶體的 79～244 毫秒 |
| 線上遊戲凍著不斷線 | D2R 凍 **30 分鐘**，自動呼吸 **276 次**，沒斷線 | 2026-11-16 凌晨，線上私人房，站著不動，只測這一款 |
| 冷開機掃描遊戲庫 | 26.2 秒降到 5.7 秒 | 71 款，2026-11-07，改之前與改之後各量一次 |
| 保留的更新率，重開機後還在 | 2 次重開機都維持 **120 Hz** | 1920×1200。2026-12-27 與 12-31 開機後 22～25 秒讀到的值 |

**程式已經有，但還沒有實機紀錄的**
- 可提交記憶體低於 6 GB 時，自動關掉最久沒玩的那款：2026-11-03 到 2027-01-03 的紀錄裡，一次都沒有發生過。
- 存檔被平台雲端換成較舊版本時，發現並鎖住備份：只在沙箱用假存檔測過。
- 換解析度後 15 秒沒按「保留」就換回：只有自動測試。

**效能標準：以亞毫秒為目標，現在還沒達到**
- 目標是按鍵後 AURORA 自己的處理時間在 1 毫秒內，不含螢幕更新與遊戲本身。
- 目前實機中位數約 2 毫秒，最慢的幾次仍超過一格畫面。
- 一律報中位數、95% 和最慢值，不只報平均；沒達標就寫沒達標。

**四層驗證，2027 年起採用**
1. 沙盒測試，包含斷電、斷線這類不能拿真遊戲試的情況。
2. 對真實遊戲庫逐份檢查，只讀不改。
3. 真機動手，開到畫面才算。
4. 沒參與開發的人從頭走一遍。

前一層沒過，不進下一層。

---

## 功能總覽

標「v2.1.22」「v2.1.21」的是那一版加入或改進的項目。

### 一鍵強化：FSR 4.1.1、補幀、DLSS5、Magpie

<img align="right" width="260" src="images/panel-options.png" alt="遊戲選項：一鍵強化">

**一鍵安裝、套用更新、還原**
- 遊戲頁選好方案按「一鍵安裝」。改方案、倍率、比例時按「套用更新」，只補這次需要的檔案，已在用的元件不換版本。
- 按「還原」回到原檔。被換下的外掛移到遊戲資料夾的 `.optiscaler-restored-*`，不會直接刪除。
- 安裝時要先退出遊戲。AURORA 只複製外掛檔案，不附加到正在執行的遊戲。

**FSR 4.1.1 升頻（OptiScaler）**
- 攔截遊戲自己呼叫的 DLSS／FSR／XeSS，改接 AMD FSR 4.1.1（INT8）。
- 隨包附 OptiScaler 1.12.2 與 AMD FidelityFX SDK 2.3.0（升頻 4.1.1、補幀 4.0.1），打包時用雜湊釘住版本。

**補幀**
- 合併成一格。遊戲有 DLSS 幀生成就走原生，沒有就走 OptiFG，格子裡會寫這款走哪條。
- 倍數用拉條選：XeFG 2～30 倍、Arturs 2／3／6 倍、Nukem 2 倍、NeuralHub 2～4 倍。
- 選 10 倍以上會提醒。8060S 在巫師 3 實測，8 倍以內手感較好。
- XeFG 需要的無邊框會自動設好。

**MFG SUPER MOTION 補幀（v2.1.22：引擎 1.1.3）**
- NODIX-TECH 的擷取式補幀：抓遊戲畫面補出中間幀，哪款遊戲都能用（包括不支援 FSR／DLSS 的）；延遲比上面的補幀高一些。
- 在前端面板的遊戲選項裡「MFG 補幀」：第一次按 Ⓐ 從官方 GitHub 下載（約 134 MB），核對官方公布的 SHA-256 才裝；引擎授權不允許隨包散布，所以不在 AURORA 的安裝包裡。
- 可選倍率（×2～×4 或自動，只補到螢幕更新率）、生成方式（SMFG、SMFG AI、XeSS；有 RTX 才列 DLSS MFG）、擷取方式（自動：DXGI 抓不到改 WGC）、平均節奏、超順暢、VRR、HDR；「一鍵最佳設定」依這台的顯示卡與螢幕帶好。
- 可以讓指定的遊戲「進遊戲自動開補幀」；遊戲被 AURORA RESUME 凍結時跟著停、解凍後自動再開。
- v2.1.22 換成 1.1.3：畫格節奏更平順、負擔更低，關掉 VRR 時鎖幀掉幀也修好了。裝過 1.1.1 的會在打開前端時自動下載換新、設定沿用，換好前照用舊版。官方 App 的 F1 快速選單、升頻效能模式、主機串流 AURORA 沒有接。
- 實測（8060S、但丁神曲）：遊戲 30 FPS 補到約 119 FPS，1.1.1 與 1.1.3 相同、沒有錯誤。

**DLSS5（社群版神經渲染）**
- 偵測你下載的 Daniel 官方安裝程式，再自動找電腦裡的 `nvngx_dlssnr.dll`，裝好並匯入。
- 授權不允許隨包散布，所以要你自己從官方下載。沒設定前，FSR 4.1.1 與補幀照常能用。

**套用前就帶好建議**
- 有實測紀錄的遊戲選了就帶入建議方案，例如人中之龍 極2、維新！極、FF7 重生、巫師 3、鬼武者、赤血沙漠。
- 已安裝的遊戲帶入目前設定，不會被改掉。

**OptiScaler Wiki 相容資料**
- 內建 708 款相容表，自動選對安裝檔名（winmm.dll／d3d12.dll…）。
- Rockstar 啟動器的遊戲自動改用 d3d12.dll。
- 遊戲頁「相容說明」可以看 Wiki 原文。

**升頻偵測與狀態標籤**
- 掃描時在背景檢查每款主程式，卡片標「已強化／可強化／不支援／已有其他外掛／反作弊」。
- v2.1.21：EXE 只是暫時被佔用時標「稍後再分析」，不再誤判成加密。

**沒有升頻的遊戲也有路**
- **Magpie 全螢幕放大（FSR 4.1.1 版）**：開始遊戲時自動放大，切回遊戲沒在放大會自動接回。第一次用才下載，並核對 sha256。
- **Luma**：給原生沒有升頻的 DX11 舊遊戲補上升頻輸入。相容表 133 款（可用 103 款），例如勇者鬥惡龍 XI S＋FSR 4.1.1 實測成功。
- **替代強化**：Unreal 遊戲一鍵寫入／還原引擎升頻（UE4 TAAU、UE5 TSR）。另外說明 AFMF 2、Lossless Scaling、RSR 的做法。

**其他**
- **SCSKiller 著色器預編譯專區**：桌面、大圖、前端三個入口都有。勾了才預編譯、才開錄製器，遊戲頁顯示預編譯進度。
- **開遊戲前自動切 HDR**：每款可選「不切換／開 HDR／切 SDR」，結束後改回。遊戲執行中一律不切。
- **自動改無邊框（實驗）**：Unreal、Unity 遊戲是全螢幕獨佔時，開遊戲前改成無邊框，原檔備份並說一聲。可在設定關掉。
- **OptiPatcher**（FF7 重生）、**REFramework**（Capcom RE 引擎遊戲開修改器時）、**ReShade 併存**、**清理手動安裝的 OptiScaler**（移到備份資料夾，不刪檔）。
- **FPS 顯示開關**：關掉 OptiScaler 的遊戲內小視窗，給想用 Steam 監控的人。

<br clear="right">

### 掌機前端面板（L3＋R3）

<img align="right" width="260" src="images/panel-perf.png" alt="效能頁：TDP">

**v2.1.21：新設計**
- 版面照新設計稿改版、更緊湊，每一列都不壓到外框。
- 狀態列一排：手把、藍牙、提醒、Wi-Fi、電量、時間；主題鈕在狀態列左邊。
- 長按 Ⓐ：整個選單一起反應；在功能列長按＝套用並回到遊戲。短按的聲音、震動與畫面回饋都保留。

**叫出面板**
- 遊戲中同時按下左右搖桿（**L3＋R3**）叫出或收起。AURORA 沒開也叫得出來。
- 遊戲自己用 L3＋R3 開選單的移植版（Bloodborne、Uncharted…）改成按住 0.8 秒。
- Xbox Nano 手把用分享鍵叫出（見[手把](#手把)）。

**完全常駐，當掉馬上重開**
- 面板結束 0.5 秒內重開；3 秒沒回應就關掉重開。
- 面板被 Windows 隱藏時自動重開（實測 0.34 秒）。
- v2.1.21：再加上 AURORA 心跳偵測，介面停住但視窗還回應的情況也看得出來。

**遊戲頁**
- 依平台分頁。開始遊戲是綠色、關閉遊戲是紅色，都有呼吸燈。
- 「強制結束」會確認遊戲真的消失。
- 修正已知問題可以直接在面板做和還原，例如八方旅人 2「改成無邊框」。

**遊戲選項**
- 一鍵強化、修改器、存檔備份各是一個可收起的專區。
- 可以直接在面板調方案、還原、立即備份、還原存檔版本。

**快速設定**
- 亮度、音量、靜音、螢幕小鍵盤、截圖（不含面板）、電池剩餘時間。
- v2.1.21：「藍牙耳機」一鍵強制切到藍牙耳機的立體聲。

**效能與硬體（目前只在 ONEXPLAYER X2 Mini PRO 實測開放）**
- **TDP**：插電、電池兩組各自記住，分得出 DC-IN 和 USB-C。換電源、醒來、被韌體改回時自動重套。寫入時讀回確認，超過上限一律拒絕。
- **睿頻、CPU 最高頻率、啟用核心數**：依插電／電池分開設定。
- **風扇**：原廠自動、低轉速、平衡、效能，或 8 點溫度→轉速的自訂曲線（用手把或手指直接拉）。AURORA 結束或沒回應時，0.03 秒內交回原廠自動。
- **電池保護**：充電上限、旁路供電。
- **燈光（RGB）**：25 色、原廠燈效、呼吸燈、亮度。
- **震動**：選單震動強度、機身手把遊戲震動強度。
- **解析度與更新率**：換了 15 秒內沒按「保留」就自動換回。v2.1.21：保留後寫進 Windows，重開機不再變回 60 Hz。
- **遊戲內電量與時間**：顯示在右上角，大中小可選。
- **充電監看**（v2.1.21）：閃斷、遊戲中斷電、充電太慢時提示。

**和原廠前端共存**
- OneXConsole 等原廠軟體在執行時，效能、燈光、震動交給它，AURORA 只顯示。
- 原廠軟體關掉後由 AURORA 接手，也可以把 AURORA 當成唯一的前端。

**其他**
- 開機自動啟動：常駐只佔幾 MB，開機時重套 TDP、電池保護、解析度、亮度。
- 從面板打開平台程式、回到桌面、關機。
- AURORA 的確認訊息也在面板裡用手把按掉。

> 機型表另外列了 ROG Ally／Xbox Ally、Legion Go、GPD、AYANEO、MSI Claw 等約 30 款，目前**只顯示、不寫入**，等實機驗證後才開放。

<br clear="right">

### AURORA RESUME：隨開隨關

<img align="right" width="260" src="images/panel-games.png" alt="AURORA RESUME 卡片">

像家用主機一樣，同時開著好幾款遊戲隨時切換，回來就是離開時的畫面。在面板「設定 → 隨開隨關」打開（預設關閉）。

**切換遊戲**
- 開別款時，目前這款凍結在原地。從面板遊戲頁的 AURORA RESUME 卡片（凍結那一刻的截圖）切回，畫面準備好才收起卡片。
- 實測數字：
  - 三款重遊戲（影之刃 零、電馭叛客 2077、赤血沙漠）交叉切換 10 輪，**30／30 成功**，回到前景的中位數 **0.78 秒**。
  - 凍結本身中位數 95 ms，三款實測 54～294 ms。

**螢幕關掉也會凍結**
- 螢幕關掉（包含閒置關螢幕）或待命時，凍結最後在前景的遊戲。
- 醒來等手把能完全控制了才解凍、拉回前景。可以設定醒來不經過登入畫面。

**關機也留住遊戲**
- 面板的「關機」會先凍結遊戲再休眠，開機後從卡片按一下就回到原本的進度。

**結束與容量**
- 每張凍結卡片右上角有 ✕，不用先切回就能結束，修改器一起結束。
- **容量拉條**：選要留幾款，AURORA 自動設好分頁檔和休眠檔，可還原。
  - 分頁檔可以放到別的磁碟（v2.1.21）。
  - 整顆硬碟固定保留 50 GB（v2.1.21）。

**自動呼吸**（v2.1.21）
- 沒有反作弊的線上遊戲凍著時，AURORA 自己觀察連線，學會心跳週期，定時放開一下防止斷線。
- 實測：D2R 凍 30 分鐘、呼吸 276 次沒斷線；單機遊戲 0 次。

**跟著遊戲一起凍結和恢復的東西**
- 修改器跟遊戲一起凍結、一起解凍。
- 凍結期間手把重連、耳機重連，切回後照樣能用、有聲音（v2.1.21）。
- SISR 搖桿回中才凍結，切回時視角不會一直轉。

**各種情況的處理**
- **所有平台**：Steam、Xbox、Epic、Ubisoft、Battle.net、GOG、EA、Rockstar、移植版都列入。啟動器和反作弊程式本身不凍結。
- **管理員權限的遊戲**：由提權小幫手代為凍結。
- **不能凍結的遊戲切走就關**：有反作弊的、全螢幕獨佔會卡死的。開始前面板會先說明，可以取消。
- **記憶體**：夠用時什麼都不做；可提交空間低於 6 GB 才關最久沒玩的那款。
- **安全網**：
  - 當掉的遊戲不凍結。
  - GPU 卡死時自動關閉。
  - 長按 L3＋R3 五秒強制關閉前景遊戲。

> 目前只在掌機與內顯筆電開放；桌機和獨顯筆電見[開發中與下一版](#開發中與下一版)。各平台不是每款都實測過，已實測的包含 Steam、Epic（Dead Island 2）、Rockstar（GTA SA DE）、GOG。

<br clear="right">

### 大圖模式

全螢幕、用手把就能走完。首頁、遊戲庫、遊戲頁、商城、Recomp、下載、成就、設定都在同一排分頁，用 LB／RB 切換，☰ 是選單。

- 開法：前端最上面的「大圖模式」、桌面捷徑，也可以設成開機直接進。
- 按鍵提示會跟著手上的手把換圖。

> 桌面版這一版先收起來，重新製作後再回來。原本停在桌面版的，更新後會直接進大圖，你的設定都留著。

### 開遊戲的覆蓋動畫

在大圖按下開始，動畫蓋在最上層，**遊戲在後面載入**，準備好才衝進去，少看到桌面與黑畫面。

- 看讀檔量、處理器、遊戲有沒有出聲音來判斷好了沒，最多等 45 秒。
- 載入中當掉或卡死：收掉遊戲、留在大圖，提示可以再開一次。
- Steam 對話框、家長 PIN、各平台啟動器出現時**不蓋**，讓你看得到、按得到。

### 紙雕與水墨

兩套風格從開機動畫到每一頁都不同：預設紙雕，設定裡可以換成水墨。**大圖、前端、聲音、按鍵圖示整套一起換。**

- **Wallpaper Engine**：你訂閱的桌布直接透在介面後面，不是另開一個視窗。要自己安裝 Wallpaper Engine，它是 Steam 上的付費軟體。
- 首頁桌布也可以放自己的影片。
- 覺得動畫太多，設定裡可以減少動態。

> 舊的 12 種主題這一版先收起來，你原本的選擇會留著。

### 手把

- **Steam Controller 2**：大圖、面板、修改器熱鍵都讀得到。非 Steam 遊戲也能用。
- **SISR 搖桿橋接**：用 SC2 開非 Steam 遊戲時自動開 SISR（虛擬 Xbox 手把）。
  - 跟著前景遊戲開關、跟遊戲一起凍結，切回約 0.1 秒接上。
  - Windows 沒出現虛擬手把時，提示重新啟動。
- **搖桿路線看正在用的那支**：Xbox、PS 手把直連遊戲，SC2 才走 SISR。每款遊戲可以用 🎮 標籤指定路線。
- **Xbox Nano 手把**（v2.1.21）：在「Xbox 配件」把分享鍵設成 Scroll Lock（不要勾「啟用多重按壓」）後當 Logo 鍵用：短按叫出前端，按住叫出大圖。
- **Ren'Py 遊戲＋Nano**（v2.1.21）：連著 Nano 一開就跳錯誤的問題，開遊戲前自動修正。
- **按鍵圖跟著手把換**：SC2／Xbox／PS 各有自己的按鍵圖。
- **優先用你自己的 Steam 鍵位**：有自訂鍵位的遊戲照你的設定。
- **手把測試頁**：列出每顆鍵、扳機、搖桿的讀值，方便排查。

**自適應扳機（扳機手感）**

預設關閉，在大圖「選單 → 聲音與震動 → 扳機手感」打開，強度 1～10 可調，也可以單獨關掉某一款。

- **遊戲本來就支援 PS5 手把**：AURORA 讓遊戲看到一支插線的 PS5 手把，把遊戲送出的扳機效果傳給真手把，藍牙也適用。
- **遊戲不支援**：AURORA 依你扣扳機的方式補上手感。辨認可能認錯，認錯時可以單獨關掉那一款。
- **判斷不出來**：遊戲照舊用原本的手把，AURORA 只另外送扳機效果，不換掉手把。
- **不碰的**：決勝時刻、戰地風雲 6、認得出反作弊的遊戲。
- 離開遊戲、斷線或 AURORA 當掉時，會把扳機放鬆。

| 手把 | 做得到什麼 | 實測 |
|---|---|---|
| PS5 DualSense | 扳機真的有阻力 | 有，見下表 |
| Xbox（扳機有馬達的）、Steam Controller 2 | 短促震動，**不是**自適應扳機 | 只有自動測試，沒有用真手把玩過 |
| Xbox Nano | 沒有馬達，不支援 | 無 |
| 經過 SISR 橋接的手把 | 沒有測過，不保證 | 無 |

| 實測遊戲 | 手把 | 結果 |
|---|---|---|
| 巫師 3 | PS5 DualSense | 2026-12-28，按 LT 5 次，5 次都有阻力 |

其他遊戲還沒有完整的實測紀錄，所以不列。

### 遊戲庫與移植版

- **多平台**：Steam（所有收藏庫）、Epic、GOG、Xbox、Battle.net、Ubisoft、EA、Rockstar。
  - 另外加上 Steam 的非 Steam 捷徑、桌面與開始功能表、單機遊戲資料夾。
  - 只讀安裝紀錄，自動挑出真正的遊戲 EXE。
- **分頁與貨架**：全部｜最常玩｜平台｜分類｜已強化｜可強化。
- **分類**：Steam 收藏分類全部匯入並同步（隱藏的也隱藏）。AURORA 自己的分類（想玩、正在玩、已破關、最愛…）也能放非 Steam 遊戲。
- **遊玩時數**：「最常玩」依時數排序。Steam 用 Steam 的時數，其他平台由 AURORA 記錄。
- **新裝的遊戲即時出現**：用 Windows 的變更通知，不輪詢，背景低優先權重掃。
- **開機快速掃描**：冷開機實測從 26.2 秒降到 5.7 秒（71 款）。
- **封面**：依序用你自選的、Steam 直式封面、微軟商店海報、平台圖，最後才用自動產生的海報。
- **移植版／重編譯版遊戲**：以正式名稱列入，開對啟動程式、認對實際執行的程式。
  - RecompLauncher 裝的遊戲直接列入（v2.1.21）。
  - 寶可夢、Bayonetta 3、魔物獵人等移植版的開法與關閉都修好了（v2.1.21）。
- **從前端直接開 Steam 遊戲**：開機時 Steam 還沒登入好，就等好再送。
- **加到 Steam**：AURORA 自己和非 Steam 遊戲都能加到 Steam，讓 SC2 套用鍵位。

### Recomp 橋接

Recomp 是把主機遊戲重新編譯成 PC 原生程式的專案。AURORA 不只把它列出來，而是**接進同一套流程**：

- 在同一個遊戲庫與前端裡開，用同一套手把操作。
- 和其他遊戲一樣能用 AURORA RESUME、修改器與存檔備份；實際支援依遊戲而定。
- 遊戲檔用你自己擁有的，電腦裡已經有的會先找來用，不用每個專案重新指定。AURORA 不提供、也不協助取得遊戲檔。
- **目前的範圍**：實測 27 個專案，5 個能從頭一鍵裝到能玩，只有這些會出現安裝鈕；其他專案要照它自己的步驟安裝，AURORA 會認出裝好的那份。

### AI 代理

> **說一句話，剩下的自己跑完。回去就能玩。**

這是 AI 代理五條鏈要做到的樣子。**現在第一條能用，第二、三條在開發版各成功過一次，第四、五條還在規劃**，下面每一步都標了做到哪裡。

把你自己的 AI 代理（Claude、Meta Muse、ChatGPT）接上 AURORA 就能用說的。接法在大圖「選單 › AI 代理」，三步完成。

標示：**已實測**＝真機做過；**已做、未實測**＝程式和自動測試有，真機還沒確認；**修復中**＝真機試過沒成功；**規劃中**＝還沒做。

**一、遊戲推薦**（公開版已開放）

| 步驟 | 完成度 |
|---|---|
| 說喜歡什麼，依收藏庫、遊玩時數、類型推薦還沒有的 | 已做、未實測。遊戲庫同步已實測 |
| 查現價、折扣、歷史最低價 | **已實測**，2027-01-03。來源 [IsThereAnyDeal.com](https://isthereanydeal.com)，以查詢當下為準 |
| 不推已擁有的；親友共享另外標「不是你買的」 | 已做、未實測，自動測試通過 |
| 送到 AURORA 商城，附上理由，按一下開購買頁 | 2026-12-14 真機用過；改成一打開就收到之後，還沒再實測 |

**不代購、不加購物車、不碰付款**，付款由你自己確認。

**二、Recomp 一鍵安裝**（只在開發版，公開版還沒開放）

| 步驟 | 完成度 |
|---|---|
| 查專案：可玩程度、玩家回報數、已知問題、大小 | **已實測**，2027-01-03。大小不是每個專案都有 |
| AURORA 掃描本機，對應可以裝的專案 | 已做，對應還不夠準 |
| AI 代理告訴你原版檔對到了沒 | 規劃中 |
| 選定後直接安裝：找檔、對版本、下載、建置、設定 | **已實測一次**，2027-01-03：Meta Muse 下達，17 秒裝好，沒有按確認。那一款不用建置；要建置的大型遊戲還沒測過 |
| 背景準備著色器：沒在玩、插電時，靜音不跳畫面，做完自動關 | 正在做。現在要自己按一次「一鍵設定」，那次花了 1 分 47 秒 |
| 回去直接玩 | 2027-01-03 真的玩到了，中間按了一次；完全不用按還沒做到 |

**三、定期更新**（只在開發版，公開版還沒開放）

| 步驟 | 完成度 |
|---|---|
| AURORA 每 6 小時檢查已安裝專案的新版 | **已實測** |
| 請 AI 代理更新一款 | **已實測一次**，2027-01-03：Meta Muse 提出，在 AURORA 按確認後 7 秒完成。沒有開遊戲確認 |
| 不用按確認，直接更新 | **已實測一次**，2027-01-03：Meta Muse 下達，43 秒更新完 307 MB，全程沒有按確認。沒有開遊戲確認 |
| 做完回報給 AI 代理 | 直接更新時**已實測一次**；在 AURORA 按確認的那種**修復中** |
| AI 代理定期回報、一次全部更新、失敗的不擋其他款 | 規劃中 |

**四、一鍵中文化**（規劃中，還不能用）

| 步驟 | 完成度 |
|---|---|
| 說「幫我中文化這款」，AI 代理找現成補丁，核對版本、來源與雜湊 | 規劃中 |
| 沒有現成的，用本機模型翻譯，再由 Claude 校對 | 規劃中 |
| 備份原檔、裝進遊戲、確認能開且文字不溢出，失敗自動退回 | 規劃中 |
| 標明是機翻、校對過還是人工 | 規劃中 |

只處理你自己擁有的遊戲，譯文不公開散布，除非授權允許。有反作弊的遊戲不套用。

**五、一鍵強化控制**（規劃中，還不能用）

| 步驟 | 完成度 |
|---|---|
| 說目標：順暢、畫質、省電或平衡，AI 代理選一組設定 | 規劃中 |
| 套用前後對照幀數、延遲、溫度、功耗 | 規劃中 |
| 變差自動退回上一組，記住你的偏好 | 規劃中 |

有反作弊的遊戲不套用。目前可以在 AURORA 裡自己按「一鍵強化」。

**由你控制的**
- 「允許直接執行」和每日額度只有你能在 AURORA 裡改，AI 代理不能自己打開或提高。
- 移除、購買、付款、同意授權、換頻道、未驗證的來源、原版檔有好幾份，一律停下來等你決定。
- 原版檔用你自己擁有的。AURORA 和 AI 代理都不提供、也不協助取得。
- 讀遊戲庫預設關閉。打開後，遊戲名稱、平台、時數、類型會傳到 AURORA 的轉發站，不傳路徑、帳號、存檔；關掉就刪除。
- 連接網址裡有你的鑰匙，請當密碼保管。

### 一鍵修改器

<img align="right" width="260" src="images/panel-trainer.png" alt="修改器頁">

**只限單機。** 有反作弊的遊戲不提供；有線上功能的遊戲要先同意只在單機使用。

**風靈月影（FLiNG）一鍵接入**
- 修改器選單打開開關，才從官網下載那一款。修改器不在安裝包內，著作屬原作者。
- 遊戲開起來自動啟動（縮小、不搶前景），套用你記住的開關。

**三個入口、隨按隨生效**
- 桌面、大圖、前端都能開關每一項功能，約 0.5 秒內生效。
- 數值做成拉條，遊戲中即時調。v2.1.21：拉條上限照修改器建議的最大值。

**開遊戲前就選好**
- 遊戲沒開也能先選好開關，進遊戲自動套用，下次同一款自動恢復。
- 修改器會趕在遊戲正式選單出現前開好。

**熱鍵**
- 鍵盤用 Ctrl＋數字，手把用「按住檢視鍵＋按鈕」。

**和其他功能的關係**
- 兩款遊戲的修改器互不影響。
- 和 FSR 4.1.1、DLSS5、XeFG、SCSKiller 都能一起用。

> AURORA 自製修改器（無限血量、體力、一擊必殺、金錢、物品、遊戲速度）的選單與 Rust 記憶體掃描引擎（比舊版快 13 倍）都已完成。但寫入項目要有每一包的遊戲內驗收紀錄才開放，**目前正式版只讀**。

<br clear="right">

### 存檔備份

- **本機備份（Ludusavi）**：第一次使用時從官方下載 Ludusavi 並核對雜湊。
  - 存檔位置用 PCGamingWiki 的位置表，加上 AURORA 補充的規則。
  - 正式包驗證過：還原後 67 個檔雜湊完全一樣。
- **自動備份**：存檔有變才在背景備份，備份失敗照樣開遊戲。
- **平台雲端監看**：開遊戲時存檔被平台雲端換成較舊的版本，會發現並鎖住換掉前那份備份。平台雲端只提醒，不覆蓋。
- **版本還原**：大圖、前端都能選版本還原。還原前先問，預設停在「取消」，目前的存檔會先另存。
- **移植版存檔**（v2.1.21）：照各移植包的放法找到並備份。
- **一款出錯不拖垮整批**（v2.1.21）：Ludusavi 處理某一款當掉時，自動拆開重試，只跳過那一款，其他遊戲照常備份。

### 下載加速與自動更新

- **下載加速**：替各啟動器（Steam、Xbox、Battle.net、Ubisoft…）的下載網域找最快的節點。
  - 只接受下載網域與公開 IP，一次授權後全自動。
  - 可以「檢查目前速度」，隨時還原。
- **程式內自動更新**：啟動時檢查新版，按下就下載差異更新並自動重啟。例如 v2.1.19 → v2.1.20 只下載 2.5 MB。
- **舊版都更新得上來**：每版推播前用真的更新程式，把各舊版的更新路線都跑一遍。倉庫改名 AURORA 後，舊版靠 GitHub 轉址照樣收得到更新。
- **解除安裝乾淨**：從 Windows「應用程式」移除，排程、程式、捷徑都清掉，你的資料保留。

### 診斷與回報

- **回報問題**：寫一句話就產生報告，使用者名稱與電腦名稱自動遮蔽。可以直接開 GitHub 回報，或存到桌面傳給提供工具的人。
- **測量效能**：進遊戲按 Ctrl＋Shift＋P 測 20 秒，報告附上補幀前後的 FPS、1% low、延遲（PresentMon）。
- **自動判斷**：報告最前面列出自動找到的異常與建議修正。GitHub 上的回報也會由機器人自動回覆判斷結果。
- **卡住留紀錄**：AURORA 或遊戲關閉卡住時，自動留下診斷資料。

### 安全防護

- **認得出的反作弊遊戲不碰**：不提供一鍵強化與修改器，不凍結、不開 Magpie，絕不繞過反作弊。
  - **目前公開的 v2.1.30**：認 EasyAntiCheat、BattlEye，以及下面的決勝時刻與戰地風雲 6。EA 反作弊、XIGNCODE、GameGuard 只擋強化與 Magpie，凍結還沒擋。
  - **下一版起**：再認得 Anti-Cheat Expert、HoYoverse、PunkBuster、EQU8 等，往遊戲資料夾裡多找三層；另外加一份線上遊戲名單，例如 CS2、Dota 2、VALORANT、英雄聯盟、Fortnite、Apex、PUBG、虹彩六號、天命 2、原神、Roblox。
  - **認不出來的還是有**：改過名字的主程式、沒在名單上的新遊戲、反作弊檔案放在別處的。Battle.net 遊戲除了決勝時刻，其他要先同意免責聲明才能裝強化，沒有整個平台都擋。
- **決勝時刻、戰地風雲 6 一律不碰**：不凍結、不開修改器、不裝 OptiScaler、不開 Magpie。
- **有封號風險的遊戲先同意免責**：例如 Battle.net 的線上遊戲。
- **暫不相容名單**：已知裝了會出問題的遊戲（例如 D2R），不給套用並說明原因。
- **硬體寫入有守門**：
  - TDP 寫入讀回確認，超過上限拒絕。
  - 硬體通道卡住就停用，風扇交回原廠自動。
  - 通過 24 項故障演練。演練用模擬的硬體做，不是拿真機試壞。
- **提權小幫手只接受 AURORA 簽章的新版**，不做「跳過提權」的後門開關。
- **下載都核對雜湊**：執行時才下載的元件（Ludusavi、Magpie、Luma、PresentMon…）都核對 sha256。
- **所有改動都可還原**，對外請求不帶個人資料。

---

## 開發中與下一版

以下**還沒有**放進正式版：

| 項目 | 狀態 |
|---|---|
| 一鍵中文化（跨引擎原生中文化、本機翻譯環境自動安裝、術語庫） | 開發版測試中，正式版不顯示 |
| AI 代理的 Recomp 一鍵安裝與定期更新 | 開發版測試中，公開版是灰底不能按。逐步完成度見[AI 代理](#ai-代理) |
| WebDAV 雲端存檔同步 | 下一版（實際上傳與換機驗證完才開放） |
| 桌機與獨顯筆電的 AURORA RESUME | 下一版（獨顯記憶體的規則還在量測） |
| 自動視窗化＋Magpie（被改成視窗的遊戲都用 Magpie 放大） | 下一版 |
| ROG Ally 等其他掌機的 TDP／風扇寫入 | 等實機驗證 |
| AURORA 自製修改器的寫入項目逐款開放 | 每款補完遊戲內驗收才開放 |
| 程式碼簽章 | 等憑證 |
| 模擬器一鍵設置專區 | 規劃中 |

---

## 常見問題

**AURORA 和啟動器差在哪？**
啟動器負責把遊戲打開。AURORA 也能開遊戲，但重點在強化：升頻補幀、凍結切換、修改器、存檔備份、功耗控制，還有把 Recomp 接進同一套流程。

**AURORA 是免費的嗎？**
是。AURORA 是個人製作的免費工具，從 [Releases](https://github.com/copy1857/AURORA/releases/latest) 下載。

**支援哪些機器？**
為 Windows 11 的掌機與一般 PC 設計，但所有實測都只在 ONEXPLAYER X2 Mini PRO（AMD Radeon 8060S）上完成。ROG Ally、Legion Go、MSI Claw 等其他掌機還沒有驗證，TDP／風扇寫入要等實機驗證才開放。

**一鍵強化做了什麼？可以還原嗎？**
替那款遊戲放入 OptiScaler 與對應的 FSR 4.1.1、補幀或 DLSS5 元件，並寫好設定；不支援的遊戲可改用 Magpie 放大視窗。所有改動都先備份，按「還原」回到原本的檔案。

**AURORA RESUME 和 Xbox 的快速繼續一樣嗎？**
概念相同：開別款遊戲時，目前這款凍結在原地，切回時回到原本的畫面；從前端關機會改成休眠，開機後遊戲還在。

**會不會被反作弊封鎖？**
認得出反作弊的遊戲（EAC、BattlEye、決勝時刻、戰地風雲 6 等）不提供一鍵強化、修改器與凍結，AURORA 也不繞過反作弊。但辨認不保證完整，線上競技遊戲請不要開強化，帳號風險由使用者自己承擔。

**需要另外裝原廠控制軟體嗎？**
在實測的機器上不用：前端面板就能調 TDP、風扇、亮度、解析度與更新率，AURORA 開機就在背景待命。其他掌機的 TDP／風扇還沒開放，先照舊用原廠軟體。

**動態桌布要另外買嗎？**
要。動態桌布用的是 Wallpaper Engine（Steam 上的付費軟體），桌布也要在它的工作坊自己訂閱；沒裝的話 AURORA 照常使用，只是背景不會透出動態桌布。

**主題會影響遊戲效能嗎？**
主題只改 AURORA 自己的畫面（大圖、桌面、前端），不碰遊戲。覺得動畫太多，可以在設定裡減少或關掉氛圍動畫。

**介面有英文嗎？**
目前只有繁體中文。

---

## 安裝與更新

1. 到 [Releases](https://github.com/copy1857/AURORA/releases/latest) 下載 `…-win-Setup.exe`（安裝版），或 `…-Portable.zip`（可攜版，解壓後執行裡面的主程式）。
2. 目前還沒有程式碼簽章。Windows 跳出 SmartScreen 時，按「其他資訊 → 仍要執行」。
3. 跳出「**智慧型應用程式控制已封鎖**」時（只有「確定」可按），代表這台電腦開著會擋掉所有沒簽章程式的功能，而且不能個別放行。
   - 請見安裝包內「使用說明.md」的步驟，由你自己決定要不要關掉。
   - 關掉的只有這一項，Microsoft Defender 照樣在保護電腦。
4. 之後每次啟動都會自動檢查新版，有新版時按「有新版本」就會更新。

> 安裝識別碼仍是舊名 `OptiScaler-OneClick-8060S`（改了舊版就接不上更新），安裝位置是 `%LOCALAPPDATA%\OptiScaler-OneClick-8060S`。

## 回報問題

- 在 AURORA 裡選那款遊戲，按「回報問題」產生報告，再選「複製並開啟 GitHub 回報」。需要 GitHub 帳號，內容會公開。
- 也可以直接到 [Issues](https://github.com/copy1857/AURORA/issues) 回報，附上畫面截圖與遊戲資料夾裡的 `OptiScaler.log`。

## 授權與來源

AURORA 隨包附帶或執行時下載的第三方元件（OptiScaler、AMD FidelityFX、Intel XeSS、Magpie、Luma、Ludusavi、SCSKiller、PawnIO 等）、來源與授權，以及 DLSS5 為什麼不能隨包散布，請見 **[授權與來源.md](授權與來源.md)**。

各版本的完整更新內容見 [Releases](https://github.com/copy1857/AURORA/releases)。
