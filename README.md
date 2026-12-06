<p align="center"><img src="images/banner.png" alt="AURORA：Windows 掌機與 PC 的遊戲強化中心" width="100%"></p>

<p align="center">
<b>一鍵畫質強化 ‧ 掌機前端面板 ‧ AURORA RESUME 隨開隨關 ‧ 一鍵修改器 ‧ 存檔備份 ‧ 多平台遊戲庫</b><br>
用手把就能完成全部操作，從開機到切換遊戲都不用碰滑鼠鍵盤。
</p>

<p align="center">
<a href="https://github.com/copy1857/AURORA/releases/latest"><b>⬇ 下載最新版</b></a> ‧
<a href="#安裝與更新">安裝與更新</a> ‧
<a href="#功能總覽">功能總覽</a> ‧
<a href="#回報問題">回報問題</a> ‧
<a href="授權與來源.md">授權與來源</a>
</p>

> [!IMPORTANT]
> AURORA 是個人製作的測試工具，**不是任何廠商的官方產品**。所有實測都在 **ONEXPLAYER X2 Mini PRO（AMD Radeon 8060S）** 上完成，其他機器沒有驗證過。
> **有反作弊的線上遊戲不提供一鍵強化與修改器**，AURORA 也絕不繞過反作弊。所有對遊戲的改動都會先備份，可以一鍵還原。

<details>
<summary><b>English overview</b></summary>

**AURORA** is a free game enhancement hub and controller-first frontend for **Windows handheld gaming PCs** (and desktop PCs). The interface is in Traditional Chinese.

- **One-click upscaling and frame generation**: installs and removes [OptiScaler](https://github.com/optiscaler/OptiScaler) per game, with **AMD FSR 4.1.1**, DLSS-to-FSR and XeSS frame generation, plus **Magpie** window upscaling for games without upscaler support. Every change is backed up and can be undone.
- **MFG SUPER MOTION frame generation** (v2.1.22: engine 1.1.3): capture-based frame generation that works with any game, switched on from the panel; AURORA downloads the engine from its official GitHub release on request (it is not bundled), checks the published SHA-256, and updates an installed 1.1.1 automatically.
- **Handheld frontend panel (L3+R3)**: a GPU-drawn overlay to change TDP, fan, brightness, resolution and refresh rate, switch games and shut down with a controller only; on the tested device it takes over from the vendor's control software.
- **AURORA RESUME (quick resume)**: freezes the current game in place when you start another one, so you can switch between several games, and keeps them through a shutdown via hibernation.
- **Themes and live wallpapers** (v2.1.21): 12 themed "worlds" shared by Big Picture, the desktop app and the panel (button glyphs, press effects and sounds follow the theme), Windows Acrylic/Mica materials, and Wallpaper Engine wallpapers shown behind the interface when Wallpaper Engine is installed.
- **One-click trainer**, **automatic save backups** (Ludusavi), **SCSKiller shader pre-compilation**, a unified game library (Steam, Xbox, Epic, GOG, EA, Ubisoft, Battle.net, Rockstar, PC ports), download acceleration and a diagnostics report.
- Online games with anti-cheat are excluded from enhancement and trainers; AURORA never bypasses anti-cheat.
- Core and UI written in **Rust** (egui), with Python glue.

Tested only on **ONEXPLAYER X2 Mini PRO (AMD Ryzen AI Max, Radeon 8060S)**; other handhelds such as ROG Ally, Legion Go, MSI Claw or GPD have not been verified. Not affiliated with AMD, NVIDIA, Intel, Valve, Microsoft or any hardware vendor.

[Download the latest release](https://github.com/copy1857/AURORA/releases/latest)

</details>

---

## 目錄

- [AURORA 是什麼](#aurora-是什麼)
- [畫面](#畫面)
- [功能總覽](#功能總覽)
  - [一鍵強化：FSR 4.1.1、補幀、DLSS5、Magpie](#一鍵強化fsr-411補幀dlss5magpie)
  - [掌機前端面板（L3＋R3）](#掌機前端面板l3r3)
  - [AURORA RESUME：隨開隨關](#aurora-resume隨開隨關)
  - [大圖模式與桌面版](#大圖模式與桌面版)
  - [主題與動態桌布](#主題與動態桌布)
  - [手把](#手把)
  - [遊戲庫與移植版](#遊戲庫與移植版)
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

AURORA 把 Windows 掌機（和一般 PC）上「玩遊戲前要自己動手的事」集中成一個前端：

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

## 功能總覽

標「v2.1.22」「v2.1.21」的是最近兩版新增或改進的項目。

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
- 版面照新設計稿改版、更緊湊，每一列都不壓到外框（12 款主題 × 每一頁自動檢查）。
- 狀態列一排：手把、藍牙、提醒、Wi-Fi、電量、時間；主題鈕在狀態列左邊（大圖、桌面同一處）。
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
  - 凍結本身約 31～70 ms。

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

### 大圖模式與桌面版

AURORA 有兩種主畫面，功能一樣，看你怎麼玩來選：

| | 大圖模式 | 桌面版 |
|---|---|---|
| 適合 | 掌機、接電視、全程用手把 | 用滑鼠或觸控板整理遊戲 |
| 畫面 | 全螢幕，Rust＋GPU 繪圖 | 一般 Windows 視窗 |
| 操作 | 手把（滑鼠點也可以） | 滑鼠為主，手把也能操作 |
| 開法 | 前端面板最上面的「大圖模式」、Nano 分享鍵按住、可設開機直接進 | 桌面捷徑、右下角 AURORA 圖示 |

#### 大圖模式

- v2.1.21：照新設計改版——首頁、遊戲庫、遊戲頁、設定頁重新排過，左邊細欄換分頁，右上狀態列六項（手把、藍牙、提醒、Wi-Fi、電量、時間）。

<p align="center"><img src="images/bp-library.png" alt="大圖模式：遊戲庫" width="860"></p>

**遊戲庫**
- 封面排成一排一排的貨架，焦點那張放大、加上框。
- 上面六個分頁，用 LB／RB 切換：**全部｜最常玩｜平台｜分類｜已強化｜可強化**。
  - 「平台」「分類」分頁再分成一段一段的貨架。Steam 的收藏分類會整個匯入，Steam 裡隱藏的遊戲這裡也隱藏。
  - 「最常玩」在封面下方標出遊玩時間。
- 每張封面下方標出狀態：已強化、可強化、不支援（沒有升頻技術的遊戲，可以改用「替代強化」）。
- 右上角顯示目前的手把、電量（沒插電且低於 20% 變紅）、時間、遊戲數和有沒有新版。
- 最下面的按鍵提示會跟著手把換圖（SC2／Xbox／PS）。在封面上不用進遊戲頁，也能直接按 X 一鍵安裝、按 ☰ 開始遊戲。
- 250 款的遊戲庫照樣流暢。畫面 40 秒內沒出來，會自動改用舊版大圖，不會停在黑畫面。

<p align="center"><img src="images/bp-game.png" alt="大圖模式：遊戲頁" width="860"></p>

**遊戲頁**（在封面上按 A）
- 背景換成這款遊戲的橫幅圖。
- 遊戲名稱下面是標籤：狀態、平台、偵測到的升頻技術（例如「支援 DLSS」）、有沒有原生補幀、🎮 手把路線。
- 再下面一行是「本次啟用」：按開始遊戲會套用的組合，例如 FSR 4.1.1 ＋ DLSS5 75% ＋ XeFG 3 倍。
- 按鈕依序是：
  - **開始遊戲**。還沒設定過的遊戲，旁邊多一顆「一鍵安裝」。
  - **強化設定**（見下一張圖）。
  - **替代強化**：預設方式不合時，換另一種接法。
  - **還原**：拿掉 AURORA 裝的東西，遊戲回到原狀（還沒裝過時反灰）。
  - **回報問題**：收集紀錄，產生報告。
  - **分類**：把這款加進自己的分類，非 Steam 遊戲也行。
  - **修改器**：這款可用的修改項目和開關，開遊戲前就能選好。
  - **存檔備份**：看狀態、立即備份、從版本還原（一頁五個，新到舊；還原前會先另存目前的存檔）、自動備份開關。
- 有已知問題的遊戲，多一顆「**異常處理**」：修正前備份，隨時可以還原。
- 裝了 SCSKiller 時，可以從這裡預編著色器，並看到進度。
- 🎮 手把路線（SISR／Steam 鍵位／手把直連）在這裡按一下就能切換，AURORA 會記住。

<p align="center"><img src="images/bp-settings.png" alt="大圖模式：強化設定" width="860"></p>

**強化設定**
- 一列一項，從上到下依序是：
  1. **接入方式**：補幀、只開 DLSS5、純 FSR 4.1.1 等。
  2. **DLSS5 版本**：只開 DLSS5 時才能選，其他接法顯示「不適用」。
  3. **補幀元件**：XeFG 一般最穩；Nukem 只在走原生補幀的遊戲可用。
  4. **補幀倍數**：用拉條調整。
  5. **DLSS5 處理比例**：越高越精細、延遲越高。
  6. **殘差穩定器**：減少臉部、衣服閃爍。
  7. **Magpie 放大**：沒有升頻技術的遊戲才出現，把遊戲視窗放大成全螢幕（2D 點陣圖選像素銳利）。
  8. **開遊戲前 HDR**：開遊戲前先切好 HDR，結束後改回。
  9. **自動備份**：開遊戲前、結束後各備份一次存檔。
  10. 最後一列：還沒裝過是「一鍵安裝」，裝過是「套用」。
- 左右鍵換選項，A 換下一個值，X 直接套用。倍數這類是拉條。
- 這款遊戲不能用的選項會反灰、跳過，選不到錯的組合。
- 最下面有焦點那一列的說明（例如補幀會自動判斷：遊戲有 DLSS 幀生成就走原生，沒有就用 OptiFG），以及改完之後的「本次啟用」。

**操作手感**
- 每顆鍵都有短音效和震動（Nano 手把沒有震動馬達，所以沒有震動）。
- 焦點移動、切分頁都有滑動和放大動畫。
- 開頭播 AURORA 的鳳凰影片。

**v2.1.21 的改動**
- 大圖模式不再經過 Steam。
- 可設定開機直接進大圖（登入後 10 分鐘內有效）。
- 入口搬到前端遊戲頁最上面。
- 大圖自己讀 Steam Controller 2：RB／LB／選單照常能用，Menu 和 View 鍵不再對反。
- 修掉兩個會卡住的問題（管道互等 47 秒、切換時關閉要求遺失）。
- 大圖開的遊戲凍結或結束後，大圖自動回到前面，手把也交回大圖。

#### 桌面版

<p align="center"><img src="images/desktop.png" alt="桌面版" width="860"></p>

- **左邊是遊戲庫**：
  - 每款一張封面卡：狀態、名稱、偵測到的升頻技術。選中的那張加框。
  - 上面有搜尋框，以及和大圖一樣的六個分頁；右邊顯示「顯示 11／11 款」這類篩選結果。
  - 掃描 Steam、Xbox、Epic、GOG 等平台和移植版。
  - 最下面的狀態列說明顏色：綠＝已強化、藍＝可強化、灰＝不支援、黃／紅＝需注意。
- **右邊是選中遊戲的狀態**：
  - 最上面是橫幅圖，接著是名稱和標籤（和大圖的遊戲頁一樣）。
  - 修改器一行：這款有沒有可用的修改項目，點開就能選。
  - 強化設定用方塊選，每個方塊下面寫出這款會怎麼做（例如「這款：OptiFG 補幀（遊戲沒有 DLSS 幀生成）」）。不能用的組合直接反灰，不會讓你裝錯。
  - 下面固定顯示「下一步」提示和「本次啟用」，最底下是「一鍵安裝」（裝過後變「套用更新」）和「開始遊戲」。
  - 往下捲是「其他操作」：還原、替代強化、相容說明、開資料夾、回報問題、Steam 搖桿橋接、換封面（上網找、貼上、恢復）、開遊戲前 HDR、存檔備份。
- **右上角「☰ 選單」**：升級專區、進入大圖模式、加入遊戲 EXE、重新掃描、使用說明、手把測試、異常處理專區、SCSKiller 專區、下載加速、存檔備份。
- **手把也能操作**：黃色焦點框標出目前的位置，A 確認、B 返回。

**同時開著**
- 桌面版和大圖模式只開一個，前端面板和其中一個並行。
- 右下角有 AURORA 圖示，開機時預先在背景開好。

**升級專區**
- 集中顯示 AURORA 管理的外部元件（DLSS5、SISR…）的新版，你按了才更新。
- 下載後核對雜湊，舊版會備份。

**使用導覽**
- 第一次使用的導覽，全程手把操作。

### 主題與動態桌布

**v2.1.21：主題改成 12 個世界**
- 極光天穹、水晶迴廊、冰原競技場、霓虹城、千燈鄉、雲渺山、流星丘、軌道站、苔森、沉湖古堡、卡帶地城、彩音街。
- 選單裡每個世界有會動的浮島預覽，下面小字寫原本的風格；大圖、桌面、前端用同一個主題。
- 跟著主題換：按下與長按 Ⓐ 的特效、開機讀取動畫、按鍵圖示（依手上的手把畫 Ⓐ Ⓑ 或 ✕ ○）、主題音效。特效與動畫都是畫好的素材。
- 視窗背景可選 Windows 的 Acrylic／Mica 材質，疊一層主題色調。
- 設定裡可以減少或關掉氛圍動畫。

**v2.1.21：動態桌布（Wallpaper Engine）**
- 有裝 [Wallpaper Engine](https://store.steampowered.com/app/431960/)（Steam 上的付費軟體）才會出現；沒裝的電腦不受影響，AURORA 也不會自動幫你訂閱。
- 大圖、桌面、前端的背景可以透出動態桌布；每款遊戲可以對應一張（「桌布跟著遊戲」），也能「換個心情」「不要這張」。找不到對應的桌布時，按一下打開工作坊搜尋，自己決定要不要訂閱。
- 背景音樂：焦點停在遊戲上 0.5 秒後淡入；首頁固定桌布時，音樂不跟著焦點換。

### 手把

- **Steam Controller 2**：桌面版、大圖、面板、修改器熱鍵都讀得到。非 Steam 遊戲也能用。
- **SISR 搖桿橋接**：用 SC2 開非 Steam 遊戲時自動開 SISR（虛擬 Xbox 手把）。
  - 跟著前景遊戲開關、跟遊戲一起凍結，切回約 0.1 秒接上。
  - Windows 沒出現虛擬手把時，提示重新啟動。
- **搖桿路線看正在用的那支**：Xbox、PS 手把直連遊戲，SC2 才走 SISR。每款遊戲可以用 🎮 標籤指定路線。
- **Xbox Nano 手把**（v2.1.21）：在「Xbox 配件」把分享鍵設成 Scroll Lock（不要勾「啟用多重按壓」）後當 Logo 鍵用：短按叫出前端，按住叫出大圖。
- **Ren'Py 遊戲＋Nano**（v2.1.21）：連著 Nano 一開就跳錯誤的問題，開遊戲前自動修正。
- **按鍵圖跟著手把換**：SC2／Xbox／PS 各有自己的按鍵圖。
- **優先用你自己的 Steam 鍵位**：有自訂鍵位的遊戲照你的設定。
- **手把測試頁**：列出每顆鍵、扳機、搖桿的讀值，方便排查。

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
- **版本還原**：桌面版、大圖、前端都能選版本還原。還原前先問，預設停在「取消」，目前的存檔會先另存。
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

- **反作弊遊戲不碰**：EasyAntiCheat／BattlEye 遊戲不提供一鍵強化與修改器，不凍結、不開 Magpie，絕不繞過反作弊。
- **決勝時刻、戰地風雲 6 一律不碰**：不凍結、不開修改器、不裝 OptiScaler、不開 Magpie。
- **有封號風險的遊戲先同意免責**：例如 Battle.net 的線上遊戲。
- **暫不相容名單**：已知裝了會出問題的遊戲（例如 D2R），不給套用並說明原因。
- **硬體寫入有守門**：
  - TDP 寫入讀回確認，超過上限拒絕。
  - 硬體通道卡住就停用，風扇交回原廠自動。
  - 通過 24 項故障演練。
- **提權小幫手只接受 AURORA 簽章的新版**，不做「跳過提權」的後門開關。
- **下載都核對雜湊**：執行時才下載的元件（Ludusavi、Magpie、Luma、PresentMon…）都核對 sha256。
- **所有改動都可還原**，對外請求不帶個人資料。

---

## 開發中與下一版

以下**還沒有**放進正式版：

| 項目 | 狀態 |
|---|---|
| 一鍵中文化（跨引擎原生中文化、本機翻譯環境自動安裝、術語庫） | 開發版測試中，正式版不顯示 |
| WebDAV 雲端存檔同步 | 下一版（實際上傳與換機驗證完才開放） |
| 桌機與獨顯筆電的 AURORA RESUME | 下一版（獨顯記憶體的規則還在量測） |
| 自動視窗化＋Magpie（被改成視窗的遊戲都用 Magpie 放大） | 下一版 |
| ROG Ally 等其他掌機的 TDP／風扇寫入 | 等實機驗證 |
| AURORA 自製修改器的寫入項目逐款開放 | 每款補完遊戲內驗收才開放 |
| 程式碼簽章 | 等憑證 |
| 模擬器一鍵設置專區 | 規劃中 |

---

## 常見問題

**AURORA 是免費的嗎？**
是。AURORA 是個人製作的免費工具，從 [Releases](https://github.com/copy1857/AURORA/releases/latest) 下載。

**支援哪些機器？**
為 Windows 11 的掌機與一般 PC 設計，但所有實測都只在 ONEXPLAYER X2 Mini PRO（AMD Radeon 8060S）上完成。ROG Ally、Legion Go、MSI Claw 等其他掌機還沒有驗證，TDP／風扇寫入要等實機驗證才開放。

**一鍵強化做了什麼？可以還原嗎？**
替那款遊戲放入 OptiScaler 與對應的 FSR 4.1.1、補幀或 DLSS5 元件，並寫好設定；不支援的遊戲可改用 Magpie 放大視窗。所有改動都先備份，按「還原」回到原本的檔案。

**AURORA RESUME 和 Xbox 的快速繼續一樣嗎？**
概念相同：開別款遊戲時，目前這款凍結在原地，切回時回到原本的畫面；從前端關機會改成休眠，開機後遊戲還在。

**會不會被反作弊封鎖？**
有反作弊的線上遊戲（EAC、BattlEye、核心層反作弊等）不提供一鍵強化、修改器與凍結，AURORA 也不繞過反作弊。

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
