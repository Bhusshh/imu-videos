"""Original synthesized music bed + SFX from scene events (royalty-free, generated here)."""
import sys, json, pathlib, numpy as np, soundfile as sf
WD = pathlib.Path(sys.argv[1]); SR = 44100
tl = json.load(open(WD / "timeline.json")); ev = json.load(open(WD / "events.json"))
T = tl["total"] + 0.5; n = int(T * SR); t = np.arange(n) / SR
rng = np.random.default_rng(7)
def note(m): return 440 * 2 ** ((m - 69) / 12)
bpm = 92; beat = 60 / bpm; bar = beat * 4
chords = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]]; bass = [45, 41, 48, 43]
mus = np.zeros(n)
for b in range(int(T / bar) + 1):
    s = int(b * bar * SR); e = min(n, int((b + 1) * bar * SR))
    if s >= n: break
    tt = t[s:e] - b * bar; env = np.minimum(1, tt / 0.4) * np.minimum(1, (bar - tt) / 0.3); c = chords[b % 4]
    mus[s:e] += 0.05 * sum(np.sin(2*np.pi*note(m)*tt) + 0.25*np.sin(4*np.pi*note(m)*tt) for m in c) * env
    for k in range(4):
        bs = int((b*bar + k*beat) * SR); be = min(n, bs + int(beat*SR))
        if bs >= n: continue
        u = t[bs:be] - (b*bar + k*beat); mus[bs:be] += 0.11 * np.sin(2*np.pi*note(bass[b % 4])*u) * np.exp(-u*3.5)
    for k in range(8):
        ps = int((b*bar + k*beat/2) * SR); pe = min(n, ps + int(0.3*SR))
        if ps >= n: continue
        u = t[ps:pe] - (b*bar + k*beat/2); mus[ps:pe] += 0.03 * np.sin(2*np.pi*note(c[[0,1,2,1,0,2,1,2][k]] + 12)*u) * np.exp(-u*9)
for i in range(int(T / beat)):
    ks = int(i * beat * SR); ke = min(n, ks + int(0.25*SR)); u = t[ks:ke] - i*beat
    mus[ks:ke] += 0.2 * np.sin(2*np.pi*np.cumsum(110*np.exp(-u*18) + 45)/SR) * np.exp(-u*14)
mus *= np.minimum(1, t / 1.0) * np.minimum(1, (T - t) / 2.0); mus = mus / np.abs(mus).max() * 0.9
sf.write(WD / "music.wav", mus.astype(np.float32), SR)
sfx = np.zeros(n)
def put(at, sig, g):
    s = int(at * SR)
    if s < 0 or s >= n: return
    e = min(n, s + len(sig)); sfx[s:e] += g * sig[:e - s]
def whoosh(L=0.45):
    m = int(L*SR); w = np.convolve(rng.standard_normal(m), np.ones(14)/14, "same"); return w * np.sin(np.linspace(0, np.pi, m))**2 * 1.4
def pop():
    u = np.arange(int(0.12*SR))/SR; return np.sin(2*np.pi*(600 + 900*np.exp(-u*40))*u) * np.exp(-u*30)
def tick():
    u = np.arange(int(0.05*SR))/SR; return np.sin(2*np.pi*2200*u) * np.exp(-u*90) * 0.6
def hit():
    u = np.arange(int(0.6*SR))/SR; return (np.sin(2*np.pi*np.cumsum(90*np.exp(-u*10) + 40)/SR) * np.exp(-u*6) + 0.3*rng.standard_normal(len(u))*np.exp(-u*25))
def riser():
    m = int(1.2*SR); u = np.arange(m)/SR; return np.convolve(rng.standard_normal(m), np.ones(8)/8, "same") * (u/1.2)**2 * 0.8
def click():
    u = np.arange(int(0.04*SR))/SR; return (rng.standard_normal(len(u))*np.exp(-u*160)*0.5 + np.sin(2*np.pi*3200*u)*np.exp(-u*120)*0.5)
def boom():
    u = np.arange(int(1.0*SR))/SR; return np.sin(2*np.pi*np.cumsum(70*np.exp(-u*4) + 32)/SR) * np.exp(-u*3.2) * 1.3
def ding():
    u = np.arange(int(0.7*SR))/SR; return (np.sin(2*np.pi*1318*u) + 0.5*np.sin(2*np.pi*1976*u)) * np.exp(-u*6) * 0.45
def swipe():
    m = int(0.35*SR); u = np.arange(m)/SR; w = np.convolve(rng.standard_normal(m), np.ones(4)/4, "same"); return w * np.sin(np.pi*u/0.35) * 0.6
SFX = {"click": click, "boom": boom, "ding": ding, "swipe": swipe, "whoosh": whoosh, "pop": pop, "tick": tick, "hit": hit, "riser": riser, "stamp": hit, "buzz": tick}
for sc in tl["segs"][1:]: pass
for a, b, c in ev["scenes"][1:]: put(b - 0.25, whoosh(), 0.35)
for at, kind, g in ev["events"]:
    f = SFX.get(kind)
    if f: put(at, f(), 0.5 * g)
sfx = sfx / max(1e-6, np.abs(sfx).max()) * 0.8
sf.write(WD / "sfx.wav", sfx.astype(np.float32), SR)
print("sound ok", round(T, 1))
