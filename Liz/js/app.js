// ============================================
// APP - Página Principal
// ============================================

import { loadState, saveState, hasState, STORAGE_KEYS } from './storage.js';
import { 
  typingEffect,
  getRandomMotivationalMessage,
  setupScrollAnimations,
  animateNumber
} from './ui.js';

/**
 * Inicializa a aplicação
 */
async function init() {
  try {
    // Verificar primeira visita
    const isFirstVisit = !hasState(STORAGE_KEYS.FIRST_VISIT);
    
    if (isFirstVisit) {
      // Marcar que já visitou
      saveState(STORAGE_KEYS.FIRST_VISIT, {
        timestamp: new Date().toISOString(),
        visited: true
      });
      
      // Mostrar mensagem de boas-vindas com typing effect
      await showWelcomeMessage();
    } else {
      // Já visitou antes, mostrar mensagem curta
      const welcomeText = document.getElementById('typingText');
      if (welcomeText) {
        welcomeText.textContent = 'Bem-vinda de volta, Dra. Liz! 💖';
        welcomeText.classList.add('typing-complete');
      }
    }
    
    // Mostrar mensagem motivacional
    displayMotivationalMessage();
    
    // Atualizar estatísticas da página inicial
    updateHomeStats();
    
    // Configurar botão de nova mensagem
    setupMotivationalButton();
    
    // Configurar animações de scroll
    setupScrollAnimations();
    
  } catch (error) {
    console.error('Erro ao inicializar app:', error);
  }
}

/**
 * Mostra mensagem de boas-vindas com efeito typing
 */
async function showWelcomeMessage() {
  const welcomeText = document.getElementById('typingText');
  
  if (!welcomeText) return;
  
  const messages = [
    'Bem-vinda ao seu Portal especial, Dra. Liz! 💖',
    'Este é um presente feito com muito amor para você...',
    'Explore o quiz, estude com os flashcards, e divirta-se! ✨'
  ];
  
  for (let i = 0; i < messages.length; i++) {
    await typingEffect(welcomeText, messages[i], 50);
    
    if (i < messages.length - 1) {
      await new Promise(resolve => setTimeout(resolve, 1500));
    }
  }
}

/**
 * Exibe mensagem motivacional
 */
function displayMotivationalMessage() {
  const messageEl = document.getElementById('motivationalMessage');
  
  if (!messageEl) return;
  
  const message = getRandomMotivationalMessage();
  messageEl.textContent = message;
  
  // Animação suave
  messageEl.style.opacity = '0';
  setTimeout(() => {
    messageEl.style.transition = 'opacity 0.5s ease-in-out';
    messageEl.style.opacity = '1';
  }, 100);
}

/**
 * Configura botão de nova mensagem motivacional
 */
function setupMotivationalButton() {
  const btn = document.getElementById('newMessageBtn');
  
  if (!btn) return;
  
  btn.addEventListener('click', () => {
    displayMotivationalMessage();
    
    // Pequena animação no botão
    btn.style.transform = 'scale(0.95)';
    setTimeout(() => {
      btn.style.transform = 'scale(1)';
    }, 150);
  });
}

/**
 * Atualiza estatísticas da página inicial
 */
function updateHomeStats() {
  updateQuizProgress();
  updateRewardsUnlocked();
  updateCardsStudied();
}

/**
 * Atualiza progresso do quiz
 */
function updateQuizProgress() {
  const quizProgressEl = document.getElementById('quizProgress');
  
  if (!quizProgressEl) return;
  
  const quizState = loadState(STORAGE_KEYS.QUIZ_STATE);
  
  if (quizState && quizState.completed) {
    animateNumber(quizProgressEl, 100, 1000, '%');
  } else if (quizState && quizState.currentQuestion > 0) {
    // Calcular progresso parcial
    // Assumindo 10 perguntas (você pode ajustar dinamicamente)
    const progress = Math.round((quizState.currentQuestion / 10) * 100);
    animateNumber(quizProgressEl, progress, 1000, '%');
  } else {
    quizProgressEl.textContent = '0%';
  }
}

/**
 * Atualiza contador de recompensas desbloqueadas
 */
function updateRewardsUnlocked() {
  const rewardsEl = document.getElementById('rewardsUnlocked');
  
  if (!rewardsEl) return;
  
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  
  if (rewardsState && rewardsState.rewards) {
    const unlocked = rewardsState.rewards.filter(r => r.unlocked).length;
    animateNumber(rewardsEl, unlocked, 1000);
  } else {
    rewardsEl.textContent = '0';
  }
}

/**
 * Atualiza contador de cards estudados
 */
function updateCardsStudied() {
  const cardsEl = document.getElementById('cardsStudied');
  
  if (!cardsEl) return;
  
  const flashcardsStats = loadState(STORAGE_KEYS.FLASHCARDS_STATS);
  
  if (flashcardsStats && flashcardsStats.totalStudied) {
    animateNumber(cardsEl, flashcardsStats.totalStudied, 1000);
  } else {
    cardsEl.textContent = '0';
  }
}

/**
 * Detecta preferência de tema (modo escuro/claro)
 * Implementação futura opcional
 */
function detectThemePreference() {
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  
  // Salvar preferência
  const prefs = loadState(STORAGE_KEYS.USER_PREFERENCES) || {};
  
  if (!prefs.theme) {
    prefs.theme = prefersDark ? 'dark' : 'light';
    saveState(STORAGE_KEYS.USER_PREFERENCES, prefs);
  }
  
  // Aplicar tema (implementar CSS para modo escuro se necessário)
  // document.body.classList.toggle('dark-mode', prefs.theme === 'dark');
}

/**
 * Easter egg: Sequência de teclas especial
 */
function setupEasterEgg() {
  let sequence = [];
  const secretCode = ['l', 'o', 'v', 'e'];
  
  document.addEventListener('keydown', (e) => {
    sequence.push(e.key.toLowerCase());
    
    if (sequence.length > secretCode.length) {
      sequence.shift();
    }
    
    if (sequence.join('') === secretCode.join('')) {
      // Easter egg ativado!
      showSecretMessage();
      sequence = [];
    }
  });
}

/**
 * Mostra mensagem secreta (easter egg)
 */
function showSecretMessage() {
  // Criar elemento de mensagem secreta
  const secret = document.createElement('div');
  secret.style.cssText = `
    position: fixed;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    background: linear-gradient(135deg, #ff6b9d, #b794f6);
    color: white;
    padding: 2rem 3rem;
    border-radius: 1rem;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    text-align: center;
    font-size: 1.5rem;
    font-weight: 600;
    animation: scaleIn 0.5s ease-out;
  `;
  
  secret.innerHTML = `
    <div style="font-size: 3rem; margin-bottom: 1rem;">💖</div>
    <div>Te amo, Liz!</div>
    <div style="font-size: 1rem; margin-top: 1rem; opacity: 0.9;">
      Você encontrou o easter egg! 🎉
    </div>
  `;
  
  document.body.appendChild(secret);
  
  // Criar corações caindo
  for (let i = 0; i < 50; i++) {
    setTimeout(() => {
      createFallingHeart();
    }, i * 50);
  }
  
  // Remover após 4 segundos
  setTimeout(() => {
    secret.style.animation = 'fadeOut 0.5s ease-out';
    setTimeout(() => secret.remove(), 500);
  }, 4000);
}

/**
 * Cria um coração caindo (para easter egg)
 */
function createFallingHeart() {
  const heart = document.createElement('div');
  heart.textContent = '💖';
  heart.style.cssText = `
    position: fixed;
    font-size: ${Math.random() * 30 + 20}px;
    left: ${Math.random() * 100}vw;
    top: -50px;
    z-index: 9999;
    pointer-events: none;
    animation: confettiFall ${Math.random() * 3 + 2}s linear;
  `;
  
  document.body.appendChild(heart);
  
  setTimeout(() => heart.remove(), 5000);
}

/**
 * Adiciona suporte a Service Worker (PWA) - Opcional
 */
function registerServiceWorker() {
  if ('serviceWorker' in navigator) {
    // Descomentar quando tiver service worker implementado
    // navigator.serviceWorker.register('/sw.js')
    //   .then(reg => console.log('Service Worker registrado', reg))
    //   .catch(err => console.log('Erro ao registrar Service Worker', err));
  }
}

/**
 * Analytics básico (contagem de visitas)
 */
function trackVisit() {
  const prefs = loadState(STORAGE_KEYS.USER_PREFERENCES) || {};
  
  if (!prefs.visitCount) {
    prefs.visitCount = 0;
  }
  
  prefs.visitCount++;
  prefs.lastVisit = new Date().toISOString();
  
  saveState(STORAGE_KEYS.USER_PREFERENCES, prefs);
  
  // Log para debug (remover em produção se necessário)
  console.log(`✨ Visita #${prefs.visitCount} - Portal da Doutora Love`);
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    init();
    setupEasterEgg();
    trackVisit();
  });
} else {
  init();
  setupEasterEgg();
  trackVisit();
}

// Exportar funções para uso em outros módulos se necessário
export {
  updateHomeStats,
  displayMotivationalMessage
};

