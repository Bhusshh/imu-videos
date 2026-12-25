"""IMU video builder: narration + word timings -> timeline -> frames -> sound -> MP4 + cover + package.
usage: python3 build.py SPEC.py WORKDIR [stills|all]
WORKDIR must hold raw.mp3 (ElevenLabs) and words.json (ElevenLabs transcript words of raw.mp3)."""
import sys, json, re, difflib, base64, subprocess, pathlib, importlib.util, shutil
ROOT = pathlib.Path(__file__).resolve().parent; FPS = 30; LEAD = 0.25
spec_p = pathlib.Path(sys.argv[1]).resolve(); WD = pathlib.Path(sys.argv[2]).resolve(); mode = sys.argv[3] if len(sys.argv) > 3 else "all"
sp = importlib.util.spec_from_file_location("s", spec_p); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); S = m.SPEC
def run(c, **kw): subprocess.run(c, check=True, **kw)
def dur(p): return float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(p)]))
ENG = S.get("engine", "engine.html")
for f in (ENG, "lib.js", "news.js", "mpw.js", "v2.js", "v5.js", "v6.js", "fonts", "charts"):
    p = WD / f
    if (ROOT / f).exists() and not p.exists(): p.symlink_to(ROOT / f)
# ---- 1. narration: tempo only (keeps word timings linear) ----
raw = WD / "raw.mp3"; T0 = dur(raw)
tempo = S.get("tempo") or min(1.12, max(1.0, T0 / S.get("target", 82)))
run(["ffmpeg", "-y", "-loglevel", "error", "-i", str(raw), "-af", f"adelay={int(LEAD*1000)}:all=1,atempo={tempo},apad=pad_dur=0.9", "-ar", "44100", "-ac", "1", str(WD / "voice.wav")])
TOTAL = dur(WD / "voice.wav")
# ---- 2. align beats to transcript words ----
if not (WD / "words.json").exists():  # fallback: spread beats over the narration by text length
    L = [max(1, len(b["tts"])) for b in S["beats"]]; acc = 0; tot = sum(L); fw = []
    for b, l in zip(S["beats"], L):
        st = T0 * acc / tot; acc += l; en = T0 * acc / tot
        ws = b["tts"].split(); d = (en - st) / max(1, len(ws))
        fw += [{"text": x, "type": "word", "start": st + k * d, "end": st + (k + 1) * d} for k, x in enumerate(ws)]
    json.dump(fw, open(WD / "words.json", "w"), ensure_ascii=False); print("WARN words.json missing: using proportional timings")
W = [w for w in json.load(open(WD / "words.json")) if w.get("type", "word") == "word"]
norm = lambda s: re.sub(r"[^\w]", "", s.lower())
tw = [norm(w["text"]) for w in W]
toks, owner = [], []
for i, b in enumerate(S["beats"]):
    for x in b["tts"].split():
        if norm(x): toks.append(norm(x)); owner.append(i)
sm = difflib.SequenceMatcher(None, toks, tw, autojunk=False); mapj = {}
for a, bb, n in sm.get_matching_blocks():
    for k in range(n): mapj[a + k] = bb + k
print(f"align: {len(mapj)}/{len(toks)} tokens matched")
segs = []
for i in range(len(S["beats"])):
    js = [mapj[k] for k in range(len(toks)) if owner[k] == i and k in mapj]
    st, en = (W[min(js)]["start"], W[max(js)]["end"]) if js else (None, None)
    segs.append([st, en])
for i, s in enumerate(segs):  # fill gaps
    if s[0] is None: s[0] = segs[i - 1][1] if i else 0
    if s[1] is None: s[1] = segs[i + 1][0] if i + 1 < len(segs) and segs[i + 1][0] else s[0] + 1
tmap = lambda x: LEAD + x / tempo
beats = [dict(roman=b["roman"], cap=b.get("cap", b["roman"]), start=tmap(s[0]), end=tmap(s[1]), scene=b.get("scene")) for b, s in zip(S["beats"], segs)]
json.dump({"total": TOTAL, "tempo": tempo, "segs": [[b["start"], b["end"]] for b in beats]}, open(WD / "timeline.json", "w"))
cm = ROOT / "charts" / "map.json"
DATA = {"total": TOTAL, "beats": beats, "keywords": S.get("keywords", []), "tag": S.get("tag", ""), "cover": S.get("cover", {}),
        "chartmap": json.load(open(cm)) if cm.exists() else {}, "chapters": S.get("chapters", []), "brand": S.get("brand", True), "images": S.get("images", []), "ticker": S.get("ticker", [])}
(WD / "data.js").write_text("window.DATA=" + json.dumps(DATA, ensure_ascii=False) + ";")
print(f"voice {T0:.1f}s raw -> {TOTAL:.1f}s (tempo {tempo:.3f}), {len(beats)} beats")
# ---- 3. frames ----
def have_chromium():
    try:
        from playwright.sync_api import sync_playwright
        with sync_playwright() as p: p.chromium.launch().close()
        return True
    except Exception as e:
        print("Chromium not available, using node renderer (@napi-rs/canvas):", str(e).splitlines()[0][:120]); return False
if not have_chromium():
    nr = ["node", str(ROOT / "render_node.mjs"), str(WD), ENG, "", S.get("coverFn", "renderCoverMPW") if S.get("cover") else ""]
    if mode == "stills":
        nr[4] = "stills"; run(nr)
        run(["ffmpeg", "-y", "-loglevel", "error", "-pattern_type", "glob", "-i", str(WD / "stills" / "s*.jpg"), "-vf", "scale=200:-1,tile=%dx2" % ((len(list((WD / "stills").glob("s*.jpg")))+1)//2), str(WD / "sheet.jpg")])
        print("sheet", WD / "sheet.jpg"); sys.exit()
    nr[4] = "all"; pr = subprocess.Popen(nr, stdout=subprocess.PIPE)
    run(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", str(WD / "anim.mp4")], stdin=pr.stdout)
    if pr.wait() != 0: sys.exit("node renderer failed")
else:
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        br = p.chromium.launch(args=["--allow-file-access-from-files"]); pg = br.new_page(viewport={"width": 1080, "height": 1920})
        errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
        pg.goto((WD / ENG).as_uri()); pg.wait_for_function("window.READY===true", timeout=30000)
        pg.evaluate("window.loadImgs&&loadImgs()"); pg.wait_for_function("window.IMGS_READY!==false", timeout=30000)
        info = pg.evaluate("getEvents()"); json.dump(info, open(WD / "events.json", "w"))
        print("scenes:", " | ".join(f"{a}@{b}" for a, b, c in info["scenes"]))
        if info["missing"]: print("WARN anchors not found:", info["missing"])
        if errs: print("JS errors", errs); sys.exit(1)
        cov = S.get("cover")
        if cov: (WD / "thumbnail.jpg").write_bytes(base64.b64decode(pg.evaluate("P=>" + S.get("coverFn", "renderCoverMPW") + "(P)", cov).split(",")[1]))
        if mode == "stills":
            out = WD / "stills"; out.mkdir(exist_ok=True)
            for i, (_, a, b) in enumerate(info["scenes"]):
                t = a + (b - a) * 0.8; (out / f"s{i:02d}.jpg").write_bytes(base64.b64decode(pg.evaluate("t=>renderFrame(t)", t).split(",")[1]))
            run(["ffmpeg", "-y", "-loglevel", "error", "-pattern_type", "glob", "-i", str(out / "s*.jpg"), "-vf", "scale=200:-1,tile=%dx2" % ((len(list(out.glob("s*.jpg")))+1)//2), str(WD / "sheet.jpg")])
            print("sheet", WD / "sheet.jpg"); sys.exit()
        n = int(TOTAL * FPS)
        ff = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "image2pipe", "-framerate", str(FPS), "-c:v", "mjpeg", "-i", "-",
                               "-c:v", "libx264", "-preset", "veryfast", "-crf", "17", "-pix_fmt", "yuv420p", str(WD / "anim.tmp.mp4")], stdin=subprocess.PIPE)
        for i in range(n):
            ff.stdin.write(base64.b64decode(pg.evaluate("t=>renderFrame(t)", i / FPS).split(",")[1]))
            if errs: print("JS errors at", i / FPS, errs); sys.exit(1)
        ff.stdin.close(); ff.wait(); (WD / "anim.tmp.mp4").rename(WD / "anim.mp4")
        br.close()
# ---- 4. sound ----
run([sys.executable, str(ROOT / "sound.py"), str(WD)])
run(["ffmpeg", "-y", "-loglevel", "error", "-i", "voice.wav", "-i", "music.wav", "-i", "sfx.wav", "-filter_complex",
     "[0:a]aformat=channel_layouts=stereo,asplit[v][vk];[1:a]volume=0.22[m];[m][vk]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[md];[2:a]volume=0.55[s];[v][md][s]amix=inputs=3:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]",
     "-map", "[a]", "-ar", "44100", "mix.wav"], cwd=WD)
run(["ffmpeg", "-y", "-loglevel", "error", "-i", "anim.mp4", "-i", "mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", "medium", "-crf", "20",
     "-maxrate", "6M", "-bufsize", "12M", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-shortest", "-movflags", "+faststart", "final.mp4"], cwd=WD)
def ts(x): h = int(x // 3600); mi = int(x % 3600 // 60); s = x % 60; return f"{h:02}:{mi:02}:{int(s):02},{int(round((s % 1) * 1000)) % 1000:03}"
(WD / "subs.srt").write_text("\n".join(f"{i+1}\n{ts(b['start'])} --> {ts(b['end']+0.15)}\n{b['cap']}\n" for i, b in enumerate(beats)))
print(f"DONE {TOTAL:.1f}s {(WD/'final.mp4').stat().st_size/1e6:.1f}MB")
