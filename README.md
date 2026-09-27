# 别Cue我 · Don't @ Me

**English** | [中文](README.zh-CN.md)

A swipe-to-survive mobile web game about China's seven-day National Day holiday, plus the 50-second vertical video made to show it on Douyin. You are lying in bed on the first morning of the holiday. Messages from your boss, relatives, mum, coworkers and the family group chat fly at you from every side. Swipe through a bubble to leave it on read (已读不回). Every message that reaches you costs holiday balance (假期余额). The whole game is one HTML file.

<p align="center"><img src="docs/poster.jpg" width="360" alt="Cover: chat bubbles swarm a sleeper in bed under the title 别Cue我"></p>

**Play:** open [`dist/别Cue我.html`](dist/别Cue我.html) in a phone browser (download it, or take `biecuewo.html` from the [latest release](../../releases/latest)). It works offline: the font is embedded and nothing is loaded from the network.

**Watch:** `biecuewo-douyin-9x16.mp4` in the [latest release](../../releases/latest) (1080×1920, 60 fps, 49.6 s, Chinese voice-over and captions).

![Six frames from the video: a triple kill, message swarms, the family-group 早上好 images, a cut salary, airplane mode, the 8 October calendar](docs/keyframes.jpg)

## How to play

- Swipe across message bubbles to leave them on read. Several in one stroke score a double, triple, up to a five kill (双杀, 三杀 … 五杀).
- The boss's 「在吗」 ("you there?") splits into three 「？」 when you cut it.
- A 60-second voice message takes three cuts, 20 seconds each.
- Do not cut food deliveries, bubble tea, the cat or your salary. Let them reach you to win back balance; cutting one costs 10%.
- Every 16 cuts charge airplane mode. Tap ✈️ to clear the screen.
- On day 6, HR arrives with a 调休 notice (a make-up working Saturday) that takes five cuts to reject.
- Survive all seven days and the last boss appears: the calendar page for 8 October, the first day back at work. It cannot be cut.
- Your best run and sound setting are kept in the browser.

## How it was made

| Part | Tool | What happens |
|---|---|---|
| Game | Claude Code | [`game/index.html`](game/index.html): Canvas 2D, pointer events, sound effects synthesized with WebAudio, a font subset embedded as a data URI. Difficulty was tuned with simulated players at three reaction speeds until a slow player usually falls on day 5 to 7 and a quick one wins. |
| Gameplay footage | Headless Chrome | [`rec.py`](rec.py) opens the game with `?rec=<scenario>`. The game advances its own clock one frame at a time, scripted swipes from [`game/rec_scenarios.js`](game/rec_scenarios.js) play out, and each frame is posted to [`rec_server.py`](rec_server.py), which pipes it into ffmpeg. Sound effects are rendered offline with the same WebAudio recipes, so picture and sound line up to the frame. |
| Voice-over | Qwen3-TTS (mlx-audio) | [`tts/design.py`](tts/design.py) designs the narrator from a text description, [`tts/lines_tts.py`](tts/lines_tts.py) clones it for every line (three takes, Whisper keeps the most accurate), [`vo/vo_post.py`](vo/vo_post.py) adds EQ and compression and times each character for the captions. |
| Music | ACE-Step 1.5 | 8-bit chiptune at 140 BPM from [`music/jobs1.json`](music/jobs1.json); the chosen take is `music/bgm_chiptune_140bpm.flac`. |
| Edit | DaVinci Resolve 21 through its MCP server | [`edl.py`](edl.py) writes the edit plan (segments, voice-over placement, captions as alpha ProRes clips, music ducked under the voice), [`build_resolve.py`](build_resolve.py) assembles and renders the timeline in Resolve, [`master.py`](master.py) normalizes loudness to -14 LUFS. |

## Build it yourself

You need macOS, Python 3 with [`requirements.txt`](requirements.txt), ffmpeg and Google Chrome. The voice-over needs an Apple-silicon Mac with mlx-audio and mlx-whisper, the music needs ACE-Step 1.5, and the edit needs DaVinci Resolve Studio 21.

```bash
python3 build_game.py          # re-embed the font subset, write dist/别Cue我.html
python3 rec_server.py 7811     # keep running in a second terminal
python3 rec.py hook:4.7:3:hook_v3 title:6:7:title_v3 play:12:11:play_v3 voice:5.6:7:voice_v3 \
  good:4.6:7:good_v3 plane:3.6:7:plane_v3 hr:4.8:7:hr_v3 final:11.5:7:final_v3 fail:5:7:fail_v3 promo:6.67:0:promo_v3
VER=v4 REC_VER=v3 python3 edl.py
python3 build_resolve.py setup timeline captions audio
OUTNAME=BIECUEWO_v4 python3 build_resolve.py render
python3 master.py renders/BIECUEWO_v4.mp4 renders/final.mp4
```

The recordings are seeded, so they come out the same every run. [`NOTES.md`](NOTES.md) lists the Resolve pitfalls hit along the way (numbered PNG stills import as image sequences, stills import as one-frame clips, and more).

## Files

| Path | Contents |
|---|---|
| `game/index.html` | The game (used for the online preview) |
| `dist/别Cue我.html` | Standalone build with viewport and notch handling, ready to host anywhere |
| `game/rec_scenarios.js`, `game/promo.html` | Scripted clips for the video and the "how it was made" card |
| `rec.py`, `rec_server.py` | Frame-exact headless recording |
| `tts/`, `vo/` | Narrator design, per-line synthesis, timing |
| `music/` | ACE-Step job file and the chosen soundtrack |
| `edl.py`, `build_resolve.py`, `resolve_mcp.py`, `master.py` | Edit plan, Resolve assembly, loudness mastering |
| `copy/` | Douyin post text in Chinese, with a compliance checklist and notes on hosting the game so it opens in mainland China |

## License

Code is under the [MIT License](LICENSE). The game embeds a subset of the ZCOOL KuaiLe font, which is under the SIL Open Font License 1.1 ([`game/OFL.txt`](game/OFL.txt)). The voice-over and the music are AI-generated.
