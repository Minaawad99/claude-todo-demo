"""Build the «ابنيها بنفسك» Gumroad package: python3 gumroad/ibniha-binafsak/build.py [out_dir]
Copies the kit and tools from the repo (so kit updates reach the next build), adds the package's own files from pkg/,
swaps the channel brand for a placeholder, leaves out the reference videos and every recorded (Pixabay) sound,
and writes <out_dir>/ibniha-binafsak.zip. Nothing is written inside the repo except under out_dir."""
import os, re, shutil, sys, zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
REPO = os.path.abspath(os.path.join(HERE, "../.."))
V = os.path.join(REPO, "videos")
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, "dist"))
ROOT = os.path.join(OUT, "ibniha-binafsak")
BRAND = "اسم قناتك"

COPY = {  # package path: repo path
    "videos/_templates/law/kit.js": "videos/_templates/law/kit.js",
    "videos/_templates/law/poses.html": "videos/_templates/law/poses.html",
    "videos/_templates/people/person.js": "videos/_templates/people/person.js",
    "videos/_templates/people/README.md": "videos/_templates/people/README.md",
    "videos/audio/sfx.py": "videos/audio/sfx.py",
    "videos/audio/tighten.py": "videos/audio/tighten.py",
    "videos/tools/tts.py": "videos/tools/tts.py",
    "videos/tools/cover.js": "videos/tools/cover.js",
    "videos/tools/fsheet.js": "videos/tools/fsheet.js",
    "videos/tools/motion.js": "videos/tools/motion.js",
    "videos/align_asr.py": "videos/align_asr.py",
    "videos/map_timing.py": "videos/map_timing.py",
    "videos/render.js": "videos/render.js",
    "videos/qa.py": "videos/qa.py",
    "videos/_starter/script.txt": "videos/solar-building/script.txt",
    "videos/_starter/style.txt": "videos/solar-building/style.txt",
    "videos/_starter/timing.js": "videos/solar-building/timing.js",
    "videos/_starter/raw-timing.json": "videos/solar-building/raw-timing.json",
    "videos/_starter/voice.wav": "videos/solar-building/voice.wav",
    "videos/_starter/cues.js": "videos/solar-building/cues.js",
    "videos/_starter/law/template.html": "videos/solar-building/law/template.html",
    "videos/_starter/law/build.py": "videos/solar-building/law/build.py",
    "videos/_starter/law/scene.js": "videos/solar-building/law/scene.js",
    "videos/_starter/cover.html": "brand/eh-elhekaya/cover-solar-building-tiktok.html",
}


def sub(text, pairs, path):
    for a, b in pairs:
        if a not in text:
            raise SystemExit(f"build: '{a[:60]}' not found in {path} (the repo file changed; update build.py)")
        text = text.replace(a, b)
    return text


EDITS = {
    "videos/_starter/law/template.html": [
        ('<div class="brand">إيه الحكاية؟</div>', f'<div class="brand">{BRAND}</div>'),
        ("— إيه الحكاية؟</title>", f"— {BRAND}</title>"),
        ("(videos/_reference/law)", "(videos/STYLE.md)"),
    ],
    "videos/_starter/cover.html": [
        ("../../videos/solar-building/timing.js", "timing.js"),
        ("../../videos/_templates/law/kit.js", "../_templates/law/kit.js"),
        ("../../videos/solar-building/law/scene.js", "law/scene.js"),
        ("color:#d9d4c8\">إيه الحكاية؟</p>", f"color:#d9d4c8\">{BRAND}</p>"),
    ],
    # recorded clips are not shipped: rec() skips a clip whose file isn't in the episode's sfx/ folder
    "videos/_starter/cues.js": [
        ("const rec = (t, file, gain, from, dur, duck) => c.push(",
         "const rec = (t, file, gain, from, dur, duck) => !require('fs').existsSync(__dirname + '/sfx/px-' + file + '.mp3') ? 0 : c.push("),
        ("// Recorded sounds (sfx/px-*.mp3) are Pixabay sound effects (Pixabay Content License) the channel sent earlier: a ding,\n"
         "// rushing water, a wind gust (the sketch kit) and a cough.",
         "// Recorded sounds: put your own clips in sfx/px-<name>.mp3 (a ding, rushing water, a wind gust, a cough);\n"
         "// rec() skips any clip that isn't there, so this runs on synthesized effects alone."),
    ],
    # the buyer's own Gemini key, from the environment
    "videos/tools/tts.py": [
        ('headers={"Content-Type": "application/json"})',
         'headers=dict({"Content-Type": "application/json"}, **({"x-goog-api-key": os.environ["GEMINI_API_KEY"]} if os.environ.get("GEMINI_API_KEY") else {})))'),
        ("The API key is added by the environment's network secret (header x-goog-api-key), never read or stored here.",
         "The API key comes from the GEMINI_API_KEY environment variable (sent as x-goog-api-key), never stored here."),
    ],
    "videos/_templates/law/poses.html": [
        ("|| \"secret-basement\"", "|| \"_starter\""),
    ],
}

if os.path.exists(ROOT):
    shutil.rmtree(ROOT)
for dst, src in COPY.items():
    s, d = os.path.join(REPO, src), os.path.join(ROOT, dst)
    os.makedirs(os.path.dirname(d), exist_ok=True)
    if dst in EDITS:
        open(d, "w", encoding="utf-8").write(sub(open(s, encoding="utf-8").read(), EDITS[dst], src))
    else:
        shutil.copy2(s, d)
# soft clean-up of comments that point at this channel's own repo (no error if a line is gone)
SOFT = [("(videos/_reference/law)", "(videos/STYLE.md)"), ("(videos/secret-basement/law/scene.js)", "(an earlier episode)"),
        ("?ep=secret-basement", "?ep=_starter"), ("«إيه الحكاية؟»", "«ابنيها بنفسك»")]
for dp, _, fs in os.walk(ROOT):
    for f in fs:
        if f.endswith((".md", ".js", ".py", ".html")):
            p = os.path.join(dp, f); t = open(p, encoding="utf-8").read(); u = t
            for a, b in SOFT: u = u.replace(a, b)
            if u != t: open(p, "w", encoding="utf-8").write(u)
shutil.copytree(os.path.join(HERE, "pkg"), ROOT, dirs_exist_ok=True)
os.makedirs(os.path.join(ROOT, "videos/_starter/sfx"), exist_ok=True)
open(os.path.join(ROOT, "videos/_starter/sfx/README.md"), "w", encoding="utf-8").write(
    "حط هنا أي صوت حقيقي محتاجه باسم px-<name>.mp3 (مثلاً px-ding.mp3). الحزمة مفيهاش أصوات مسجّلة.\n")
open(os.path.join(ROOT, ".gitignore"), "w").write("node_modules/\nvideos/_models/\n*.mp4\n*-mix.wav\n")

# nothing private or third-party may leave in the zip
bad = re.compile(r"claude-media|Minaawad|_reference/|px-music|tik\.tokawadd")
for dp, _, fs in os.walk(ROOT):
    for f in fs:
        p = os.path.join(dp, f)
        if f.endswith(".mp3"):
            raise SystemExit("build: a recorded clip got in: " + p)
        if f.endswith((".md", ".js", ".py", ".html", ".txt", ".json")):
            m = bad.search(open(p, encoding="utf-8").read())
            if m and not p.endswith("build.py"):
                print("warning:", os.path.relpath(p, ROOT), "mentions", m.group(0))

zp = os.path.join(OUT, "ibniha-binafsak.zip")
with zipfile.ZipFile(zp, "w", zipfile.ZIP_DEFLATED) as z:
    for dp, _, fs in os.walk(ROOT):
        for f in sorted(fs):
            p = os.path.join(dp, f)
            z.write(p, os.path.relpath(p, OUT))
n = sum(len(fs) for _, _, fs in os.walk(ROOT))
print(f"built {zp}: {n} files, {os.path.getsize(zp) / 1e6:.1f} MB")
