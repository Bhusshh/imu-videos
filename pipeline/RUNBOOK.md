## 000. PUBLISHING (user rule) — the 3:11 PM run must NEVER call vidiq_social_post_publish. It only creates the ONE draft (both destinations, publishAt 18:00 IST) and stops. Approval + publishing happen in the user's main chat after his "ok" (a 5:10 PM check there sends him the reel).

# IMU — "Money, Policy & World" daily Short (runbook for the scheduled run)

Channel: IndianMarketUncovered (YouTube channel id UCLCYd20R7rNRq4DuvGIA3Sg, via vidIQ). One vertical Short per day, ~75–90 s, natural Hinglish,
for Indian viewers. Goes public at **6:00 PM IST** on YouTube (Short) and Instagram (Reel, @indianmarketuncovered).

## 0. Setup (fresh workspace)
```
git clone https://github.com/Bhusshh/imu-videos.git /home/claude/imu-videos   # (attach repo with add_repo, access push, first)
cd /home/claude/imu-videos && bash pipeline/setup.sh
```


## 000a. STYLE v6 — FROM NEW YEAR 2027 (user, 30 Dec 2026, overrides older length/intro rules)
- SHORT videos: always UNDER 2 minutes (user, 30 Dec 2026), ideally 60–100 s. 3–4 points max, tight lines.
- HOOK the viewer must READ: first frame/0–2 s = big on-screen text hook (a shocking number or question) that makes people stay to the end; the spoken first line starts straight with the story. No "aasaan bhasha / aise hi aasaan updates" phrasing; no slow intro.
- LOOK = news-COLLAGE style: layered real photos/cut-outs, headline cards, logos, stickers, arrows, numbers popping, quick zooms and transitions — every 1–2 s something moves. Graphics and animation must feel like a proper premium news reel, not a slideshow.
- VOICE: energetic, curious news-reel tone (pick ElevenLabs voice settings/tags for energy; keep Kuber J unless the user changes it).
- RESEARCH other channels each day: look at successful informative finance/news reels (vidIQ outlier search when credits allow, else web) and borrow FORMATS/hook patterns, never their script, visuals or branding.
- End: short follow CTA (e.g. "Follow karo, Indian Market Uncovered") + vend.

## 00. QUALITY GATE — MUST PASS BEFORE THE APPROVAL MESSAGE (user, 13 Dec 2026: "make sure this will not happen again")
Do not send the reel for approval until EVERY box is true. Put this checklist, ticked, at the top of the approval message.
[ ] REAL photos only (Wikimedia Commons / Pexels / Unsplash, credited) — at least 4 different photos; ZERO AI-generated pictures, no cartoons/mascot.
[ ] Every index/stock price move shown as a REAL TRADING CHART: tcandle with real daily OHLC (open/high/low/close) from a named source.
[ ] Every company that is the news (IPO, results, big move) shows its LOGO (white card via tlogo/tphoto "logo"), from Wikimedia Commons logo files;
    if truly no logo file exists, say so in the approval message.
[ ] English words: "interest rate", day/month names in English (Monday, Thursday, Friday…), no formal Hindi.
[ ] Source line on every data scene; ticker values dated; watermark + "follow karo, Indian Market Uncovered" + vend at the end.
[ ] Stills sheet viewed: no overlapping text, photos framed (use "fy" to move the crop), charts readable.
If a box cannot be met (e.g. image site blocked), STOP and tell the user exactly which box failed and why — never quietly ship a weaker reel.


## 00b. POSTER THUMBNAIL — SAME FORMAT EVERY REEL (user, 19 Dec 2026; sample pipeline/poster/sample_hdfc.jpg — PENDING USER APPROVAL)
- Template: pipeline/poster/template.html (1080x1920). Fixed layout, change only the content:
  real photo top (Wikimedia/Pexels, darkened, fades into navy #0b1626) · gold-outline "INDIAN MARKET UNCOVERED" pill top-left · date top-right (e.g. 19 DEC 2026)
  · company LOGO in white card (only if a company is the news; else skip) · gold tag (STOCK MARKET NEWS / WEEKLY UPDATE / MARKET RECAP / INVESTOR EDUCATION)
  · headline 3 lines max, ~112px, one key phrase in gold · 2-line subline · bottom gold rule with "News only · Not investment advice" + photo credit.
- Keep headline inside y 285–1635 (Instagram grid crop). Render with Playwright, JPEG q92 -> thumbnail.jpg.
- FIRST FRAME on BOTH platforms: prepend 0.5 s of thumbnail.jpg to the video (same 1080x1920, 30 fps, same codec, silent audio), concat demuxer.
  Instagram uses the first frame as cover; YouTube Shorts also gets the same image via thumbnailImageId.


- LOGO SOURCES (19 Dec): pipeline/logos/ (verified: oyo.svg from Simple Icons npm package, hdfc.svg Wikimedia). For new logos try `npm pack simple-icons` (icons/<brand>.svg, official marks) before Wikimedia. Never use a text name card when the user can supply/allow the real logo — ask.


- SHOW, DON'T JUST SAY (user, 25 Dec 2026): whenever the topic has a list of dates, numbers or items (holidays, results calendar, IPO dates, rule list), show it ON SCREEN as a calendar/table card (date chips with month + day + weekday, name, tags) — at the latest in the outro before the end card, hold it ≥7 s. Template: pipeline/extras/day15_calendar.html. Never only speak a list of dates. Dates/holidays/events = a real month CALENDAR grid (Mon–Sun, holiday dates circled red, names listed under it), never a bar chart or graph (user, 25 Dec 2026: keep it simple for normal people). Template: pipeline/extras/day15_month_calendar.html.


- EMPTY TOPIC LIST (28 Dec 2026): if topic_calendar.md and next_topics.md have nothing, pick ONLY a stock-market topic (index move with candles, a stock/IPO in the news with logo, FII/DII, sector move, SEBI market rule). Never banking/UPI/consumer-service topics, never a 3rd education reel in a week.

## 0. CHANNEL FOCUS (user rule, 12 Dec 2026) — read first
TOPIC PRIORITY (user, 16 Dec 2026: "ensure our reel is for Indian stock market and the investors"):
 1st choice every weekday = a STOCK MARKET story from the last 1–2 trading days: Nifty/Sensex/Bank Nifty move and why, sector winners/losers,
     stocks/companies in the news (results, orders, deals, big moves — with logo + candlestick chart), IPOs/listings, FII/DII flows,
     SEBI/NSE/BSE rule changes for traders & investors, F&O/market-timing changes, global events AS THEY MOVE INDIAN STOCKS.
 2nd choice (max ONCE a week) = investor education tied to the market (SIP/MF rules, how to read results, IPO basics).
 Macro data (CPI, GDP, RBI) only when framed as "Nifty/sectors/your investments par asar". NO pure consumer/banking-service topics.
 Hook should mention the market or investors (Nifty, Sensex, share, stock, IPO, FII, SIP investors).
**User, 16 Dec 2026 (repeated): EVERY reel must focus on the Indian STOCK MARKET and be for INVESTORS.** Topic test before writing: would an Indian stock/MF investor
feel it changes something about their investments or the market? If not, pick another topic. Prefer market-moving news (Nifty/Sensex moves,
FII/DII, sectors, IPOs, results, SEBI rules for traders/investors) over general personal finance; evergreen items must be investing basics.
Every reel must be about the INDIAN MARKET / investing: Nifty/Sensex, sectors, rupee, FII/DII flows, gold, IPOs, SIPs/mutual funds,
bonds, crude-to-India, RBI/SEBI decisions AS THEY AFFECT investors. A policy or global story is allowed ONLY if the whole reel is
framed as "what this means for Indian markets / your investments" (sectors that may move, rupee, FII flows, SIP, gold) — facts and
possibilities only, no buy/sell/hold calls, no stock tips. Pure consumer/banking-service topics (e.g. bank complaints, fraud refunds)
are OFF-brand: skip them. Prefer a data-driven "paradox" hook (e.g. "Dollar mazboot, phir bhi rupaya majboot kyun?").


## 0b. STYLE v5 (user, 12 Dec 2026) — REAL IMAGES + market terminal. Template: pipeline/specs/sample_v5_fii_dii.py, scenes in pipeline/v5.js
- Look: navy grid + ticker bar (SPEC "ticker": real, dated values), gold headlines, red/green stat cards, source line on every data scene.
  Scenes: tphoto (real photo card + stats/stamp), tbars (monthly bars from real data), tline (daily closes line chart + logo option),
  tcandle (REAL TRADING CHART: candlesticks from real daily OHLC — open/high/low/close for each day from NSE/BSE closing reports;
  user wants real trading charts, so for any index/stock price move USE tcandle, not tline; never screenshot TradingView/broker apps),
  tlogo (company logo card + optional photo + stats), vend. Optional SPEC field per beat: "step": "3/8", "section": "STOCK MARKET".
- NO AI-generated pictures any more. Use REAL photos with free licences only:
  * Wikimedia Commons: find via the API https://commons.wikimedia.org/w/api.php (action=query&generator=search&gsrnamespace=6 ...
    &prop=imageinfo&iiprop=url|extmetadata&iiurlwidth=1400), send a User-Agent header, go slowly (HTTP 429 = wait 15 s).
    Download the ORIGINAL file from upload.wikimedia.org (thumbnails come from thumb.wikimedia.org, which may be blocked):
    url = https://upload.wikimedia.org/wikipedia/commons/{md5(name)[0]}/{md5(name)[:2]}/{quoted name with _} . Wikimedia rate-limits hard
    (HTTP 429): max ~5 images, 20 s apart, retry once after 60 s; resize to 1600 px with PIL. Keep only CC0 / Public domain / CC BY / CC BY-SA files and put a credit line in the
    YouTube description + IG caption: "Photos: <title> by <author>, <licence>, via Wikimedia Commons".
  * Useful real photos: SEBI Bhavan, BSE building (CC BY 2.0, Niyantha Shekhar), NSE Mumbai (CC BY-SA 3.0, Jnpet),
    RBI Mumbai (CC BY-SA 4.0, Pinakpani), US Federal Reserve Eccles Building, banknote/coin photos, gold bars, oil tankers.
  * Pexels/Unsplash photos only if a direct image URL is reachable; credit the photographer.
  * NEVER: random Google/news-site photos, photos of real people (show a name card instead), fake news screenshots.
- Company LOGOS (user wants them): allowed ONLY to identify a company that is itself the factual news item (results, big move,
  deal) — from Wikimedia Commons logo files. Never in a "stocks to buy/watch" framing, never as a recommendation; add the line
  "Logos sirf pehchaan ke liye · koi recommendation nahi". If no logo file is found, use the company name in a white card.
    LOGO CHECK: the Wikimedia file must be the SAME company (e.g. OYO = Oravel Stays/OYO Rooms, NOT 'Oyo Hotel & Casino' Las Vegas). If unsure, use the name card.
    GMP: do not show GMP numbers (SEBI advisory 23 Nov 2026 says don't rely on GMP).
- Official documents: you may show short highlighted lines from the real SEBI/RBI/NSE circular or press release (rendered as a
  document card with the exact quoted line + date + "Source: SEBI PR No. ..."), never a whole page.
- If images can't be downloaded (network refused), say so in the approval message and fall back to charts/text cards — not AI images.

## 0c. SUNDAY = WEEKLY UPDATE (user, 12 Dec 2026; reference style: @FinFactsWithManoj weekly update, not copied)
- SUNDAY 11 AM (user, 20 Dec 2026): weekly reel is made by the Sunday 8:11 AM task (draft only), approved in the main chat ~10:20 AM, posted 11:00 AM IST. The daily 3:11 PM task runs Monday–Saturday only.
- Every Sunday (IST) skip the normal topic: make "WEEKLY UPDATE · <Mon date>–<Fri date>" covering the last trading week, 1:45–2:15.
- Hook card: "WEEKLY UPDATE / <dates>" + "N BIG UPDATES · 2 MIN". Then 7–10 items, ~10–12 s each, each beat with "step": "k/N" and
  "section": STOCK MARKET / BUSINESS / ECONOMY & POLICY. Indian-market first:
  1 Nifty & Sensex week (tline with the 5 daily closes + weekly % change), 2 Bank Nifty / sector winners-losers,
  3 FII vs DII week (tbars or stat cards), 4 rupee USD/INR week, 5 gold/silver/crude, 6–7 1–2 big company news (tlogo with logo),
  8 RBI/SEBI/policy item, 9 global item that matters for India (Fed, US markets) — all numbers from sources opened that day,
  each item with its source line. End: "Agle hafte kya dekhna hai" (2–3 scheduled events, no predictions) + follow CTA + vend.
- Title like "Weekly Update: Market, Business, Economy (<dates>)". Same 6 PM slot and approval flow.

## 1. Pick today's topic (research with WebSearch, "extended" mode allowed)
- FIRST read `topic_calendar.md`: a line dated today (IST) is today's topic (remove that line when you commit). Otherwise read `next_topics.md`: if it has an item, that is today's topic (the user asked for it); remove it from the file when you commit.
- Topic mix (style reference: @genzfinancer, 217K): alternate between
  (a) NEWS-WITH-ACTION: a money/policy/world story from the last ~48 h that changes something for ordinary Indians, explained with
      "what should YOU do" (e.g. RBI rate move → EMI/FD; new notes; gold-loan auctions; PF changes; tax rule; US/global event → India);
  (b) EVERGREEN MONEY BASICS as a numbered list: "6 types of FD", "credit card ke 6 hidden charges", "18 saal ke ho? ye 6 documents",
      "SIP vs SWP", "gold kaise kharidein: 4 tareeke", "bank account ke types", "CIBIL score kaise badhaayein", "UPI fraud se bachne ke 5 tareeke".
  Prefer (a) when there is a strong fresh story, otherwise (b). Never repeat a row of `topics.md`.
- Every number must come from a source opened today (official source first: RBI, PIB, SEBI, NPCI, EPFO, Income Tax, MoSPI; then reputable
  media). Never invent or estimate data. No buy/sell/hold advice, no "best fund/stock", no price targets. Illustrative maths = ILLUSTRATIVE.

## 1b. Viral check (user's rule — do this every day before writing)
1. Shortlist 3 candidate topics (from 1 above). For each, WebSearch (free) how big/fresh it is in India today (news count, Google
   News, trending mentions). Drop weak ones.
2. vidIQ credit budget: call `vidiq_balance` first. vidIQ free plan has only ~150 credits/month (resets ~31st), so:
   - If balance ≥ 25: run ONE `vidiq_instagram_tiktok_outlier_search` (5 credits) for the best candidate:
     query = the topic in plain words, audienceQuery = "Culture/Region: India; Global: false; Demographics: Indian 18-35, Hindi/Hinglish
     speaking, beginners in personal finance and stock market;", resultsPerPlatform 8, sort relevance, descriptionLanguage ["en","hi"].
   - If balance ≥ 60 AND a result is a strong outlier on the same topic: ALSO `vidiq_watch_shortform_content` (10 credits) on the top one.
   - If balance < 25: skip vidIQ; judge with WebSearch only and say so in the daily report.
3. Decide: if similar reels exist and did well → topic is proven: make OUR version with a different flavour (fresher facts, simpler
   desi example, better hook, a step-by-step "what to do", a different angle). Never copy their script, visuals, characters or branding.
   If nothing similar exists → fine if the news is strong (be first). If similar reels flopped → pick the next candidate.
4. Write 3 lines in the daily report: "Viral check: <what exists, views>, our different angle: <...>".

## 2. Write the spec — STYLE v2 (default from 7 Dec 2026)
Goal: a normal Indian viewer (student, shopkeeper, homemaker, salaried person) understands EVERYTHING and watches to the end.
Copy `pipeline/specs/mpw_2026-12-07d_us_23hr_full.py` (the approved reference style) → `pipeline/specs/mpw_YYYY-MM-DD_<slug>.py` and rewrite it. Keep
`"engine": "engine2.html"`, `"coverFn": "renderCoverV2"`, `"brand": False`. NO kicker labels, NO chapter rail, NO big brand bar (user's choice) — `brand: False` keeps only a small @indianmarketuncovered WATERMARK (user wants it on every video).
LAST beat must always be: tts "ऐसे ही आसान updates के लिए, follow करो, Indian Market Uncovered।", roman "Aise hi aasaan updates ke liye follow karo, IndianMarketUncovered!", scene {"type": "vend"} (branded end card with IMU logo + name; never noBrand).

STYLE v4 — ILLUSTRATED STORY [AI-IMAGE PART RETIRED 12 Dec 2026: do NOT generate AI pictures; use section 0b real photos. Script-voice rules below still apply] (user wants "professional, like @genzfinancer"; template: pipeline/specs/mpw_2026-12-10_fed_v4.py)
- 6–8 AI ILLUSTRATIONS per reel (one visual metaphor per point) generated with ElevenLabs `creative_generate_image`,
  model `recraft-v4.1-flash`, generations_count 1 (~48 credits each). Prompt pattern: "Flat vector illustration with soft 3D shading on a
  plain dark navy background (#0B1118). <one clear concrete metaphor>. Vivid cyan, coral red and gold accents, centered subject.
  No text, no letters." Never real people's faces/photos, logos or brand marks. Get URLs with creative_get_flow_run_status (one call
  for all session_ids; if the output is saved to a file, read it with python) and download the `preview_content.webp` URL (signed
  links work only as given), convert to JPG into WORK/img/, list them in SPEC "images". Check them in a contact sheet; a wrong-message
  image (e.g. scale tipping the wrong way) → describe it differently in tags or regenerate once.
- Scenes: `vimg` (illustration card + 2–4 tags popping on anchors + optional stamp/value), `vchecks` (vote/score dots), plus vsection
  "#n" cards between points, `vversus`, `vstory` (Rahul example), `vcta`, `vend`. Something new every 1.5–2.5 s.
- Thumbnail: `bgImg` = a dramatic illustration generated for it ("portrait composition, empty space at top"), 2–3 lines of big text,
  badge (DAY N / BREAKING).
- SCRIPT VOICE: talk like a smart friend, short punchy lines, "Point number one/two..." transitions, ONE funny desi metaphor
  (e.g. "jaise mahine ke aakhir mein mummy pocket money kam kar deti hain"), concrete relatable items (petrol, phone, fees, EMI),
  one worked ₹ example, a shareable CTA ("ye reel us dost ko bhejo jo ..."). 1:30–2:00 max (≈1,500–1,800 chars at tempo 1.2).
  Avoid stiff words (मुताबिक, दशमलव, अतः...). USE COMMON ENGLISH WORDS people actually say instead of formal Hindi (user rule):
  "interest rate" not ब्याज/ब्याज दर, English day/month names (Monday, Thursday, Friday — not सोमवार/गुरुवार/शुक्रवार), "three point eight percent" not तीन दशमलव आठ, "quarter percent" not चौथाई, loan, EMI, profit, price, market, growth. NEVER copy another creator's lines, metaphors or CTA wording.

STRUCTURE (v3, like the reference channel):
- Hook (0–5 s) with a relatable object or a funny Gen-Z/desi line ("Tumhari jeb mein pada ₹100…", "Bank wale bhaiya: kaun si FD?").
  Use `vprop` (big illustrated object: note, gold, card, coins, piggy, shield, lock, gift, idcard, seesaw, bank, phone…).
- Then a NUMBERED LIST of 4–6 points. Each point starts with `vsection` (#n + title + icon, ~2 s), followed by 1–2 explainer scenes
  that carry `"head": "#n <short title>"` (a header bar at the top, like the reference). Explain each point with a desi example.
- End: a balanced takeaway + comment question + SAVE (`vcta`) and `vend` (noBrand).
- Length 2–3 min (2,000–2,800 chars). Day series: read `day.txt` (N). Thumbnail `cover` gets `"day": "DAY N"`; first spoken line of the
  END card may say nothing about it; increment day.txt by 1 in the same commit that publishes.
- Thumbnail (`renderCoverV2`): 2 lines of huge text (one word highlighted, often a question), a row of 3–4 icon tiles (`icons`),
  one big prop (`prop`), the mascot Rahul (`mascot`: happy/shocked/thinking/excited), and the DAY badge. Keep the background dark.
- Instagram caption format: hook line with emoji → one line "DAY N 🎯 topic" → numbered emoji list of the points → "Save karo" → sources
  → disclaimer → 8–10 hashtags.

Writing rules (most important):
- ZERO jargon. Never use words like spread, liquidity, limit order, LRS, TCS, repo, CPI without explaining them in everyday words FIRST;
  better to just say the simple version ("raat mein kharidne-bechne waale kam"). Pack in practical info: what to do, which apps, timings, money rules, tax.
- Hook in the first 3 seconds: one shocking number or a direct question about the viewer's money
  ("Aapki EMI badhne wali hai?", "Ab US stocks 23 ghante!"). No intro, no "namaste".
- Talk like explaining to a friend over chai: short sentences, everyday words, every jargon word explained right away
  with a desi example (repo rate = "bank ka loan ka rate", spread = "kharidne-bechne ke daam ka farak").
- At least one STORY beat with the character (`vstory`: "Rahul · Pune", a homemaker, a shopkeeper...) showing how it hits a real
  person. Label invented people/amounts as EXAMPLE / ILLUSTRATIVE. Never invent facts.
- NO quiz (user's choice). Instead: a real-life story/example (`vstory`) and an everyday analogy (sabzi-mandi, EMI at home, etc.). One clear takeaway + comment question + SAVE KAR LO at the end.
- ~1,800–2,400 characters of narration (more information is preferred); tempo 1.2 (≈ 2–2.5 min).
- Split the narration into 13–16 beats so a NEW scene appears every ~5–7 s, and inside each scene 2–4 elements pop in on
  spoken anchor words (anchors = lowercase substrings of that beat's `roman`). Something must move every 1–2 seconds.

v2 scenes (see pipeline/v2.js): `vhook` (count-up number or bigText + icon + badge), `vsource` (document card of the official
source with highlighter — summarise, don't fake quotes), `vclocks` (1–2 clocks, time zones), `vday` (24-hour IST strips + NSE band),
`vflow` (2–3 nodes cause→effect), `vcards` (2–4 glass cards with icons), `vversus` (two values), `vdonut` (share of a whole),
`vstory` (animated character with moods + speech bubbles), `vquiz`, `vcta` (question + SAVE KAR LO), `vend`.
Icons: clock globe phone up down warn bank moon sun bolt users doc check cross chart spread rupee dollar crypto india us bookmark sleep.
Rich text: wrap words in *stars* to highlight. Colours: teal/mint = good, vred = danger, amber = neutral.
- Check stills: `python3 pipeline/build.py SPEC WORK stills` then Read `WORK/sheet.jpg` + `WORK/thumbnail.jpg`; fix overlaps/cut text.

## 3. Voice (ElevenLabs — Creator plan, keep under budget)
- First `mcp__ElevenLabs__account_get_usage`: if fewer than ~6,000 credits remain this cycle, stop and notify the user instead of generating.
- `creative_generate_speech`: model `eleven_v4`, voice **Kuber J `SiRcvhmFJsi75EjZ1Ord`**, text = spec_tts output, **one take**
  (generations_count 1). Never re-call to retry a generation that started.
- Download the MP3 (elevenlabsusercontent.com is allowlisted) to `WORK/raw.mp3`.
- Word timings: `creative_transcribe_audio` (eleven_scribe_v1) on that audio; save words as `WORK/words.json`
  (list of {text,type:"word",start,end}). If not obtainable, skip — build.py falls back to proportional timings.
- Listen-check via transcript: the words must match the script (numbers especially). Redo only if a number is wrong.

## 4. Render
`python3 pipeline/build.py SPEC WORK all` → `WORK/final.mp4`, `WORK/thumbnail.jpg`, `WORK/subs.srt`.
Check: duration 60–95 s, 1080×1920, loudness ≈ −14 LUFS, look at 3–4 frames (ffmpeg -ss … -frames:v 1) before uploading.

## 5. Host + import to vidIQ
```
mkdir -p YYYY-MM-DD && cp WORK/final.mp4 YYYY-MM-DD/video.mp4 && cp WORK/thumbnail.jpg YYYY-MM-DD/thumbnail.jpg
cp SPEC pipeline/specs/ ; git add -A && git commit -m "MPW YYYY-MM-DD: <topic>" && git push
```
Then `vidiq_video_upload(url="https://raw.githubusercontent.com/Bhusshh/imu-videos/main/YYYY-MM-DD/video.mp4")` and
`vidiq_upload_image(image=".../YYYY-MM-DD/thumbnail.jpg")`.

## 6. One draft for YouTube + Instagram
`vidiq_social_post_draft_create` with TWO destinations in the same draft (never two drafts), same video uploadId:
- INSTAGRAM, platformAccountId 39953132717634020 (@indianmarketuncovered) — posted as a Reel. Its own `text` = Instagram caption
  (≤2,200 chars): hook line, 3–4 short lines of what the reel explains, comment question, "Sources: <names, no long URLs>",
  the disclaimer, then 10–15 hashtags.
- YOUTUBE, as below.
VERIFY before approval AND right before publishing (vidiq_social_post_draft_get): the YouTube destination's scheduledFor must still be 18:00 IST — on 16 Dec it was silently dropped twice and YouTube went live early. If it is null, set it again with draft_update and re-check.
Give both destinations publishAt = today 18:00 Asia/Kolkata (e.g. 2026-12-08T18:00:00+05:30) when it is still before 6 PM.
YouTube destination: destination YOUTUBE, platformAccountId UCLCYd20R7rNRq4DuvGIA3Sg, title (≤100 chars, keyword first, ends
"| Money, Policy & World"), description = 2-line summary + bullets + comment question + **Sources (URLs)** + disclaimer below + 12–15 hashtags
incl. #MoneyPolicyWorld #IndianMarketUncovered #Shorts, tags (10–15), privacyStatus "public", categoryId 27, thumbnailImageId, media uploadId.
If it is still before 6:00 PM IST, schedule it for 18:00 Asia/Kolkata (publish time on the draft); otherwise publish immediately once approved.
Do not buy credits, captions or edits.

Disclaimer (always, verbatim):
> Disclaimer: This content is for general educational and informational purposes only. It does not constitute investment advice, research
> recommendations or an offer to buy or sell securities. The creator does not claim SEBI registration. Viewers should conduct independent
> research and consult appropriately registered professionals before making financial decisions.

## 7. Approval → publish → verify → log
- Send the user (PushNotification + SendUserMessage) the topic, title, 1-line summary, the thumbnail and video file, and ask for "ok".
- Only after the user's "ok" in chat: `vidiq_social_post_publish(postId, revision)`. Then `vidiq_social_post_status` until every destination (YouTube AND Instagram) is completed
  or scheduled. Never claim it is live without the status result. Report both links.
- Append to `topics.md` (date | topic | link) and push.
- If something fails, tell the user exactly what failed; never fake success.
