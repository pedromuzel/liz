# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [1.0.0] - 2024-11-11

### 🎉 Lançamento Inicial

#### Adicionado

##### Funcionalidades Principais
- ✨ **Página Inicial** com mensagem de boas-vindas animada
- 💘 **Quiz do Amor** com 10 perguntas personalizadas
- 🩺 **Flashcards Médicos** com 20 cards em 8 especialidades
- 💾 Sistema completo de persistência com localStorage
- 🎁 Sistema de recompensas desbloqueáveis no quiz

##### Quiz do Amor
- Múltipla escolha com 4 opções por pergunta
- Feedback imediato após cada resposta
- Barra de progresso visual
- Sistema de pontuação e porcentagem
- Desbloqueio de recompensas baseado em performance
- Painel de gerenciamento de recompensas (3 estados: disponível, resgatado, concluído)
- Tela de resultados com mensagem personalizada
- Opção de refazer quiz e resetar progresso
- Animações de confetti e corações

##### Flashcards Médicos
- 8 especialidades: Pediatria, Dermatologia, Cardiologia, Neurologia, Obstetrícia, Anatomia, Emergência, Clínica Geral
- Seletor de temas com contador de cards
- Efeito flip 3D nos cards (clique para virar)
- Sistema SRS (Spaced Repetition System) simplificado
- Filas de revisão: soon (prioritário), later (revisar), mastered (dominado)
- Botões "Acertei" e "Errei" para feedback
- Estatísticas globais: total estudado, acertos, erros, precisão
- Estatísticas por tema detalhadas
- Progresso da sessão com barra visual
- Opção de estudar todos os temas ou tema específico
- Reset de estatísticas

##### Mensagens e Motivação
- 15 mensagens motivacionais personalizadas
- Botão para gerar nova mensagem
- Mensagens específicas no quiz baseadas na pontuação
- Mensagem de conclusão de sessão nos flashcards

##### UI/UX
- Design mobile-first responsivo (360px a 2560px)
- Paleta de cores carinhosa: rosa (#ff6b9d), lilás (#b794f6), dourado (#fbbf24)
- Tipografia Poppins via Google Fonts
- Microinterações e hover effects
- Transições suaves em todos os elementos
- Ícones SVG inline otimizados
- Cards com sombras e gradientes
- Background animado com estrelas

##### Animações
- Efeito typing na mensagem de boas-vindas
- Fade in/out, fade in up/down
- Bounce, pulse, shake, heartbeat
- Flip 3D para flashcards
- Confetti animado
- Corações flutuantes
- Progress bar animada
- Números animados (contadores)

##### Acessibilidade
- HTML5 semântico (header, main, nav, section, footer)
- Navegação completa por teclado
- Focus visible em todos os elementos interativos
- Suporte a prefers-reduced-motion
- Suporte a prefers-contrast (alto contraste)
- Labels e atributos ARIA apropriados
- Contraste de cores WCAG AA

##### Persistência de Dados
- Estado do quiz (pergunta atual, pontuação, respostas)
- Recompensas desbloqueadas e resgatadas
- Estatísticas de flashcards (global e por tema)
- Progresso de flashcards e filas SRS
- Primeira visita e preferências do usuário
- Contador de visitas

##### Código
- JavaScript ES6+ modular
- 5 módulos separados: app.js, quiz.js, flashcards.js, storage.js, ui.js
- SASS organizado em 5 partials + main
- Sistema de variáveis e mixins SASS
- Funções utilitárias (shuffle, debounce, formatters)
- Tratamento de erros com try/catch
- Async/await para carregamento de JSON
- Sistema de modal reutilizável
- Toast notifications

##### Extras
- Easter egg (digite "love" em qualquer página)
- Analytics básico (contagem de visitas)
- Print styles otimizados
- Preparado para PWA (estrutura para service worker)

#### Documentação
- README.md completo com instruções detalhadas
- CHANGELOG.md para histórico de versões
- Comentários extensivos no código
- JSDoc em funções principais
- Guia de personalização
- Checklist de testes
- Instruções de deploy (GitHub Pages, Netlify, Vercel)

#### Dados de Exemplo
- 10 perguntas românticas no quiz
- 20 flashcards médicos variados
- 5 recompensas personalizadas
- 15 mensagens motivacionais

#### Estrutura de Arquivos
```
✅ index.html, quiz.html, flashcards.html
✅ data/quiz_questions.json, flashcards.json
✅ js/app.js, quiz.js, flashcards.js, storage.js, ui.js
✅ styles/main.scss + 5 partials
✅ README.md, CHANGELOG.md
✅ package.json (opcional para build SASS)
```

---

## [Futuro] - Planejado

### Melhorias Planejadas

#### Backend (Opcional)
- [ ] API REST com Node.js + Express
- [ ] Banco de dados SQLite para persistência
- [ ] Autenticação simples com JWT
- [ ] Sincronização multi-dispositivo
- [ ] Endpoints para salvar/carregar progresso

#### Funcionalidades
- [ ] Modo escuro/claro com toggle
- [ ] PWA completo com service worker
- [ ] Funcionamento offline
- [ ] Notificações push de motivação
- [ ] Export de estatísticas em CSV
- [ ] Import de flashcards via CSV
- [ ] Integração com Google Sheets
- [ ] Compartilhar resultados do quiz
- [ ] Adicionar novos temas de flashcards dinamicamente
- [ ] Sistema de conquistas/badges
- [ ] Gráficos de progresso
- [ ] Histórico de sessões de estudo

#### UI/UX
- [ ] Animações mais elaboradas
- [ ] Sons opcionais para feedback
- [ ] Temas visuais alternativos
- [ ] Modo de leitura noturna
- [ ] Personalização de paleta de cores
- [ ] Avatar/foto de perfil
- [ ] Tutorial interativo na primeira visita

#### Melhorias Técnicas
- [ ] Testes automatizados (Jest)
- [ ] CI/CD com GitHub Actions
- [ ] Otimização de bundle (Webpack/Vite)
- [ ] Lazy loading de imagens
- [ ] Service Worker para cache inteligente
- [ ] Migração para TypeScript (opcional)
- [ ] Componentização com Web Components

---

## Formato de Versionamento

- **MAJOR** (X.0.0): Mudanças incompatíveis
- **MINOR** (0.X.0): Novas funcionalidades compatíveis
- **PATCH** (0.0.X): Correções de bugs

### Categorias de Mudanças

- **Adicionado**: Novas funcionalidades
- **Modificado**: Mudanças em funcionalidades existentes
- **Descontinuado**: Funcionalidades que serão removidas
- **Removido**: Funcionalidades removidas
- **Corrigido**: Correções de bugs
- **Segurança**: Correções de vulnerabilidades

---

**[⬆ Voltar ao topo](#changelog)**

