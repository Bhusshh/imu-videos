// Headless renderer without a browser: runs the same engine page scripts on @napi-rs/canvas (Skia).
// Used by build.py when Playwright's Chromium is not installed (e.g. the browser download is blocked).
// usage: node render_node.mjs WORKDIR ENGINE.html MODE(stills|all|events) [coverFn]   (frames go to stdout as JPEG stream in 'all' mode)
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let napi; for (const p of [process.env.NAPI_CANVAS, '/opt/node-tools/node_modules/@napi-rs/canvas', '@napi-rs/canvas']) { if (!p) continue; try { napi = require(p); break } catch (e) {} }
if (!napi) { console.error('no @napi-rs/canvas'); process.exit(2) }
const { createCanvas, GlobalFonts, Image } = napi;
const [WD, ENG, MODE, COVERFN] = process.argv.slice(2);
// Skia here cannot read .woff2, so the same Mukta fonts are kept as TTF in fonts/ttf (Latin set; arrows like ▲▼→ fall back to DejaVu Sans).
const ttf = path.join(WD, 'fonts', 'ttf');
for (const f of fs.readdirSync(ttf)) if (f.endsWith('.ttf')) GlobalFonts.registerFromPath(path.join(ttf, f), 'Mukta');
const fixFont = src => src.replace(/px Mukta`/g, 'px Mukta, DejaVu Sans`');
const html = fs.readFileSync(path.join(WD, ENG), 'utf8');
const srcs = [...html.matchAll(/<script src="([^"]+)"><\/script>/g)].map(m => m[1]);
const inline = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).join('\n');
const main = createCanvas(1080, 1920);
const ctxObj = { console, Math, JSON, Date, Promise, setTimeout, Set, Map, Array, Object, String, Number, Boolean, parseInt, parseFloat, isNaN, Infinity, NaN, Error };
ctxObj.window = ctxObj; ctxObj.globalThis = ctxObj;
ctxObj.Image = function () { const im = new Image(); const o = { complete: false, naturalWidth: 0, naturalHeight: 0, onload: null, onerror: null };
  Object.defineProperty(o, 'src', { set(v) { try { im.src = fs.readFileSync(path.join(WD, v)); o.naturalWidth = im.width; o.naturalHeight = im.height; o.complete = true; o._im = im; o.onload && o.onload() } catch (e) { o.onerror && o.onerror(e) } } });
  return o };
ctxObj.document = { getElementById: () => main, createElement: () => createCanvas(1080, 1920), fonts: { load: () => Promise.resolve() } };
vm.createContext(ctxObj);
// drawImage: unwrap our Image shim
const proto = Object.getPrototypeOf(main.getContext('2d')); const di = proto.drawImage;
proto.drawImage = function (im, ...a) { return di.call(this, im && im._im ? im._im : im, ...a) };
for (const s of srcs) vm.runInContext(fixFont(fs.readFileSync(path.join(WD, s), 'utf8')), ctxObj, { filename: s });
// toDataURL replacement: return raw JPEG bytes via a side channel
vm.runInContext(fixFont(inline).replace(/cv\.toDataURL\('image\/jpeg',0\.9\)/g, "__JPG(cv)").replace(/cv\.toDataURL\('image\/jpeg',0\.93\)/g, "__JPG(cv)"), Object.assign(ctxObj, { __JPG: c => c.encodeSync('jpeg', 90) }), { filename: 'inline' });
await new Promise(r => setTimeout(r, 20));
ctxObj.loadImgs && ctxObj.loadImgs();
const cvRef = main; const origTo = cvRef.toDataURL?.bind(cvRef);
cvRef.toDataURL = () => 'data:image/jpeg;base64,' + Buffer.from(cvRef.encodeSync('jpeg', 92)).toString('base64');
const info = ctxObj.getEvents(); fs.writeFileSync(path.join(WD, 'events.json'), JSON.stringify(info));
console.error('scenes:', info.scenes.map(s => s[0] + '@' + s[1]).join(' | ')); if (info.missing.length) console.error('WARN anchors not found:', info.missing);
const cov = ctxObj.DATA.cover; if (cov && COVERFN && ctxObj[COVERFN]) { const d = ctxObj[COVERFN](cov); fs.writeFileSync(path.join(WD, 'thumbnail.jpg'), Buffer.from(String(d).split(',')[1], 'base64')) }
const jpg = t => { const r = ctxObj.renderFrame(t); return r instanceof Uint8Array ? Buffer.from(r) : Buffer.from(String(r).split(',')[1], 'base64') };
if (MODE === 'stills') { const out = path.join(WD, 'stills'); fs.mkdirSync(out, { recursive: true }); for (const f of fs.readdirSync(out)) fs.unlinkSync(path.join(out, f));
  info.scenes.forEach(([_, a, b], i) => fs.writeFileSync(path.join(out, `s${String(i).padStart(2, '0')}.jpg`), jpg(a + (b - a) * 0.8)));
  // extra: first frame (cover check) and the moment each scene starts
  fs.writeFileSync(path.join(WD, 'frame0.jpg'), jpg(0.0));
} else if (MODE === 'at') { const ts = process.argv.slice(6).map(Number); ts.forEach(t => fs.writeFileSync(path.join(WD, `at_${t}.jpg`), jpg(t))) }
else if (MODE === 'all') { const n = Math.floor(ctxObj.DATA.total * 30); for (let i = 0; i < n; i++) { const b = jpg(i / 30); if (!process.stdout.write(b)) await new Promise(r => process.stdout.once('drain', r)) } }
