# Don't @ Me

<!-- series:head 由 syydaniel/skills 生成，请到那边改 -->
<picture><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/syydaniel/syydaniel/main/assets/banner/biecuewo-dark.svg"><img src="https://raw.githubusercontent.com/syydaniel/syydaniel/main/assets/banner/biecuewo-light.svg" width="100%" alt="别Cue我：国庆假期，谁的消息都不回"></picture>
<!-- /series:head -->

[中文](README.md)

A phone game. It's the first morning of the seven-day National Day holiday and you are still in bed. Your boss, your relatives, your mum, your coworkers and the family group chat all start messaging at once. Cut through a bubble with your finger to leave it on read. Every one that reaches you eats into your holiday balance.

![A triple kill, a message swarm, the family group saying good morning, a cut salary, airplane mode, and 8 October](docs/keyframes.jpg)

Open it in a phone browser. The whole game is one HTML file and it works offline. Get [`biecuewo.html` here](../../releases/latest), next to a 50-second trailer. Everything on screen is in Chinese.

## Worth knowing

- Cut the boss's 「在吗」 ("you there?") and it splits into three question marks.
- A 60-second voice message takes three cuts.
- Leave the takeaway, the bubble tea, the cat and your salary alone. They heal you when they arrive, and cutting one costs 10% of your balance.
- Several bubbles in one stroke count as a double kill, a triple kill, and so on up to five. Every 16 cuts charge airplane mode, which clears the screen.
- On day six HR turns up with a notice about a make-up working day. It takes five cuts.

If you last all seven days, one more thing flies in: the calendar page for 8 October. You can't cut that one.

## How it was made

I built the game by talking to Claude Code. The picture is Canvas 2D and the sounds are synthesized in the browser, all in [`game/index.html`](game/index.html). To set the difficulty I had three simulated players with different reaction speeds play it over and over. The slow one usually dies between day five and seven, and the fast one makes it through.

The trailer isn't a screen recording. [`rec.py`](rec.py) steps the game one frame at a time with scripted cuts, so every take comes out the same. The narrator is Qwen3-TTS, the tune is ACE-Step, and scripts put the edit together in DaVinci Resolve. What went wrong on the way is in [`NOTES.md`](NOTES.md).

## Build it

After editing `game/index.html`, this writes the playable file to `dist/`:

```bash
python3 build_game.py
```

The commands for remaking the whole trailer are in the [Chinese README](README.md#想自己跑一遍). They need a Mac with Apple silicon, Chrome, ffmpeg, ACE-Step 1.5 and DaVinci Resolve Studio 21.

## License

[MIT](LICENSE). The font is ZCOOL KuaiLe under the [SIL OFL 1.1](game/OFL.txt). The voice and music in the trailer are AI-generated.
