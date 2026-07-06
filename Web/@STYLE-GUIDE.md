# TaskFlow — Style Guide

Guia de estilo para usar como referência ao construir as telas do Web e do Mobile. A ideia é manter consistência visual entre as duas plataformas, com pequenas adaptações para cada uma.

## 1. Paleta de cores

### Cor primária (marca)
```
primary-50   #EEF2FF
primary-100  #E0E7FF
primary-300  #A5B4FC
primary-500  #6366F1   ← cor principal de botões e destaques
primary-600  #4F46E5
primary-700  #4338CA
primary-900  #312E81
```

### Neutros (texto, fundos, bordas)
```
gray-50   #F9FAFB   fundo de página
gray-100  #F3F4F6   fundo de cards/listas
gray-200  #E5E7EB   bordas
gray-400  #9CA3AF   texto secundário/placeholder
gray-600  #4B5563   texto de apoio
gray-900  #111827   texto principal
white     #FFFFFF
```

### Cores de status/feedback
```
success-500  #22C55E   ações concluídas, confirmações
warning-500  #F59E0B   avisos, prazos próximos
danger-500   #EF4444   exclusão, erros, prazos vencidos
info-500     #3B82F6   informações neutras
```

### Cores de label (cards)
```
label-bug       #EF4444
label-feature   #6366F1
label-melhoria  #22C55E
label-nenhuma   #9CA3AF
```

## 2. Tipografia

Fonte recomendada: **Inter** (Google Fonts) — gratuita, legível, muito usada em produtos SaaS.

```
font-family: 'Inter', sans-serif;
```

### Escala tipográfica

| Estilo | Tamanho | Peso | Uso |
|--------|---------|------|-----|
| Display | 32px | 700 | Títulos de tela (raro) |
| H1 | 24px | 700 | Título do board |
| H2 | 20px | 600 | Título de seção, nome da lista |
| H3 | 16px | 600 | Título do card |
| Body | 14px | 400 | Texto padrão |
| Body Bold | 14px | 600 | Texto com ênfase |
| Caption | 12px | 400 | Datas, metadados, labels pequenas |
| Button | 14px | 600 | Texto de botões |

Line-height padrão: 1.5 para corpo de texto, 1.2 para títulos.

## 3. Espaçamento

Use uma escala baseada em múltiplos de 4px — facilita manter consistência:

```
space-1   4px
space-2   8px
space-3   12px
space-4   16px   ← padding padrão de cards
space-5   20px
space-6   24px   ← gap entre listas
space-8   32px
space-10  40px
space-12  48px
```

## 4. Bordas e sombras

```
radius-sm   4px    inputs pequenos, badges
radius-md   8px    botões, inputs
radius-lg   12px   cards de task
radius-xl   16px   modais, listas inteiras

shadow-sm   0 1px 2px rgba(0,0,0,0.05)        card em repouso
shadow-md   0 4px 6px rgba(0,0,0,0.1)         card sendo arrastado
shadow-lg   0 10px 15px rgba(0,0,0,0.1)       modais
```

## 5. Componentes principais

### Botão primário
- Fundo `primary-500`, texto branco, `radius-md`, padding `12px 20px`
- Hover: `primary-600`
- Disabled: `gray-200` com texto `gray-400`

### Botão secundário
- Fundo transparente, borda `gray-200`, texto `gray-900`
- Hover: fundo `gray-50`

### Botão destrutivo
- Fundo `danger-500`, texto branco
- Usado em "excluir board", "remover membro"

### Card (task)
- Fundo branco, `radius-lg`, `shadow-sm`
- Padding `space-3`
- Ao arrastar: `shadow-md` + leve rotação opcional (2deg) para feedback visual
- Label exibida como uma faixa colorida fina no topo do card (4px de altura) usando as cores de label

### Lista (coluna)
- Fundo `gray-100`, `radius-xl`
- Largura fixa de 280px (web) / 85% da tela (mobile, com scroll horizontal)
- Header com título + contador de cards + menu de opções (...)

### Avatar
- Circular, 32px (padrão) ou 24px (pequeno, em cards)
- Se não houver imagem, mostrar iniciais do nome sobre fundo `primary-100` com texto `primary-700`

### Badge de label
```
padding: 2px 8px
border-radius: radius-sm
font-size: 11px
font-weight: 600
texto: branco sobre a cor da label
```

### Modal
- Fundo `white`, `radius-xl`, `shadow-lg`
- Overlay: `rgba(0,0,0,0.5)`
- Largura máxima 480px (formulários) ou 720px (detalhe de card)

### Input
- Borda `gray-200`, `radius-md`, padding `10px 12px`
- Foco: borda `primary-500` + leve glow (`box-shadow: 0 0 0 3px rgba(99,102,241,0.1)`)
- Erro: borda `danger-500`, texto de erro abaixo em `danger-500` 12px

### Indicador de presença (tempo real)
- Pequeno círculo verde (`success-500`) sobreposto ao avatar quando o usuário está online no board
- Lista de avatares sobrepostos no header do board mostrando quem está vendo no momento

## 6. Estados visuais obrigatórios

Toda tela com dados assíncronos precisa contemplar:

- **Loading** — skeleton screens (retângulos cinza `gray-100` pulsando) ao invés de spinner sempre que possível
- **Vazio** — ilustração simples ou ícone + texto explicativo + call to action
- **Erro** — mensagem clara + botão de tentar novamente
- **Sucesso** — toast no canto superior direito, 3 segundos, fundo `success-500`

## 7. Drag and drop (web)

- Card sendo arrastado: opacidade 0.9, `shadow-md`, leve rotação 2deg
- Placeholder no destino: contorno tracejado `primary-300`, fundo `primary-50`
- Lista sendo arrastada: mesmo princípio, mas sem rotação

## 8. Diferenças Mobile

- Sem hover — usar `active` (toque) para feedback, com leve escala (0.97) na pressão
- Listas em scroll horizontal com snap
- Mover card: toque longo (~500ms) ativa o modo de arraste, ou alternativa mais simples — botão "mover" no card que abre um modal de seleção de lista/posição
- Tamanho mínimo de área tocável: 44x44px (diretriz de acessibilidade mobile)
- Bottom sheet no lugar de modal centralizado para formulários

## 9. Ícones

Sugestão: **Lucide** (web e mobile têm `lucide-react` e `lucide-react-native`) — mesmo estilo visual nas duas plataformas, mantendo consistência.

Ícones principais do produto:
- `LayoutGrid` — workspaces
- `Trello` ou `Columns3` — boards
- `Plus` — criar
- `MoreHorizontal` — menu de opções
- `Calendar` — prazo
- `MessageCircle` — comentários
- `Users` — membros
- `LogOut` — sair
- `Bell` — notificações

## 10. Tom de voz (microcopy)

- Direto e funcional, sem gírias
- Mensagens de erro explicam o que aconteceu e, quando possível, como resolver
- Confirmações de exclusão sempre nomeiam o item: "Excluir o board 'Sprint 12'?" em vez de "Tem certeza?"
- Estados vazios são acolhedores, não genéricos: "Nenhum card por aqui ainda. Crie o primeiro!" em vez de "Lista vazia"
