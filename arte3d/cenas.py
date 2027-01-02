# Cenários ilustrados (paisagem e retrato), adereços e o trio da entrada.
import sys
from base import *
import bonecos as B
R = random.Random(7)

def ceu(paradas):  # degradé vertical do ecrã; o centro fica escuro para o texto respirar
    n, l = bpy.context.scene.world.node_tree.nodes, bpy.context.scene.world.node_tree.links
    t, sp, rp, bg = n.new('ShaderNodeTexCoord'), n.new('ShaderNodeSeparateXYZ'), n.new('ShaderNodeValToRGB'), n['Background']
    l.new(t.outputs['Window'], sp.inputs[0]); l.new(sp.outputs['Y'], rp.inputs['Fac'])
    e = rp.color_ramp.elements
    for k, (p, h) in enumerate(paradas):
        x = e[k] if k < 2 else e.new(p)
        x.position = p; x.color = cor(h)
    lp, mx, amb = n.new('ShaderNodeLightPath'), n.new('ShaderNodeMixShader'), n.new('ShaderNodeBackground')
    amb.inputs[0].default_value = cor('#7f9fc4'); amb.inputs[1].default_value = .55
    l.new(rp.outputs[0], bg.inputs[0]); l.new(lp.outputs['Is Camera Ray'], mx.inputs[0]); l.new(amb.outputs[0], mx.inputs[1]); l.new(bg.outputs[0], mx.inputs[2]); l.new(mx.outputs[0], n['World Output'].inputs[0])
    return amb

def rocha(p, t, mat, sem=0, achata=.75, facetas=.34):
    d = Vector((sem * 3.7, sem * 1.3, sem))
    def f(v):
        q = v * 1.15 + d; c = noise.voronoi(q)[0]; k = 1 + facetas * (c[1] - c[0]) - .18 + .12 * noise.noise(v * 2.2 + d) + .035 * noise.noise(v * 7 + d)
        return v * k
    s = t if isinstance(t, (tuple, list)) else (t, t, t * achata)
    return esfera(p, s, mat, deforma=f, seg=72, rot=(0, 0, sem * 1.7))

_folhas = {}
def tufo(p, tam=1, mats=None, n=14, sem=0, aberto=1.0, larg=.16):
    mats = mats or [material('erva1', '#5f9e2c', .5, .1), material('erva2', '#86bb38', .5, .1), material('erva3', '#3f7f28', .5, .1)]
    r = random.Random(sem); G = vazio(p, (0, 0, r.random() * 6), tam)
    for k in range(n):
        a = 2 * math.pi * k / n + r.uniform(-.2, .2); inc = r.uniform(.25, 1.15) * aberto
        c = r.uniform(.8, 1.35)
        vs, fs, N = [], [], 9
        for i in range(N + 1):
            t = i / N; w = larg * c * math.sin(math.pi * min(1, (.12 + .88 * t)) ** .75); an = inc * (.45 + .9 * t)
            x, z = c * t * math.sin(an), c * t * math.cos(an)
            for u in (-1, -.5, 0, .5, 1): vs.append((x + .0, u * w, z + .3 * w * abs(u)))
        for i in range(N):
            for j in range(4): q = i * 5 + j; fs.append((q, q + 1, q + 6, q + 5))
        o = malha('erva', vs, fs, mats[k % len(mats)], pai=G); o.rotation_euler = (0, 0, a); o.modifiers.new('g', 'SOLIDIFY').thickness = .025
    return G

def flor(p, tam=.3, h='#ffc928'):
    G = vazio(p, (1.15, 0, R.uniform(-.5, .5)), tam); m = material('petala' + h, h, .5, .15)
    for k in range(5): a = 2 * math.pi * k / 5; esfera((.52 * math.cos(a), .52 * math.sin(a), 0), (.4, .3, .1), m, G, (0, 0, a), seg=24)
    esfera((0, 0, .08), (.24, .24, .16), material('miolo', '#d97a12', .6, .2), G, seg=24)
    tubo([(0, 0, 0), (0, -.6, -.7), (0, -1.7, -1.3)], .06, material('erva3', '#3f7f28', .5, .1), G)
def flores(p, tam, n, sem=0):
    r = random.Random(sem); tufo(p, tam, sem=sem)
    for k in range(n): flor((p[0] + r.uniform(-.6, .6) * tam, p[1] - .5 * tam + r.uniform(-.2, .1), p[2] + r.uniform(.6, 1.15) * tam), .2 * tam)

def nuvem(p, t=1, h='#fff1e4', em=.1, sem=0):
    r = random.Random(sem); m = material('nuvem' + h, h, .95, .12, 3, em)
    for k in range(16):
        x = r.uniform(-1, 1); a = (1 - x * x) ** .5
        esfera((p[0] + x * 2.3 * t, p[1] + r.uniform(-.4, .4) * t, p[2] + r.uniform(0, .95) * a * t), (r.uniform(.45, .75) * (.45 + .6 * a) * t,) * 3, m, seg=32)
    esfera((p[0], p[1], p[2] - .12 * t), (2.1 * t, .6 * t, .42 * t), m, seg=32)

def copa(p, t, mats, n=11, sem=0, achata=.7):
    r = random.Random(sem)
    for k in range(n):
        a, d = r.uniform(0, 6.28), r.uniform(0, 1) ** .6
        s = Vector((r.random() * 50, r.random() * 50, 0))
        esfera((p[0] + math.cos(a) * d * t, p[1] + math.sin(a) * d * t * .7, p[2] + r.uniform(-.35, .5) * t * achata), (t * r.uniform(.42, .62),) * 3, mats[k % len(mats)],
               deforma=lambda v, s=s: v * (1 + .13 * noise.noise(v * 3.2 + s) + .09 * abs(noise.noise(v * 8 + s))), seg=56)

def terreno(x0, x1, y0, y1, f, mat, nx=120, ny=80):
    vs = [(x0 + (x1 - x0) * i / nx, y0 + (y1 - y0) * j / ny, 0) for j in range(ny + 1) for i in range(nx + 1)]
    vs = [(x, y, f(x, y)) for x, y, _ in vs]
    return malha('terreno', vs, [(j * (nx + 1) + i, j * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i + 1, (j + 1) * (nx + 1) + i) for j in range(ny) for i in range(nx)], mat)

def montanha(p, larg, alt, base='#4b6b8f', neve='#f2f5fa', sem=0, corte=.52, h2=None):
    d = Vector((sem * 5.1, sem * 2.2, 0)); N, M = 120, 46; vs = []
    for i in range(M + 1):
        t = i / M
        for j in range(N):
            a = 2 * math.pi * j / N; q = Vector((math.cos(a) * 1.7, math.sin(a) * 1.7, t * 2.2)) + d
            r = t ** 1.12 * (1 + .34 * (noise.ridged_multi_fractal(q, 1, 2, 4, 1, 2) - 1.1) * min(1, t * 3)); vs.append((r * larg * math.cos(a), r * larg * math.sin(a), alt * (1 - t) + .05 * alt * noise.noise(q * 2.5) * t))
    o = malha('monte', vs, [(i * N + j, (i + 1) * N + j, (i + 1) * N + (j + 1) % N, i * N + (j + 1) % N) for i in range(M) for j in range(N)], material('monte' + base, base, .85, .3, .6, h2=h2)); o.location = p
    if neve:
        o.data.materials.append(material('neve', neve, .7, .15, 2))
        for f in o.data.polygons:
            c = f.center; q = c * .9 / larg * 4 + d
            f.material_index = int(c.z > alt * (corte + .2 * noise.noise(q) + .12 * math.sin(math.atan2(c.y, c.x) * 9)))
    return o

def farol(p, e=1):
    b, v = material('cal', '#f6f0e4', .6, .15), material('verm', '#dd3b36', .5, .15); G = vazio(p, esc=e)
    r = lambda z: .5 - .055 * z
    for k in range(5): torno([(r(k * .62), k * .62), (r((k + 1) * .62), (k + 1) * .62)], v if k % 2 else b, G)
    torno([(0, 3.1), (.52, 3.1), (.52, 3.2), (.3, 3.2)], v, G); torno([(.25, 3.2), (.25, 3.65)], material('lanterna', '#ffdf86', .3, 0, emissao=2.2), G); torno([(.4, 3.63), (.36, 3.72), (.02, 4.05)], v, G)
    caixa((0, -.5, .28), (.22, .1, .45), material('porta', '#6b3a26'), G, chanfro=.03)

def ondas(x0, x1, y0, y1, z=0):
    m = material('mar', '#137a96', .12, .0); n, l = m.node_tree.nodes, m.node_tree.links; b = n['Principled BSDF']
    co = n.new('ShaderNodeTexCoord'); sep = n.new('ShaderNodeSeparateXYZ'); mr = n.new('ShaderNodeMapRange'); rp = n.new('ShaderNodeValToRGB')
    l.new(co.outputs['Object'], sep.inputs[0]); l.new(sep.outputs['Y'], mr.inputs[0]); mr.inputs[1].default_value = y0; mr.inputs[2].default_value = y1; l.new(mr.outputs[0], rp.inputs[0])
    e = rp.color_ramp.elements; e[0].color = cor('#4fc0b8'); e[1].color = cor('#0b3f66'); e[1].position = .6; x = e.new(.14); x.color = cor('#168a9c'); l.new(rp.outputs[0], b.inputs['Base Color'])
    t = n.new('ShaderNodeTexNoise'); t.inputs['Scale'].default_value = 1.1; t.inputs['Detail'].default_value = 5; mp = n.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 3.2, 1)
    bp = n.new('ShaderNodeBump'); bp.inputs['Strength'].default_value = .55; bp.inputs['Distance'].default_value = .3; l.new(co.outputs['Object'], mp.inputs[0]); l.new(mp.outputs[0], t.inputs[0]); l.new(t.outputs[0], bp.inputs['Height']); l.new(bp.outputs[0], b.inputs['Normal'])
    terreno(x0, x1, y0, y1, lambda x, y: z + .1 * math.sin(y * 1.5 + 1.2 * math.sin(x * .35)) * max(0, 1 - (y - y0) / 24), m, 160, 120)
def espuma(x0, x1, y, z, larg, sem=0, h=.12):
    m = material('espuma', '#f4fbfb', .8, .5, 5, .12); d = sem * 9.1
    linha = lambda x: y + .9 * noise.noise(Vector((x * .28 + d, 0, 0))) + .22 * noise.noise(Vector((x * 1.6 + d, 3, 0)))
    N, M = 240, 10; vs, fs = [], []
    for i in range(N + 1):
        x = x0 + (x1 - x0) * i / N; w = larg * (.55 + .8 * abs(noise.noise(Vector((x * .8 + d, 7, 0)))))
        for j in range(M + 1): t = j / M; vs.append((x, linha(x) + w * (t - .5) + .08 * noise.noise(Vector((x * 4, t * 5, d))), z + h * math.sin(math.pi * t) * (.6 + .8 * abs(noise.noise(Vector((x * 2.3, t * 3, d)))))))
    for i in range(N):
        for j in range(M): k = i * (M + 1) + j; fs.append((k, k + M + 1, k + M + 2, k + 1))
    malha('espuma', vs, fs, m)

ROCHA = lambda: material('rocha', '#9c6b4e', .85, .55, 5, h2='#6b4637')
MUSGO = lambda: [material('copa1', '#4f8f2b', .8, .6, 7), material('copa2', '#6fae35', .8, .6, 7), material('copa3', '#356f26', .8, .6, 7)]

class Vista:  # coloca coisas por fração da largura visível, para servir paisagem e retrato
    def __init__(s, larg, alt, y=-19, z=1.9, lente=32, horizonte=.3):
        s.a, s.y = larg / alt, y; s.ret = larg < alt; s.k = .62 if s.ret else 1
        c = camara((0, y, z), (0, 0, z), lente); s.t = 12 / lente; s.z, s.hz = z, horizonte; c.data.shift_y = (.5 - horizonte) / (1 if not s.ret else 1)
    def x(s, f, y): return f * (y - s.y) * s.t * s.a
    def L(s, y): return (y - s.y) * s.t * s.a

def praia(w, h):
    v = Vista(w, h, horizonte=.3 if w > h else .24); k = v.k
    ceu([(0, '#2f7f9c'), (.3 if not v.ret else .24, '#3f8fae'), (.42, '#1c5a7c'), (.62, '#0d3350'), (1, '#0a2438')])
    luz('SUN', (-6, -9, 9), 3.6, '#ffe2b8', .06, (0, 0, 0))
    areia = material('areia', '#eebb77', .95, .5, 3, h2='#dba05c')
    terreno(-30, 30, -16, 1.5, lambda x, y: -.05 - .055 * (y + 9) + .1 * noise.noise(Vector((x * .5, y * .8, 0))), areia)
    ondas(-160, 160, -3.4, 150, -.34)
    espuma(-20, 20, -3.7, -.33, .5, 1, .07); espuma(-24, 24, -1.4, -.3, .55, 2, .2); espuma(-30, 30, 2.6, -.28, .5, 3, .24)
    # costa com farol
    y = 13; X = lambda f: v.x(f, y); r = ROCHA(); ver = MUSGO()
    for n, (f, dy, tx, tz, z) in enumerate([(-1.02, 2, 5.2, 5.0, 1.2), (-.8, 1, 3.6, 3.3, .6), (-.6, 0, 2.7, 2.0, .2), (-.47, -1, 1.5, 1.0, 0)]):
        rocha((X(f), y + dy, z * k), (tx * k, 2.6 * k, tz * k), r, n + 2)
        copa((X(f) + .2, y + dy - .2, (z + tz * .86) * k), tx * .62 * k, ver, 9, n, .35)
    for n in range(7): rocha((X(-.42 + .05 * n) , y - 2 - n * .3, -.2), (.7 - .06 * n) * k, r, n + 20)
    farol((X(-.83), y + .2, (4.4 if not v.ret else 4.5) * k), .95 * k)
    for n in range(5): copa((X(-.98 + .13 * n), y - 2.2, (1.2 + .9 * (n % 2)) * k), .8 * k, ver, 7, n + 30)
    # montanhas ao longe
    montanha((v.x(.72, 90), 90, -1), 19 * k, 12 * k, '#46678c', sem=3); montanha((v.x(1.02, 84), 84, -1), 15 * k, 8 * k, '#4f7398', sem=5); montanha((v.x(.5, 80), 80, -1), 12 * k, 3.6 * k, '#3f7a74', None, 6)
    al = (lambda z, y: z) if not v.ret else (lambda z, y: z * .8)
    nuvem((v.x(.93, 60), 60, al(20, 60)), 4.4 * k, sem=1); nuvem((v.x(1.0, 60), 60, al(12.5, 60)), 2.8 * k, sem=2); nuvem((v.x(-.98, 60), 60, al(21, 60)), 4 * k, sem=3); nuvem((v.x(-.72, 70), 70, al(17, 70)), 1.9 * k, sem=4)
    # primeiro plano
    rg = material('rocha2', '#8f6a55', .85, .6, 6, h2='#5e463c')
    q = -8
    for f, dy, t, s_ in [(.93, 1.2, 1.35, 1), (.7, .2, .42, 3), (-.92, 1.6, 1.25, 4), (-.68, 1, .45, 6), (.5, -.9, .4, 8)]: rocha((v.x(f, q + dy), q + dy, .02), t * k, rg, s_)
    for f, dy, t, n in [(-1, -.8, 1.0, 5), (-.82, -1.6, .75, 3), (1.0, -1.0, .95, 4), (.84, -1.7, .7, 3)]: flores((v.x(f, q + dy), q + dy, -.05), t * (k + .1), n, int(f * 100))

def tronco(p, alt, raio, inc, mat, sem=0):
    d = Vector((sem * 7, 0, 0)); N, M = 56, 44; vs = []
    for i in range(M + 1):
        t = i / M; r = raio * (1 + 1.1 * (1 - t) ** 5 + .35 * max(0, t - .7)); cx = p[0] + inc * math.sin(t * 2.1) * 1.2
        for j in range(N):
            a = 2 * math.pi * j / N; rr = r * (1 + .1 * math.sin(a * 7 + 3 * t + 2 * noise.noise(Vector((t * 2, a, 0)) + d)) + .16 * noise.noise(Vector((math.cos(a) * 1.4, math.sin(a) * 1.4, t * 4)) + d))
            vs.append((cx + rr * math.cos(a), p[1] + rr * math.sin(a), p[2] + t * alt))
    malha('tronco', vs, [(i * N + j, i * N + (j + 1) % N, (i + 1) * N + (j + 1) % N, (i + 1) * N + j) for i in range(M) for j in range(N)], mat)

def cogumelo(p, t):
    G = vazio(p, esc=t); torno([(.2, 0), (.24, .1), (.17, .5), (.16, .8)], material('pe', '#f3e2c4', .7, .2), G)
    torno([(0, .74), (.5, .7), (.58, .76), (.5, 1.0), (.28, 1.2), (0, 1.27)], material('chap', '#dd3a2f', .4, .15), G)
    for k in range(9): a = k * 2.4; e = .25 + .5 * (k % 3) / 2; q = Vector((math.cos(a) * math.sin(e * 1.7), math.sin(a) * math.sin(e * 1.7), math.cos(e * 1.7))); esfera((q.x * .54, q.y * .54, .74 + q.z * .5), (.085,) * 3, material('pinta', '#fff4e0', .6, .1), G, seg=20)

def floresta(w, h):
    v = Vista(w, h, horizonte=.3 if w > h else .24); k = v.k
    ceu([(0, '#0c3a3c'), (.35, '#0f4a4a'), (.6, '#0b3340'), (1, '#08222e')]).inputs[1].default_value = .75
    luz('SUN', (-7, -3, 9), 3.8, '#ffdf9a', .05, (1, 0, 0)); luz('AREA', (v.x(-.5, 0), -4, 9), 420 * k, '#ffd97a', 3, (0, 2, 0)); luz('AREA', (0, 8, 5), 260, '#3fb0a4', 8, (0, 2, 2))
    chao = material('terra', '#8a6238', .95, .7, 3, h2='#5b7a2c')
    leito = lambda x, y: -.9 * math.exp(-((x - .5 * math.sin(y * .5) * k) / (1.25 * k)) ** 2)
    terreno(-30, 30, -14, 40, lambda x, y: .16 * noise.noise(Vector((x * .5, y * .5, 1))) + leito(x, y) + .02 * max(0, y), chao, 200, 120)
    agua = material('ribeiro', '#3fb5c4', .08, .5, 4, h2='#8fe0e2'); terreno(-2.4 * k, 2.4 * k, -14, 16, lambda x, y: -.42 + .022 * max(0, y) + .012 * math.sin(y * 5 + x * 3), agua, 40, 200)
    rg = material('pedra', '#6f7478', .85, .55, 6, h2='#475a4a'); r2 = random.Random(3)
    for n in range(26):
        y = -9.6 + n * .62; s_ = 1 if n % 2 else -1; t = r2.uniform(.32, .72) * k; rocha((.5 * math.sin(y * .5) * k + s_ * (1.35 + r2.uniform(0, .6)) * k, y, -.12), t, rg, n)
    for n in range(4): espuma(-1.0 * k, 1.0 * k, -6 + n * 2.6, -.36 + .03 * n, .3, n, .12)
    ver = MUSGO(); longe = [material('longe1', '#1d6157', .9, .4, 5), material('longe2', '#164d4b', .9, .4, 5)]; tl = material('tl', '#17403f', .9, .3)
    for n in range(12):  # árvores ao longe
        y = 17 + (n % 4) * 5; f = -1 + 2 * n / 11; e = r2.uniform(.8, 1.25) * k
        if abs(f) < .3: e *= .62
        tubo([(v.x(f, y), y, 0), (v.x(f, y) + .2, y, 3.6 * e)], .32 * e, tl); copa((v.x(f, y), y, 4.6 * e), 2.0 * e, longe, 8, n)
    casca = material('casca', '#8a5a32', .9, .9, 4, h2='#54341f'); y = -3
    for s_ in (-1, 1):
        tronco((v.x(s_ * (.98 if not v.ret else 1.12), y), y, -.2), 11, 1.15 * k, -s_ * 1.1 * k, casca, s_ + 3)
        tubo([(v.x(s_ * .84, y), y, 6.2), (v.x(s_ * .7, y), y - .3, 7.2), (v.x(s_ * .5, y), y - .5, 7.7)], .26 * k, casca, raios=[1.4, 1, .5])
        for n, (f, z, t) in enumerate([(1.0, 8.6, 1.9), (.8, 9.0, 1.6), (.62, 8.8, 1.1), (.98, 7.0, 1.0)]): copa((v.x(s_ * f, y), y - .6, z), t * k * 1.05, ver, 11, n + 5 * s_, .6)
        for n in range(3): tubo([(v.x(s_ * (.6 + .12 * n), y), y - .8, 8), (v.x(s_ * (.62 + .12 * n), y) + .1, y - .9, 6.6 - n * .3), (v.x(s_ * (.6 + .12 * n), y), y - .8, 5.6 - .5 * n)], .045, ver[2])
    for n in range(14):  # arbustos dos lados
        s_ = 1 if n % 2 else -1; f = r2.uniform(.55, 1.05); y = r2.uniform(-4, 12); copa((v.x(s_ * f, y), y, .2), r2.uniform(.7, 1.3) * k, ver, 8, n + 50)
    # ponte de corda ao fundo
    y = 3.5; A, Bz = v.x(-.52, y), v.x(.52, y); mad, corda = material('madeira', '#a86f38', .8, .6, 5, h2='#6f4522'), material('corda', '#c89a5a', .9, .5, 20)
    alt = lambda t: 1.15 - .62 * math.sin(math.pi * t); N = 22 if not v.ret else 12
    for n in range(N + 1):
        t = n / N; x = A + (Bz - A) * t; caixa((x, y, alt(t)), ((Bz - A) / N * .82, 1.1, .09), mad, rot=(0, .3 * math.cos(math.pi * t) * .9, 0), chanfro=.02)
        if n % 3 == 0 and 0 < n < N: tubo([(x, y - .5, alt(t)), (x, y - .52, alt(t) + .62)], .025, corda)
    for dy in (-.5, .5): tubo([(A + (Bz - A) * n / 10, y + dy, alt(n / 10) + .66) for n in range(11)], .04, corda)
    for x in (A - .15, Bz + .15):
        for dy in (-.55, .55): torno([(.17, -.6), (.17, 1.9), (.13, 2.0), (0, 2.0)], mad, p=(x, y + dy, .55), seg=20)
        rocha((x + (-1 if x < 0 else 1) * 1.3 * k, y, .15), (2.2 * k, 1.3, 1.15), material('pmusgo', '#5d7a35', .9, .6, 4, h2='#6d6a5c'), 5 if x < 0 else 9)
    q = -8.4
    esc = [material('erva4', '#2f7a34', .5, .1), material('erva1', '#5f9e2c', .5, .1), material('erva5', '#4a9438', .5, .1)]
    for n, (f, dy, t) in enumerate([(-1, 0, 1.3), (-.8, -.7, .95), (-.93, 2, 1.4), (1, 0, 1.25), (.82, -.7, .9), (.95, 2, 1.4), (-.6, -.2, .6), (.6, 0, .6)]): tufo((v.x(f, q + dy), q + dy, -.1), t * k * 1.05, esc, 13, n, larg=.24)
    flores((v.x(-.72, q - .8), q - .8, 0), .6 * k, 3, 4)
    for f, dy, t in [(.77, 0, .95), (.68, -.5, .55), (-.73, 1.3, .6)]: cogumelo((v.x(f, q + dy), q + dy, -.02), t * k)
    rocha((v.x(.96, q - .3), q - .3, 0), .95 * k, rg, 41); rocha((v.x(-.95, q - .6), q - .6, 0), .8 * k, rg, 42)

def cristal(p, t, h='#2fe0d0', n=5, sem=0, em=1.0):
    r = random.Random(sem); G = vazio(p, esc=t); m = material('cristal', h, .12, .0, emissao=em)
    for k in range(n):
        a = 2 * math.pi * k / n; inc = 0 if not k else r.uniform(.3, .65); L = 1.7 if not k else r.uniform(.6, 1.15); q = .3 if not k else r.uniform(.13, .22)
        torno([(q * .85, -.2), (q, L * .72), (.001, L)], m, G, 6, (0 if not k else .3 * math.cos(a), 0 if not k else .3 * math.sin(a), 0), (inc * math.sin(-a), inc * math.cos(a), r.random()), liso=False)
    luz('POINT', (p[0], p[1] - .8 * t, p[2] + 1.2 * t), 26 * t * t, h, .4)

def lanterna(p, t=1):
    G = vazio(p, esc=t); f, v = material('ferro', '#5a3a1e', .5, .3, metal=.4), material('vidro', '#ffc04a', .3, 0, emissao=5)
    torno([(.26, 0), (.3, .04), (.3, .1), (.24, .12)], f, G, 6); torno([(.21, .12), (.24, .62)], v, G, 6); torno([(.33, .6), (.3, .68), (.1, .9), (.05, .98), (0, .98)], f, G, 6)
    for k in range(6): a = math.pi / 3 * k; tubo([(.23 * math.cos(a), .23 * math.sin(a), .1), (.26 * math.cos(a), .26 * math.sin(a), .62)], .022, f, G)
    tubo([(.0, 0, 1.0), (.09, 0, 1.1), (0, 0, 1.2), (-.09, 0, 1.1)], .022, f, G, fechado=True); luz('POINT', (p[0], p[1] - .5, p[2] + .3), 340 * t, '#ffab45', .3)

def gruta(w, h):
    v = Vista(w, h, horizonte=.27 if w > h else .22); k = v.k
    ceu([(0, '#0b2434'), (.5, '#0a2032'), (1, '#0a1c2c')]).inputs[1].default_value = .3; bpy.context.scene.world.node_tree.nodes['Background.001' if 'Background.001' in bpy.context.scene.world.node_tree.nodes else 'Background'].inputs[0].default_value = cor('#8c7bd0')
    luz('AREA', (0, -10, 7), 1150, '#c9b2ff', 6, (0, 0, 3)); luz('AREA', (0, 12, 4), 700, '#37a5c0', 7, (0, 2, 2))
    r = material('gr', '#6d5296', .8, .6, 4, h2='#43336b'); r3 = material('gr2', '#463a78', .85, .6, 4, h2='#2b2a57'); r2 = random.Random(5)
    terreno(-26, 26, -14, 30, lambda x, y: .2 * noise.noise(Vector((x * .45, y * .45, 3))) - .5 * max(0, min(1, (y - .5) / 2)), material('chg', '#7a5a8c', .7, .6, 3, h2='#4b3f74'))
    terreno(-1.0 * v.L(4), 1.0 * v.L(4), -.5, 26, lambda x, y: -.2 + .012 * math.sin(y * 3 + x), material('lago', '#1fa3b0', .06, .3, 3, h2='#0f5f80'))
    for camada, (y, mat, ft) in enumerate([(9, r3, .78), (1, r, .98), (-5, r, 1.1)]):  # moldura da gruta em três profundidades
        L = v.L(y); e = k * (1.5 if camada == 0 else 1.15 if camada == 1 else .8)
        for n in range(17):
            a = math.pi * n / 16; X = math.cos(a) * L * (ft + .14); alt = (y - v.y) * v.t; Z = v.z + alt * 2 * (1 - v.hz) * (1.0 + .05 * camada) * math.sin(a) ** .5 + 1.0 * e - (1 - math.sin(a)) * 1.5
            rocha((X, y + r2.uniform(-.6, .6), Z + r2.uniform(-.2, .2)), (2.5 * e, 1.7 * e, 2.1 * e), mat, n + 20 * camada)
            if 2 < n < 14 and abs(n - 8) > (2 if camada else 1) and n % 2 == camada % 2: c = r2.uniform(1.5, 2.8) * e; torno([(.55 * e, .4), (.42 * e, -.15 * c), (.24 * e, -.5 * c), (.02, -c)], mat, seg=9, p=(X, y - .8, Z - 1.3 * e), rot=(0, 0, n))
    q = -5.5
    for n, (f, dy, t) in enumerate([(-1.0, 0, 1.9), (-.78, -1.6, .9), (-.62, .6, .6), (1.0, 0, 2.0), (.76, -1.4, 1.05), (.58, .8, .6), (-.45, -3, .32), (.44, -2.6, .36), (-.3, 3, .5), (.32, 3.5, .55)]): rocha((v.x(f, q + dy), q + dy, .05), t * k, r, n + 70)
    for n, (f, y, z, t, h_) in enumerate([(-.8, -7.4, .5, .95, '#2fe0d0'), (-.62, -8.4, .0, .5, '#2fe0d0'), (.7, -7.6, .45, 1.0, '#2fe0d0'), (.9, -4, 1.7, .95, '#a86bff'), (-.93, -3.4, 1.9, .8, '#a86bff'), (.84, 2, 1.6, 1.2, '#2fe0d0'), (.5, 6, .2, .8, '#a86bff'), (-.5, 6, .2, .9, '#2fe0d0'), (.93, -9, .0, .5, '#a86bff')]): cristal((v.x(f, y), y, z * k), t * k, h_, 5, n, .55)
    y = -6.5; X = v.x(-.9, y); mad = material('madeira', '#a86f38', .8, .6, 5, h2='#6f4522'); corda = material('corda', '#c89a5a', .9, .5, 20)
    if not v.ret:
        torno([(.24, 0), (.2, 4.3), (.16, 4.4), (0, 4.4)], mad, p=(X, y, .4), seg=22, rot=(0, .06, 0)); tubo([(X - .1, y - .1, 4.3), (X + .9, y - .1, 4.5), (X + 1.6, y - .1, 4.55)], .17, mad); torno([(.3, -.2), (.33, 0), (.3, .2)], corda, p=(X + .25, y, 4.3)); lanterna((X + 1.3, y - .1, 3.1), 1.05)
        lanterna((v.x(.93, -5), -5, 4.4), .8)
    else: lanterna((v.x(-.86, y), y, 2.6), .7)
    for f, t in [(-1, 1.0), (-.86, .7)]: tufo((v.x(f, -9), -9, -.1), t * k, sem=int(-f * 50))

def bloco(p, d, m, rot=0): return caixa(p, d, m, rot=(0, 0, rot), chanfro=.07)
def pico(w, h, sol=False):
    v = Vista(w, h, horizonte=.33 if w > h else .27); k = v.k; hz = .33 if w > h else .27
    ceu([(0, '#ffb25e'), (hz, '#ff9c5c' if sol else '#f79b6b'), (hz + .09, '#e0798a' if sol else '#b9718f'), (hz + .24, '#5b4b86' if sol else '#2f4b78'), (hz + .4, '#17385c' if not sol else '#263a6b'), (1, '#0b2740')])
    luz('SUN', (-5, -8, 7), 3.0, '#ffd3a0', .06); luz('AREA', (0, 30, 6), 5000, '#ff9a5c', 14, (0, 0, 1))
    esfera((v.x(.2 if not v.ret else .25, 120), 120, 3.4), 4.6 * k, material('sol', '#ffd75a', 1, 0, emissao=1.0))
    montanha((v.x(-.68, 80), 80, -3), 25 * k, 21 * k, '#5a6289', sem=2, corte=.45, h2='#454f78'); montanha((v.x(-.15, 95), 95, -3), 20 * k, 8.5 * k, '#6f6f9c', None, 8); montanha((v.x(.5, 90), 90, -3), 22 * k, 9 * k, '#64699a', None, 9); montanha((v.x(.95, 85), 85, -3), 20 * k, 13 * k, '#545f8c', sem=4, corte=.6)
    vd = [material('vale' + str(n), c_, .95, .5, .6) for n, c_ in enumerate(['#3c7a5c', '#4d8d4a', '#2f6a5a'])]
    for n in range(9): f = -1 + .25 * n; y = 34 + (n % 3) * 9; esfera((v.x(f, y), y, -5.6), (9 * k, 6, 5.2 + (n % 2) * 1.1), vd[n % 3], deforma=lambda q, n=n: q * (1 + .12 * noise.noise(q * 2 + Vector((n * 3, 0, 0)))))
    for n, (f, z) in enumerate([(-.35, -.6), (.15, -1.0), (.5, -.3), (-.05, .3)]): nuvem((v.x(f, 30), 30, z), 1.5 * k, '#ffe3d6', .12, n)
    nuvem((v.x(-.95, 70), 70, 22 if not v.ret else 20), 5.2 * k, '#ffc6ae', .1, 11); nuvem((v.x(.98, 70), 70, 25 if not v.ret else 21), 5 * k, '#ffc6ae', .1, 12); nuvem((v.x(.55, 80), 80, 23), 2.2 * k, '#ffb3a6', .1, 13)
    p1, p2 = material('ped', '#d8a566', .85, .5, 5, h2='#a8733f'), material('ped2', '#b98650', .9, .55, 5, h2='#8a5c34'); ver = MUSGO()
    rq = ROCHA() if sol else p2; q = -6
    for n, (f, dy, t) in enumerate([(-1.02, .5, 1.9), (-.78, -.8, .95), (1.04, 0, 1.8), (.8, -1.3, .8), (-.6, -1.6, .5), (.6, -1.9, .42)]):
        rocha((v.x(f, q + dy), q + dy, -.5), (t * k, t * k, t * k * 1.05), rq, n + 11); t > .7 and copa((v.x(f, q + dy), q + dy + .3, t * k * .62 - .2), t * k * .5, ver, 6, n, .25)
    terreno(-40, 40, -14, 14, lambda x, y: -.55 + .16 * noise.noise(Vector((x * .6, y * .6, 5))) - .018 * max(0, y + 3) ** 1.6, material('chp', '#c99a62', .95, .6, 4, h2='#7f8a3f'))
    if not sol and not v.ret:
        for n, (x, z, t) in enumerate([(-.97, .3, 1.5), (-.83, -.1, 1.1)]):
            y = -7.4; X = v.x(x, y); bloco((X, y, z), (t, t, t), p1, .15); s_ = t * .26; es = material('glifo', '#8a5c34', .9, .2); c_ = [(-s_, s_), (s_, s_), (s_, -s_), (-s_ * .5, -s_), (-s_ * .5, s_ * .35), (s_ * .4, s_ * .35), (s_ * .4, -s_ * .35)]
            for a, b in zip(c_, c_[1:]): caixa((X + (a[0] + b[0]) / 2, y - t / 2 - .02, z + (a[1] + b[1]) / 2), (abs(a[0] - b[0]) + .07, .06, abs(a[1] - b[1]) + .07), es, rot=(0, 0, .15), chanfro=.01)
    for n, (f, dy, t) in enumerate([(-1, -2.8, .95), (-.84, -3.2, .7), (1, -2.8, .95), (.85, -3.2, .7)]): flores((v.x(f, q + dy), q + dy, -.6), t * (k + .1), 4, n + 3)

def trio():
    limpar(900, 1240, 56); B.luzes_boneco()
    rs = material('rochaT', '#8f7464', .85, .7, 5, h2='#5d4a42')
    rocha((0, .7, -2.55), (2.05, 1.5, 1.75), rs, 3, facetas=.2); rocha((-1.75, .3, -3.2), (1.1, .9, .9), rs, 5); rocha((1.75, .2, -3.25), (1.15, .9, .85), rs, 8)
    # cada um dos de trás tem a sua pedra, que sobe até aos pés
    rocha((-1.35, 1.75, -1.6), (1.05, .9, 1.9), rs, 11, facetas=.2); rocha((1.4, 1.6, -1.9), (1.05, .9, 1.9), rs, 14, facetas=.2)
    rocha((-1.3, 1.5, -.22), (1.05, .85, .46), rs, 12, facetas=.14); rocha((1.33, 1.35, -.56), (1.08, .85, .46), rs, 15, facetas=.14)
    B.boneco(1, 0, 'feliz', vazio((-1.25, 1.5, 1.25), (0, 0, -.12), .92), olhar=(.35, 0), esquerda='cima', direita='normal')
    B.boneco(2, 1, 'normal', vazio((1.3, 1.35, .95), (0, 0, .22), .95), olhar=(-.5, .1))
    B.boneco(0, 2, 'feliz', vazio((0, -.1, -.35), (0, .04, 0), 1.0))
    for x, t, n in [(-1.9, 1.0, 5), (1.9, 1.0, 5), (-1.0, .6, 3), (1.05, .55, 2)]: flores((x, -1.0, -4.0), t, n, int(x * 10))
    camara((0, -20, .6), (0, 0, -.62), orto=7.7)

def bau():
    limpar(620, 560, 48); B.luzes_boneco(); G = vazio((0, 0, 0), (0, 0, -.42)); m, o = material('mad', '#8a5228', .75, .6, 5, h2='#5d3417'), material('our', '#ffbf2a', .28, .15, 10, metal=.35)
    caixa((0, 0, .6), (2.6, 1.6, 1.2), m, G)
    for x in (-1.24, 0, 1.24): caixa((x, 0, .6), (.26, 1.7, 1.28), o, G)
    caixa((0, 0, 1.2), (2.72, 1.72, .16), o, G); caixa((0, 0, .06), (2.72, 1.72, .16), o, G); caixa((0, -.9, .95), (.42, .16, .5), o, G); esfera((0, -.99, .98), (.09, .05, .09), material('fur', '#3a2010', .8, 0), G)
    T = vazio((0, .8, 1.28), (-1.15, 0, 0)); T.parent = G  # tampa aberta
    for x0, l_, mm in [(-1.3, 2.6, m), (-1.37, .26, o), (-.13, .26, o), (1.11, .26, o)]:
        e = .0 if mm is m else .05; N = 18; vs = [(x0 + q * l_, -.8 + .8 * -math.cos(math.pi * n / N) * 1 * (1 + e), (.62 + e) * math.sin(math.pi * n / N)) for q in (0, 1) for n in range(N + 1)]; k = N + 1
        malha('t', vs, [(n, n + 1, k + n + 1, k + n) for n in range(N)], mm, pai=T).modifiers.new('g', 'SOLIDIFY').thickness = .12
    r = random.Random(2); mo = material('moeda', '#ffcf3f', .22, .1, metal=.45, emissao=.12)
    for n in range(120): a, d = r.uniform(0, 6.28), r.random() ** .5; torno([(0, 0), (.17, 0), (.19, .02), (.19, .05), (.17, .07), (0, .07)], mo, G, 20, (d * 1.1 * math.cos(a), d * .62 * math.sin(a), 1.2 + .38 * (1 - d * d) + r.uniform(0, .06)), (r.uniform(-.7, .7), r.uniform(-.7, .7), 0))
    for x, y, h, t in [(-.55, -.4, '#ff3f7a', .27), (.5, -.35, '#38c9ff', .24), (.1, 0, '#ff3f7a', .3)]: torno([(.001, -.5), (.75, .15), (.45, .5), (0, .5)], material('joia' + h, h, .08, 0, emissao=.25), G, 7, (x, y, 1.66), (.3, .2, 0), t * 1.3, liso=False)
    luz('POINT', (0, -.4, 2.2), 90, '#ffd76a', .5); camara((0, -14, 5), (0, .15, 1.35), orto=4.5)

def bandeira():
    limpar(420, 620, 48); B.luzes_boneco(); torno([(.07, 0), (.06, 5), (0, 5)], material('mad', '#8a5228', .75, .6, 5, h2='#5d3417'), p=(-1.2, 0, -2.4)); esfera((-1.2, 0, 2.65), .14, material('ouro', '#ffc21f', .28, .12, 12, metal=.25))
    n = 40; Y = lambda x: .28 * math.sin(x * 3.1) * x / 2; vs = [(-1.12 + 2.35 * i / n, Y(2.35 * i / n), 2.45 - .06 * (i / n) - 1.55 * j / 12 - .1 * math.sin(i / n * 5)) for i in range(n + 1) for j in range(13)]
    malha('b', vs, [(i * 13 + j, i * 13 + j + 1, i * 13 + j + 14, i * 13 + j + 13) for i in range(n) for j in range(12)], material('band', '#d92f36', .7, .3, 8)).modifiers.new('g', 'SOLIDIFY').thickness = .05
    P = lambda x, z: (x, Y(x + 1.12) - .07, z - .06 * (x + 1.12) / 2.35 - .1 * math.sin((x + 1.12) / 2.35 * 5)); tubo([P(*q) for q in [(-.62, 1.25), (-.35, 1.62), (-.2, 1.5), (.08, 2.02), (.3, 1.65), (.55, 1.25)]], .05, material('tinta', '#f5eddc', .9, .2)); rocha((-1.2, 0, -2.6), (.8, .6, .5), ROCHA(), 3)
    camara((0, -20, .6), (0, 0, .02), orto=6)

def gelo():  # parede de gelo facetada: o jogo corta-a em cacos
    limpar(1000, 1000, 48, False); r = random.Random(4); n = 11; passo = 9 / n
    m = material('gelo', '#8fd3ee', .16, .12, 4, .22, h2='#d3f2fb'); v = []
    for j in range(n + 1):
        for i in range(n + 1): v.append((-4.5 + (i + r.uniform(-.38, .38)) * passo * (1 if 0 < i < n else 1.2), r.uniform(-.34, .3), -4.5 + (j + r.uniform(-.38, .38)) * passo * (1 if 0 < j < n else 1.2)))
    fs = []
    for j in range(n):
        for i in range(n):
            a, b, c, d = j * (n + 1) + i, j * (n + 1) + i + 1, (j + 1) * (n + 1) + i + 1, (j + 1) * (n + 1) + i
            fs += [(a, b, c), (a, c, d)] if r.random() < .5 else [(a, b, d), (b, c, d)]
    malha('gelo', v, fs, m, liso=False); ar = material('bolha', '#f2fdff', .3, 0, emissao=.35)
    for _ in range(46): esfera((r.uniform(-4, 4), -.34, r.uniform(-4, 4)), (r.uniform(.02, .07),) * 3, ar, seg=12)
    s = bpy.context.scene; s.world.node_tree.nodes['Background'].inputs[0].default_value = cor('#a9d8f0'); s.world.node_tree.nodes['Background'].inputs[1].default_value = .42
    luz('AREA', (-5, -6, 6), 330, '#ffffff', 2); luz('AREA', (6, -4, -3), 130, '#7fb4ff', 3); camara((0, -20, 0), (0, 0, 0), orto=8)

def nevoa():
    limpar(700, 460, 40); B.luzes_boneco(); nuvem((0, 0, -.2), 1, '#eef1f6', .16, 7); camara((0, -20, .15), (0, 0, .1), orto=4.9)

def piramide():
    # o jogo põe os bonecos por cima; as medidas do .piramide no estilo.css saem destas
    limpar(1120, 1030, 56); B.luzes_boneco(); r = random.Random(5); P = math.radians(22)
    ouro = [material('pir1', '#e0a43c', .8, .6, 4, h2='#b87a24'), material('pir2', '#d2932f', .82, .6, 5, h2='#a9691f'), material('pir3', '#e8b24c', .8, .55, 4, h2='#c58a2e')]
    bordo, sulco = material('pirb', '#f0bd56', .75, .5, 6, h2='#d49a35'), material('pirs', '#9a5f1c', .85, .5, 6)
    H = .72
    for k in range(9):  # 9 níveis: a base e os 8 andares
        W, D = 10.4 - .92 * k, 8 - .9 * k; n = max(3, round(W / 1.5)); ws = [r.uniform(.8, 1.2) for _ in range(n)]; x = -W / 2
        for i, q in enumerate(ws):
            bw = q / sum(ws) * W; caixa((x + bw / 2, r.uniform(-.04, .04), (k + .43) * H), (bw * .975, D, .86 * H), ouro[(i + k) % 3], chanfro=.1); x += bw
        caixa((0, 0, (k + .92) * H), (W + .2, D + .2, .16 * H), bordo, chanfro=.05)
    for s_ in (-1, 1):  # gregas na base
        x0, z0, u = s_ * 3.55 - .9, .12, .12
        pts = [(0, 0), (0, 4), (5, 4), (5, 1), (2, 1), (2, 2.5), (3.5, 2.5), (3.5, 0), (12, 0), (12, 4), (7, 4), (7, 1), (10, 1), (10, 2.5), (8.5, 2.5)]
        for a, b in zip(pts, pts[1:]): caixa((x0 + (a[0] + b[0]) / 2 * u, -4.08, z0 + (a[1] + b[1]) / 2 * u), (abs(a[0] - b[0]) * u + .09, .1, abs(a[1] - b[1]) * u + .09), sulco, chanfro=.02)
    for i in range(4): caixa((0, -4.15 - .38 * i, -.14 - .28 * i), (2.5 + .22 * i, .5, .28), bordo if i % 2 else ouro[2], chanfro=.06)
    for s_ in (-1, 1): caixa((s_ * 1.75, -4.4, -.35), (.5, 1.5, 1.0), ouro[1], chanfro=.12)
    caixa((0, 0, -.65), (10.0, 7.6, 1.3), ouro[1], chanfro=.15)
    rg = material('pirrocha', '#8a6a58', .88, .6, 6, h2='#54423a')
    for s_ in (-1, 1):
        rocha((s_ * 4.6, -4.3, -.9), (1.15, 1.0, .85), rg, 3 + s_); rocha((s_ * 3.3, -4.6, -1.2), (.8, .7, .55), rg, 7 + s_)
        flores((s_ * 4.1, -5.2, -1.3), .6, 2, 9 + s_)
    ouro_c = material('coroa', '#ffc21f', .28, .12, 12, metal=.35)
    torno([(.62, 0), (.68, .06), (.66, .32), (.56, .32), (.56, 0)], ouro_c, p=(0, -.1, 9 * H))
    for i in range(7):
        a = 2 * math.pi * i / 7 - math.pi / 2; q = (.61 * math.cos(a), -.1 + .61 * math.sin(a), 9 * H + .3)
        torno([(.17, 0), (.001, .45)], ouro_c, p=q, seg=16); esfera((q[0], q[1], 9 * H + .77), .09, ouro_c)
    alvo = (0, 0, 1.85 / math.cos(P)); camara((0, -30 * math.cos(P), alvo[2] + 30 * math.sin(P)), alvo, orto=10.3)

CENAS = {'praia': praia, 'floresta': floresta, 'gruta': gruta, 'pico': pico, 'final': lambda w, h: pico(w, h, True)}
if __name__ == '__main__':
    saida, nome = sys.argv[1], sys.argv[2]; rapido = len(sys.argv) > 4
    if nome in ('trio', 'bau', 'bandeira', 'gelo', 'nevoa', 'piramide'): globals()[nome](); 
    else:
        w, h = (1920, 1080) if sys.argv[3] == 'l' else (900, 1600); limpar(w, h, 64, False); CENAS[nome](w, h)
    for o in bpy.data.objects:
        if o.type == 'LIGHT' and nome not in ('trio', 'bau', 'bandeira', 'gelo', 'nevoa', 'piramide'): o.visible_glossy = False
    s = bpy.context.scene
    if rapido: s.render.resolution_percentage = 45; s.cycles.samples = 16
    gravar(f'{saida}/{nome}-{sys.argv[3]}.png')
