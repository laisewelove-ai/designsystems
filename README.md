# We Love — Design Systems

Mono-repo de design systems das marcas We Love. Cada marca vive em sua própria subpasta e mantém tokens, fontes, assets e UI kits independentes.

## Marcas

| Pasta | Marca | Status |
|---|---|---|
| [`we-love-business/`](we-love-business/README.md) | We Love Business (WLB) | Pronto |
| [`we-love-chile/`](we-love-chile/) | We Love Chile (WLC) | Em breve |
| [`we-love-homes/`](we-love-homes/) | We Love Homes (WLH) | Em breve |

## Estrutura geral

```
designsystems/
├── <marca>/
│   ├── README.md          — visão geral do design system da marca
│   ├── tokens/            — CSS custom properties (cores, tipo, espaçamento)
│   ├── fonts/             — arquivos de fonte (.otf / .woff2)
│   ├── assets/
│   │   ├── logos/         — logotipos em variações de cor/fundo
│   │   ├── photos/        — fotos institucionais
│   │   └── covers/        — capas de carrossel e templates
│   └── ui-kits/           — componentes HTML prontos para uso
└── ...
```

## Como usar

Para importar os tokens WLB em qualquer projeto HTML:

```html
<link rel="stylesheet" href="path/to/we-love-business/tokens/colors-and-type.css">
```

Para projetos que referenciam fontes, ajuste o caminho de `url('./fonts/...')` dentro do CSS para refletir a localização relativa dos arquivos `.otf`.
