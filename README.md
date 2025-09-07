# Jogo do Tetris

Um jogo completo do Tetris desenvolvido em HTML, CSS e JavaScript puro.

## Como Jogar

1. Abra o arquivo `index.html` em qualquer navegador web moderno
2. Clique no botão "Iniciar Jogo" para começar
3. Use as seguintes teclas para controlar as peças:

### Controles

- **Seta Esquerda (←)**: Move a peça para a esquerda
- **Seta Direita (→)**: Move a peça para a direita
- **Seta Baixo (↓)**: Acelera a queda da peça
- **Seta Cima (↑) ou Espaço**: Rotaciona a peça 90° no sentido horário
- **Tecla S**: Queda rápida (hard drop) - a peça desce instantaneamente

## Objetivo

O objetivo do Tetris é completar linhas horizontais movendo e rotacionando as peças que caem (tetrominós). Quando uma linha é completamente preenchida, ela desaparece e você ganha pontos. O jogo termina quando as peças se acumulam até o topo da tela.

## Pontuação

- Cada linha eliminada vale 100 pontos
- Eliminar múltiplas linhas simultaneamente dá pontuação exponencial
- A velocidade do jogo aumenta gradualmente conforme você elimina linhas

## Peças do Tetris (Tetrominós)

O jogo inclui todas as 7 peças clássicas do Tetris:
- **I** (Linha) - Vermelha
- **O** (Quadrado) - Verde
- **T** (Formato T) - Azul
- **S** (Formato S) - Amarela
- **Z** (Formato Z) - Magenta
- **J** (Formato J) - Ciano
- **L** (Formato L) - Laranja

## Recursos

- ✅ Todas as 7 peças clássicas do Tetris
- ✅ Rotação completa das peças
- ✅ Detecção de colisão precisa
- ✅ Eliminação automática de linhas completas
- ✅ Sistema de pontuação
- ✅ Aumento gradual de velocidade
- ✅ Interface visual atrativa
- ✅ Controles responsivos
- ✅ Compatível com todos os navegadores modernos

## Estrutura dos Arquivos

```
tetris_game/
├── index.html          # Arquivo principal HTML
├── css/
│   └── style.css       # Estilos do jogo
├── js/
│   └── script.js       # Lógica do jogo
└── README.md           # Este arquivo
```

## Compatibilidade

Este jogo funciona em qualquer navegador web moderno que suporte:
- HTML5 Canvas
- JavaScript ES6+
- CSS3

Testado e compatível com:
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## Desenvolvimento

O jogo foi desenvolvido usando apenas tecnologias web padrão:
- **HTML5**: Estrutura da página e elemento Canvas
- **CSS3**: Estilização e layout responsivo
- **JavaScript**: Lógica do jogo, controles e animações

Não há dependências externas - o jogo funciona completamente offline!

---

Divirta-se jogando Tetris! 🎮

