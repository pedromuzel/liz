// ============================================
// FLASHCARDS - Sistema de Estudo com SRS
// ============================================

import { saveState, loadState, updateState, STORAGE_KEYS, initFlashcardsState } from './storage.js';
import { 
  showModal, 
  hideModal, 
  setupModalClose,
  loadJSON,
  showToast,
  shuffleArray,
  calculatePercentage
} from './ui.js';

// Estado dos flashcards
let allCards = [];
let currentDeck = [];
let currentCardIndex = 0;
let currentTheme = 'Todos';
let sessionStats = {
  studied: 0,
  correct: 0,
  wrong: 0
};

// Elementos do DOM
const themeSelector = document.getElementById('themeSelector');
const flashcardContainer = document.getElementById('flashcardContainer');
const flashcard = document.getElementById('flashcard');
const currentThemeEl = document.getElementById('currentTheme');
const cardCountEl = document.getElementById('cardCount');
const cardQuestionEl = document.getElementById('cardQuestion');
const cardAnswerEl = document.getElementById('cardAnswer');
const correctBtn = document.getElementById('correctBtn');
const wrongBtn = document.getElementById('wrongBtn');
const backToThemesBtn = document.getElementById('backToThemesBtn');
const allThemesBtn = document.getElementById('allThemesBtn');
const sessionProgressBar = document.getElementById('sessionProgress');
const sessionTextEl = document.getElementById('sessionText');
const messageModal = document.getElementById('messageModal');
const closeMessageBtn = document.getElementById('closeMessageBtn');
const resetStatsBtn = document.getElementById('resetStatsBtn');
const globalTab = document.getElementById('globalTab');
const themesTab = document.getElementById('themesTab');

// SRS - Filas de revisão
let reviewQueue = {
  soon: [],      // Errou, revisar em breve
  later: [],     // Já viu mas precisa reforçar
  mastered: []   // Dominou
};

/**
 * Inicializa os flashcards
 */
async function init() {
  try {
    // Carregar flashcards
    allCards = await loadJSON('data/flashcards.json');
    
    // Inicializar estado
    initFlashcardsState();
    
    // Carregar progresso
    loadProgress();
    
    // Renderizar temas
    renderThemes();
    
    // Renderizar estatísticas
    updateStatistics();
    
    // Event listeners
    setupEventListeners();
    
    // Setup modal
    if (messageModal) {
      setupModalClose(messageModal);
    }
    
  } catch (error) {
    console.error('Erro ao inicializar flashcards:', error);
    showToast('Erro ao carregar flashcards. Por favor, recarregue a página.', 'error');
  }
}

/**
 * Configura os event listeners
 */
function setupEventListeners() {
  if (flashcard) {
    flashcard.addEventListener('click', flipCard);
  }
  
  if (correctBtn) {
    correctBtn.addEventListener('click', () => answerCard(true));
  }
  
  if (wrongBtn) {
    wrongBtn.addEventListener('click', () => answerCard(false));
  }
  
  if (backToThemesBtn) {
    backToThemesBtn.addEventListener('click', backToThemes);
  }
  
  if (allThemesBtn) {
    allThemesBtn.addEventListener('click', () => startStudying('Todos'));
  }
  
  if (closeMessageBtn) {
    closeMessageBtn.addEventListener('click', () => hideModal(messageModal));
  }
  
  if (resetStatsBtn) {
    resetStatsBtn.addEventListener('click', resetStatistics);
  }
  
  if (globalTab) {
    globalTab.addEventListener('click', () => switchTab('global'));
  }
  
  if (themesTab) {
    themesTab.addEventListener('click', () => switchTab('themes'));
  }
}

/**
 * Carrega progresso salvo
 */
function loadProgress() {
  const progress = loadState(STORAGE_KEYS.FLASHCARDS_PROGRESS);
  if (progress && progress.reviewQueue) {
    reviewQueue = progress.reviewQueue;
  }
}

/**
 * Salva progresso
 */
function saveProgress() {
  updateState(STORAGE_KEYS.FLASHCARDS_PROGRESS, {
    reviewQueue: reviewQueue,
    lastStudied: new Date().toISOString()
  });
}

/**
 * Renderiza os temas disponíveis
 */
function renderThemes() {
  if (!themeSelector) return;
  
  // Agrupar cards por tema
  const themeGroups = {};
  allCards.forEach(card => {
    if (!themeGroups[card.theme]) {
      themeGroups[card.theme] = [];
    }
    themeGroups[card.theme].push(card);
  });
  
  // Renderizar botões de tema
  themeSelector.innerHTML = '';
  
  Object.keys(themeGroups).sort().forEach(theme => {
    const count = themeGroups[theme].length;
    const button = document.createElement('button');
    button.className = 'theme-btn';
    button.innerHTML = `
      <div class="theme-btn__icon">${getThemeIcon(theme)}</div>
      <div class="theme-btn__name">${theme}</div>
      <div class="theme-btn__count">${count} card${count > 1 ? 's' : ''}</div>
    `;
    button.addEventListener('click', () => startStudying(theme));
    themeSelector.appendChild(button);
  });
}

/**
 * Retorna ícone para cada tema
 */
function getThemeIcon(theme) {
  const icons = {
    'Pediatria': '👶',
    'Dermatologia': '🧴',
    'Cardiologia': '❤️',
    'Neurologia': '🧠',
    'Obstetrícia': '🤰',
    'Anatomia': '🦴',
    'Emergência': '🚑',
    'Clínica Geral': '🩺',
    'Todos': '📚'
  };
  return icons[theme] || '📖';
}

/**
 * Inicia sessão de estudo
 */
function startStudying(theme) {
  currentTheme = theme;
  
  // Filtrar cards por tema
  if (theme === 'Todos') {
    currentDeck = [...allCards];
  } else {
    currentDeck = allCards.filter(card => card.theme === theme);
  }
  
  // Embaralhar deck
  currentDeck = shuffleArray(currentDeck);
  
  // Resetar sessão
  currentCardIndex = 0;
  sessionStats = { studied: 0, correct: 0, wrong: 0 };
  
  // Mostrar container de flashcard
  document.querySelector('.theme-selector').classList.add('hidden');
  flashcardContainer.classList.remove('hidden');
  
  // Atualizar UI
  currentThemeEl.textContent = `${getThemeIcon(theme)} ${theme}`;
  updateSessionProgress();
  
  // Mostrar primeiro card
  showCard(0);
}

/**
 * Mostra um card
 */
function showCard(index) {
  if (index >= currentDeck.length) {
    finishSession();
    return;
  }
  
  const card = currentDeck[index];
  
  // Atualizar contadores
  cardCountEl.textContent = `Card ${index + 1} de ${currentDeck.length}`;
  
  // Atualizar conteúdo
  cardQuestionEl.textContent = card.question;
  cardAnswerEl.textContent = card.answer;
  
  // Resetar flip
  flashcard.classList.remove('flipped');
  
  // Desabilitar botões até virar o card
  correctBtn.disabled = true;
  wrongBtn.disabled = true;
}

/**
 * Vira o card
 */
function flipCard() {
  if (flashcard.classList.contains('flipped')) {
    return; // Já virado
  }
  
  flashcard.classList.add('flipped');
  
  // Habilitar botões de resposta
  correctBtn.disabled = false;
  wrongBtn.disabled = false;
}

/**
 * Registra resposta do card
 */
function answerCard(isCorrect) {
  const card = currentDeck[currentCardIndex];
  
  // Atualizar estatísticas da sessão
  sessionStats.studied++;
  if (isCorrect) {
    sessionStats.correct++;
  } else {
    sessionStats.wrong++;
  }
  
  // Atualizar estatísticas globais
  updateGlobalStats(card.theme, isCorrect);
  
  // SRS: Gerenciar filas de revisão
  manageSRS(card, isCorrect);
  
  // Atualizar progresso da sessão
  updateSessionProgress();
  
  // Próximo card
  currentCardIndex++;
  
  // Pequeno delay para feedback visual
  setTimeout(() => {
    showCard(currentCardIndex);
  }, 300);
}

/**
 * Gerencia o sistema de repetição espaçada (SRS simplificado)
 */
function manageSRS(card, isCorrect) {
  const cardId = card.id;
  
  // Remover de todas as filas
  reviewQueue.soon = reviewQueue.soon.filter(id => id !== cardId);
  reviewQueue.later = reviewQueue.later.filter(id => id !== cardId);
  reviewQueue.mastered = reviewQueue.mastered.filter(id => id !== cardId);
  
  if (isCorrect) {
    // Se já estava em soon ou later, move para mastered
    // Se é primeira vez, vai para later
    if (!reviewQueue.mastered.includes(cardId)) {
      reviewQueue.mastered.push(cardId);
    }
  } else {
    // Errou, vai para soon (revisão prioritária)
    reviewQueue.soon.push(cardId);
    
    // Adicionar de volta ao deck atual para revisar nesta sessão
    if (currentCardIndex + 3 < currentDeck.length) {
      currentDeck.splice(currentCardIndex + 3, 0, card);
    } else {
      currentDeck.push(card);
    }
  }
  
  saveProgress();
}

/**
 * Atualiza estatísticas globais
 */
function updateGlobalStats(theme, isCorrect) {
  const stats = loadState(STORAGE_KEYS.FLASHCARDS_STATS);
  
  stats.totalStudied++;
  
  if (isCorrect) {
    stats.totalCorrect++;
  } else {
    stats.totalWrong++;
  }
  
  // Atualizar por tema
  if (!stats.byTheme[theme]) {
    stats.byTheme[theme] = {
      studied: 0,
      correct: 0,
      wrong: 0
    };
  }
  
  stats.byTheme[theme].studied++;
  if (isCorrect) {
    stats.byTheme[theme].correct++;
  } else {
    stats.byTheme[theme].wrong++;
  }
  
  saveState(STORAGE_KEYS.FLASHCARDS_STATS, stats);
  
  // Atualizar display de estatísticas
  updateStatistics();
}

/**
 * Atualiza progresso da sessão
 */
function updateSessionProgress() {
  const progress = (sessionStats.studied / currentDeck.length) * 100;
  sessionProgressBar.style.width = `${progress}%`;
  
  sessionTextEl.textContent = 
    `${sessionStats.studied} estudados • ${sessionStats.correct} acertos • ${sessionStats.wrong} erros`;
}

/**
 * Finaliza sessão de estudo
 */
function finishSession() {
  const accuracy = sessionStats.studied > 0 
    ? calculatePercentage(sessionStats.correct, sessionStats.studied) 
    : 0;
  
  let message = `Sessão concluída! 🎉\n\n`;
  message += `📊 Estatísticas da sessão:\n`;
  message += `• ${sessionStats.studied} cards estudados\n`;
  message += `• ${sessionStats.correct} acertos\n`;
  message += `• ${sessionStats.wrong} erros\n`;
  message += `• ${accuracy}% de precisão\n\n`;
  
  if (accuracy >= 90) {
    message += `Excelente trabalho, Dra. Liz! Você está dominando o conteúdo! 🌟`;
  } else if (accuracy >= 70) {
    message += `Muito bem! Continue assim e você vai longe! 💪`;
  } else if (accuracy >= 50) {
    message += `Bom trabalho! A prática leva à perfeição! 📚`;
  } else {
    message += `Continue estudando! Cada revisão te deixa mais perto do objetivo! 💫`;
  }
  
  showMessage('✨ Sessão Concluída', message);
  
  // Voltar para seleção de temas
  setTimeout(() => {
    backToThemes();
  }, 5000);
}

/**
 * Volta para seleção de temas
 */
function backToThemes() {
  flashcardContainer.classList.add('hidden');
  document.querySelector('.theme-selector').classList.remove('hidden');
  
  // Resetar estado
  currentDeck = [];
  currentCardIndex = 0;
  sessionStats = { studied: 0, correct: 0, wrong: 0 };
}

/**
 * Atualiza display de estatísticas
 */
function updateStatistics() {
  const stats = loadState(STORAGE_KEYS.FLASHCARDS_STATS);
  
  if (!stats) return;
  
  // Estatísticas globais
  document.getElementById('totalStudied').textContent = stats.totalStudied || 0;
  document.getElementById('totalCorrect').textContent = stats.totalCorrect || 0;
  document.getElementById('totalWrong').textContent = stats.totalWrong || 0;
  
  const accuracy = stats.totalStudied > 0 
    ? calculatePercentage(stats.totalCorrect, stats.totalStudied) 
    : 0;
  document.getElementById('accuracy').textContent = `${accuracy}%`;
  
  // Estatísticas por tema
  renderThemeStats(stats.byTheme);
}

/**
 * Renderiza estatísticas por tema
 */
function renderThemeStats(byTheme) {
  const container = document.getElementById('themeStatsContent');
  
  if (!container || !byTheme || Object.keys(byTheme).length === 0) {
    if (container) {
      container.innerHTML = '<p style="text-align: center; color: #6b7280; padding: 2rem;">Nenhum card estudado ainda. Comece a estudar para ver suas estatísticas! 📚</p>';
    }
    return;
  }
  
  container.innerHTML = '';
  
  Object.keys(byTheme).sort().forEach(theme => {
    const themeStats = byTheme[theme];
    const accuracy = themeStats.studied > 0 
      ? calculatePercentage(themeStats.correct, themeStats.studied) 
      : 0;
    
    const item = document.createElement('div');
    item.className = 'theme-stats__item';
    item.innerHTML = `
      <div class="theme-stats__name">
        ${getThemeIcon(theme)} ${theme}
      </div>
      <div class="theme-stats__values">
        <span>
          <strong>${themeStats.studied}</strong>
          <small>Estudados</small>
        </span>
        <span>
          <strong>${themeStats.correct}</strong>
          <small>Acertos</small>
        </span>
        <span>
          <strong>${themeStats.wrong}</strong>
          <small>Erros</small>
        </span>
        <span>
          <strong>${accuracy}%</strong>
          <small>Precisão</small>
        </span>
      </div>
    `;
    
    container.appendChild(item);
  });
}

/**
 * Alterna entre abas de estatísticas
 */
function switchTab(tab) {
  // Atualizar abas
  document.querySelectorAll('.stats-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.stats-panel').forEach(p => p.classList.remove('active'));
  
  if (tab === 'global') {
    globalTab.classList.add('active');
    document.getElementById('globalStats').classList.add('active');
  } else {
    themesTab.classList.add('active');
    document.getElementById('themeStats').classList.add('active');
  }
}

/**
 * Reseta todas as estatísticas
 */
function resetStatistics() {
  if (!confirm('Tem certeza que deseja resetar todas as estatísticas? Esta ação não pode ser desfeita.')) {
    return;
  }
  
  // Resetar stats
  saveState(STORAGE_KEYS.FLASHCARDS_STATS, {
    totalStudied: 0,
    totalCorrect: 0,
    totalWrong: 0,
    byTheme: {}
  });
  
  // Resetar progress
  saveState(STORAGE_KEYS.FLASHCARDS_PROGRESS, {
    masteredCards: [],
    reviewQueue: [],
    lastStudied: null
  });
  
  // Resetar filas SRS
  reviewQueue = { soon: [], later: [], mastered: [] };
  
  // Atualizar display
  updateStatistics();
  
  showToast('Estatísticas resetadas com sucesso!', 'success');
}

/**
 * Mostra modal de mensagem
 */
function showMessage(title, text) {
  if (!messageModal) return;
  
  document.getElementById('messageIcon').textContent = '🎉';
  document.getElementById('messageTitle').textContent = title;
  document.getElementById('messageText').textContent = text;
  
  showModal(messageModal);
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

