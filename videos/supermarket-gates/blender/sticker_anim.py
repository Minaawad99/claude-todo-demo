"""Shot 2 — the sticker comes apart (script lines 10–15).

A real acousto-magnetic label: a hard white plastic case about 45 × 10.5 × 1.7 mm with a printed paper label on top.
Inside the case's hollow: one thin magnetostrictive strip (≈38 × 6 mm, thinner than paper) lying loose, and under it
a dark bias-magnet strip. It sits on the back of a dark (unbranded) razor-cartridge box, so the white case reads on our paper.
Units: 1 Blender unit = 1 cm.

Beats (30 fps): 1–40 sticker on the box · 41–70 it lifts off and turns to us · 71–100 the paper label peels back
                101–130 the case lid opens (empty inside, no chip, no battery) · 131–160 the metal strip rises
                161–185 the magnet rises · 186–215 a ruler slides in: 38 mm · 216–235 hold
Render:  python sticker_anim.py <out_dir> [--preview] [--frames a-b] [--still N]"""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[1:]
OUT = argv[0]; PREVIEW = "--preview" in argv
FR = next((argv[i + 1] for i, a in enumerate(argv) if a == "--frames"), None)
STILL = next((int(argv[i + 1]) for i, a in enumerate(argv) if a == "--still"), None)
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, 235
sc.unit_settings.scale_length = .01

def lin(h): return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))
def mat(name, color, rough=.4, metal=0., coat=0., trans=0.):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat
    b.inputs["Transmission Weight"].default_value = trans; return m
M = dict(
    box=mat("box", lin("1f2a3a"), .5),            # dark navy card
    boxEdge=mat("boxEdge", lin("17202c"), .55),
    stripe=mat("stripe", lin("c9772f"), .45),      # one warm stripe, no brand
    window=mat("window", (.9, .92, .95), .05, trans=.9),
    cart=mat("cart", lin("3a3f47"), .35, .6),
    blade=mat("blade", (.8, .8, .82), .2, 1.),
    case=mat("case", lin("f1f0ea"), .35, coat=.3),
    caseIn=mat("caseIn", lin("dddbd2"), .5),
    paper=mat("paper", lin("faf8f2"), .6),
    ink=mat("ink", lin("1b1b1b"), .6),
    strip=mat("strip", (.62, .64, .68), .22, 1.),   # amorphous metal: bright, slightly rough steel
    magnet=mat("magnet", lin("3b3d42"), .4, .7),
    ruler=mat("ruler", (.78, .79, .8), .3, 1.),
    rulerInk=mat("rulerInk", lin("141414"), .6),
)
def link(o): sc.collection.objects.link(o); return o
def box(name, size, loc, material, bev=.01, parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth()
    if parent: set_parent(o, parent)
    return o
def empty(name, loc=(0, 0, 0)):
    e = link(bpy.data.objects.new(name, None)); e.location = loc; return e
def set_parent(c, p):
    """Parent keeping the child's location as LOCAL coordinates in the parent (everything here is built that way)."""
    c.parent = p; c.matrix_parent_inverse.identity()
def key(o, prop, keys):
    for f, v in keys: setattr(o, prop, v); o.keyframe_insert(prop, frame=f)

# ---------------- the razor box (back face up), 12 × 7 × 2.2 cm ----------------
BX, BYd, BZ = 12., 7., 2.2
box("razor_box", (BX, BYd, BZ), (0, 0, BZ / 2), M["box"], .06)
box("stripe", (BX + .01, 1.1, BZ + .01), (0, -2.2, BZ / 2), M["stripe"], .06)
for k in range(5):                               # printed text lines on the back (no words, just blocks)
    box(f"txt{k}", (3.2 - .5 * (k % 2), .12, .01), (-3.6, 2.4 - k * .45, BZ + .003), M["boxEdge"], 0)
for k in range(10):                              # barcode on the box back
    box(f"bc{k}", (.05 + .06 * (k % 3), 1.0, .01), (3.3 + k * .17, 2.2, BZ + .003), M["ink"], 0)

# ---------------- the AM label: case + paper + strip + magnet, 4.5 × 1.05 × 0.17 cm ----------------
L, Wd, Hc = 4.5, 1.05, .17
TAG = empty("tag", (-.6, .3, BZ))                # whole sticker, sitting on the box
base = box("case_base", (L, Wd, .06), (0, 0, .03), M["case"], .015, TAG)
for sx in (-1, 1):                               # case walls round the hollow
    box(f"wall_x{sx}", (.22, Wd, .09), (sx * (L / 2 - .11), 0, .105), M["case"], .01, TAG)
    box(f"wall_y{sx}", (L, .12, .09), (0, sx * (Wd / 2 - .06), .105), M["case"], .01, TAG)
box("hollow_floor", (L - .44, Wd - .24, .004), (0, 0, .062), M["caseIn"], 0, TAG)
LID = empty("lid_hinge", (0, Wd / 2, .15)); set_parent(LID, TAG)
box("case_lid", (L, Wd, .02), (0, -Wd / 2, .01), M["case"], .008, LID)
PEEL = empty("paper_hinge", (0, Wd / 2, .172)); set_parent(PEEL, TAG)
paper = box("paper_label", (L - .04, Wd - .04, .006), (0, -Wd / 2, .002), M["paper"], .002, PEEL)
for k in range(14):                              # printed barcode on the paper (the real ones carry one)
    box(f"pb{k}", (.03 + .03 * (k % 3), .5, .002), (-1.0 + k * .09, -Wd / 2 - .05, .006), M["ink"], 0, PEEL)
box("pline", (1.4, .06, .002), (1.2, -Wd / 2 + .2, .006), M["ink"], 0, PEEL)
# the resonator strip lies loose in the hollow, the bias magnet sits under the hollow floor
strip = box("strip", (3.8, .6, .006), (0, 0, .085), M["strip"], .002, TAG)
mag = box("magnet", (3.6, .6, .012), (0, 0, .045), M["magnet"], .002, TAG)

# ruler (steel, mm marks) that slides in under the strip at the end
RUL = empty("ruler", (0, 0, 0))
box("ruler_body", (6.2, 1.0, .05), (1.1, 0, 0), M["ruler"], .01, RUL)
for mm in range(0, 51):
    h = .42 if mm % 10 == 0 else (.3 if mm % 5 == 0 else .2)
    box(f"mm{mm}", (.012, h, .002), (-1.9 + mm * .1, .5 - h / 2, .026), M["rulerInk"], 0, RUL)
for cm in range(0, 6):
    bpy.ops.object.text_add(location=(-1.9 + cm, -.05, .026)); t = bpy.context.object
    t.data.body = str(cm); t.data.size = .26; t.data.align_x = "CENTER"; t.data.materials.append(M["rulerInk"])
    t.data.extrude = .001; set_parent(t, RUL)
# end marks for 38 mm
for x in (-1.9, -1.9 + 3.8):
    box(f"mark{x}", (.02, .9, .003), (x, 0, .03), M["stripe"], 0, RUL)

# ---------------- animation ----------------
UP = Vector((-.2, -.6, BZ + 1.2))                # where the sticker hovers, facing the camera
key(TAG, "location", [(41, Vector((-.6, .3, BZ))), (70, UP)])
key(TAG, "rotation_euler", [(41, Vector((0, 0, 0))), (70, Vector((math.radians(22), 0, math.radians(-8))))])
key(PEEL, "rotation_euler", [(71, Vector((0, 0, 0))), (100, Vector((math.radians(-178), 0, 0)))])
key(LID, "rotation_euler", [(101, Vector((0, 0, 0))), (130, Vector((math.radians(-165), 0, 0)))])
key(strip, "location", [(131, Vector((0, 0, .085))), (160, Vector((.25, .35, 1.3)))])
key(mag, "location", [(161, Vector((0, 0, .045))), (185, Vector((.25, -1.0, .5)))])
bpy.context.view_layer.update()
# the ruler lives in the tag's frame, just under the raised strip, so 0 and 38 line up with its ends
set_parent(RUL, TAG); RUL.matrix_parent_inverse.identity()
key(RUL, "location", [(186, Vector((8, -.2, 1.02))), (214, Vector((.25, -.2, 1.02)))])

# ---------------- camera ----------------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); cam.data.lens = 60; sc.camera = cam
cam.data.clip_start = .05
tgt = empty("tgt", (0, 0, BZ)); tc = cam.constraints.new("TRACK_TO"); tc.target = tgt
tc.track_axis, tc.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
key(cam, "location", [(1, Vector((-12, -30, 30))), (40, Vector((-9, -24, 22))), (70, Vector((-5.5, -16, 13.5))),
                      (130, Vector((-5, -15, 12.5))), (215, Vector((-4.2, -15.5, 12))), (235, Vector((-4, -15.2, 11.8)))])
key(tgt, "location", [(1, Vector((0, 0, BZ))), (40, Vector((-.4, .2, BZ))), (70, UP + Vector((0, 0, .1))),
                      (140, UP + Vector((.15, 0, .55))), (215, UP + Vector((.3, -.3, .7)))])

# ---------------- light, render ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 10 if PREVIEW else 32; sc.cycles.use_denoising = True
sc.render.use_persistent_data = True; sc.cycles.max_bounces = 6
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
sc.render.resolution_x, sc.render.resolution_y = (540, 960) if PREVIEW else (1080, 1920)
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (.32, .31, .29, 1)   # soft grey: gives the steel strip something to reflect
def light(name, loc, energy, size, color=(1, 1, 1), aim=(0, 0, 3)):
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
for f in range(1, 236):
    sc.frame_set(f)
    anchors[f] = dict(
        tag=px(base.matrix_world @ Vector((L / 2 - .3, 0, .12))),
        paper=px(paper.matrix_world @ Vector((L / 2 - .4, 0, .004))),
        case=px(base.matrix_world @ Vector((-L / 2 + .5, Wd / 2, .1))),
        strip=px(strip.matrix_world @ Vector((1.6, 0, 0))),
        magnet=px(mag.matrix_world @ Vector((1.5, 0, 0))),
        ruler=px(RUL.matrix_world @ Vector((0, -.45, .03))),
    )
json.dump(anchors, open(os.path.join(OUT, "anchors.json"), "w"))
frames = [STILL] if STILL else (range(*[int(x) + i for i, x in enumerate(FR.split("-"))]) if FR else range(1, 236))
for f in frames:
    fp = os.path.join(OUT, "frames", f"{f:04d}.png")
    if os.path.exists(fp) and STILL is None: continue          # resume: keep frames already rendered
    sc.frame_set(f); sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
print("rendered", len(list(frames)))
