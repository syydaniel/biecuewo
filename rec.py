"""Record scripted clips with headless Chrome against rec_server.py (port 7811).
usage: python3 rec.py name:seconds[:seed[:tag]] ...   -> rec/<tag>.mp4 + .wav + .json  (name "promo" records the how-it-was-made card)"""
import subprocess, sys, os, time, tempfile, shutil
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
ROOT = os.path.dirname(os.path.abspath(__file__))
for spec in sys.argv[1:]:
    name, sec, *rest = spec.split(':'); seed = rest[0] if rest else '7'
    tag = rest[1] if len(rest) > 1 else name
    for ext in ('mp4', 'wav', 'json'):
        p = f'{ROOT}/rec/{tag}.{ext}'
        if os.path.exists(p): os.remove(p)
    frames = int(float(sec) * 60)
    url = (f'http://127.0.0.1:7811/promo.html?tag={tag}&frames={frames}' if name == 'promo' else
           f'http://127.0.0.1:7811/index.html?rec={name}&tag={tag}&seed={seed}&frames={frames}&fps=60&H=1920')
    prof = tempfile.mkdtemp(prefix='recchrome')
    t0 = time.time()
    ch = subprocess.Popen([CHROME, '--headless=new', f'--user-data-dir={prof}', '--window-size=1080,1920', '--hide-scrollbars',
                           '--disable-background-timer-throttling', '--disable-renderer-backgrounding', '--disable-backgrounding-occluded-windows',
                           '--no-first-run', '--no-default-browser-check', url], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    while not os.path.exists(f'{ROOT}/rec/{tag}.json'):
        time.sleep(0.5)
        if time.time() - t0 > 60 + frames * 0.6: print('TIMEOUT', tag); break
    ch.terminate(); ch.wait(); shutil.rmtree(prof, ignore_errors=True)
    print(tag, frames, 'frames', round(time.time() - t0, 1), 's', flush=True)
