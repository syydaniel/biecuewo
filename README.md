# 别Cue我

<!-- series:head 由 syydaniel/skills 生成，请到那边改 -->
<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/syydaniel/syydaniel/main/assets/banner/biecuewo-dark.svg"><img src="https://raw.githubusercontent.com/syydaniel/syydaniel/main/assets/banner/biecuewo-light.svg" width="100%" alt="别Cue我：国庆假期，谁的消息都不回"></picture>
<!-- /series:head -->

[English](README.en.md)

一个手机小游戏。国庆第一天你还躺在床上，老板、老妈和家族群的消息就从四面八方飞过来了。手指一划，就是已读不回；让消息砸中，就扣「假期余额」。

![三杀、消息围攻、家族群的早上好、划掉工资、飞行模式、10 月 8 日](docs/keyframes.jpg)

用手机浏览器打开就能玩，整个游戏只有一个网页文件，断网也行。在[这里下载 `biecuewo.html`](../../releases/latest)，同一页还有一条 50 秒的宣传短片。

## 玩的时候留意

- 老板那句「在吗」，划开会裂成三个「？」。
- 60 秒的语音要划三刀，一刀 20 秒。
- 外卖、奶茶、猫和工资别划，等它们飞到你身边能回血。手快划掉了，扣 10% 的假期余额。
- 一笔划中好几条有双杀、三杀，最多五杀。每划掉 16 条能开一次飞行模式，一键清屏。
- 第六天 HR 会带着调休通知来，五刀才能驳回。

撑过七天，最后飞出来的是 10 月 8 日的日历。这一张怎么划都划不掉。

## 怎么做的

游戏是跟 Claude Code 聊出来的，画面用 Canvas 画，音效也是代码合成的，都在 [`game/index.html`](game/index.html) 里。难度是靠三个假人试出来的，它们反应有快有慢，替我反复地玩：手慢的一般倒在第五到第七天，手快的能通关。

那条短片也没有拿手机录屏。[`rec.py`](rec.py) 让游戏按帧往前走，划屏的动作事先写好，每帧截一张图，所以重录多少遍都一样。旁白是 Qwen3-TTS 念的，每句念三遍挑最准的，配乐是 ACE-Step 做的 8-bit 小曲，最后用脚本在达芬奇里拼起来。

用脚本控制达芬奇有个坑：字幕图片的文件名带编号，它会当成一段连续的动画导进去。后来字幕全改成了透明视频，文件名里也不带数字了。别的坑在 [`NOTES.md`](NOTES.md)。

## 想自己跑一遍

只改游戏的话，改完 `game/index.html` 跑这一句，成品在 `dist/`：

```bash
python3 build_game.py
```

整条短片重做一遍要的东西多一些：Mac、ffmpeg、Google Chrome 和 [`requirements.txt`](requirements.txt) 里的包，配音要 Apple 芯片和 mlx-audio、mlx-whisper，配乐要 ACE-Step 1.5，剪辑要 DaVinci Resolve Studio 21。

```bash
python3 tts/lines_tts.py D_lazy_male   # 配音
python3 vo/vo_post.py D_lazy_male      # 处理声音，算出每个字的时间
python3 rec_server.py 7811     # 另开一个终端，一直开着
python3 rec.py hook:4.7:3:hook_v3 title:6:7:title_v3 play:12:11:play_v3 voice:5.6:7:voice_v3 \
  good:4.6:7:good_v3 plane:3.6:7:plane_v3 hr:4.8:7:hr_v3 final:11.5:7:final_v3 fail:5:7:fail_v3 promo:6.67:0:promo_v3
VER=v4 REC_VER=v3 python3 edl.py
python3 build_resolve.py setup timeline captions audio
OUTNAME=BIECUEWO_v4 python3 build_resolve.py render
python3 master.py renders/BIECUEWO_v4.mp4 renders/final.mp4
```

`rec.py` 后面那一串，每一项是「片段名:秒数:随机种子:存成什么名字」。录屏和剪辑的版本号分开记，因为我改剪辑的时候不一定重录，所以是 `VER=v4` 配 `REC_VER=v3`。

## 许可

代码是 [MIT](LICENSE)。字体是站酷快乐体，用的 [SIL OFL 1.1](game/OFL.txt)。短片里的配音和配乐是 AI 生成的。
