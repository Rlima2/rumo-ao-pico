# Os oito bonecos, os sete acessórios e os três humores, em plasticina 3D.
from base import *
CORES = ['#ef4770', '#12b892', '#2f86dc', '#f5872a', '#8f55d8', '#86bf2a', '#ff93c4', '#3fc0dc']
PRETO, BRANCO = '#15121c', '#fffaf0'
suave = lambda t: max(0, min(1, t)) ** 2 * (3 - 2 * max(0, min(1, t)))

def f_ovo(v): return Vector((v.x * (1 - .13 * v.z), v.y * (1 - .1 * v.z), v.z * 1.08))
def f_bola(v): return Vector((v.x, v.y, v.z))
def f_sapo(v): return Vector((v.x * 1.1, v.y, v.z * .9 - .04))
def f_raposa(v): return Vector((v.x * (1.06 - .1 * v.z), v.y, v.z * .98))
def f_fantasma(v):
    z = v.z
    if z < 0:
        r = math.hypot(v.x, v.y) or 1; k = (1 + .1 * min(1, -z * 1.6)) * (.5 * (1 - suave(-z * 1.5)) * 0 + max(r, .92 * suave(-z * 2.4))) / r
        a = math.atan2(v.y, v.x); return Vector((v.x * k, v.y * k, z * 1.0 + .09 * math.cos(a * 7) * suave(-z)))
    return Vector((v.x, v.y, z * 1.12))
def f_gota(v):
    t = suave((v.z - .1) / .9); k = 1 - .62 * t * t
    return Vector((v.x * k, v.y * k, v.z + .62 * t ** 2.6))
FORMAS = [f_ovo, f_bola, f_sapo, f_raposa, f_fantasma, f_bola, f_ovo, f_gota]
# olhos: (altura, afastamento, raio); topo: altura do cimo da cabeça
OLHOS = [(.3, .33, .27), (.32, 0, .47), (.8, .45, .3), (.24, .35, .25), (.36, .32, .26), (.16, .34, .26), (.26, .33, .26), (.14, .33, .26)]
TOPO = [1.05, 1.0, .84, .96, 1.1, .98, 1.05, 1.5]

def orelha(pontos, raios, mat, pai): return tubo(pontos, 1, mat, pai, raios)
def folha(p, comp, larg, mat, pai, rot):
    n, m = 14, 6; vs, fs = [], []
    for i in range(n + 1):
        t = i / n; w = larg * math.sin(math.pi * t ** .8) * (1 - .15 * t)
        for j in range(-m, m + 1): u = j / m; vs.append((u * w, -.12 * comp * math.sin(t * 2.2) + .22 * w * abs(u), t * comp))
    for i in range(n):
        for j in range(2 * m): a = i * (2 * m + 1) + j; fs.append((a, a + 1, a + 2 * m + 2, a + 2 * m + 1))
    o = malha('folha', vs, fs, mat, pai=pai); o.location = p; o.rotation_euler = rot
    o.modifiers.new('g', 'SOLIDIFY').thickness = .05; o.modifiers.new('s', 'SUBSURF').render_levels = 1
    return o

def boneco(i, acess=0, humor='normal', pai=None, bracos=True, mochila=False, olhar=(0, 0), direita=None, esquerda=None):
    G = vazio(); G.parent = pai
    pele = material('pele', CORES[i], .58, .3, 10, sss=.12)
    creme, preto, branco = material('creme', '#fbe6b8', .55, .2), material('preto', PRETO, .16, 0), material('branco', BRANCO, .14, 0)
    corpo = esfera((0, 0, 0), (1, .9, 1), pele, G, deforma=FORMAS[i], seg=96)
    bpy.context.view_layer.update()
    def sobre(x, z, fora=0):  # ponto na superfície da frente do corpo
        inv = corpo.matrix_world.inverted(); o = inv @ (corpo.matrix_world @ Vector((x, 0, z))); o.y = -5
        ok, h, nrm, _ = corpo.ray_cast(o, Vector((0, 1, 0)))
        if not ok: h = Vector((x, -.2, z))
        return Vector((h.x, h.y * .9 - fora, h.z))
    y0, d, r = OLHOS[i]; topo = TOPO[i]
    # pormenores de cada bicho
    if i == 0:
        for s in (-1, 1): orelha([(s * .5, 0, .72), (s * .72, 0, 1.02), (s * .66, -.03, 1.34)], [.2, .13, .02], creme, G)
    elif i == 1:
        tubo([(0, 0, .9), (.03, 0, 1.2), (0, 0, 1.42)], .045, pele, G); esfera((0, 0, 1.52), .14, material('amarelo', '#ffc52e', .4, .15), G)
    elif i == 2:
        for s in (-1, 1): esfera((s * .45, -.1, .78), .4, pele, G)
    elif i == 3:
        for s in (-1, 1):
            orelha([(s * .52, 0, .6), (s * .68, 0, .98), (s * .74, -.02, 1.38)], [.34, .23, .03], pele, G)
            orelha([(s * .53, -.18, .74), (s * .66, -.14, 1.0), (s * .72, -.07, 1.24)], [.2, .13, .02], creme, G)
        esfera((0, -.86, -.12), (.42, .16, .28), creme, G); esfera(sobre(0, .02, .12), (.09, .07, .065), preto, G)
    elif i == 4:
        for s in (-1, 1): esfera((s * .62, 0, .88), .27, pele, G)
    elif i == 5:
        for k, (a, cr) in enumerate([(-.85, '#4fa02d'), (.75, '#6fc441'), (0, '#5cb338')]):
            folha((0, -.03 * k, .9), .95 if k < 2 else .62, .27, material('folha', cr, .5, .15), G, (.15 * (k == 2), a, 0))
    elif i == 6:
        for s in (-1, 1):
            orelha([(s * .3, 0, .85), (s * .42, 0, 1.35), (s * .42, 0, 1.68), (s * .4, 0, 1.86)], [.17, .24, .17, .02], pele, G)
            orelha([(s * .31, -.13, 1.0), (s * .42, -.17, 1.35), (s * .4, -.12, 1.66)], [.08, .13, .02], material('rosa', '#ffd5e6', .6, .15), G)
    # pés e braços
    pe = material('pele', CORES[i], .58, .3, 10, sss=.12)
    if i != 4:
        for s in (-1, 1): esfera((s * .42, -.18, -1.0), (.3, .4, .2), pe, G)
    if bracos:
        poses = {'feliz': 'cima', 'triste': 'baixo'}
        for s, pose in ((1, direita), (-1, esquerda)):
            pose = pose or poses.get(humor, 'normal')
            pts = {'cima': [(s * .85, -.1, .05), (s * 1.2, -.22, .3), (s * 1.3, -.3, .75)], 'baixo': [(s * .85, -.1, -.1), (s * 1.05, -.2, -.4), (s * .98, -.32, -.68)],
                   'normal': [(s * .88, -.12, -.12), (s * 1.12, -.28, -.3), (s * 1.12, -.5, -.42)], 'anca': [(s * .85, -.1, .02), (s * 1.28, -.15, -.18), (s * .92, -.55, -.42)]}[pose]
            tubo(pts, 1, pe, G, [.17, .165, .17]); esfera(pts[-1], .215, pe, G)
    # olhos
    for dx in ((-d, d) if d else (0,)):
        yo = -.1 - .33 if i == 2 else sobre(dx, y0).y + r * .42
        c = Vector((dx, yo, y0)); esfera(c, (r, r * .8, r), branco, G)
        q = Vector((olhar[0] * .3 + (.0 if not dx else -.1 * dx / d), -1, olhar[1] * .3 + (.0 if humor != 'triste' else -.22))).normalized()
        def disco(rel, tam, mat, avanco):
            b = c + Vector((q.x * r, q.y * r * .8, q.z * r)) * avanco
            o = esfera(b, (tam, tam * .34, tam), mat, G); o.rotation_euler = Vector((q.x, q.y, q.z)).to_track_quat('-Y', 'Z').to_euler(); return o
        disco(0, r * .56, preto, .9)
        brilho = material('brilho', '#ffffff', .2, 0, emissao=1.2)
        esfera(c + Vector((q.x * r + r * .2, -r * .8 * 1.1, q.z * r + r * .24)), r * .15, brilho, G); esfera(c + Vector((q.x * r - r * .17, -r * .8 * 1.09, q.z * r - r * .2)), r * .07, brilho, G)
        if humor == 'triste':  # pálpebra descaída
            s = 1 if dx >= 0 else -1
            o = esfera(c + Vector((0, .0, .02)), (r * 1.1, r * .92, r * 1.1), pe, G, deforma=lambda v: Vector((v.x, v.y, max(v.z, .42 - .3 * v.x * (s if d else 0)))))
    # bochechas e boca
    if i not in (3,):
        for s in (-1, 1): esfera(sobre(s * (.62 if d else .66), y0 - r - .1 if i != 2 else .18, -.05), (.15, .06, .1), material('bochecha', '#ff7d9d', .7, 0), G)
    yb = {2: .2, 3: -.22}.get(i, y0 - r - .16 if d else y0 - r - .1)
    def linha(pts, esp, m): tubo([sobre(x, z, .0) for x, z in pts], esp, m, G)
    boca = material('boca', '#4a0d22', .5, 0)
    if humor == 'triste': linha([(-.2, yb - .16), (-.1, yb - .07), (0, yb - .04), (.1, yb - .07), (.2, yb - .16)], .034, boca)
    elif humor == 'feliz' or i in (1, 7):
        L, A = (.36, .4) if humor == 'feliz' else (.28, .28)
        n, m = 24, 10; vs, fs = [], []
        def ponto(u, v): x = L * u; topo_ = yb + .05 * u * u; f = topo_ - A * math.sqrt(max(0, 1 - u * u)) * .98; return x, topo_ + (f - topo_) * v
        for a in range(n + 1):
            for b in range(m + 1): x, z = ponto(a / n * 2 - 1, b / m); vs.append(sobre(x, z, .012))
        for a in range(n):
            for b in range(m): k = a * (m + 1) + b; fs.append((k, k + 1, k + m + 2, k + m + 1))
        malha('boca', vs, fs, boca, pai=G)
        borda = [sobre(*ponto(a / 12 * 2 - 1, 0), .01) for a in range(13)] + [sobre(*ponto(1 - a / 12 * 2, 1), .01) for a in range(1, 12)]
        tubo(borda, .032, pe, G, fechado=True)
        esfera(sobre(0, yb - A * .72, -.02), (L * .55, .07, A * .24), material('lingua', '#ff6f87', .5, .1), G)
    else:
        l = .36 if i == 2 else .22
        linha([(-l, yb), (-l * .5, yb - .1), (0, yb - .135), (l * .5, yb - .1), (l, yb)], .034, boca)
        if i == 6:
            for s in (-1, 1): caixa(sobre(s * .062, yb - .2, .03), (.115, .05, .15), branco, G, chanfro=.03)
        if i == 4:
            for s in (-1, 1): torno([(.055, 0), (.03, -.08), (.003, -.13)], branco, G, 12, sobre(s * .12, yb - .1, .03))
    acessorio(acess, i, G, sobre)
    if mochila: por_mochila(G, sobre)
    return G

def acessorio(a, i, G, sobre):
    y0, d, r = OLHOS[i]; t = TOPO[i]
    if i == 2 and a in (1, 2, 6): t = 1.0
    if i == 7: t = 1.12
    larg = {7: .74, 2: 1.05}.get(i, 1)
    H = vazio((0, .02, t), (-.06, 0, 0), larg); H.parent = G
    if a == 1:  # cartola
        roxo = material('cartola', '#33244f', .7, .3, 14)
        torno([(0, -.12), (.86, -.14), (.9, -.09), (.86, -.05), (.5, -.03), (.47, .1), (.5, .55), (.55, .68), (.5, .73), (0, .73)], roxo, H); torno([(.5, -.02), (.525, .0), (.515, .17), (.48, .18)], material('fita', '#d8364a', .5, .2), H)
    elif a == 2:  # coroa
        ouro = material('ouro', '#ffc21f', .28, .12, 12, metal=.25); n = 5; vs, fs, N = [], [], 100
        for k in range(N):
            f = 2 * math.pi * k / N - math.pi / 2; pico = abs(((k / N * n * 1.0 + .5) % 1) - .5) * 2; h = .2 + .36 * (pico ** 1.15); R = .6
            vs += [(R * math.cos(f), R * math.sin(f), -.2), ((R + .1 * h) * math.cos(f), (R + .1 * h) * math.sin(f), h)]
        for k in range(N): a0, b0 = 2 * k, 2 * ((k + 1) % N); fs.append((a0, b0, b0 + 1, a0 + 1))
        o = malha('coroa', vs, fs, ouro, pai=H); o.modifiers.new('g', 'SOLIDIFY').thickness = .07; b = o.modifiers.new('b', 'BEVEL'); b.width = .015; b.segments = 2
        torno([(.6, -.22), (.65, -.19), (.65, -.12), (.6, -.09)], ouro, H)
        for k in range(n):
            f = 2 * math.pi * (k + .0) / n - math.pi / 2; f2 = f + math.pi / n
            esfera((.66 * math.cos(f), .66 * math.sin(f), .02), (.085, .085, .1), material('gema' + str(k % 2), ['#e5324b', '#2f8fe6'][k % 2], .12, 0), H)
            esfera((.66 * math.cos(f2), .66 * math.sin(f2), .58), .075, ouro, H)
    elif a == 3:  # óculos
        aro = material('aro', '#17141f', .3, 0)
        for dx in ((-d, d) if d else (0,)):
            y = (-.43 if i == 2 else sobre(dx, y0).y + r * .42) - r * .72; R = r + .07
            o = tubo([(R * math.cos(k * math.pi / 6), 0, R * math.sin(k * math.pi / 6)) for k in range(12)], .05, aro, G, fechado=True); o.location = (dx, y, y0)
        if d: tubo([(-d + r + .05, y, y0 + .03), (0, y - .03, y0 + .08), (d - r - .05, y, y0 + .03)], .04, aro, G)
        for s in (-1, 1): tubo([(s * (d + r + .06), y, y0 + .03), (s * max(.93, d + r + .1), y + .3, y0 + .06), (s * .93, .1, y0 + .06)], .035, aro, G)
    elif a == 4:  # laço
        v = material('laco', '#e8384f', .5, .25); L = vazio((.42 * larg, -.34, t - .06), (.25, .35, 0)); L.parent = G
        for s in (-1, 1): esfera((s * .27, 0, 0), (.27, .13, .22), v, L, deforma=lambda q, s=s: Vector((q.x, q.y, q.z * (.45 + .55 * suave((q.x * s + 1) / 1.6)))))
        esfera((0, -.05, 0), .115, material('no', '#ff6b7c', .5, .2), L)
    elif a == 5:  # auscultadores
        l, e = material('banda', '#7a68d6', .4, .15), material('almofada', '#4c3fa0', .7, .25); z = min(y0, .35); R = 1.02
        topo_ = {2: 1.2, 7: 1.32}.get(i, t + .1)
        tubo([(-R, 0, z), (-R * .88, 0, z + (topo_ - z) * .68), (0, 0, topo_), (R * .88, 0, z + (topo_ - z) * .68), (R, 0, z)], .075, l, G)
        for s in (-1, 1): esfera((s * R, -.02, z - .05), (.16, .3, .34), e, G); esfera((s * (R + .12), -.02, z - .05), (.08, .2, .24), l, G)
    elif a == 6:  # explorador
        p = material('chapeu', '#c79a5b', .75, .35, 16)
        torno([(0, -.16), (.9, -.2), (.95, -.16), (.9, -.12), (.6, -.05), (.57, .12), (.46, .34), (.2, .45), (0, .46)], p, H); torno([(.6, -.06), (.625, -.03), (.605, .07), (.57, .08)], material('fita2', '#6f4a26', .6, .2), H)

def por_mochila(G, sobre):
    c, f = material('couro', '#6b3a26', .65, .4, 12), material('rolo', '#d9982f', .7, .3, 12)
    esfera((0, .85, -.05), (.72, .42, .78), c, G)
    for s in (-1, 1): tubo([(s * .55, .5, .75), sobre(s * .74, .5, .02), sobre(s * .87, .12, .02), sobre(s * .84, -.3, .02), (s * .7, .4, -.72)], .075, c, G)
    n = [(.17 * t / 14 * math.cos(t * .9) * 1.7, 0, .17 * t / 14 * math.sin(t * .9) * 1.7) for t in range(2, 16)]
    r = vazio((-.98, .55, -.5)); r.parent = G
    torno([(0, -.3), (.27, -.3), (.31, -.25), (.31, .25), (.27, .3), (0, .3)], f, r, rot=(math.pi / 2, 0, 0)); o = tubo([(x, -.31, z) for x, _, z in n], .028, material('rolo2', '#9c6516', .7, .2), r)

def luzes_boneco():
    s = bpy.context.scene; s.world.node_tree.nodes['Background'].inputs[0].default_value = cor('#9db8d8'); s.world.node_tree.nodes['Background'].inputs[1].default_value = .55
    luz('AREA', (-3.5, -5, 5), 420, '#fff0d8', 2.5); luz('AREA', (5, -2, 1.5), 130, '#a9c8ff', 3); luz('AREA', (1.5, 5, 4), 380, '#ffd9a0', 2)

if __name__ == '__main__':
    import sys, os
    saida, tarefa = sys.argv[1], sys.argv[2]
    if tarefa == 'teste':
        limpar(1600, 900, 24); luzes_boneco()
        for i in range(8): boneco(i, [2, 0, 1, 3, 4, 5, 6, 2][i], ['normal', 'feliz', 'triste'][i % 3], vazio((-4.2 + (i % 4) * 2.8, 0, 1.75 - (i // 4) * 3.4)))
        camara((0, -20, 1.2), (0, 0, .15), orto=7.2); gravar(saida + '/teste.png')
    else:  # avatares: <parte> <total>
        parte, total = int(sys.argv[3]), int(sys.argv[4]); n = 0
        for i in range(8):
            for a in range(7):
                for h in ('normal', 'feliz', 'triste'):
                    n += 1; f = f'{saida}/b{i}{a}{h[0]}.png'
                    if n % total != parte or os.path.exists(f): continue
                    limpar(300, 360, 32); bpy.context.scene.render.threads_mode = 'FIXED'; bpy.context.scene.render.threads = 1
                    luzes_boneco(); boneco(i, a, h); camara((0, -20, 1.6), (0, 0, .28), orto=3.36); gravar(f)
