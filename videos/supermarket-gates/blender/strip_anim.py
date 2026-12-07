"""Shot 3 — the strip stretches and shrinks (script lines 14–15), then speeds up to 58,000 times a second.

Close-up of the open AM case lying on the dark razor box (the white case reads on navy, the steel strip on the white).
Lid off: the loose magnetostrictive strip (38 × 6 mm) in its hollow, the dark bias magnet under the floor.
Two orange marks on the hollow floor show the strip's rest length, so every stretch and shrink is easy to see.
The motion is exaggerated (real change is a few micrometres); the counter and "slow motion" tag come in compose_strip.js.
Units: 1 Blender unit = 1 cm.

Beats (30 fps): 1–45 push in on the open case · 46–150 slow motion: 3½ stretches, a period of 30 frames
                151–215 it speeds up until it blurs (motion blur) · 216–240 hold the blur
Render:  python strip_anim.py <out_dir> [--preview] [--frames a-b] [--still N]"""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[1:]
OUT = argv[0]; PREVIEW = "--preview" in argv
FR = next((argv[i + 1] for i, a in enumerate(argv) if a == "--frames"), None)
STILL = next((int(argv[i + 1]) for i, a in enumerate(argv) if a == "--still"), None)
NF = 240
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, NF
sc.unit_settings.scale_length = .01

def lin(h): return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))
def mat(name, color, rough=.4, metal=0., coat=0., emit=None, es=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat
    if emit: b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = es
    return m
M = dict(
    box=mat("box", lin("1f2a3a"), .5), boxEdge=mat("boxEdge", lin("17202c"), .55),
    case=mat("case", lin("f1f0ea"), .35, coat=.3), caseIn=mat("caseIn", lin("dddbd2"), .5),
    strip=mat("strip", (.62, .64, .68), .22, 1.), magnet=mat("magnet", lin("3b3d42"), .4, .7),
    mark=mat("mark", lin("d0602a"), .5, emit=lin("d0602a"), es=.3),
)
def link(o): sc.collection.objects.link(o); return o
def box(name, size, loc, material, bev=.01):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def empty(name, loc=(0, 0, 0)):
    e = link(bpy.data.objects.new(name, None)); e.location = loc; return e

# the razor box top, the open case on it (same parts and sizes as shot 2, lid off)
BZ = 2.2
box("razor_box", (12, 7, BZ), (0, 2.6, BZ / 2), M["box"], .06)   # its edge runs just past the case: paper on the right for the labels
for k in range(10):
    box(f"bc{k}", (.05 + .06 * (k % 3), 1.0, .01), (3.3 + k * .17, 4.4, BZ + .003), M["boxEdge"], 0)
L, Wd = 4.5, 1.05
Z = BZ
box("case_base", (L, Wd, .06), (0, 0, Z + .03), M["case"], .015)
for sx in (-1, 1):
    box(f"wall_x{sx}", (.22, Wd - .24, .09), (sx * (L / 2 - .11), 0, Z + .105), M["case"], .01)
    box(f"wall_y{sx}", (L, .12, .09), (0, sx * (Wd / 2 - .06), Z + .105), M["case"], .01)
box("hollow_floor", (L - .44, Wd - .24, .004), (0, 0, Z + .062), M["caseIn"], 0)
REST = 3.8
for sx in (-1, 1):                               # rest-length marks on the floor, just beside the strip ends
    box(f"rest{sx}", (.03, .8, .02), (sx * REST / 2, 0, Z + .072), M["mark"], 0)
strip = box("strip", (REST, .6, .006), (0, 0, Z + .072), M["strip"], .002)
mag = box("magnet", (3.6, .6, .012), (0, -.62, Z + .012), M["magnet"], .002)   # peeks out under the case, in shadow
mag.hide_render = True                           # it is under the floor; shot 2 already showed it

# ---------------- the stretch ----------------
A = .05                                          # exaggerated: ±5 % (the real change is micrometres)
def period(f):
    if f <= 150: return 30.
    u = min(1, (f - 150) / 65); return 30 * (1 - u) ** 2.2 + 1.9 * (1 - (1 - u) ** 2.2)
phase, ph = {}, 0.
for f in range(1, NF + 1):
    phase[f] = ph
    if f >= 46: ph += 2 * math.pi / period(f)
bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"   # no overshoot between frames (motion blur)
def amp(f): return 0 if f < 46 else A * min(1, (f - 46) / 10)
for f in range(1, NF + 1):
    strip.scale = (1 + amp(f) * math.sin(phase[f]), 1, 1); strip.keyframe_insert("scale", frame=f)
json.dump({f: [amp(f) * math.sin(phase[f]), period(f)] for f in range(1, NF + 1)},
          open(os.path.join(OUT, "stretch.json"), "w"))

# ---------------- camera ----------------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); cam.data.lens = 70; sc.camera = cam
cam.data.clip_start = .05
tgt = empty("tgt", (0, 0, Z)); tc = cam.constraints.new("TRACK_TO"); tc.target = tgt
tc.track_axis, tc.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
key = lambda o, p, ks: [(setattr(o, p, v), o.keyframe_insert(p, frame=f)) for f, v in ks]
# looking down from the -X side: the case's length runs up the tall frame
key(cam, "location", [(1, Vector((-9, -3, 20))), (45, Vector((-5.9, -2.1, 13.8))), (NF, Vector((-5.5, -1.95, 13.0)))])
key(tgt, "location", [(1, Vector((0, 0, Z))), (45, Vector((.15, -.75, Z + .05))), (NF, Vector((.15, -.75, Z + .05)))])   # case sits left: paper on the right

# ---------------- light, render ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 10 if PREVIEW else 32; sc.cycles.use_denoising = True
sc.render.use_persistent_data = True; sc.cycles.max_bounces = 6
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
sc.render.use_motion_blur = True; sc.render.motion_blur_shutter = .9     # the fast part turns into a blur
sc.render.resolution_x, sc.render.resolution_y = (540, 960) if PREVIEW else (1080, 1920)
if PREVIEW: sc.render.threads_mode = "FIXED"; sc.render.threads = 2   # leave the CPU to the full render
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (.32, .31, .29, 1)
def light(name, loc, energy, size, color=(1, 1, 1), aim=(0, 0, 2.2)):
    l = link(bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA"))); l.location = loc
    l.data.energy, l.data.color, l.data.size = energy, color, size
    l.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
light("key", (-14, -10, 26), 9000, 12, (1, .97, .92))
light("rim", (12, 14, 16), 5000, 8, (.85, .9, 1))
light("fill", (-4, -22, 8), 1500, 10)
bpy.ops.mesh.primitive_plane_add(size=200); bpy.context.object.is_shadow_catcher = True
sc.render.film_transparent = True
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"

def px(v):
    c = world_to_camera_view(sc, cam, v); return [round(c.x * 1080), round((1 - c.y) * 1920)]
anchors = {}
for f in range(1, NF + 1):
    sc.frame_set(f); s = strip.scale.x
    anchors[f] = dict(
        strip=px(Vector((REST / 2 * .55, 0, Z + .075))),
        left=px(Vector((-REST / 2 * s, 0, Z + .075))), right=px(Vector((REST / 2 * s, 0, Z + .075))),
        restL=px(Vector((-REST / 2, -.39, Z + .066))), restR=px(Vector((REST / 2, -.39, Z + .066))),
        case=px(Vector((-L / 2 + .2, -Wd / 2, Z + .1))),
    )
json.dump(anchors, open(os.path.join(OUT, "anchors.json"), "w"))
frames = [STILL] if STILL else (range(*[int(x) + i for i, x in enumerate(FR.split("-"))]) if FR else range(1, NF + 1))
for f in frames:
    fp = os.path.join(OUT, "frames", f"{f:04d}.png")
    if os.path.exists(fp) and STILL is None: continue
    sc.frame_set(f); sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
print("rendered", len(list(frames)))
