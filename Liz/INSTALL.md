# 🚀 Guia de Instalação Rápida

## Portal da Doutora Love

### ⚡ Início Rápido (2 minutos)

#### 1. Baixar o projeto

```bash
# Clone ou baixe o repositório
git clone https://github.com/SEU-USUARIO/portal-doutora-love.git

# Entre na pasta
cd portal-doutora-love
```

#### 2. Rodar localmente

**Opção A: Python (mais simples)**

```bash
# Python 3
python -m http.server 8000

# Acesse: http://localhost:8000
```

**Opção B: Node.js**

```bash
# Instalar dependências (apenas se quiser recompilar SASS)
npm install

# Rodar servidor
npm run serve

# Acesse: http://localhost:8000
```

**Opção C: VS Code Live Server**

1. Abra a pasta no VS Code
2. Instale extensão "Live Server"
3. Clique direito em `index.html` → "Open with Live Server"

### ✅ Pronto!

O site está funcionando! Você verá:
- 🏠 Página inicial com mensagens
- 💘 Quiz do Amor
- 🩺 Flashcards Médicos

---

## 🛠️ Personalização

### Editar Perguntas do Quiz

Abra `data/quiz_questions.json` e edite:

```json
{
  "id": 1,
  "question": "Sua pergunta aqui?",
  "options": ["A", "B", "C", "D"],
  "answerIndex": 0,
  "explanation": "Explicação..."
}
```

### Editar Flashcards

Abra `data/flashcards.json` e adicione/edite:

```json
{
  "id": "novo-001",
  "theme": "Cardiologia",
  "question": "Pergunta médica?",
  "answer": "Resposta detalhada."
}
```

### Alterar Cores

Edite `styles/_variables.scss` e depois compile:

```bash
npm run sass
```

Ou edite diretamente `styles/main.css` (busque por `#ff6b9d` para rosa, `#b794f6` para lilás)

---

## 🌐 Publicar Online (Grátis)

### GitHub Pages

```bash
# Commit e push
git add .
git commit -m "Portal da Doutora Love"
git push origin main

# Em Settings → Pages → Source: main branch
```

Seu site estará em: `https://seu-usuario.github.io/portal-doutora-love/`

### Netlify (Arraste e solte)

1. Vá em [netlify.com](https://www.netlify.com/)
2. Arraste a pasta do projeto
3. Pronto! Link gerado instantaneamente

---

## 📋 Checklist de Verificação

Após instalar, teste:

- [ ] Página inicial carrega
- [ ] Mensagem de boas-vindas aparece
- [ ] Quiz abre e perguntas aparecem
- [ ] Pode responder perguntas
- [ ] Flashcards abrem
- [ ] Cards viram ao clicar
- [ ] Estatísticas atualizam

---

## ❓ Problemas Comuns

### "Não carrega os dados"

- Certifique-se de estar usando um servidor HTTP
- Abrir direto no navegador (file://) pode não funcionar devido a CORS

### "CSS não aparece"

- Verifique se `styles/main.css` existe
- Se não, rode: `npm run sass` para compilar

### "JavaScript não funciona"

- Abra Console do navegador (F12)
- Verifique erros
- Confirme que arquivos `.js` estão na pasta `js/`

---

## 💡 Dica Pro

Para desenvolvimento ativo com auto-reload:

```bash
npm run sass:watch
```

Em outro terminal:

```bash
npm run serve
```

Agora edite SCSS e veja mudanças instantâneas!

---

## 📞 Precisa de Ajuda?

- Leia o [README.md](README.md) completo
- Verifique o [CHANGELOG.md](CHANGELOG.md)
- Abra uma issue no GitHub

---

**Desenvolvido com 💖 para a Dra. Liz**

