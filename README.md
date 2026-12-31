# Rumo ao Pico

Quiz de curiosidades para TV ou mesa, até 8 jogadores.

- Publicar: alojamento de ficheiros estáticos (ex.: GitHub Pages).
- Perguntas: `p-escolha.js` e `p-outras.js`. Testes: `node teste.js`.
- Bibliotecas (MIT): PeerJS e qrcode-generator.

## Visual

- `estilo.css`: cores, letras e medidas no topo (`:root`); depois um bloco por componente.
- `componentes.js`: percurso, cronómetro, cenário, placar, pirâmide e pódio. `ui.js` monta os ecrãs com eles.
- `arte/`: imagens próprias, geradas pelos ficheiros de `arte3d/` com o Blender (`pip install bpy pillow`):

```
python arte3d/bonecos.py renders/av todos 0 1
python arte3d/cenas.py renders praia l   # praia, floresta, gruta, pico, final · l ou r
python arte3d/exportar.py renders arte
```

- Letras: Baloo 2 e Nunito, licença SIL OFL (em `fontes/`).

## Origem das perguntas

Parte das perguntas de `p-mais.js` foi adaptada de [OpenTriviaQA](https://github.com/uberspot/OpenTriviaQA). Esse ficheiro é partilhado sob [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.pt).
