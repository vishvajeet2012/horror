"""Sound-mix check for a rendered video (AGENTS.md "Sound & music (STRICT)").

    python -I tools/audio_check.py <video.mp4> <src/generated/XXX.json> [scare_seconds ...]

Prints:
  - median voice level (dB) over the timeline's spoken lines
  - background ("bed") level in every gap >= 1 s between lines, and the quietest gaps
  - any stretch of digital silence (< -60 dB) longer than 0.5 s
  - for each scare time: peak vs the 2 s before it (needs >= +10 dB)
and exits 1 if a STRICT limit fails.
"""
import json, os, shutil, subprocess, sys, tempfile, wave
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def find_ffmpeg():
    if os.environ.get('FFMPEG_PATH') and os.path.exists(os.environ['FFMPEG_PATH']):
        return os.environ['FFMPEG_PATH']
    for rel in (
        ('node_modules', '@remotion', 'compositor-win32-x64-msvc', 'ffmpeg.exe'),
        ('node_modules', '@remotion', 'compositor-linux-x64-gnu', 'ffmpeg'),
        ('node_modules', '@remotion', 'compositor-linux-arm64-gnu', 'ffmpeg'),
        ('node_modules', '@remotion', 'compositor-darwin-arm64', 'ffmpeg'),
        ('node_modules', '@remotion', 'compositor-darwin-x64', 'ffmpeg'),
    ):
        p = os.path.join(ROOT, *rel)
        if os.path.exists(p):
            return p
    return shutil.which('ffmpeg') or 'ffmpeg'


FFMPEG = find_ffmpeg()


def db(x):
    return float(20 * np.log10(np.sqrt(np.mean(x * x)) + 1e-9)) if len(x) else -180.0


def main():
    video, tl_path, *scares = sys.argv[1:]
    scares = [float(s) for s in scares]
    tmp = os.path.join(tempfile.gettempdir(), 'audio_check.wav')
    subprocess.run([FFMPEG, '-v', 'error', '-y', '-i', video, '-vn', '-ac', '1', '-ar', '16000', '-c:a', 'pcm_s16le', tmp], check=True)
    w = wave.open(tmp)
    sr = w.getframerate()
    a = np.frombuffer(w.readframes(w.getnframes()), dtype=np.int16).astype(np.float32) / 32768
    seg = lambda s, e: a[int(s * sr):int(e * sr)]

    d = json.load(open(tl_path, encoding='utf-8'))
    lines = sorted((s['start'], s['end'], s['id']) for s in d['segments'] if not s.get('overlay'))
    voice = float(np.median([db(seg(s, e)) for s, e, _ in lines]))
    gaps = [(e1 + 0.15, s2 - 0.1, i1) for (s1, e1, i1), (s2, e2, i2) in zip(lines, lines[1:]) if s2 - e1 >= 1.0]
    beds = [(s, e, i, db(seg(s, e))) for s, e, i in gaps]
    bed = float(np.median([b[3] for b in beds])) if beds else -180.0
    print(f'voice median      {voice:6.1f} dB')
    print(f'bed (gaps) median {bed:6.1f} dB   ({voice - bed:.1f} dB under voice; STRICT: 8-16 dB under)')
    for s, e, i, v in sorted(beds, key=lambda b: b[3])[:5]:
        print(f'   quiet gap {s:7.1f}-{e:7.1f}s after {i:<22} {v:6.1f} dB')

    win = int(0.1 * sr)
    lv = np.array([db(a[k * win:(k + 1) * win]) for k in range(len(a) // win)])
    zero, run = [], 0
    for k, v in enumerate(lv):
        run = run + 1 if v < -60 else 0
        if run == 6:
            zero.append((k - 5) * 0.1)
    print(f'digital-silence stretches (< -60 dB, > 0.5 s): {len(zero)}' + (f'  e.g. {[round(z, 1) for z in zero[:6]]}' if zero else ''))

    bad = voice - bed > 16 or bool(zero)
    for t in scares:
        pk = max(db(seg(t + k * 0.1, t + k * 0.1 + 0.25)) for k in range(-3, 8))
        pre = db(seg(t - 2.5, t - 0.3))
        jump = pk - pre
        ok = jump >= 10
        bad |= not ok
        print(f'scare @ {t:7.1f}s  peak {pk:6.1f} dB  before {pre:6.1f} dB  jump {jump:+5.1f} dB  {"OK" if ok else "WEAK (< +10)"}')
    sys.exit(1 if bad else 0)


if __name__ == '__main__':
    main()
