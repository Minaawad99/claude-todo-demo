"""Shot 5 — the checkout pad wipes the little magnet (script lines 24–25).

A section of a dark checkout counter on our paper: a flatbed-scanner window and, past it, the flush black
deactivation pad (ribbed top, steel trim, a status LED). The dark razor box slides over the scanner onto the pad.
On its top, the open AM case from shots 2–3 (lid off, drawn about twice real size so it reads): the steel strip
and, peeking out under it, the bias magnet, glowing orange while it is magnetized.
On the pad the decaying AC field (cyan rings rising out of the pad) shakes the magnet's glow and wipes it out;
the LED turns green. The box slides on, and the strip now rings at another, lower note: slow, faint grey rings.
Units: metres.

Beats (30 fps): 1–55 the box slides over the scanner onto the pad · 60–135 the field wipes the magnet
                136–150 LED green · 151–200 the box slides on · 200–270 faint low rings from the strip
Render:  python pad_anim.py <out_dir> [--preview] [--frames a-b] [--still N]"""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[1:]
OUT = argv[0]; PREVIEW = "--preview" in argv
FR = next((argv[i + 1] for i, a in enumerate(argv) if a == "--frames"), None)
STILL = next((int(argv[i + 1]) for i, a in enumerate(argv) if a == "--still"), None)
NF = 270
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.fps = 30; sc.frame_start, sc.frame_end = 1, NF
bpy.context.preferences.edit.keyframe_new_interpolation_type = "LINEAR"

def lin(h): return tuple(((int(h[i:i + 2], 16) / 255 + .055) / 1.055) ** 2.4 for i in (0, 2, 4))
def mat(name, color, rough=.4, metal=0., coat=0., emit=None):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal; b.inputs["Coat Weight"].default_value = coat
    if emit: b.inputs["Emission Color"].default_value = (*emit, 1); b.inputs["Emission Strength"].default_value = 0
    return m
ORANGE, CYAN, GREY = (1, .33, .04), (.05, .75, 1), (.55, .58, .62)
M = dict(
    counter=mat("counter", lin("2b2e33"), .6), edge=mat("edge", (.7, .71, .73), .25, 1.),
    glass=mat("glass", lin("101418"), .05, coat=1.), laser=mat("laser", (.5, 0, 0), .3, emit=(1, .02, .02)),
    pad=mat("pad", lin("15161a"), .5), rib=mat("rib", lin("2a2c31"), .4),
    led=mat("led", (.05, .05, .05), .2, emit=(1, .05, .02)),
    rbox=mat("rbox", lin("1f2a3a"), .5), stripe=mat("stripe", lin("c9772f"), .45),
    case=mat("case", lin("f1f0ea"), .35, coat=.3), caseIn=mat("caseIn", lin("dddbd2"), .5),
    strip=mat("strip", (.62, .64, .68), .22, 1.), magnet=mat("magnet", lin("3b3d42"), .4, .7, emit=ORANGE),
)
def glow(name, color, strength=2.2):
    """Emission that fades with an animatable mix factor (0 = invisible)."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial"); mix = nt.nodes.new("ShaderNodeMixShader")
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1); em.inputs["Strength"].default_value = strength
    nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0])
    mix.inputs[0].default_value = 0; return m, mix.inputs[0]
def link(o): sc.collection.objects.link(o); return o
def box(name, size, loc, material, bev=.002):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def empty(name, loc=(0, 0, 0)):
    e = link(bpy.data.objects.new(name, None)); e.location = loc; return e
def set_parent(c, p): c.parent = p; c.matrix_parent_inverse.identity()
def ring(name, material, r=1., minor=.002):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=minor, major_segments=96, minor_segments=8)
    o = bpy.context.object; o.name = name; o.data.materials.append(material); return o
def keyp(o, prop, keys):
    for f, v in keys: setattr(o, prop, v); o.keyframe_insert(prop, frame=f)
def keyi(inp, keys):
    for f, v in keys: inp.default_value = v; inp.keyframe_insert("default_value", frame=f)

# ---------------- the counter: top z = 0, scanner window at x = -.42, pad at x = 0 ----------------
CT = .045
box("counter", (1.3, .62, CT), (.05, 0, -CT / 2), M["counter"], .006)
box("nosing", (1.3, .016, CT + .004), (.05, -.31, -CT / 2), M["edge"], .004)      # steel front edge
box("glass", (.26, .17, .004), (-.34, 0, -.0012), M["glass"], .002)
box("glass_rim", (.28, .19, .002), (-.34, 0, -.0024), M["edge"], .001)
for k in (-1, 0, 1):                                                              # the scanner's red laser lines
    o = box(f"laser{k}", (.22, .0016, .0004), (-.34, k * .03, .0012), M["laser"], 0); o.rotation_euler.z = math.radians(k * 28)
lb = M["laser"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]; lb.default_value = .8
PS = .30                                                                          # pad 30 × 30 cm, flush in the counter
box("pad_trim", (PS + .02, PS + .02, .003), (0, 0, -.0009), M["edge"], .002)
box("pad", (PS, PS, .004), (0, 0, -.0008), M["pad"], .004)
for k in range(13):                                                               # ribbed top
    box(f"rib{k}", (PS - .05, .006, .0012), (0, -PS / 2 + .03 + k * (PS - .06) / 12, .0012), M["rib"], .0005)
box("led_ring", (.016, .016, .002), (PS / 2 - .022, PS / 2 - .022, .0005), M["edge"], .001)
box("led", (.01, .01, .002), (PS / 2 - .022, PS / 2 - .022, .0012), M["led"], .002)
le = M["led"].node_tree.nodes["Principled BSDF"]
keyi(le.inputs["Emission Strength"], [(1, .9), (134, .9), (136, 0), (138, 1.1)])
keyi(le.inputs["Emission Color"], [(1, (1, .05, .02, 1)), (136, (1, .05, .02, 1)), (137, (.05, 1, .15, 1))])

# ---------------- the razor box with the open case on top (case ≈ 2× real size) ----------------
BW, BD, BH = .20, .11, .04
BOX = empty("rbox", (-.40, -.02, 0))
for o in (box("rb", (BW, BD, BH), (0, 0, BH / 2), M["rbox"], .004),
          box("rb_stripe", (BW + .0004, .016, BH * .6), (0, -BD / 2 + .012, BH / 2), M["stripe"], .001)):
    set_parent(o, BOX)
L, Wd, Z = .13, .032, BH
parts = [box("case_base", (L, Wd, .0012), (0, 0, Z + .0006), M["case"], .0004),
         box("hollow", (L - .01, Wd - .007, .0002), (0, 0, Z + .0013), M["caseIn"], 0)]
for sx in (-1, 1):
    parts += [box(f"wx{sx}", (.004, Wd - .005, .0022), (sx * (L / 2 - .002), 0, Z + .0017), M["case"], .0003),
              box(f"wy{sx}", (L, .0025, .0022), (0, sx * (Wd / 2 - .00125), Z + .0017), M["case"], .0003)]
mag = box("magnet", (.106, .016, .0008), (0, -.005, Z + .0017), M["magnet"], .0002)     # peeks out under the strip
strip = box("strip", (.11, .013, .0003), (0, .005, Z + .0024), M["strip"], .0001)
for o in parts + [mag, strip]: set_parent(o, BOX)
BOX.rotation_euler.z = math.radians(-4)

def ease(u): return u * u * (3 - 2 * u)
bk = []
for f in range(1, NF + 1, 2):
    if f <= 55: x = -.40 + .40 * ease(min(1, (f - 1) / 54))
    elif f <= 150: x = 0
    else: x = .40 * ease(min(1, (f - 150) / 50))
    bk.append((f, Vector((x, -.02, 0))))
keyp(BOX, "location", bk)

# ---------------- the field: decaying AC rings rising out of the pad, the magnet's glow shaken and wiped ----------------
for i, c in enumerate(range(62, 130, 6)):
    amp = 1 - i / 13
    m, fac = glow(f"f{c}", CYAN, 1.6 + 1.2 * amp); r = ring(f"f{c}", m, minor=.0018)
    keyp(r, "location", [(c, Vector((0, 0, .004))), (c + 20, Vector((0, 0, .09)))])
    keyp(r, "scale", [(c, Vector((.06, .06, .06))), (c + 20, Vector((.2 + .05 * amp, .2 + .05 * amp, .2 + .05 * amp)))])
    keyi(fac, [(c - 1, 0), (c, .9 * amp + .1), (c + 12, .6 * amp + .1), (c + 20, 0)])
ms = M["magnet"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
mk = [(1, 3), (60, 3)]
for k, f in enumerate(range(62, 134, 3)):                                        # flips with the field, smaller each time
    a = 3 * (1 - k / 24) ** 1.5; mk.append((f, a if k % 2 else a * .25))
mk += [(134, 0), (NF, 0)]
keyi(ms, mk)

# ---------------- after: the strip rings at a lower, quieter note (slow, faint grey rings) ----------------
for k, c in enumerate(range(204, 262, 18)):
    m, fac = glow(f"low{c}", GREY, 2.0); r = ring(f"low{c}", m, minor=.0018)
    keyp(r, "location", [(c, Vector((.40, -.02, BH + .004))), (c + 34, Vector((.40, -.02, BH + .004)))])
    keyp(r, "scale", [(c, Vector((.03, .03, .03))), (c + 34, Vector((.13, .13, .13)))])
    keyi(fac, [(c - 1, 0), (c, .85), (c + 34, 0)])

# ---------------- camera: 3/4 from the cashier's side, following the box a little ----------------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); cam.data.lens = 50; sc.camera = cam
cam.data.clip_start = .01
tgt = empty("tgt", (0, 0, 0)); tc = cam.constraints.new("TRACK_TO"); tc.target = tgt
tc.track_axis, tc.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
ck, tk = [], []
for f, v in bk:
    x = v.x; near = min(1, f / 50)                       # a short push-in, then it rides along with the box
    ck.append((f, Vector((x - .30 - .12 * (1 - near), -.62 - .18 * (1 - near), .62 + .2 * (1 - near)))))
    tk.append((f, Vector((x + .02, .06, .02))))
keyp(cam, "location", ck); keyp(tgt, "location", tk)

# ---------------- light, render ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 10 if PREVIEW else 32; sc.cycles.use_denoising = True
sc.render.use_persistent_data = True; sc.cycles.max_bounces = 4
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
sc.render.resolution_x, sc.render.resolution_y = (540, 960) if PREVIEW else (1080, 1920)
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (.06, .06, .07, 1)
def light(name, loc, energy, size, color=(1, 1, 1), aim=(0, 0, 0)):
    l = link(bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA"))); l.location = loc
    l.data.energy, l.data.color, l.data.size = energy, color, size
    l.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
light("key", (-1.2, -1.2, 2.0), 170, 1.6, (1, .97, .92))
light("rim", (1.2, 1.2, 1.4), 90, 1.2, (.85, .9, 1))
light("fill", (0, -1.6, .6), 35, 1.2)
bpy.ops.mesh.primitive_plane_add(size=20, location=(0, 0, -CT)); bpy.context.object.is_shadow_catcher = True
sc.render.film_transparent = True
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"

def px(v):
    c = world_to_camera_view(sc, cam, v); return [round(c.x * 1080), round((1 - c.y) * 1920)]
anchors = {}
for f in range(1, NF + 1):
    sc.frame_set(f)
    anchors[f] = dict(
        pad=px(Vector((PS / 2 - .05, -PS / 2 + .04, 0))), led=px(Vector((PS / 2 - .022, PS / 2 - .022, .002))),
        scan=px(Vector((-.34, -.05, 0))), field=px(Vector((.12, -.05, .06))),
        magnet=px(mag.matrix_world @ Vector((.03, -.005, 0))), strip=px(strip.matrix_world @ Vector((-.02, 0, 0))),
        box=px(BOX.matrix_world @ Vector((-BW / 2, -BD / 2, BH / 2))),
    )
json.dump(anchors, open(os.path.join(OUT, "anchors.json"), "w"))
frames = [STILL] if STILL else (range(*[int(x) + i for i, x in enumerate(FR.split("-"))]) if FR else range(1, NF + 1))
for f in frames:
    fp = os.path.join(OUT, "frames", f"{f:04d}.png")
    if os.path.exists(fp) and STILL is None: continue
    sc.frame_set(f); sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
print("rendered", len(list(frames)))
