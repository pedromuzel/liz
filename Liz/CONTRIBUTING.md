# 🤝 Guia de Contribuição

Obrigado por considerar contribuir para o Portal da Doutora Love!

## Como Contribuir

### 1. Reportar Bugs

Se você encontrou um bug, por favor abra uma issue com:

- **Descrição clara** do problema
- **Passos para reproduzir**
- **Comportamento esperado** vs **comportamento atual**
- **Screenshots** se aplicável
- **Navegador e versão**

### 2. Sugerir Melhorias

Sugestões são bem-vindas! Abra uma issue com:

- **Descrição da funcionalidade**
- **Por que seria útil**
- **Exemplos de uso**

### 3. Contribuir com Código

#### Setup do Ambiente

```bash
# Fork e clone o repositório
git clone https://github.com/SEU-USUARIO/portal-doutora-love.git
cd portal-doutora-love

# Instalar dependências
npm install

# Criar branch para sua feature
git checkout -b feature/minha-feature
```

#### Padrões de Código

**JavaScript:**
- Use ES6+ (const, let, arrow functions, async/await)
- Comentários JSDoc em funções principais
- Nomes descritivos de variáveis
- Modularização (separar responsabilidades)

**SASS/CSS:**
- BEM para nomenclatura de classes
- Variáveis para cores, espaçamentos, etc.
- Mobile-first
- Comentários em seções

**HTML:**
- HTML5 semântico
- Acessibilidade (ARIA, alt, labels)
- Indentação consistente (2 espaços)

#### Commit Messages

Use commits claros e descritivos:

```bash
feat: Adiciona modo escuro
fix: Corrige bug no quiz de recompensas
docs: Atualiza README com instruções de deploy
style: Melhora responsividade em mobile
refactor: Reorganiza módulo de storage
```

Formatos:
- `feat:` - Nova funcionalidade
- `fix:` - Correção de bug
- `docs:` - Documentação
- `style:` - Formatação, CSS
- `refactor:` - Refatoração de código
- `test:` - Testes
- `chore:` - Tarefas de build, etc.

#### Pull Request

1. Faça suas mudanças
2. Teste localmente
3. Commit e push para seu fork
4. Abra Pull Request com:
   - Descrição clara das mudanças
   - Screenshots se UI mudou
   - Referência a issues relacionadas

### 4. Adicionar Conteúdo

#### Novas Perguntas do Quiz

Edite `data/quiz_questions.json`:

```json
{
  "id": 11,
  "question": "Nova pergunta romântica?",
  "options": ["Op1", "Op2", "Op3", "Op4"],
  "answerIndex": 1,
  "explanation": "Porque..."
}
```

#### Novos Flashcards

Edite `data/flashcards.json`:

```json
{
  "id": "especialidade-001",
  "theme": "Nova Especialidade",
  "question": "Pergunta médica?",
  "answer": "Resposta precisa."
}
```

#### Novas Mensagens Motivacionais

Edite `js/ui.js`, função `getRandomMotivationalMessage()`:

```javascript
const messages = [
  "Nova mensagem inspiradora! 💖",
  // ... adicione mais
];
```

## Diretrizes

### Acessibilidade

- Mantenha contraste adequado (WCAG AA)
- Navegação por teclado funcionando
- Labels e ARIA attributes
- Suporte a screen readers

### Performance

- Otimize imagens (use WebP quando possível)
- Minimize CSS/JS
- Lazy load quando apropriado
- Evite dependências pesadas

### Responsividade

- Teste em múltiplos tamanhos (360px, 768px, 1024px+)
- Mobile-first approach
- Touch-friendly (botões grandes em mobile)

### Browser Support

- Chrome/Edge (últimas 2 versões)
- Firefox (últimas 2 versões)
- Safari (últimas 2 versões)
- Navegadores mobile

## Processo de Review

1. Code review por mantenedores
2. Verificação de testes
3. Aprovação
4. Merge para main
5. Deploy automático (se configurado)

## Código de Conduta

- Seja respeitoso
- Aceite feedback construtivo
- Foque no que é melhor para o projeto
- Mantenha discussões profissionais

## Licença

Ao contribuir, você concorda que suas contribuições serão licenciadas sob a licença MIT do projeto.

---

## 💡 Ideias de Contribuição

Procurando por onde começar? Aqui estão algumas ideias:

### Funcionalidades

- [ ] Modo escuro
- [ ] PWA completo (service worker)
- [ ] Export de estatísticas em CSV
- [ ] Integração com Google Sheets
- [ ] Sistema de conquistas
- [ ] Gráficos de progresso
- [ ] Notificações de motivação
- [ ] Compartilhar resultados

### Melhorias

- [ ] Mais animações
- [ ] Sons opcionais
- [ ] Tutorial interativo
- [ ] Temas visuais alternativos
- [ ] Mais temas de flashcards
- [ ] Sistema de tags para flashcards

### Técnicas

- [ ] Testes automatizados (Jest)
- [ ] CI/CD
- [ ] TypeScript
- [ ] Componentização (Web Components)
- [ ] Backend opcional
- [ ] Autenticação

---

**Obrigado por contribuir! 💖**

