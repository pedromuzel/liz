// ============================================
// STORAGE - Gerenciamento de localStorage
// ============================================

/**
 * Salva um estado no localStorage
 * @param {string} key - Chave de armazenamento
 * @param {object} data - Dados a serem salvos
 */
export function saveState(key, data) {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(key, serialized);
    return true;
  } catch (error) {
    console.error(`Erro ao salvar ${key}:`, error);
    return false;
  }
}

/**
 * Carrega um estado do localStorage
 * @param {string} key - Chave de armazenamento
 * @returns {object|null} - Dados salvos ou null
 */
export function loadState(key) {
  try {
    const serialized = localStorage.getItem(key);
    if (serialized === null) {
      return null;
    }
    return JSON.parse(serialized);
  } catch (error) {
    console.error(`Erro ao carregar ${key}:`, error);
    return null;
  }
}

/**
 * Remove um estado do localStorage
 * @param {string} key - Chave de armazenamento
 */
export function clearState(key) {
  try {
    localStorage.removeItem(key);
    return true;
  } catch (error) {
    console.error(`Erro ao limpar ${key}:`, error);
    return false;
  }
}

/**
 * Limpa todo o localStorage (use com cuidado!)
 */
export function clearAllState() {
  try {
    localStorage.clear();
    return true;
  } catch (error) {
    console.error('Erro ao limpar todo o storage:', error);
    return false;
  }
}

/**
 * Verifica se uma chave existe no localStorage
 * @param {string} key - Chave de armazenamento
 * @returns {boolean}
 */
export function hasState(key) {
  return localStorage.getItem(key) !== null;
}

/**
 * Atualiza parcialmente um estado existente
 * @param {string} key - Chave de armazenamento
 * @param {object} updates - Objeto com as propriedades a atualizar
 */
export function updateState(key, updates) {
  try {
    const currentState = loadState(key) || {};
    const newState = { ...currentState, ...updates };
    return saveState(key, newState);
  } catch (error) {
    console.error(`Erro ao atualizar ${key}:`, error);
    return false;
  }
}

// Constantes para as chaves de armazenamento
export const STORAGE_KEYS = {
  QUIZ_STATE: 'drLove_quizState',
  QUIZ_REWARDS: 'drLove_quizRewards',
  FLASHCARDS_STATS: 'drLove_flashcardsStats',
  FLASHCARDS_PROGRESS: 'drLove_flashcardsProgress',
  FIRST_VISIT: 'drLove_firstVisit',
  USER_PREFERENCES: 'drLove_preferences'
};

/**
 * Inicializa o estado padrão do quiz se não existir
 */
export function initQuizState() {
  if (!hasState(STORAGE_KEYS.QUIZ_STATE)) {
    saveState(STORAGE_KEYS.QUIZ_STATE, {
      currentQuestion: 0,
      score: 0,
      answers: [],
      completed: false,
      startedAt: null
    });
  }
  
  if (!hasState(STORAGE_KEYS.QUIZ_REWARDS)) {
    saveState(STORAGE_KEYS.QUIZ_REWARDS, {
      rewards: [
        { id: 1, title: 'Vale uma pizza especial', icon: '🍕', unlocked: false, redeemed: false, completed: false },
        { id: 2, title: 'Vale uma massagem relaxante', icon: '💆', unlocked: false, redeemed: false, completed: false },
        { id: 3, title: 'Vale uma noite de cinema em casa', icon: '🎬', unlocked: false, redeemed: false, completed: false },
        { id: 4, title: 'Vale um jantar romântico', icon: '🌹', unlocked: false, redeemed: false, completed: false },
        { id: 5, title: 'Vale uma surpresa especial', icon: '🎁', unlocked: false, redeemed: false, completed: false }
      ]
    });
  }
}

/**
 * Inicializa o estado padrão dos flashcards se não existir
 */
export function initFlashcardsState() {
  if (!hasState(STORAGE_KEYS.FLASHCARDS_STATS)) {
    saveState(STORAGE_KEYS.FLASHCARDS_STATS, {
      totalStudied: 0,
      totalCorrect: 0,
      totalWrong: 0,
      byTheme: {}
    });
  }
  
  if (!hasState(STORAGE_KEYS.FLASHCARDS_PROGRESS)) {
    saveState(STORAGE_KEYS.FLASHCARDS_PROGRESS, {
      masteredCards: [],
      reviewQueue: [],
      lastStudied: null
    });
  }
}

/**
 * Reseta todo o progresso do usuário
 */
export function resetAllProgress() {
  const keys = Object.values(STORAGE_KEYS);
  keys.forEach(key => {
    if (key !== STORAGE_KEYS.FIRST_VISIT) {
      clearState(key);
    }
  });
  
  // Reinicializa os estados padrão
  initQuizState();
  initFlashcardsState();
  
  return true;
}

