"""Re-embed a fresh subset of the display font (every character the game can show) into game/index.html,
then write the standalone build dist/别Cue我.html (+ game/standalone.html for local testing)."""
import base64, io, os, re
from fontTools import subset
from fontTools.ttLib import TTFont
R = os.path.dirname(os.path.abspath(__file__))
s = open(f'{R}/game/index.html').read()
blob = re.compile(r"url\(data:font/woff;base64,[A-Za-z0-9+/=]+\)")
text = blob.sub('', s)
chars = set(ch for ch in text if ord(ch) > 126) | set(chr(c) for c in range(32, 127))
f = TTFont(f'{R}/game/zcool.ttf', recalcTimestamp=False); cmap = f.getBestCmap()   # fixed timestamp keeps builds byte-identical
opts = subset.Options(); opts.flavor = 'woff'; opts.layout_features = ['*']
sub = subset.Subsetter(opts); sub.populate(unicodes=[ord(c) for c in chars if ord(c) in cmap]); sub.subset(f)
buf = io.BytesIO(); f.flavor = 'woff'; f.save(buf)
s = blob.sub('url(data:font/woff;base64,' + base64.b64encode(buf.getvalue()).decode() + ')', s)
open(f'{R}/game/index.html', 'w').write(s)
head_end = s.index('</style>') + len('</style>')
head, body = s[:head_end].replace('<meta charset="utf-8">\n', ''), s[head_end:]
head = head.replace("#wrap { height: 100%;", "#wrap { height: 100%; box-sizing: border-box; padding: env(safe-area-inset-top, 0px) 0 env(safe-area-inset-bottom, 0px);")
out = ('<!doctype html>\n<html lang="zh-CN">\n<head>\n<meta charset="utf-8">\n'
       '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover, user-scalable=no">\n'
       '<meta name="theme-color" content="#9EB0FA">\n' + head + '\n</head>\n<body>' + body + '\n</body>\n</html>\n')
open(f'{R}/dist/别Cue我.html', 'w').write(out); open(f'{R}/game/standalone.html', 'w').write(out)
print('font glyphs', len([c for c in chars if ord(c) in cmap]), 'woff', len(buf.getvalue()) // 1024, 'KB | page', len(s) // 1024, 'KB')
