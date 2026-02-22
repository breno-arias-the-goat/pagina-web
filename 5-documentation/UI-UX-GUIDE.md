# UI/UX Guidelines — Uni-Ball Design System

## Hierarquia Visual

Use estes princípios para tomar decisões de layout de forma consistente.

### Tamanho transmite importância
- Títulos principais (`text-h1`, 48px) para a mensagem central da página
- Subtítulos (`text-h2`, 36px) para agrupar seções
- Body (`text-body`, 16px) para o conteúdo

### Cor transmite ação
- **Preto** → ação primária (comprar, confirmar)
- **Cinza/ghost** → ação secundária (cancelar, voltar)
- **Ouro** → destaque premium

### Espaçamento transmite relacionamento
- Elementos próximos pertencem ao mesmo grupo
- Elementos distantes são grupos diferentes
- Use sempre valores da escala: xs/sm/md/lg/xl/2xl/3xl/4xl

---

## Estados de Componentes

### Botões

| Estado | Visual |
|---|---|
| Default | Fundo preto, texto branco |
| Hover | Fundo `#1A1A1A`, sombra md |
| Active | Fundo `#000`, sombra sm (leve compressão) |
| Focus | Ring de 2px dourado |
| Disabled | Fundo cinza claro, texto cinza |
| Loading | Spinner no lugar do texto |

### Inputs

| Estado | Borda | Sombra |
|---|---|---|
| Default | `--color-border-light` | none |
| Focus | `--color-primary-black` | inset |
| Error | `--color-semantic-error` | inset vermelho |
| Success | `--color-semantic-success` | none |
| Disabled | `--color-disabled` | none |

### Cards

| Estado | Sombra | Transform |
|---|---|---|
| Default | `--shadow-sm` | none |
| Hover | `--shadow-md` | `translateY(-4px)` |
| Active | `--shadow-xs` | `translateY(0)` |

---

## Acessibilidade

### Contraste
- Texto sobre fundo branco: mínimo **4.5:1**
- Elementos gráficos: mínimo **3:1**
- Verificar sempre com: [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)

### Tamanhos
- Texto mínimo: **16px** (body)
- Alvo de clique mínimo: **44×44px** (todos os botões, links, checkboxes)

### Navegação por teclado
- Todo elemento interativo deve ser focável via `Tab`
- Focus visível sempre presente (não usar `outline: none` sem substituição)
- Ordem de tabulação lógica: da esquerda para direita, de cima para baixo
- Atalho: `Escape` fecha modais, dropdowns e popovers

### ARIA
- Imagens decorativas: `aria-hidden="true"`
- Imagens informativas: `alt` descritivo
- Ícones sem texto: `aria-label` no elemento clicável
- Formulários: `<label>` associado via `for`/`id`

---

## Hierarquia de Botões

Nunca coloque dois botões primários lado a lado:
- ✅ Primário + Secundário
- ✅ Primário + Ghost
- ❌ Primário + Primário

---

## Responsividade

| Breakpoint | Largura | Ajustes |
|---|---|---|
| Mobile | 375px | 1 coluna, fonte H1 → 32px |
| Tablet | 768px | 2 colunas, font scale normal |
| Desktop | 1024px+ | Layout completo, max-width 1280px |

---

## Validação

Use estas ferramentas antes de cada entrega:
- **Lighthouse** (Chrome DevTools) → Accessibility score ≥ 90
- **WAVE** (browser extension) → 0 erros de contraste
- **Keyboard navigation** → navegar a página inteira sem mouse
