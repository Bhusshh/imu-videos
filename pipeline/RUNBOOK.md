# IMU — "Money, Policy & World" daily Short (runbook for the scheduled run)

Channel: IndianMarketUncovered (YouTube channel id UCLCYd20R7rNRq4DuvGIA3Sg, via vidIQ). One vertical Short per day, ~75–90 s, natural Hinglish,
for Indian viewers. Goes public at **6:00 PM IST** on YouTube (Short) and Instagram (Reel, @indianmarketuncovered).

## 0. Setup (fresh workspace)
```
git clone https://github.com/Bhusshh/imu-videos.git /home/claude/imu-videos   # (attach repo with add_repo, access push, first)
cd /home/claude/imu-videos && bash pipeline/setup.sh
```

## 1. Pick today's topic (research with WebSearch, "extended" mode allowed)
- FIRST read `next_topics.md`: if it has an item, that is today's topic (the user asked for it); remove it from the file when you commit.
- India-relevant money/policy/world news from the last ~48 h that changes something for ordinary Indians:
  RBI/SEBI/GST/tax/budget moves, inflation & fuel prices, rupee/dollar, gold price moves, government schemes, US Fed / global events and
  what they mean for India, trade deals, bank/FD/loan rule changes, UPI/digital payment rules, etc.
- Read `topics.md`; do NOT repeat a covered topic (a new development on it is fine — say what is new).
- Every number must come from a source you opened today (official source first: RBI, PIB, SEBI, MoSPI, ministry; then reputable media).
  Never invent or estimate data. If something can't be verified, leave it out.
- No buy/sell/hold advice, no price targets, no "guaranteed". Educational explanation only. Illustrative calculations are labelled ILLUSTRATIVE.

## 2. Write the spec
Copy `pipeline/specs/mpw_2026-12-06_rbi_hike.py` → `pipeline/specs/mpw_YYYY-MM-DD_<slug>.py` and rewrite it. Keep the same structure:
- 9–11 beats. Each beat: `tts` (Devanagari Hinglish for the voice — English finance words in Latin script, numbers written as words,
  commas for pauses), `roman` (short roman-Hinglish caption), `scene`.
- Total narration ≈ 1,100–1,300 characters (`python3 pipeline/spec_tts.py SPEC | wc -c`).
- Flow: hook with the headline number → what happened → why → simple explainer → quick quiz (A/B/C, "Quick question!") →
  "aap par asar" (illustrative example) → who gains/loses → big picture → takeaway question for comments → end card
  ("Paisa, policy aur duniya, aasaan bhasha mein. Follow karo, Indian Market Uncovered।").
- Scenes available (see mpw.js / news.js for params; copy the patterns from the example spec): `mhook` (number counter from→to),
  `mstep` (step/bar chart over time), `mgauge` (value vs band), `mflow` (3-node flow), `mquiz`, `memi` (before/after cards),
  `msplit` (two columns), `mtiles` (stat tiles), `mask` (takeaway), plus news.js `nbars`, `nlist`, `nquote`, `nprice`, end card `END`.
  Scene anchor words (`at`, `subAt`, `revealAt`) must be roman words that appear in that beat's tts transliteration as used in the example.
- `cover` dict = thumbnail (kicker, 2–3 big lines, sticker, badge). Not misleading.
- Check stills first: `python3 pipeline/build.py SPEC WORK stills` then Read `WORK/sheet.jpg` and fix overlaps/cut-off text.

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
