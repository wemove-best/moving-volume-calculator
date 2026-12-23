# Moving Volume Calculator (open-source)

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Last commit](https://img.shields.io/github/last-commit/wemove-best/moving-volume-calculator)](https://github.com/wemove-best/moving-volume-calculator/commits/main/)

Free, dependency-free JavaScript calculator for **international moving volume, pallets and indicative "from" cost** — the same calculation logic and household presets used on [wemove.best](https://wemove.best/) (EN + RU). One script tag, no build step, MIT license.

**Live demo (GitHub Pages):** https://wemove-best.github.io/moving-volume-calculator/

## How it works

- **Two modes (XOR):** whole home (presets: studio/room 2 m³, 1-bedroom 4 m³, 2-bedroom 6 m³, 3-bedroom 8 m³, country house 12 m³) **or** a set of items (13 common items — standard box 0.1 m³, book box 0.04 m³, bicycle, furniture etc. — plus manual m³ input).
- **Pallets:** 1 pallet = up to **2 m³ / 300 kg**. In item mode pallets = `ceil(m³ / 2)` (min 1); in home-preset mode the pallet count comes from WeMove's fixed-volume grid.
- **Price:** indicative **"from"** rates from Russia for 37 destination countries (exact match for home presets; rounded up to the next volume row for item sets; larger house volumes → "on request"). Always fixed in the contract before dispatch — never changes in transit.
- **37 countries** with reference transit times (4–6 weeks EU, 5–7 weeks UK, 6–8 weeks Cyprus, air/sea ranges for USA/Israel, etc.).

## Embed on your website (2 minutes)

Drop this snippet where you want the calculator to appear:

```html
<div id="wm-calc"></div>
<script src="https://cdn.jsdelivr.net/gh/wemove-best/moving-volume-calculator@main/calculator.js"></script>
<script>
  WeMoveCalculator.mount('#wm-calc', {
    lang: 'en',       // 'en' or 'ru'
    country: 'de',    // optional default country code (de, cy, es, uk, us, ge, ...)
    showCredit: true  // default true — small "Powered by WeMove" line
  });
</script>
```

### Options

| Option | Type | Default | Description |
|---|---|---|---|
| `lang` | `'en'` \| `'ru'` | `'en'` | Interface language and country names |
| `country` | string | site default | Preselected destination code (e.g. `'de'`, `'cy'`, `'uk'`) |
| `title` | string | built-in | Custom calculator heading |
| `hideCountry` | boolean | `false` | Hide country dropdown (combine with `country`) |
| `ctaUrl` | string | wemove.best (EN/RU) | Custom destination for the "Get an exact quote" button (`m3`, `pallets`, `to` params are appended automatically with UTM) |
| `showCredit` | boolean | `true` | Show small attribution link to WeMove |

You can also self-host `calculator.js` or load it directly from GitHub Pages:
`https://wemove-best.github.io/moving-volume-calculator`/calculator.js` (copy `calculator.js` from the repo root).

### Why use it on a relocation / expat blog?

Readers searching "how much does it cost to move to Germany/Cyprus/Spain" want a volume number first — movers quote in m³ and pallets, not rooms. Giving them an interactive m³ calculator keeps readers on your page longer and answers the question honestly.

## About WeMove

Built and maintained by **WeMove** ([wemove.best](https://wemove.best/)) — international moving and personal belongings shipping. 5+ years in moving, 500+ international relocations, official contract, door-to-door delivery and customs clearance.

More tools & guides:
- [International Moving Guide](https://github.com/wemove-best/international-moving-guide) (country customs guides, EN + RU)
- [Relocation Checklist](https://github.com/wemove-best/relocation-checklist)
- [WeMove guarantees and insurance](https://wemove.best/en/guarantees/)

License: MIT. Attribution ("Powered by WeMove" + link to https://wemove.best/) is included by default and appreciated.
