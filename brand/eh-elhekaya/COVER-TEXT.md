# Cover text: the fixed layout for every reel cover (every skill)

The user's choice after the braces cover (from their migraine cover): every reel cover, in every skill (sketch,
animation, law, story-2d and any skill made later), writes its text this way. The picture under it still follows the
skill (the episode's own drawing, or the user's Gemini picture). Reference: `cover-braces-gemini-tiktok.html` →
`tiktok-cover-braces-gemini-1080x1920.png`. Copy its `<style>` and the text blocks; change only the words.

Page 540×960 (shot at 2x to 1080×1920 with `videos/tools/cover.js`). Font: **Cairo** (Google Fonts, weights 700;800;900)
for every word on the cover. Yellow `#f7c531`, white `#fff`, box text `#1a1a1a`.

| part | where (top, px) | look | example |
|---|---|---|---|
| pill «إيه الحكاية؟» | 140, centred | dark rounded pill `#1d1e23ee`, 1.5 px border `#6a6a70`, radius 30, Cairo 800 17 px white | إيه الحكاية؟ |
| hook headline | 190 | Cairo 900 46–48 px white, **the key word in yellow**, one line | شلت **التقويم**؟ |
| sub-line | 256 | Cairo 900 26–28 px, all yellow, a tease ending «… وهقولك ليه» or the like | سنانك هترجع… وهقولك ليه |
| bottom headline | 676 | Cairo 900 44–48 px white, one yellow word | مين **بيشدّها** لورا؟ |
| white box | 752, `left/right: 38px` | white, radius 14, Cairo 900 24–26 px dark text, soft shadow: the key fact or number | السنة بتمشي 1 ملّي في الشهر |

- Every text line has a strong dark shadow (`0 3px 12px rgba(0,0,0,.85), 0 1px 3px rgba(0,0,0,.9)`), and the picture
  gets dark fades at the top (0–300) and the bottom (660–960) so the words read.
- Short lines: the headline and the bottom line each fit on one line; if not, cut words, don't shrink below 40 px.
- Everything that matters stays inside y 120–840 (Instagram's 3:4 grid crop) and clear of TikTok's right-hand buttons.
- Digits in the box read fine in Cairo («1 ملّي»); keep a number and its unit in one phrase.
- Look at the shot at full size: the pill must not touch the headline, and no word may sit on a face or a hand.
