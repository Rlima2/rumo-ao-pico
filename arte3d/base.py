# Ferramentas comuns para gerar a arte do jogo no Blender (pip install bpy). Ver README.
import bpy, math, random
from mathutils import Vector, Matrix, noise
C = bpy.context

def cor(h):
    h = h.lstrip('#'); f = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
    return tuple(f(int(h[i:i+2], 16) / 255) for i in (0, 2, 4)) + (1,)

def limpar(larg, alt, amostras=48, transparente=True):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene
    if 'cycles' not in bpy.context.preferences.addons: bpy.ops.preferences.addon_enable(module='cycles')
    s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = amostras
    s.cycles.use_denoising = True; s.cycles.max_bounces = 5; s.cycles.use_adaptive_sampling = True
    s.render.resolution_x, s.render.resolution_y = larg, alt
    s.render.film_transparent = transparente
    s.view_settings.view_transform = 'Standard'; s.view_settings.look = 'None'
    s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True
    return s

def material(nome, h, rug=.62, grao=.25, escala=9, emissao=0, sss=.0, h2=None, metal=0):
    chave = f'{nome}{h}{h2}{emissao}{rug}{grao}'
    if chave in bpy.data.materials: return bpy.data.materials[chave]
    m = bpy.data.materials.new(chave); m.use_nodes = True
    n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    b.inputs['Base Color'].default_value = cor(h); b.inputs['Roughness'].default_value = rug; b.inputs['Metallic'].default_value = metal
    if sss: b.inputs['Subsurface Weight'].default_value = sss; b.inputs['Subsurface Radius'].default_value = (.12, .06, .05)
    co = n.new('ShaderNodeTexCoord')
    if grao:  # dedadas e grão de plasticina
        t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = escala; t.inputs['Detail'].default_value = 9; t.inputs['Roughness'].default_value = .62
        bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = grao; bp.inputs['Distance'].default_value = .06
        l.new(co.outputs['Object'], t.inputs['Vector']); l.new(t.outputs['Fac'], bp.inputs['Height']); l.new(bp.outputs['Normal'], b.inputs['Normal'])
        mx = n.new('ShaderNodeMix'); mx.data_type = 'RGBA'
        t2 = n.new('ShaderNodeTexNoise'); t2.inputs['Scale'].default_value = escala * .28; t2.inputs['Detail'].default_value = 5
        l.new(co.outputs['Object'], t2.inputs['Vector'])
        rp = n.new('ShaderNodeValToRGB'); rp.color_ramp.elements[0].position = .38; rp.color_ramp.elements[1].position = .62
        l.new(t2.outputs['Fac'], rp.inputs['Fac']); l.new(rp.outputs['Color'], mx.inputs[0])
        a = cor(h); mx.inputs[6].default_value = a
        mx.inputs[7].default_value = cor(h2) if h2 else tuple(x * .82 for x in a[:3]) + (1,)
        l.new(mx.outputs[2], b.inputs['Base Color'])
    if emissao: b.inputs['Emission Color'].default_value = cor(h); b.inputs['Emission Strength'].default_value = emissao
    return m

def malha(nome, verts, faces, mat, liso=True, pai=None, sub=0):
    me = bpy.data.meshes.new(nome); me.from_pydata(verts, [], faces); me.update()
    o = bpy.data.objects.new(nome, me); bpy.context.collection.objects.link(o)
    if mat: me.materials.append(mat)
    if liso: me.polygons.foreach_set('use_smooth', [True] * len(me.polygons))
    if sub: o.modifiers.new('s', 'SUBSURF').levels = sub; o.modifiers['s'].render_levels = sub
    if pai: o.parent = pai
    return o

def esfera(p, r, mat, pai=None, rot=(0, 0, 0), deforma=None, seg=64):
    r = r if isinstance(r, (tuple, list)) else (r, r, r)
    vs, fs, an = [], [], seg // 2
    for i in range(an + 1):
        t = math.pi * i / an
        for j in range(seg):
            f = 2 * math.pi * j / seg; v = Vector((math.sin(t) * math.cos(f), math.sin(t) * math.sin(f), math.cos(t)))
            vs.append(deforma(v) if deforma else v)
    for i in range(an):
        for j in range(seg): a, b = i * seg + j, i * seg + (j + 1) % seg; fs.append((a, a + seg, b + seg, b))
    o = malha('esf', vs, fs, mat, pai=pai); o.location = p; o.scale = r; o.rotation_euler = rot
    return o

def tubo(pontos, raio, mat, pai=None, raios=None, fechado=False):
    c = bpy.data.curves.new('t', 'CURVE'); c.dimensions = '3D'; c.bevel_depth = raio; c.bevel_resolution = 6; c.resolution_u = 10; c.use_fill_caps = True
    s = c.splines.new('BEZIER'); s.bezier_points.add(len(pontos) - 1); s.use_cyclic_u = fechado
    for i, (b, q) in enumerate(zip(s.bezier_points, pontos)):
        b.co = q; b.handle_left_type = b.handle_right_type = 'AUTO'
        if raios: b.radius = raios[i]
    o = bpy.data.objects.new('t', c); bpy.context.collection.objects.link(o); c.materials.append(mat)
    if pai: o.parent = pai
    return o

def torno(perfil, mat, pai=None, seg=48, p=(0, 0, 0), rot=(0, 0, 0), esc=1, liso=True):
    vs = [(r * math.cos(2 * math.pi * j / seg), r * math.sin(2 * math.pi * j / seg), z) for r, z in perfil for j in range(seg)]
    fs = [(i * seg + j, i * seg + (j + 1) % seg, (i + 1) * seg + (j + 1) % seg, (i + 1) * seg + j) for i in range(len(perfil) - 1) for j in range(seg)]
    o = malha('torno', vs, fs, mat, liso, pai); o.location = p; o.rotation_euler = rot; o.scale = (esc,) * 3
    return o

def caixa(p, d, mat, pai=None, rot=(0, 0, 0), chanfro=.06, seg=3):
    x, y, z = (v / 2 for v in d)
    vs = [(a * x, b * y, c * z) for a in (-1, 1) for b in (-1, 1) for c in (-1, 1)]
    o = malha('cx', vs, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)], mat, False, pai)
    o.location = p; o.rotation_euler = rot
    if chanfro:
        b = o.modifiers.new('b', 'BEVEL'); b.width = chanfro; b.segments = seg
        o.data.polygons.foreach_set('use_smooth', [True] * 6)
    return o

def luz(tipo, p, forca, h='#ffffff', tam=2, alvo=(0, 0, 0)):
    d = bpy.data.lights.new('l', tipo); d.energy = forca; d.color = cor(h)[:3]
    if tipo == 'AREA': d.size = tam
    elif tipo == 'SUN': d.angle = tam
    else: d.shadow_soft_size = tam
    o = bpy.data.objects.new('l', d); bpy.context.collection.objects.link(o); o.location = p
    o.rotation_euler = (Vector(alvo) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    return o

def camara(p, alvo, lente=50, orto=None, shift=(0, 0)):
    d = bpy.data.cameras.new('c'); o = bpy.data.objects.new('c', d); bpy.context.collection.objects.link(o)
    o.location = p; o.rotation_euler = (Vector(alvo) - Vector(p)).to_track_quat('-Z', 'Y').to_euler()
    d.lens = lente; d.sensor_fit = 'VERTICAL'; d.shift_x, d.shift_y = shift; d.clip_end = 500
    if orto: d.type = 'ORTHO'; d.ortho_scale = orto
    bpy.context.scene.camera = o
    return o

def vazio(p=(0, 0, 0), rot=(0, 0, 0), esc=1):
    o = bpy.data.objects.new('v', None); bpy.context.collection.objects.link(o); o.location = p; o.rotation_euler = rot; o.scale = (esc,) * 3
    return o

def gravar(ficheiro):
    bpy.context.scene.render.filepath = ficheiro; bpy.ops.render.render(write_still=True)
