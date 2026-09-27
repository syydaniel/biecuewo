# AIGAME1: 别Cue我 (Douyin #宅家做个AI小游戏, 2026-09-26)
Game: game/index.html (single-file canvas game, published as artifact https://claude.ai/artifact/A24ju2nGQedGVbJ49bQbew).
Recording: rec_server.py (port 7811, launch.json "biecuewo") + rec.py name:sec[:seed] -> headless Chrome steps the game frame by frame
  (?rec=<scenario>, scripted in game/rec_scenarios.js), PNG frames piped to ffmpeg -> rec/<name>.mp4, SFX rendered offline -> rec/<name>.wav.
  promo.html = "怎么做的" terminal card. edl.py composites the phone inset -> rec/make.mp4.
Audio: tts/design.py (voices D/E/F), tts/lines_tts.py D_lazy_male, vo/vo_post.py -> vo/timing.json; BGM music/out1/02cfc1f0 (chiptune 140.6 BPM).
Edit: edl.py (SEG table, VO_AT offsets, captions, stems, ducked BGM) -> work/plan.json; build_resolve.py setup timeline recaptions captions audio render status
  (Resolve project AIGAME1, timeline "别Cue我 v1"); master.py -> renders/别Cue我_抖音_v1.mp4 (-14 LUFS).
Gotchas: Resolve groups numbered PNG stills into image sequences and imports stills as 1-frame clips -> captions are alpha ProRes 4444 .mov
  with digit-free names; caption AppendToTimeline endFrame is exclusive (= length). Resolve plan.json must be opened with encoding='utf-8'.

## v2 (2026-09-26, game tuning)
Game: harder (speed 205+30*day, spawn rate 1.0 to 2.3/s, damage up, heals and delivery rate down), combo = kills in one stroke with gaps under 0.4 s,
blade only cuts above 450 px/s, buttons fire on release (a drag that starts on them slashes), iOS audio unlock on release, font subset embedded
(build_game.py regenerates it + dist/别Cue我.html standalone with viewport meta), best run + mute in localStorage, day-1 teaching bubble, haptics.
Bot sims (window.simRun in the preview): novice mostly dies day 5 to 7, average wins with up to 14 hits, good wins cleanly.
Video: VER=v2 edl.py (versioned rec/*_v2, captions/v2, stems/v2), persistent AI headline pill on V3 -> renders/别Cue我_抖音_v2.mp4, covers/cover_v2.jpg.

## 发布版 (v4 edit, v3 recordings)
Compliance pass: tool-neutral VO/captions/promo ("AI编程助手", no Claude Code on Douyin), "帮忙砍一刀" line -> "帮我点个赞",
AIGC label on the first 3.6 s (V4 "AIGC LABEL"), no link wording. VER=v4 REC_VER=v3 edl.py; Resolve timeline "别Cue我 v4";
renders/别Cue我_抖音_发布版.mp4, covers/封面_发布版.jpg, copy/抖音发布文案.md, copy/国内访问方案.md.
China reachability (chinaz speedtest, 37 nodes): github.io 21/37, raw.githack 0/37, statically 0/37 -> needs a mainland host (CloudBase suggested).
