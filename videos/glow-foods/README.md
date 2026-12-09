# «الأكل اللي بينوّر البشرة» — «اسكتش» episode

- Script `script.txt` (hook B chosen by the user; a stray syllable the TTS added after «في مطبخك» was cut out), English `en.txt`, voice `voice.wav` (Gemini TTS, Puck; line 0 re-recorded
  and spliced in), timing `timing.js`.
- Drawings: `sketch/draw.js` (traced from real photos, `refs/SOURCES.md`), review sheet `review-drawings.png`.
- The women are the user's own Gemini pictures and video (`gemini/`, prompts in `gemini/PROMPTS.md`).
- Shots `sketch/shots.js`, captions `sketch/episode.py`, sound `cues.js` (effects only, no music).

## Build

```bash
cd videos/glow-foods/sketch && python3 build.py && cd ..
node cues.js && python3 ../audio/sfx.py voice.wav cues.json $S/gf-mix.wav
TAIL=3 node ../render.js $PWD/sketch/index.html $S/gf-mix.wav $S/gf-raw.mp4
# the hook: the Gemini video laid into the hook card's art box (css 28,236 304×330 → 84,740 912×950 at 1080×1920),
# from 0.4 s into the clip, held on its last frame, fading out as line 1 starts (7.51 s)
ffmpeg -ss 0.4 -i gemini/hook.mp4 -an -vf "fps=60,scale=912:-2:flags=lanczos,crop=912:950:0:235,tpad=stop_mode=clone:stop_duration=2,trim=duration=7.9,drawbox=x=0:y=0:w=iw:h=ih:color=0x2a2016:t=4,format=yuva420p,fade=t=out:st=7.51:d=0.3:alpha=1" -c:v png -f mov $S/hook-ov.mov
ffmpeg -i $S/gf-raw.mp4 -i $S/hook-ov.mov -filter_complex "[0][1]overlay=84:740:eof_action=pass" -c:v libx264 -profile:v high -preset slow -crf 15 -pix_fmt yuv420p -r 60 -c:a aac -b:a 192k -ar 48000 -af "volume=1.6dB,alimiter=limit=0.6:level=false:attack=1:release=60" -movflags +faststart glow-foods.mp4
python3 ../qa.py glow-foods.mp4 --steady
```

## Titles

**TikTok**
بشرتك تنوّر في ٦ أسابيع من غير كريم؟ ✨ ٤ أكلات في مطبخك وده السبب العلمي #إيه_الحكاية #بشرة #العناية_بالبشرة #صحة #تغذية #جمال #نضارة_البشرة #تعلم_على_تيك_توك

**Instagram + Facebook**
بشرتك ممكن تنوّر في ٦ أسابيع… من غير ولا كريم ✨
دراسة في جامعة سانت أندروز لقت إن الأكل بيغيّر لون البشرة، والناس شافته أحلى من السُّمرة.
الجزر بيدّي اللون، والأفوكادو بيدخّله، والكيوي بيربط الكولاجين، والعدس بيبني خيوطه.
وإنتي، بتاكلي أنهي واحدة فيهم؟ 👇
#إيه_الحكاية #بشرة #العناية_بالبشرة #نضارة_البشرة #تغذية_صحية #جمال #صحة #كولاجين #بشرة_صحية #ريلز

**YouTube Shorts**
٤ أكلات بتنوّر البشرة في ٦ أسابيع (من غير كريم!) ✨ #shorts #إيه_الحكاية #بشرة
