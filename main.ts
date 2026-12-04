import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case
// make.fun bounty u-azazex-bitcoin-price-call-one-number-one-case-95e06b78
//
// The forecast below is a fixed, deterministic text chosen at build time
// from live market data pulled on 4 Dec 2026 ~10:17 WIB (CoinGecko):
//   BTC/USD $52,230, -11.99% in 24h, -14.75% in 7d, -31.46% in 30d
//   24h range $50,923 - $59,365; 7d range $52,189 - $59,963
//   (7d ago ~$59,872, so the market lost ~$7,600 in a week.)
//
// Call logic: after a -12% capitulation day the drop is oversold, buyers
// defended the $50,923 intraday low, and a relief bounce toward the broken
// $55,000 level is the most likely path over the ~35 hours to the target
// hour. $54,150 sits just below that broken resistance: high enough to be
// a real bounce (+3.7% from $52,230), low enough to respect the new
// resistance. The invalidation level is a break below $50,900, under the
// defended low, which would open a slide toward $50,000 instead.
//
// The program does no network access and reads nothing outside the repo:
// it writes the baked-in forecast text to /output/entry.txt.

const ENTRY =
  "BTC $54,150 at 21:00 WIB 5 Dec 2026. After a -12% crash to $52,230, " +
  "buyers defended the $50,923 low and the drop looks oversold; a relief " +
  "bounce toward broken $55,000 resistance stalls +3.7% higher at " +
  "$54,150. Break below $50,900 invalidates it.";

if (ENTRY.length < 1 || ENTRY.length > 280) {
  throw new Error(`entry must be 1-280 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`Wrote /output/entry.txt (${ENTRY.length} chars)`);
