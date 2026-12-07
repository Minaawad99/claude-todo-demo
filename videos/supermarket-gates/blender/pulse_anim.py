"""Shot 4 — pulse out, ring back (script lines 18–22), seen from high above the two gates.

The two black pedestals (same real shape as shot 1, built here assembled) stand 90 cm apart on a dark floor mat.
A dark tote bag is carried in between them (no person in 3D: people stay 2D, from the person kit); inside it, on
the razor box, the white AM sticker. Each cycle: the coils fire a short pulse (orange rings out, coils glow orange),
then go quiet; the strip keeps ringing (blue rings out of the sticker) and the coils pick the ring up (glow blue).
Three cycles, then the board is sure: the red light flashes.
Units: metres.

Beats (30 fps): 1–44 the bag comes in · cycles at 45, 115, 185 (each: pulse 0–10, ring 8–45, coils listen 28–50)
                255–300 alarm: red light flashing
Render:  python pulse_anim.py <out_dir> [--preview] [--frames a-b] [--still N]"""
import bpy, math, sys, json, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view

argv = sys.argv[1:]
OUT = argv[0]; PREVIEW = "--preview" in argv
FR = next((argv[i + 1] for i, a in enumerate(argv) if a == "--frames"), None)
STILL = next((int(argv[i + 1]) for i, a in enumerate(argv) if a == "--still"), None)
NF = 300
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
ORANGE, BLUE = (1, .33, .04), (.1, .5, 1)
M = dict(
    shell=mat("shell", lin("26282c"), .32, coat=.25), shellIn=mat("shellIn", lin("1c1d20"), .55),
    copper=mat("copper", (.80, .36, .17), .26, 1., emit=ORANGE),
    box=mat("box", lin("2a2c30"), .45), lens=mat("lens", (.6, 0, 0), .2, emit=(1, 0, 0)),
    floor=mat("floor", lin("34373d"), .7), floorLine=mat("floorLine", lin("c9772f"), .5),
    bag=mat("bag", lin("2b3240"), .8), bagIn=mat("bagIn", lin("1d222b"), .85),
    rbox=mat("rbox", lin("1f2a3a"), .5), stripe=mat("stripe", lin("c9772f"), .45),
    other=mat("other", lin("5a3a2a"), .6), other2=mat("other2", lin("3d4a3a"), .6),
    tag=mat("tag", lin("f1f0ea"), .35, coat=.3, emit=BLUE),
)
def glow(name, color):
    """Emission that fades with an animatable mix factor (0 = invisible)."""
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree; nt.nodes.clear()
    out = nt.nodes.new("ShaderNodeOutputMaterial"); mix = nt.nodes.new("ShaderNodeMixShader")
    tr = nt.nodes.new("ShaderNodeBsdfTransparent"); em = nt.nodes.new("ShaderNodeEmission")
    em.inputs["Color"].default_value = (*color, 1); em.inputs["Strength"].default_value = 2.2   # low enough that AgX keeps the colour
    nt.links.new(tr.outputs[0], mix.inputs[1]); nt.links.new(em.outputs[0], mix.inputs[2]); nt.links.new(mix.outputs[0], out.inputs[0])
    mix.inputs[0].default_value = 0; return m, mix.inputs[0]

def poly_rrect(w, h, r, cx=0., cy=0., n=6):
    pts = []
    for sx, sy, a0 in ((1, 1, 0), (-1, 1, 90), (-1, -1, 180), (1, -1, 270)):
        ox, oy = cx + sx * (w / 2 - r), cy + sy * (h / 2 - r)
        for k in range(n + 1):
            a = math.radians(a0 + 90 * k / n); pts.append((ox + r * math.cos(a), oy + r * math.sin(a)))
    return pts
def link(o): sc.collection.objects.link(o); return o
def plate(name, loops, half_t, bevel, material, y):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "2D"; cu.fill_mode = "BOTH"
    cu.extrude, cu.bevel_depth, cu.bevel_resolution = half_t, bevel, 3
    for lp in loops:
        sp = cu.splines.new("POLY"); sp.points.add(len(lp) - 1)
        for p, (x, z) in zip(sp.points, lp): p.co = (x, z, 0, 1)
        sp.use_cyclic_u = True
    o = link(bpy.data.objects.new(name, cu)); o.rotation_euler = (math.radians(90), 0, 0); o.location.y = y
    o.data.materials.append(material); return o
def tube(name, pts, r, material, cyclic=True):
    cu = bpy.data.curves.new(name, "CURVE"); cu.dimensions = "3D"; cu.bevel_depth, cu.bevel_resolution = r, 2
    sp = cu.splines.new("POLY"); sp.points.add(len(pts) - 1)
    for p, c in zip(sp.points, pts): p.co = (*c, 1)
    sp.use_cyclic_u = cyclic
    o = link(bpy.data.objects.new(name, cu)); o.data.materials.append(material); return o
def box(name, size, loc, material, bev=.003):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc); o = bpy.context.object; o.name = name
    o.scale = size; bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bev: m = o.modifiers.new("b", "BEVEL"); m.width, m.segments = bev, 3
    o.data.materials.append(material); bpy.ops.object.shade_smooth(); return o
def empty(name, loc=(0, 0, 0)):
    e = link(bpy.data.objects.new(name, None)); e.location = loc; return e
def set_parent(c, p): c.parent = p; c.matrix_parent_inverse.identity()
def ring(name, material, r=1., minor=.006):
    bpy.ops.mesh.primitive_torus_add(major_radius=r, minor_radius=minor, major_segments=96, minor_segments=8)
    o = bpy.context.object; o.name = name; o.data.materials.append(material); return o

# ---------------- two pedestals, 90 cm apart, panels along X (you walk along X between them) ----------------
W, H, T, BAR, XB1, XB2 = .40, 1.55, .022, .045, .74, .84
outer = poly_rrect(W, H, .035, 0, H / 2); iw = W - 2 * BAR
holes = [poly_rrect(iw, H - BAR - (XB2 + BAR / 2), .02, 0, (XB2 + BAR / 2 + H - BAR) / 2),
         poly_rrect(iw, XB2 - XB1 - BAR, .008, 0, (XB1 + XB2) / 2),
         poly_rrect(iw, XB1 - BAR / 2 - .20, .02, 0, (XB1 - BAR / 2 + .20) / 2)]
GAP = .45
PED = []
for side in (-1, 1):
    y = side * GAP
    plate(f"shell{side}", [outer] + holes, T, .004, M["shell"], y)
    box(f"foot{side}", (.30, .17, .19), (0, y, .095), M["box"], .008)
    led = box(f"led{side}", (.2, .05, .03), (0, y, H + .012), M["lens"], .006)   # red light bar on top of the frame
    coils = []
    cx_w = W - BAR
    for nm, (y0, y1) in (("u", (XB2, H - BAR / 2)), ("l", (.175, XB1))):
        pts = [(x, y + (-.028 * side), z) for x, z in poly_rrect(cx_w, y1 - y0, .03, 0, (y0 + y1) / 2, 8)]
        coils.append(tube(f"coil{side}{nm}", pts, .004, M["copper"]))   # one thick visible bundle on the inner face
    PED.append(dict(y=y, led=led))
for o in [o for o in sc.objects if o.type == "CURVE"]:
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")

box("mat", (3.0, 1.5, .01), (.2, 0, .005), M["floor"], .01)                  # dark floor mat: rings read on it
for side in (-1, 1): box(f"mline{side}", (3.0, .02, .002), (.2, side * .72, .011), M["floorLine"], 0)

# ---------------- the bag, carried in between them ----------------
BAG = empty("bag", (-1.6, 0, .62))
bw, bd, bh = .36, .17, .30
box("bag_bottom", (bw, bd, .01), (0, 0, -bh / 2), M["bag"], .004).parent = None
for o, (s, l) in zip(range(4), [((bw, .006, bh), (0, -bd / 2, 0)), ((bw, .006, bh), (0, bd / 2, 0)),
                                ((.006, bd, bh), (-bw / 2, 0, 0)), ((.006, bd, bh), (bw / 2, 0, 0))]):
    set_parent(box(f"bag_wall{o}", s, l, M["bag"], .003), BAG)
set_parent(sc.objects["bag_bottom"], BAG); sc.objects["bag_bottom"].location = (0, 0, -bh / 2)
set_parent(box("bag_lining", (bw - .02, bd - .02, .004), (0, 0, -bh / 2 + .01), M["bagIn"], 0), BAG)
for sy in (-1, 1):
    h = tube(f"handle{sy}", [(-.1, sy * bd / 2, bh / 2), (-.08, sy * bd / 2, bh / 2 + .14), (.08, sy * bd / 2, bh / 2 + .14),
                             (.1, sy * bd / 2, bh / 2)], .007, M["bag"], cyclic=False); set_parent(h, BAG)
set_parent(box("goods1", (.14, .12, .2), (-.1, 0, -bh / 2 + .1), M["other"], .01), BAG)
set_parent(box("goods2", (.12, .11, .16), (.1, .0, -bh / 2 + .08), M["other2"], .01), BAG)
RB = empty("rbox", (.04, 0, .08)); set_parent(RB, BAG); RB.rotation_euler = (math.radians(-18), 0, math.radians(8))
set_parent(box("razor_box", (.12, .07, .022), (0, 0, 0), M["rbox"], .004), RB)
set_parent(box("rb_stripe", (.121, .011, .0225), (0, -.022, 0), M["stripe"], .004), RB)
tag = box("tag", (.045, .0105, .0017), (-.006, .003, .0118), M["tag"], .0006); set_parent(tag, RB)
for o in [o for o in sc.objects if o.type == "CURVE"]:
    bpy.ops.object.select_all(action="DESELECT"); o.select_set(True); bpy.context.view_layer.objects.active = o
    bpy.ops.object.convert(target="MESH")

def keyp(o, prop, keys):
    for f, v in keys: setattr(o, prop, v); o.keyframe_insert(prop, frame=f)
def keyi(inp, keys):
    for f, v in keys: inp.default_value = v; inp.keyframe_insert("default_value", frame=f)
# the bag walks in (a gentle step bob) and stops in the middle
bag_keys = []
for f in range(1, NF + 1, 2):
    u = min(1, (f - 1) / 43); e = 1 - (1 - u) ** 2.2
    x = -1.6 + 1.6 * e; bob = .012 * math.sin(f * .55) * (1 - e)
    bag_keys.append((f, Vector((x, 0, .62 + bob))))
keyp(BAG, "location", bag_keys)

# ---------------- pulses and rings ----------------
CYC = (45, 115, 185)
cb = M["copper"].node_tree.nodes["Principled BSDF"]
ce, cs = cb.inputs["Emission Color"], cb.inputs["Emission Strength"]
tb = M["tag"].node_tree.nodes["Principled BSDF"]; ts = tb.inputs["Emission Strength"]
cs_keys, ce_keys, ts_keys = [(1, 0)], [(1, (*ORANGE, 1))], [(1, 0)]
for c in CYC:
    cs_keys += [(c - 1, 0), (c + 1, 6), (c + 10, 6), (c + 13, 0), (c + 28, 0), (c + 34, 3.5), (c + 48, 3.5), (c + 54, 0)]
    ce_keys += [(c + 13, (*ORANGE, 1)), (c + 14, (*BLUE, 1)), (c + 55, (*BLUE, 1)), (c + 56, (*ORANGE, 1))]
    ts_keys += [(c + 4, 0), (c + 8, 2.5), (c + 30, 1.6), (c + 46, .6), (c + 58, 0)]
keyi(cs, cs_keys); keyi(ce, ce_keys); keyi(ts, ts_keys)
for side in (-1, 1):                     # transmit: two orange rings out of each pedestal per pulse
    for c in CYC:
        for j in (0, 5):
            m, fac = glow(f"tx{side}{c}{j}", ORANGE); r = ring(f"tx{side}{c}{j}", m)
            r.location = (0, side * GAP, .95)
            keyp(r, "scale", [(c + j, Vector((.04, .04, .04))), (c + j + 22, Vector((1.15, 1.15, 1.15)))])
            keyi(fac, [(c + j - 1, 0), (c + j, 1), (c + j + 12, .7), (c + j + 22, 0)])
for c in CYC:                            # ring-down: blue rings out of the sticker, reaching the coils
    for j in (10, 18, 26):
        m, fac = glow(f"rx{c}{j}", BLUE); r = ring(f"rx{c}{j}", m, minor=.007)
        r.location = (0, 0, .70)
        keyp(r, "scale", [(c + j, Vector((.03, .03, .03))), (c + j + 24, Vector((.62, .62, .62)))])
        keyi(fac, [(c + j - 1, 0), (c + j, 1), (c + j + 16, .8), (c + j + 24, 0)])
lb = M["lens"].node_tree.nodes["Principled BSDF"].inputs["Emission Strength"]
lk = [(1, 0), (254, 0)]
for k in range(5): lk += [(256 + k * 9, 1.1), (261 + k * 9, 1.1), (262 + k * 9, .1), (264 + k * 9, .1)]
keyi(lb, lk)

# ---------------- camera: high above, a slow drift ----------------
cam = link(bpy.data.objects.new("cam", bpy.data.cameras.new("cam"))); cam.data.lens = 32; sc.camera = cam
tgt = empty("tgt", (0, 0, .5)); tc = cam.constraints.new("TRACK_TO"); tc.target = tgt
tc.track_axis, tc.up_axis = "TRACK_NEGATIVE_Z", "UP_Y"
keyp(cam, "location", [(1, Vector((-1.3, -.9, 3.6))), (45, Vector((-.6, -.65, 3.05))), (NF, Vector((-.45, -.55, 2.85)))])
keyp(tgt, "location", [(1, Vector((-.7, 0, .5))), (45, Vector((0, 0, .55))), (NF, Vector((0, 0, .55)))])

# ---------------- light, render ----------------
sc.render.engine = "CYCLES"; sc.cycles.device = "CPU"
sc.cycles.samples = 10 if PREVIEW else 32; sc.cycles.use_denoising = True
sc.render.use_persistent_data = True; sc.cycles.max_bounces = 4
sc.cycles.use_adaptive_sampling = True; sc.cycles.adaptive_threshold = .02
sc.render.resolution_x, sc.render.resolution_y = (540, 960) if PREVIEW else (1080, 1920)
if PREVIEW: sc.render.threads_mode = "FIXED"; sc.render.threads = 1   # leave the CPU to the full render
world = bpy.data.worlds.new("w"); sc.world = world; world.use_nodes = True
world.node_tree.nodes["Background"].inputs["Color"].default_value = (.06, .06, .07, 1)
def light(name, loc, energy, size, color=(1, 1, 1), aim=(0, 0, .5)):
    l = link(bpy.data.objects.new(name, bpy.data.lights.new(name, "AREA"))); l.location = loc
    l.data.energy, l.data.color, l.data.size = energy, color, size
    l.rotation_euler = (Vector(aim) - Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return l
light("key", (-2.5, -2.5, 4.5), 700, 3, (1, .97, .92))
light("rim", (2.5, 2.5, 3), 400, 2, (.85, .9, 1))
light("fill", (0, -3, 1.5), 150, 2)
bpy.ops.mesh.primitive_plane_add(size=40); bpy.context.object.is_shadow_catcher = True
sc.render.film_transparent = True
sc.view_settings.view_transform = "AgX"; sc.view_settings.look = "AgX - High Contrast"
sc.render.image_settings.file_format = "PNG"; sc.render.image_settings.color_mode = "RGBA"

def px(v):
    c = world_to_camera_view(sc, cam, v); return [round(c.x * 1080), round((1 - c.y) * 1920)]
anchors = {}
for f in range(1, NF + 1):
    sc.frame_set(f)
    anchors[f] = dict(
        coil=px(Vector((.17, GAP - .03, 1.2))), coil2=px(Vector((.17, GAP - .03, .5))),
        ring=px(Vector((.55, -GAP, .95))), tag=px(tag.matrix_world @ Vector((0, 0, .001))),
        bag=px(BAG.matrix_world @ Vector((-.18, -.085, .1))), led=px(Vector((-.05, GAP, H))),
        led2=px(Vector((-.05, -GAP, H))),
    )
json.dump(anchors, open(os.path.join(OUT, "anchors.json"), "w"))
frames = [STILL] if STILL else (range(*[int(x) + i for i, x in enumerate(FR.split("-"))]) if FR else range(1, NF + 1))
for f in frames:
    fp = os.path.join(OUT, "frames", f"{f:04d}.png")
    if os.path.exists(fp) and STILL is None: continue
    sc.frame_set(f); sc.render.filepath = fp
    bpy.ops.render.render(write_still=True)
print("rendered", len(list(frames)))
