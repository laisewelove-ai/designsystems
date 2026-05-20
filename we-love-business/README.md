# We Love Business — Design System

Design system oficial da **We Love Business (WLB)** — escola de criação de conteúdo com IA, fundada por Laise Mesquita.

---

## Paleta de cores

Tokens definidos em `tokens/colors-and-type.css` como CSS custom properties.

### Cores de marca

| Token | Valor | Uso |
|---|---|---|
| `--wlb-orange` | `#D97559` | Primária — destaque "business" |
| `--wlb-orange-deep` | `#B85C42` | Sombra / abóbada superior |
| `--wlb-orange-light` | `#F2B39A` | Wash quente, fundos |
| `--wlb-orange-soft` | `#F7C8B3` | Tint mais claro laranja |
| `--wlb-lilac-soft` | `#E4D4FA` | Tint mais claro lilás |
| `--wlb-lilac` | `#C7A5F3` | Secundária — acento "love" |
| `--wlb-lilac-mid` | `#9B7BC7` | Hover / lilás médio |
| `--wlb-lilac-deep` | `#6B3FA0` | Roxo profundo |
| `--wlb-purple-dark` | `#3D3654` | Sombra roxa (cúpula) |
| `--wlb-dark` | `#1E1B2E` | Texto / fundo escuro |
| `--wlb-beige` | `#F5EFE8` | Fundo neutro de página |
| `--wlb-white` | `#FFFCF8` | Branco quente |

### Tokens semânticos

| Token | Referência |
|---|---|
| `--fg-1` | `--wlb-dark` |
| `--fg-on-dark` | `--wlb-white` |
| `--bg-1` | `--wlb-beige` (página) |
| `--bg-2` | `--wlb-white` (card) |
| `--accent` | `--wlb-orange` |
| `--accent-2` | `--wlb-lilac` |
| `--accent-script` | `--wlb-orange` (Chalkiez — sempre laranja) |

---

## Tipografia

### Fontes

| Família | Arquivo | Uso |
|---|---|---|
| **Lufga** | `fonts/lufga-*.otf` (18 pesos + itálicos) | Corpo, títulos, UI — fonte principal |
| **Chalkiez** | `fonts/Chalkiez-Regular.otf` | Acento caligráfico / display; sempre em `--wlb-orange` |

Token CSS:
- `--font-sans: 'Lufga', ...` — uso geral
- `--font-script: 'Chalkiez', ...` — elementos de destaque

### Escala tipográfica

```
--fs-xs   12px    --fs-xl   28px
--fs-sm   14px    --fs-2xl  36px
--fs-base 16px    --fs-3xl  48px
--fs-md   18px    --fs-4xl  64px
--fs-lg   22px    --fs-5xl  88px
                  --fs-6xl  120px
```

Escala orientada para Instagram (carrosséis 1080×1350 px).

---

## Estrutura de pastas

```
we-love-business/
├── tokens/
│   └── colors-and-type.css     — todos os tokens (cores + tipo + espaçamento + sombras)
├── fonts/
│   ├── Chalkiez-Regular.otf
│   ├── lufga-regular.otf
│   ├── lufga-bold.otf
│   └── ... (18 arquivos total)
├── assets/
│   ├── logos/
│   │   ├── wlb-logo-dark.png
│   │   ├── wlb-logo-light.png
│   │   ├── wlb-logo-lilac-transparent.png
│   │   ├── wlb-logo-transparent-dark.png
│   │   ├── wlb-logo-transparent-light.png
│   │   └── wlb-umbrella.svg
│   ├── photos/
│   │   └── laise-01.jpg ... laise-13.jpg   — fotos institucionais da Laise
│   └── covers/
│       └── cover-*.png                      — capas de carrossel prontas
└── ui-kits/
    ├── course-landing/      — landing page de curso (HTML + JSX components)
    └── instagram-carousel/  — kit de carrossel IG (HTML + JSX slides)
```

---

## Como usar

```html
<!-- 1. Importar tokens -->
<link rel="stylesheet" href="../../we-love-business/tokens/colors-and-type.css">

<!-- 2. Usar variável -->
<style>
  .btn-primary {
    background: var(--wlb-orange);
    color: var(--wlb-white);
    font-family: var(--font-sans);
    font-weight: 700;
  }
  .stamp {
    font-family: var(--font-script);
    color: var(--accent-script);
  }
</style>
```

Para UI kits: abrir `ui-kits/course-landing/index.html` ou `ui-kits/instagram-carousel/index.html` diretamente no browser.
