# 💖 Portal da Doutora Love

> Um presente digital especial para Liz — combinando amor e medicina em uma experiência interativa única.

[![Status](https://img.shields.io/badge/status-active-success.svg)]()
[![License](https://img.shields.io/badge/license-MIT-blue.svg)]()

## 📋 Índice

- [Sobre o Projeto](#sobre-o-projeto)
- [Funcionalidades](#funcionalidades)
- [Tecnologias Utilizadas](#tecnologias-utilizadas)
- [Estrutura de Arquivos](#estrutura-de-arquivos)
- [Como Rodar Localmente](#como-rodar-localmente)
- [Como Compilar SASS](#como-compilar-sass)
- [Como Editar Conteúdo](#como-editar-conteúdo)
- [Deploy](#deploy)
- [Personalização](#personalização)
- [Testes e QA](#testes-e-qa)
- [Roadmap de Melhorias](#roadmap-de-melhorias)
- [Licença](#licença)

---

## 🎯 Sobre o Projeto

O **Portal da Doutora Love** é um site web responsivo criado como presente para uma estudante de medicina. Combina elementos românticos (quiz com recompensas personalizadas) e educacionais (flashcards médicos com sistema de repetição espaçada).

### Características Principais

- ✨ **Design Mobile-First** — Responsivo e otimizado para todos os dispositivos
- 💕 **Quiz do Amor** — Perguntas personalizadas com sistema de recompensas
- 🩺 **Flashcards Médicos** — Sistema de estudo com SRS (Spaced Repetition System) simplificado
- 🎨 **UI Moderna** — Paleta de cores carinhosa (rosa, lilás, dourado)
- 💾 **Persistência Local** — Progresso salvo automaticamente no localStorage
- ♿ **Acessível** — Navegação por teclado, semântica HTML5, contraste adequado
- 🎉 **Microinterações** — Animações suaves, confetti, corações e efeitos especiais

---

## ✨ Funcionalidades

### 🏠 Página Inicial

- Mensagem de boas-vindas com efeito de digitação
- Mensagens motivacionais aleatórias
- Estatísticas de progresso (quiz, recompensas, cards estudados)
- Navegação para Quiz e Flashcards

### 💘 Quiz do Amor

- 10 perguntas personalizadas sobre o relacionamento
- Sistema de pontuação e feedback imediato
- Desbloqueio de recompensas baseado na performance:
  - 100% = 5 recompensas
  - 80%+ = 4 recompensas
  - 60%+ = 3 recompensas
  - 40%+ = 2 recompensas
  - 20%+ = 1 recompensa
- Painel de gerenciamento de recompensas (Disponível → Resgatado → Concluído)
- Progresso salvo automaticamente
- Animações de confetti e corações ao completar

### 🩺 Flashcards Médicos

- 20 flashcards de exemplo em múltiplas especialidades:
  - Pediatria, Dermatologia, Cardiologia, Neurologia
  - Obstetrícia, Anatomia, Emergência, Clínica Geral
- Flip 3D dos cards (clique para virar)
- Sistema SRS simplificado:
  - Cards errados retornam para revisão prioritária
  - Cards corretos são marcados como dominados
- Estatísticas detalhadas:
  - Global: total estudado, acertos, erros, precisão
  - Por tema: breakdown de performance por especialidade
- Sessões de estudo por tema ou todos os temas
- Progresso persistente

### 🎁 Easter Egg

Digite "love" em qualquer página para uma surpresa especial! 💖

---

## 🛠️ Tecnologias Utilizadas

- **HTML5** — Estrutura semântica e acessível
- **SASS/SCSS** — Estilização modular e organizada
- **JavaScript ES6+** — Lógica da aplicação (módulos, async/await)
- **LocalStorage API** — Persistência de dados no navegador
- **Google Fonts** — Tipografia Poppins
- **SVG Inline** — Ícones otimizados

**Sem dependências externas!** Todo o código é vanilla JavaScript/CSS.

---

## 📁 Estrutura de Arquivos

```
Portal-da-Doutora-Love/
├── index.html                  # Página inicial
├── quiz.html                   # Página do Quiz do Amor
├── flashcards.html             # Página dos Flashcards
├── README.md                   # Este arquivo
├── CHANGELOG.md                # Histórico de versões
├── package.json                # Configuração npm (opcional)
│
├── data/                       # Dados em JSON
│   ├── quiz_questions.json     # Perguntas do quiz
│   └── flashcards.json         # Cards de estudo
│
├── js/                         # Módulos JavaScript
│   ├── app.js                  # Lógica da página inicial
│   ├── quiz.js                 # Lógica do quiz
│   ├── flashcards.js           # Lógica dos flashcards
│   ├── storage.js              # Gerenciamento de localStorage
│   └── ui.js                   # Funções de UI (animações, modais)
│
├── styles/                     # Estilos SASS
│   ├── main.scss               # Arquivo principal SASS
│   ├── main.css                # CSS compilado (gerado)
│   ├── _variables.scss         # Variáveis e mixins
│   ├── _base.scss              # Reset e estilos base
│   ├── _layout.scss            # Layout e estrutura
│   ├── _components.scss        # Componentes (cards, botões, etc)
│   └── _animations.scss        # Animações e keyframes
│
└── assets/                     # Recursos estáticos (imagens, etc)
    └── screenshots/            # Screenshots do projeto
```

---

## 🚀 Como Rodar Localmente

### Opção 1: Servidor HTTP Simples (Python)

```bash
# Navegue até a pasta do projeto
cd Portal-da-Doutora-Love

# Python 3
python -m http.server 8000

# Ou Python 2
python -m SimpleHTTPServer 8000

# Acesse: http://localhost:8000
```

### Opção 2: Live Server (VS Code)

1. Instale a extensão "Live Server" no VS Code
2. Clique com botão direito no `index.html`
3. Selecione "Open with Live Server"

### Opção 3: Node.js (http-server)

```bash
# Instalar http-server globalmente
npm install -g http-server

# Rodar servidor
http-server -p 8000

# Acesse: http://localhost:8000
```

### Opção 4: Apenas abrir o arquivo

⚠️ **Não recomendado**: Algumas funcionalidades podem não funcionar devido a restrições CORS ao abrir arquivos diretamente (`file://`). Use um servidor local.

---

## 🎨 Como Compilar SASS

### Método 1: Usando npm scripts

```bash
# Instalar dependências
npm install

# Compilar SASS uma vez
npm run sass

# Compilar e assistir mudanças (desenvolvimento)
npm run sass:watch
```

### Método 2: SASS CLI Global

```bash
# Instalar SASS globalmente
npm install -g sass

# Compilar
sass styles/main.scss styles/main.css

# Compilar e assistir mudanças
sass --watch styles/main.scss:styles/main.css
```

### Método 3: VS Code Extension

1. Instale a extensão "Live Sass Compiler"
2. Clique em "Watch Sass" na barra inferior
3. O CSS será compilado automaticamente ao salvar arquivos SCSS

---

## ✏️ Como Editar Conteúdo

### Adicionar/Editar Perguntas do Quiz

Edite o arquivo `data/quiz_questions.json`:

```json
{
  "id": 11,
  "question": "Sua nova pergunta aqui?",
  "options": ["Opção A", "Opção B", "Opção C", "Opção D"],
  "answerIndex": 2,
  "explanation": "Explicação opcional da resposta correta."
}
```

- `id`: Número único da pergunta
- `question`: Texto da pergunta
- `options`: Array com 4 opções
- `answerIndex`: Índice da resposta correta (0-3)
- `explanation`: Texto opcional que aparece após responder

### Adicionar/Editar Flashcards

Edite o arquivo `data/flashcards.json`:

```json
{
  "id": "novo-001",
  "theme": "Nome do Tema",
  "question": "Pergunta do flashcard?",
  "answer": "Resposta detalhada do flashcard."
}
```

- `id`: ID único (recomendo formato: `tema-numero`)
- `theme`: Nome do tema/especialidade
- `question`: Pergunta (frente do card)
- `answer`: Resposta (verso do card)

### Personalizar Recompensas

Edite o arquivo `js/storage.js`, função `initQuizState()`:

```javascript
rewards: [
  { 
    id: 1, 
    title: 'Sua nova recompensa aqui', 
    icon: '🎁', 
    unlocked: false, 
    redeemed: false, 
    completed: false 
  },
  // ... mais recompensas
]
```

### Personalizar Mensagens Motivacionais

Edite o arquivo `js/ui.js`, função `getRandomMotivationalMessage()`:

```javascript
const messages = [
  "Sua nova mensagem motivacional aqui! 💖",
  "Outra mensagem inspiradora ✨",
  // ... mais mensagens
];
```

### Alterar Cores/Estilos

Edite o arquivo `styles/_variables.scss`:

```scss
// Cores principais
$color-primary: #ff6b9d;      // Rosa
$color-secondary: #b794f6;    // Lilás
$color-accent: #fbbf24;       // Dourado

// Fontes
$font-primary: 'Poppins', sans-serif;

// Espaçamentos, etc.
```

Após editar, recompile o SASS para gerar o novo CSS.

---

## 🌐 Deploy

### GitHub Pages

1. **Criar repositório no GitHub**

```bash
git init
git add .
git commit -m "Initial commit: Portal da Doutora Love"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/portal-doutora-love.git
git push -u origin main
```

2. **Ativar GitHub Pages**
   - Vá em Settings → Pages
   - Source: Branch `main`, pasta `/` (root)
   - Salve e aguarde alguns minutos
   - Site estará disponível em: `https://SEU-USUARIO.github.io/portal-doutora-love/`

### Netlify

1. **Via Netlify CLI**

```bash
# Instalar Netlify CLI
npm install -g netlify-cli

# Login
netlify login

# Deploy
netlify deploy --prod
```

2. **Via Interface Web**
   - Acesse [netlify.com](https://www.netlify.com/)
   - "Add new site" → "Deploy manually"
   - Arraste a pasta do projeto
   - Site será publicado instantaneamente

### Vercel

```bash
# Instalar Vercel CLI
npm install -g vercel

# Deploy
vercel --prod
```

---

## 🎨 Personalização

### Trocar Fonte

1. Escolha uma fonte no [Google Fonts](https://fonts.google.com/)
2. Edite `styles/main.scss`:

```scss
@import url('https://fonts.googleapis.com/css2?family=SUA-FONTE:wght@300;400;500;600;700&display=swap');
```

3. Atualize `_variables.scss`:

```scss
$font-primary: 'Sua Fonte', sans-serif;
```

### Adicionar Modo Escuro

Descomentar e implementar em `js/app.js`:

```javascript
function detectThemePreference() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  // Implementar lógica de tema
}
```

Adicionar variáveis dark mode em `_variables.scss` e toggle no header.

### Adicionar Mais Temas de Flashcards

Simplesmente adicione novos cards com novos valores de `theme` no `flashcards.json`. O sistema detectará e criará automaticamente um novo botão de tema.

---

## 🧪 Testes e QA

### Checklist de Testes Manuais

- [ ] **Navegação por teclado** — Testar Tab, Enter, Esc
- [ ] **Responsividade** — Testar em 360px, 375px, 768px, 1024px
- [ ] **Contraste de cores** — Usar [WebAIM Contrast Checker](https://webaim.org/resources/contrastchecker/)
- [ ] **Quiz funcional** — Responder todas as perguntas, verificar pontuação
- [ ] **Recompensas** — Desbloquear, resgatar e marcar como concluído
- [ ] **Flashcards** — Virar card, marcar acerto/erro, verificar estatísticas
- [ ] **Persistência** — Fechar e reabrir navegador, verificar progresso salvo
- [ ] **Reset** — Testar botões de reset (quiz e flashcards)

### Testar em Diferentes Navegadores

- Chrome/Edge (Chromium)
- Firefox
- Safari (se disponível)
- Navegadores mobile (Chrome Mobile, Safari iOS)

### Validadores

- **HTML**: [W3C Validator](https://validator.w3.org/)
- **CSS**: [CSS Validator](https://jigsaw.w3.org/css-validator/)
- **Acessibilidade**: [WAVE](https://wave.webaim.org/)

---

## 🗺️ Roadmap de Melhorias

### Backend (Opcional)

Para implementar um backend com Node.js + Express + SQLite:

1. **Criar servidor**

```javascript
// server.js
const express = require('express');
const app = express();

app.use(express.json());

// Endpoints
app.post('/api/save-progress', (req, res) => { /* ... */ });
app.get('/api/load-progress/:userId', (req, res) => { /* ... */ });

app.listen(3000);
```

2. **Banco de dados SQLite**

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY,
  name TEXT,
  quiz_state TEXT,
  flashcards_stats TEXT
);
```

3. **Autenticação simples** — JWT ou sessões

### Integração Google Sheets

Para editar flashcards via Google Sheets:

1. Usar Google Sheets API
2. Criar script que converte sheet → JSON
3. Atualizar `flashcards.json` automaticamente

### PWA (Progressive Web App)

- Adicionar `manifest.json`
- Implementar Service Worker para funcionamento offline
- Ícones de app para instalar no celular

### Exportar Estatísticas

Adicionar botão para baixar estatísticas em CSV:

```javascript
function exportStats() {
  const stats = loadState(STORAGE_KEYS.FLASHCARDS_STATS);
  const csv = convertToCSV(stats);
  downloadFile(csv, 'estatisticas.csv');
}
```

### Modo Escuro

Implementar toggle de tema claro/escuro com persistência de preferência.

---

## 📄 Licença

MIT License — Sinta-se livre para usar, modificar e compartilhar este projeto.

---

## 💌 Créditos

Desenvolvido com 💖 por P.I.O para a Dra. Liz

**Tecnologias**: HTML5, SASS, JavaScript ES6+  
**Inspiração**: Amor, medicina e dedicação

---

## 📞 Suporte

Dúvidas ou problemas? Abra uma issue no GitHub ou entre em contato.

---

## 🎉 Mensagem Final

Este portal foi criado com muito carinho e atenção aos detalhes. Cada linha de código foi pensada para proporcionar uma experiência única e especial. Espero que você se divirta explorando o quiz, estudando com os flashcards, e principalmente, que se sinta amada a cada clique! 💖

**Continue brilhando, Dra. Liz! O mundo precisa de médicos como você.** ✨

---

**[⬆ Voltar ao topo](#-portal-da-doutora-love)**

