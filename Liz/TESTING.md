# 🧪 Guia de Testes - Portal da Doutora Love

## Checklist de Testes Manuais

### ✅ Página Inicial (`index.html`)

#### Visual
- [ ] Background animado com estrelas aparece
- [ ] Header com título e subtítulo está centralizado
- [ ] Mensagem de boas-vindas com efeito typing funciona (primeira visita)
- [ ] Mensagem motivacional aparece
- [ ] Botão "Nova Mensagem" gera nova mensagem
- [ ] Cards do menu (Quiz e Flashcards) aparecem lado a lado (desktop)
- [ ] Cards do menu empilham verticalmente (mobile)
- [ ] Estatísticas mostram valores corretos
- [ ] Footer aparece no final

#### Funcionalidade
- [ ] Clicar em "Quiz do Amor" leva para quiz.html
- [ ] Clicar em "Flashcards Médicos" leva para flashcards.html
- [ ] Botão "Nova Mensagem" muda a mensagem motivacional
- [ ] Hover nos cards mostra animação suave
- [ ] Easter egg (digite "love") funciona

### ✅ Quiz do Amor (`quiz.html`)

#### Visual
- [ ] Botão "Voltar" aparece e funciona
- [ ] Barra de progresso mostra corretamente
- [ ] Perguntas aparecem uma por vez
- [ ] 4 opções por pergunta
- [ ] Feedback visual ao selecionar (verde/vermelho)
- [ ] Tela de resultados mostra pontuação
- [ ] Painel de recompensas aparece

#### Funcionalidade
- [ ] Clicar em "Começar Quiz" inicia o quiz
- [ ] Selecionar resposta desabilita outros botões
- [ ] Resposta correta marca verde
- [ ] Resposta incorreta marca vermelho e mostra a correta
- [ ] Explicação aparece após responder
- [ ] Botão "Próxima Pergunta" avança
- [ ] Progresso é salvo (feche e abra novamente)
- [ ] Recompensas desbloqueiam baseado em pontuação
- [ ] Modal de recompensa aparece com animação
- [ ] Confetti/corações animam ao completar
- [ ] Botão "Resgatar" muda estado da recompensa
- [ ] Botão "Resetar" limpa progresso

#### Recompensas
- [ ] 100% desbloqueia 5 recompensas
- [ ] 80%+ desbloqueia 4 recompensas
- [ ] Estados: Bloqueado → Disponível → Resgatado → Concluído

### ✅ Flashcards (`flashcards.html`)

#### Visual
- [ ] Botão "Voltar" funciona
- [ ] Seletor de temas mostra todos os temas
- [ ] Cada tema mostra contador de cards
- [ ] Card flip 3D funciona ao clicar
- [ ] Frente mostra pergunta
- [ ] Verso mostra resposta
- [ ] Botões "Acertei" e "Errei" aparecem após virar
- [ ] Barra de progresso da sessão atualiza
- [ ] Estatísticas mostram valores corretos

#### Funcionalidade
- [ ] Clicar em tema inicia sessão de estudo
- [ ] Cards embaralham a cada sessão
- [ ] Clicar no card vira (flip 3D)
- [ ] Virar habilita botões de resposta
- [ ] "Acertei" avança para próximo card
- [ ] "Errou" adiciona card de volta para revisão
- [ ] SRS funciona (cards errados aparecem de novo)
- [ ] Progresso da sessão atualiza corretamente
- [ ] Ao terminar sessão, mostra modal de conclusão
- [ ] Estatísticas globais atualizam
- [ ] Estatísticas por tema atualizam
- [ ] Trocar de aba (Global/Por Tema) funciona
- [ ] Resetar estatísticas limpa tudo
- [ ] Progresso persiste ao fechar navegador

### ✅ Acessibilidade

#### Navegação por Teclado
- [ ] Tab navega entre elementos interativos
- [ ] Enter ativa botões
- [ ] Esc fecha modais
- [ ] Focus visible está claro (outline)
- [ ] Ordem de tabulação faz sentido

#### Semântica
- [ ] Usar inspetor: elementos semânticos (header, main, footer, nav, section)
- [ ] Headings em ordem (h1, h2, h3)
- [ ] Botões são `<button>` (não divs)
- [ ] Links são `<a>` com href

#### Screen Reader (opcional)
- [ ] Testar com NVDA/JAWS (Windows) ou VoiceOver (Mac)
- [ ] Alt text em ícones (se aplicável)
- [ ] Labels em inputs
- [ ] ARIA labels em elementos interativos

#### Contraste
- [ ] Usar [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [ ] Texto principal tem contraste 4.5:1 ou maior
- [ ] Texto grande tem contraste 3:1 ou maior

### ✅ Responsividade

#### Mobile (360px - 428px)
- [ ] Layout empilha verticalmente
- [ ] Texto é legível (não muito pequeno)
- [ ] Botões têm tamanho touch-friendly (mínimo 44x44px)
- [ ] Sem scroll horizontal
- [ ] Imagens/cards se ajustam

#### Tablet (768px - 1024px)
- [ ] Layout usa grid de 2 colunas onde apropriado
- [ ] Espaçamentos adequados
- [ ] Não parece nem mobile nem desktop

#### Desktop (1280px+)
- [ ] Layout usa largura máxima (container)
- [ ] Não fica muito esticado
- [ ] Hover effects funcionam

#### Teste em Dispositivos Reais
- [ ] iPhone/Android
- [ ] iPad/Tablet Android
- [ ] Laptop
- [ ] Monitor grande (se disponível)

### ✅ Navegadores

#### Chrome/Edge
- [ ] Todas as funcionalidades funcionam
- [ ] Animações suaves
- [ ] Sem erros no console

#### Firefox
- [ ] Todas as funcionalidades funcionam
- [ ] Compatibilidade de CSS

#### Safari (se disponível)
- [ ] Funcionalidades funcionam
- [ ] Prefixos CSS necessários

### ✅ Performance

#### Carregamento
- [ ] Página carrega em menos de 3 segundos
- [ ] CSS e JS carregam corretamente
- [ ] Sem flash de conteúdo não estilizado (FOUC)

#### Animações
- [ ] Animações são suaves (60fps)
- [ ] Sem travamentos ao interagir

#### LocalStorage
- [ ] Dados salvam corretamente
- [ ] Dados carregam ao reabrir
- [ ] Resetar limpa dados

### ✅ Dados

#### Quiz
- [ ] 10 perguntas carregam
- [ ] Todas as perguntas têm 4 opções
- [ ] Respostas corretas estão corretas
- [ ] Explicações aparecem

#### Flashcards
- [ ] 20 cards carregam
- [ ] 8 temas diferentes
- [ ] Perguntas e respostas aparecem
- [ ] Temas agrupam corretamente

### ✅ Edge Cases

#### Quiz
- [ ] Responder todas corretas (100%)
- [ ] Responder todas erradas (0%)
- [ ] Fechar no meio e reabrir (continua)
- [ ] Resetar e refazer

#### Flashcards
- [ ] Estudar 1 card
- [ ] Estudar todos os cards
- [ ] Errar todos
- [ ] Acertar todos
- [ ] Resetar estatísticas

#### Geral
- [ ] LocalStorage cheio (improvável, mas testar)
- [ ] JavaScript desabilitado (página mostra aviso)
- [ ] Conexão lenta (JSONs ainda carregam)

---

## 🛠️ Ferramentas de Teste

### Validadores
- [W3C HTML Validator](https://validator.w3.org/)
- [W3C CSS Validator](https://jigsaw.w3.org/css-validator/)

### Acessibilidade
- [WAVE](https://wave.webaim.org/)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Lighthouse](https://developers.google.com/web/tools/lighthouse) (Chrome DevTools)

### Performance
- [PageSpeed Insights](https://pagespeed.web.dev/)
- [GTmetrix](https://gtmetrix.com/)

### Responsividade
- [Responsively App](https://responsively.app/)
- Chrome DevTools Device Mode (F12 → Toggle Device Toolbar)

### Navegadores Testing
- [BrowserStack](https://www.browserstack.com/) (pago)
- [LambdaTest](https://www.lambdatest.com/) (freemium)

---

## 📝 Reportando Bugs

Se encontrar bugs, documente:

1. **O que você fez** (passos)
2. **O que esperava** acontecer
3. **O que aconteceu** realmente
4. **Screenshot** ou vídeo
5. **Navegador e versão**
6. **Tamanho da tela**
7. **Console errors** (F12 → Console)

---

## ✅ Teste Completo Passou?

Se todos os itens acima passarem, o Portal da Doutora Love está pronto para uso! 🎉

---

**Última atualização**: 2024-11-11  
**Versão testada**: 1.0.0

