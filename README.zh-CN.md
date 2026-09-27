# 别Cue我 · 国庆躺平保卫战

[English](README.md) | **中文**

一个手机网页小游戏，外加一条用来在抖音展示它的 50 秒竖屏视频。国庆假期第一天，你躺在床上，老板、亲戚、妈、同事、家族群的消息从四面八方飞过来。手指划过消息就是「已读不回」，被消息砸中就扣「假期余额」。整个游戏只有一个 HTML 文件。

<p align="center"><img src="docs/poster.jpg" width="360" alt="封面：一群聊天气泡围着床上睡觉的人，标题「别Cue我」"></p>

**试玩：** 用手机浏览器打开 [`dist/别Cue我.html`](dist/别Cue我.html)（下载下来，或者在[最新 Release](../../releases/latest) 里下载 `biecuewo.html`）。不联网也能玩，字体已经内嵌，不加载任何外网资源。

**看视频：** [最新 Release](../../releases/latest) 里的 `biecuewo-douyin-9x16.mp4`（1080×1920，60fps，49.6 秒，中文配音和字幕）。

![视频里的六个画面：三杀、消息围攻、家族群的早上好、划掉工资、飞行模式、10月8日的日历](docs/keyframes.jpg)

## 玩法

- 手指划过消息气泡就是已读不回。一笔划中多个，依次显示双杀、三杀，最多五杀。
- 老板的「在吗」被划开，会分裂成三个「？」。
- 60 秒语音要划三刀，每刀减 20 秒。
- 外卖、奶茶、猫和工资不能划。让它们飞到身边能回血，划了反而扣 10%。
- 每划掉 16 条消息攒满一次飞行模式，点 ✈️ 一键清屏。
- 第 6 天 HR 带着调休通知出场，要划五刀才能驳回。
- 撑过 7 天，最后出场的是 10 月 8 日上班的日历，怎么划都划不掉。
- 最高纪录和声音开关保存在本机浏览器里。

## 怎么做的

| 环节 | 工具 | 做法 |
|---|---|---|
| 游戏 | Claude Code | [`game/index.html`](game/index.html)：Canvas 2D、触控事件、WebAudio 代码合成音效，字体子集以 data URI 内嵌。难度用三种反应速度的模拟玩家反复测试调整：反应慢的一般在第 5 到 7 天倒下，反应快的能通关。 |
| 游戏录屏 | 无头 Chrome | [`rec.py`](rec.py) 用 `?rec=<场景>` 打开游戏，游戏按帧推进自己的时钟，执行 [`game/rec_scenarios.js`](game/rec_scenarios.js) 里写好的划屏动作，每一帧发给 [`rec_server.py`](rec_server.py) 送进 ffmpeg。音效用同一套 WebAudio 配方离线渲染，画面和声音逐帧对齐。 |
| 配音 | Qwen3-TTS（mlx-audio） | [`tts/design.py`](tts/design.py) 用文字描述设计旁白音色，[`tts/lines_tts.py`](tts/lines_tts.py) 逐句克隆（每句三遍，用 Whisper 挑最准的），[`vo/vo_post.py`](vo/vo_post.py) 做 EQ 和压缩，并给字幕算出每个字的时间。 |
| 配乐 | ACE-Step 1.5 | 8-bit 芯片音乐，140 BPM，参数见 [`music/jobs1.json`](music/jobs1.json)；选中的那版是 `music/bgm_chiptune_140bpm.flac`。 |
| 剪辑 | DaVinci Resolve 21（通过 MCP） | [`edl.py`](edl.py) 生成剪辑计划（分段、配音位置、带透明通道的 ProRes 字幕、配音下自动压低的配乐），[`build_resolve.py`](build_resolve.py) 在达芬奇里搭时间线并渲染，[`master.py`](master.py) 把响度统一到 -14 LUFS。 |

## 自己复现

需要 macOS、Python 3（依赖见 [`requirements.txt`](requirements.txt)）、ffmpeg 和 Google Chrome。配音需要 Apple 芯片的 Mac 和 mlx-audio、mlx-whisper，配乐需要 ACE-Step 1.5，剪辑需要 DaVinci Resolve Studio 21。

```bash
python3 build_game.py          # 重新内嵌字体子集，生成 dist/别Cue我.html
python3 rec_server.py 7811     # 在另一个终端里保持运行
python3 rec.py hook:4.7:3:hook_v3 title:6:7:title_v3 play:12:11:play_v3 voice:5.6:7:voice_v3 \
  good:4.6:7:good_v3 plane:3.6:7:plane_v3 hr:4.8:7:hr_v3 final:11.5:7:final_v3 fail:5:7:fail_v3 promo:6.67:0:promo_v3
VER=v4 REC_VER=v3 python3 edl.py
python3 build_resolve.py setup timeline captions audio
OUTNAME=BIECUEWO_v4 python3 build_resolve.py render
python3 master.py renders/BIECUEWO_v4.mp4 renders/final.mp4
```

录屏用了固定随机种子，每次录出来都一样。[`NOTES.md`](NOTES.md) 记录了达芬奇里踩过的坑（带编号的 PNG 会被当成图片序列导入、静帧导入后只有一帧等）。

## 文件

| 路径 | 内容 |
|---|---|
| `game/index.html` | 游戏本体（在线预览用） |
| `dist/别Cue我.html` | 独立版，处理了手机视口和刘海屏，可以放到任何网页空间 |
| `game/rec_scenarios.js`、`game/promo.html` | 视频用的脚本化片段，以及「怎么做的」卡片 |
| `rec.py`、`rec_server.py` | 逐帧无头录屏 |
| `tts/`、`vo/` | 旁白音色设计、逐句合成、时间轴 |
| `music/` | ACE-Step 任务文件和选中的配乐 |
| `edl.py`、`build_resolve.py`、`resolve_mcp.py`、`master.py` | 剪辑计划、达芬奇搭建、响度母带 |
| `copy/` | 抖音发布文案、合规自查清单、让国内能打开游戏的方案 |

## 许可

代码使用 [MIT 协议](LICENSE)。游戏内嵌了站酷快乐体（ZCOOL KuaiLe）的字体子集，该字体使用 SIL Open Font License 1.1（[`game/OFL.txt`](game/OFL.txt)）。视频里的配音和配乐由 AI 生成。
