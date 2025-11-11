// ============================================
// QUIZ - Lógica do Quiz do Amor
// ============================================

import { saveState, loadState, updateState, STORAGE_KEYS, initQuizState } from './storage.js';
import { 
  showModal, 
  hideModal, 
  setupModalClose, 
  createConfetti, 
  createHearts,
  loadJSON,
  showToast
} from './ui.js';

// Estado do quiz
let questions = [];
let currentQuestionIndex = 0;
let score = 0;
let userAnswers = [];

// Elementos do DOM
const quizStart = document.getElementById('quizStart');
const quizQuestion = document.getElementById('quizQuestion');
const quizResults = document.getElementById('quizResults');
const startQuizBtn = document.getElementById('startQuizBtn');
const resetQuizBtn = document.getElementById('resetQuizBtn');
const restartQuizBtn = document.getElementById('restartQuizBtn');
const nextQuestionBtn = document.getElementById('nextQuestionBtn');
const progressBar = document.getElementById('progressBar');
const progressText = document.getElementById('progressText');
const rewardModal = document.getElementById('rewardModal');
const closeModalBtn = document.getElementById('closeModalBtn');
const rewardsGrid = document.getElementById('rewardsGrid');

/**
 * Inicializa o quiz
 */
async function init() {
  try {
    // Carregar perguntas
    questions = await loadJSON('data/quiz_questions.json');
    
    // Inicializar estado
    initQuizState();
    
    // Verificar se há progresso salvo
    const savedState = loadState(STORAGE_KEYS.QUIZ_STATE);
    
    if (savedState && savedState.currentQuestion > 0 && !savedState.completed) {
      // Tem progresso, perguntar se quer continuar
      if (confirm('Você tem um quiz em andamento. Deseja continuar de onde parou?')) {
        loadProgress(savedState);
      } else {
        resetQuiz();
      }
    }
    
    // Renderizar recompensas
    renderRewards();
    
    // Event listeners
    setupEventListeners();
    
    // Setup modal
    setupModalClose(rewardModal);
    
  } catch (error) {
    console.error('Erro ao inicializar quiz:', error);
    showToast('Erro ao carregar o quiz. Por favor, recarregue a página.', 'error');
  }
}

/**
 * Configura os event listeners
 */
function setupEventListeners() {
  if (startQuizBtn) {
    startQuizBtn.addEventListener('click', startQuiz);
  }
  
  if (resetQuizBtn) {
    resetQuizBtn.addEventListener('click', () => {
      if (confirm('Tem certeza que deseja resetar todo o progresso? Esta ação não pode ser desfeita.')) {
        resetQuiz();
        showToast('Progresso resetado com sucesso!', 'success');
      }
    });
  }
  
  if (restartQuizBtn) {
    restartQuizBtn.addEventListener('click', () => {
      resetQuiz();
      startQuiz();
    });
  }
  
  if (nextQuestionBtn) {
    nextQuestionBtn.addEventListener('click', nextQuestion);
  }
  
  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', () => hideModal(rewardModal));
  }
}

/**
 * Inicia o quiz
 */
function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  
  // Salvar início
  updateState(STORAGE_KEYS.QUIZ_STATE, {
    currentQuestion: 0,
    score: 0,
    answers: [],
    completed: false,
    startedAt: new Date().toISOString()
  });
  
  // Mostrar primeira pergunta
  showQuestion(currentQuestionIndex);
  
  // Esconder start, mostrar question
  quizStart.classList.add('hidden');
  quizQuestion.classList.remove('hidden');
}

/**
 * Carrega progresso salvo
 */
function loadProgress(savedState) {
  currentQuestionIndex = savedState.currentQuestion;
  score = savedState.score;
  userAnswers = savedState.answers || [];
  
  showQuestion(currentQuestionIndex);
  
  quizStart.classList.add('hidden');
  quizQuestion.classList.remove('hidden');
}

/**
 * Mostra uma pergunta
 */
function showQuestion(index) {
  const question = questions[index];
  
  // Atualizar barra de progresso
  updateProgress();
  
  // Atualizar título da pergunta
  document.getElementById('questionTitle').textContent = question.question;
  
  // Renderizar opções
  const optionsContainer = document.getElementById('questionOptions');
  optionsContainer.innerHTML = '';
  
  question.options.forEach((option, i) => {
    const button = document.createElement('button');
    button.className = 'option-btn';
    button.innerHTML = `<span>${option}</span>`;
    button.dataset.index = i;
    button.addEventListener('click', () => selectAnswer(i));
    optionsContainer.appendChild(button);
  });
  
  // Esconder feedback
  document.getElementById('questionFeedback').classList.add('hidden');
}

/**
 * Seleciona uma resposta
 */
function selectAnswer(answerIndex) {
  const question = questions[currentQuestionIndex];
  const isCorrect = answerIndex === question.answerIndex;
  
  // Salvar resposta
  userAnswers.push({
    questionId: question.id,
    answer: answerIndex,
    correct: isCorrect
  });
  
  // Atualizar pontuação
  if (isCorrect) {
    score++;
  }
  
  // Desabilitar todos os botões
  const allButtons = document.querySelectorAll('.option-btn');
  allButtons.forEach(btn => {
    btn.disabled = true;
  });
  
  // Marcar resposta correta/incorreta
  allButtons[answerIndex].classList.add(isCorrect ? 'correct' : 'incorrect');
  
  if (!isCorrect) {
    // Mostrar também a resposta correta
    allButtons[question.answerIndex].classList.add('correct');
  }
  
  // Mostrar feedback
  showFeedback(question, isCorrect);
  
  // Salvar progresso
  updateState(STORAGE_KEYS.QUIZ_STATE, {
    currentQuestion: currentQuestionIndex,
    score: score,
    answers: userAnswers
  });
  
  // Animação
  if (isCorrect) {
    createHearts(10);
  }
}

/**
 * Mostra feedback da resposta
 */
function showFeedback(question, isCorrect) {
  const feedbackContainer = document.getElementById('questionFeedback');
  const feedbackText = document.getElementById('feedbackText');
  
  let message = isCorrect ? '✅ Resposta correta! ' : '❌ Resposta incorreta. ';
  
  if (question.explanation) {
    message += question.explanation;
  }
  
  feedbackText.textContent = message;
  feedbackContainer.classList.remove('hidden');
}

/**
 * Próxima pergunta
 */
function nextQuestion() {
  currentQuestionIndex++;
  
  if (currentQuestionIndex < questions.length) {
    showQuestion(currentQuestionIndex);
  } else {
    finishQuiz();
  }
}

/**
 * Finaliza o quiz
 */
function finishQuiz() {
  // Marcar como completo
  updateState(STORAGE_KEYS.QUIZ_STATE, {
    completed: true,
    completedAt: new Date().toISOString()
  });
  
  // Calcular porcentagem
  const percentage = Math.round((score / questions.length) * 100);
  
  // Desbloquear recompensas baseado na pontuação
  unlockRewards(percentage);
  
  // Mostrar resultados
  showResults(percentage);
  
  // Esconder pergunta, mostrar resultados
  quizQuestion.classList.add('hidden');
  quizResults.classList.remove('hidden');
  
  // Animação de confetti
  setTimeout(() => {
    createConfetti(100);
  }, 500);
}

/**
 * Desbloqueia recompensas baseado na pontuação
 */
function unlockRewards(percentage) {
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  let newlyUnlocked = [];
  
  // Lógica de desbloqueio:
  // 100% = todas as 5 recompensas
  // 80%+ = 4 recompensas
  // 60%+ = 3 recompensas
  // 40%+ = 2 recompensas
  // 20%+ = 1 recompensa
  
  let rewardsToUnlock = 0;
  if (percentage >= 100) rewardsToUnlock = 5;
  else if (percentage >= 80) rewardsToUnlock = 4;
  else if (percentage >= 60) rewardsToUnlock = 3;
  else if (percentage >= 40) rewardsToUnlock = 2;
  else if (percentage >= 20) rewardsToUnlock = 1;
  
  rewardsState.rewards.forEach((reward, index) => {
    if (index < rewardsToUnlock && !reward.unlocked) {
      reward.unlocked = true;
      newlyUnlocked.push(reward);
    }
  });
  
  saveState(STORAGE_KEYS.QUIZ_REWARDS, rewardsState);
  
  // Mostrar modal para cada nova recompensa
  if (newlyUnlocked.length > 0) {
    setTimeout(() => {
      showRewardModal(newlyUnlocked[0]);
    }, 1500);
  }
}

/**
 * Mostra modal de recompensa desbloqueada
 */
function showRewardModal(reward) {
  document.getElementById('rewardDescription').textContent = 
    `${reward.icon} ${reward.title}`;
  showModal(rewardModal);
  createHearts(30);
}

/**
 * Mostra os resultados
 */
function showResults(percentage) {
  // Score
  document.getElementById('resultsScore').textContent = 
    `Você acertou ${score} de ${questions.length} perguntas (${percentage}%)`;
  
  // Mensagem personalizada
  const message = getResultMessage(percentage);
  document.getElementById('resultsMessage').textContent = message;
  
  // Recompensas desbloqueadas
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  const unlockedRewards = rewardsState.rewards.filter(r => r.unlocked);
  
  const rewardsContainer = document.getElementById('resultsRewards');
  if (unlockedRewards.length > 0) {
    rewardsContainer.innerHTML = `
      <h3 style="color: #10b981; margin-bottom: 1rem;">🎉 Recompensas Desbloqueadas:</h3>
      <ul class="rewards-list">
        ${unlockedRewards.map(r => `<li>${r.icon} ${r.title}</li>`).join('')}
      </ul>
    `;
  } else {
    rewardsContainer.innerHTML = '<p style="color: #6b7280;">Continue tentando para desbloquear recompensas! 💪</p>';
  }
}

/**
 * Retorna mensagem personalizada baseada na pontuação
 */
function getResultMessage(percentage) {
  if (percentage === 100) {
    return "Perfeito! Você me conhece melhor do que eu mesmo! Mas o maior acerto da minha vida foi te conhecer. 💖";
  } else if (percentage >= 80) {
    return "Incrível! Você acertou quase tudo! Nosso amor é realmente especial. ✨";
  } else if (percentage >= 60) {
    return "Muito bem! Você me conhece bastante, e cada dia juntos aprendemos mais um sobre o outro. 💕";
  } else if (percentage >= 40) {
    return "Bom trabalho! Há sempre mais para descobrir, e estou ansioso para cada nova descoberta ao seu lado. 🌟";
  } else {
    return "Continue tentando! O importante não é a pontuação, mas o tempo que passamos juntos. 💫";
  }
}

/**
 * Atualiza barra de progresso
 */
function updateProgress() {
  const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `${currentQuestionIndex + 1} de ${questions.length}`;
}

/**
 * Renderiza painel de recompensas
 */
function renderRewards() {
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  
  if (!rewardsState || !rewardsGrid) return;
  
  rewardsGrid.innerHTML = '';
  
  rewardsState.rewards.forEach(reward => {
    const card = document.createElement('div');
    card.className = `reward-card ${getRewardClass(reward)}`;
    
    let statusText = '';
    let statusClass = '';
    let buttonHTML = '';
    
    if (reward.completed) {
      statusText = 'Concluído';
      statusClass = 'reward-card__status--completed';
    } else if (reward.redeemed) {
      statusText = 'Resgatado';
      statusClass = 'reward-card__status--redeemed';
      buttonHTML = `<button class="btn btn--secondary btn--small reward-card__button" onclick="markRewardCompleted(${reward.id})">Marcar como Usado</button>`;
    } else if (reward.unlocked) {
      statusText = 'Disponível';
      statusClass = 'reward-card__status--available';
      buttonHTML = `<button class="btn btn--primary btn--small reward-card__button" onclick="redeemReward(${reward.id})">Resgatar</button>`;
    } else {
      statusText = 'Bloqueado';
      statusClass = 'reward-card__status--locked';
    }
    
    card.innerHTML = `
      <div class="reward-card__icon">${reward.icon}</div>
      <h4 class="reward-card__title">${reward.title}</h4>
      <span class="reward-card__status ${statusClass}">${statusText}</span>
      ${buttonHTML}
    `;
    
    rewardsGrid.appendChild(card);
  });
}

/**
 * Retorna classe CSS baseada no estado da recompensa
 */
function getRewardClass(reward) {
  if (reward.completed) return 'reward-card--completed';
  if (reward.redeemed) return 'reward-card--redeemed';
  if (reward.unlocked) return 'reward-card--available';
  return 'reward-card--locked';
}

/**
 * Resgata uma recompensa
 */
window.redeemReward = function(rewardId) {
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  const reward = rewardsState.rewards.find(r => r.id === rewardId);
  
  if (reward && reward.unlocked && !reward.redeemed) {
    reward.redeemed = true;
    saveState(STORAGE_KEYS.QUIZ_REWARDS, rewardsState);
    renderRewards();
    
    showToast(`${reward.icon} Recompensa resgatada! Aproveite!`, 'success');
    createHearts(20);
  }
};

/**
 * Marca recompensa como concluída/usada
 */
window.markRewardCompleted = function(rewardId) {
  if (!confirm('Tem certeza que deseja marcar esta recompensa como usada?')) {
    return;
  }
  
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  const reward = rewardsState.rewards.find(r => r.id === rewardId);
  
  if (reward && reward.redeemed) {
    reward.completed = true;
    saveState(STORAGE_KEYS.QUIZ_REWARDS, rewardsState);
    renderRewards();
    
    showToast('Recompensa marcada como usada!', 'info');
  }
};

/**
 * Reseta o quiz
 */
function resetQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  userAnswers = [];
  
  // Resetar estado
  saveState(STORAGE_KEYS.QUIZ_STATE, {
    currentQuestion: 0,
    score: 0,
    answers: [],
    completed: false,
    startedAt: null
  });
  
  // Resetar recompensas
  const rewardsState = loadState(STORAGE_KEYS.QUIZ_REWARDS);
  rewardsState.rewards.forEach(reward => {
    reward.unlocked = false;
    reward.redeemed = false;
    reward.completed = false;
  });
  saveState(STORAGE_KEYS.QUIZ_REWARDS, rewardsState);
  
  // Voltar para tela inicial
  quizQuestion.classList.add('hidden');
  quizResults.classList.add('hidden');
  quizStart.classList.remove('hidden');
  
  // Re-renderizar recompensas
  renderRewards();
}

// Inicializar quando o DOM estiver pronto
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}

