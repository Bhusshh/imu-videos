# Topic queue — requested by the user. The daily run uses the FIRST item below (instead of picking its own),
# then deletes that item from this file in the same commit. If empty, pick a topic as usual.

- **NSE/BSE CLOSING AUCTION SESSION (CAS) — new market closing rules from 7 Dec 2026 (user request, 8 Dec).**
  (NOT the "Consolidated Account Statement" — the user means the Closing Auction Session: trading/orders after 3:30 PM.)
  Facts found 8 Dec (verify each again from SEBI circular 15 Oct 2026 + NSE circular + 3–4 broker/news explainers):
  - CAS first started 3 Aug 2026 (SEBI circular 16 Jan 2026) for F&O-eligible stocks: 20-min auction 3:15–3:35 PM, replacing the old
    VWAP-based closing price.
  - Revised from Mon 7 Dec 2026 (SEBI circular 15 Oct 2026): continuous trading for ALL stocks till 3:30 PM; 10-min auction 3:30–3:40 PM
    for F&O stocks; order entry closes at a RANDOM moment between 3:38–3:40 PM (so nobody can game the last second); within the window
    a 1-min transition, market+limit orders ~3:31–3:36, then limit-only — verify exact steps; 3:40–3:45 matching & confirmation;
    post-closing session ~3:50–4:00 PM at the closing price (verify); F&O trades till 3:45 PM; expiring index contracts stop 3:30 PM;
    expiry settlement now on 3:00–3:30 PM VWAP, not the auction price (verify).
  - Today 8 Dec = first expiry under the revised rules (BusinessToday).
  Sources: Zerodha support "closing-auction-session", Groww blog, Axis Direct, BusinessToday 8 Dec 2026, TradeSmart, tick2trade,
  Rupeezy, NSE/SEBI circulars (open the official ones).
  USER NOTE: "search well, story articulate well". Zero jargon (explain auction = "boli lagana, jaise mandi mein ek daam tay hota hai";
  closing price = "din ka final daam"; VWAP = "average daam" etc.). Build ONE clear story, e.g. "Pehle 3:29 pe koi bada order daal ke
  closing price hila deta tha → ab 10 min ki boli, random time pe band" (label example). Then 5–6 crisp points: new timetable in a
  big clock/timeline visual, who it affects (F&O stocks; normal delivery investors), what changes for you (how to place an order in
  CAS — check your app), why SEBI did it (fair closing price, manipulation harder, global practice), myths vs truth, what to do.
  No trading advice/strategies.
