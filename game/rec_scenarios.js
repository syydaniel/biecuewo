// Scripted clips for the Douyin cut. Loaded only by ?rec=<name> recordings (never by the published game).
// Event times are seconds from the start of the clip. G is the game's API.
(() => {
  // swipe along a line (or gentle curve) through the given bubbles, overshooting both ends
  function through(G, bs, o = {}) {
    bs = bs.filter(b => b && !b.dead);
    if (!bs.length) return;
    let ang = o.ang;
    if (ang === undefined) {
      if (bs.length === 1) ang = -0.35;
      else { const a = bs[0], z = bs[bs.length - 1]; ang = Math.atan2(z.y - a.y, z.x - a.x); }
    }
    const dx = Math.cos(ang), dy = Math.sin(ang);
    const cx = bs.reduce((s, b) => s + b.x, 0) / bs.length, cy = bs.reduce((s, b) => s + b.y, 0) / bs.length;
    const al = bs.map(b => (b.x - cx) * dx + (b.y - cy) * dy);
    const lo = Math.min(...al) - (o.pad || 230), hi = Math.max(...al) + (o.pad || 230);
    const a = { x: cx + dx * lo, y: cy + dy * lo }, b = { x: cx + dx * hi, y: cy + dy * hi };
    let c = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    if (bs.length >= 3) { const m = bs[Math.floor(bs.length / 2)]; c = { x: 2 * m.x - (a.x + b.x) / 2, y: 2 * m.y - (a.y + b.y) / 2 }; }
    G.swipe([a, c, b], o.dur || Math.min(0.26, Math.max(0.12, Math.hypot(b.x - a.x, b.y - a.y) / 3000)));
  }
  const settle = b => { if (b) b.t = 1; return b; };
  const play = (G, o) => { G.startGame(o.day || 1); G.set(Object.assign({ state: 'play', dayT: 3, nextSpawn: 99 }, o)); };
  const R = {};
  window.SCENARIOS = {
    // 0: 在吗 -> 已读不回 -> it splits into three ？ -> one swipe, three kills
    hook: {
      init(G) {
        play(G, { day: 1, hp: 100 });
        settle(G.spawnBad('mom', '太阳晒屁股了', { x: -300, y: 760 }, { spd: 0.6, badge: '' }));
        settle(G.spawnBad('grp', '转发这条锦鲤', { x: G.W + 320, y: 560 }, { spd: 0.55, badge: '' }));
      },
      events: [
        { t: 1.1, f: G => { R.boss = G.spawnBad('boss', '在吗', { x: 600, y: 560 }, { spd: 0.5, badge: '99+' }); R.boss.dir = Math.PI / 2 + 0.25; } },
        { t: 2.38, f: G => through(G, [R.boss], { ang: -0.45, dur: 0.16 }) },
        { t: 3.25, f: G => { const q = G.bubbles().filter(b => b.key === 'qq' && !b.dead).sort((a, b) => a.x - b.x); through(G, q, { dur: 0.2 }); } },
      ],
    },
    // title screen, then a swipe starts day 1
    title: {
      init() {},
      events: [
        { t: 3.2, f: G => G.swipe([{ x: 180, y: 1180 }, { x: 540, y: 1100 }, { x: 900, y: 1200 }], 0.25) },
      ],
    },
    // free play with the bot, day 3 pace
    play: {
      init(G) { play(G, { day: 3, hp: 88, dayT: 1, nextSpawn: 0.2, score: 57 }); G.bot.on = true; G.bot.planeAt = 0; G.bot.react = [0.22, 0.38]; },
      events: [
        { t: 0.3, f: G => { for (let i = 0; i < 3; i++) G.spawnBad('grp', null, { x: -280, y: 560 + i * 125 }); } },
        { t: 4.0, f: G => { for (let i = 0; i < 3; i++) G.spawnBad('kin', null, { x: G.W + 280, y: 480 + i * 130 }); } },
        { t: 7.5, f: G => { for (let i = 0; i < 3; i++) G.spawnGM({ x: 250 + i * 290, y: -160 - i * 60 }); } },
      ],
    },
    // a 60'' voice message takes three cuts, then a family-group burst
    voice: {
      init(G) { play(G, { day: 3, hp: 81, score: 88 }); },
      events: [
        { t: 0.1, f: G => { R.v = G.spawnVoice({ x: 540, y: 380 }); R.v.spd *= 0.55; R.v.dir = Math.PI / 2; } },
        { t: 1.2, f: G => through(G, [R.v], { ang: -0.5 }) },
        { t: 1.95, f: G => through(G, [R.v], { ang: 0.45 }) },
        { t: 2.7, f: G => through(G, [R.v], { ang: -0.3 }) },
        { t: 2.9, f: G => { R.g = []; for (let i = 0; i < 3; i++) R.g.push(G.spawnGM({ x: 250 + i * 290, y: 420 - i * 50 })); } },
        { t: 4.3, f: G => through(G, R.g.slice().sort((a, b) => a.x - b.x), { dur: 0.24 }) },
      ],
    },
    // a delivery reaches you (heal), then the salary gets cut by mistake
    good: {
      init(G) {
        play(G, { day: 2, hp: 70, score: 41 });
        R.f = settle(G.spawnGood('food', { x: 330, y: 1010 }));
        settle(G.spawnBad('kin', '有对象了吗', { x: 850, y: 520 }, { spd: 0.3, badge: '' }));
      },
      events: [
        { t: 1.3, f: G => { R.p = G.spawnGood('pay', { x: 560, y: 640 }); R.p.spd *= 0.45; } },
        { t: 2.7, f: G => through(G, [R.p], { ang: -0.2, dur: 0.16 }) },
      ],
    },
    // the screen fills up, tap the airplane: everything is 已读
    plane: {
      init(G) {
        play(G, { day: 5, hp: 64, charge: 1, score: 163 });
        const keys = ['boss', 'kin', 'mom', 'cow', 'grp', 'boss', 'kin', 'cow', 'grp', 'mom', 'boss'];
        const pos = [[260, 470], [760, 430], [520, 610], [220, 760], [820, 780], [470, 900], [250, 1060], [780, 1080], [560, 1210], [880, 600], [300, 350]];
        pos.forEach(([x, y], i) => { const b = settle(G.spawnBad(keys[i], null, { x, y }, { spd: 0.25 })); b.dir = Math.atan2(G.TY - y, G.TX - x); });
      },
      events: [
        { t: 1.1, f: G => G.tap(G.W - 128, G.H - 150) },
      ],
    },
    // HR brings a 调休通知; five cuts reject it
    hr: {
      init(G) {
        play(G, { day: 6, hp: 58, score: 221, dayT: 5, hrSpawned: true });
        R.h = G.spawnHR(); R.h.y = 520; R.h.t = 1; R.h.spd = 40;
        settle(G.spawnBad('cow', '帮我打个卡', { x: -250, y: 1000 }, { spd: 0.5 }));
      },
      events: [0.7, 1.3, 1.9, 2.5, 3.1].map((t, i) => ({ t, f: G => through(G, [R.h], { ang: [-0.5, 0.5, -0.25, 0.3, -0.6][i], dur: 0.15, pad: 340 }) })),
    },
    // day 7 ends, the calendar arrives, nothing can cut it, results
    final: {
      init(G) { play(G, { day: 7, hp: 71, score: 312, best: 6, hits: 3, dayT: 12.2 }); G.bot.on = true; G.bot.planeAt = 0; G.bot.react = [0.25, 0.4]; },
      events: [],
    },
    // running out of holiday
    fail: {
      init(G) {
        play(G, { day: 3, hp: 13, score: 64, hits: 9 });
        [['boss', '你先别休息', 330, 1150], ['kin', '考公了没', 760, 1100]].forEach(([k, s, x, y]) => settle(G.spawnBad(k, s, { x, y }, { spd: 0.8 })));
      },
      events: [],
    },
  };
})();
