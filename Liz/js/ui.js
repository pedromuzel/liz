// ============================================
// UI - Funções de Interface e Animações
// ============================================

/**
 * Efeito de digitação (typing effect)
 * @param {HTMLElement} element - Elemento onde o texto será digitado
 * @param {string} text - Texto a ser digitado
 * @param {number} speed - Velocidade de digitação em ms (padrão: 50)
 */
export async function typingEffect(element, text, speed = 50) {
  return new Promise((resolve) => {
    let index = 0;
    element.textContent = '';
    
    const interval = setInterval(() => {
      if (index < text.length) {
        element.textContent += text[index];
        index++;
      } else {
        clearInterval(interval);
        element.classList.add('typing-complete');
        resolve();
      }
    }, speed);
  });
}

/**
 * Cria e anima confetti na tela
 * @param {number} count - Número de confetti (padrão: 50)
 */
export function createConfetti(count = 50) {
  const colors = ['#ff6b9d', '#b794f6', '#fbbf24', '#ff9a9e', '#fad0c4'];
  const container = document.body;
  
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement('div');
    confetti.style.position = 'fixed';
    confetti.style.width = '10px';
    confetti.style.height = '10px';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + '%';
    confetti.style.top = '-10px';
    confetti.style.opacity = '1';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '0';
    confetti.style.zIndex = '9999';
    confetti.style.pointerEvents = 'none';
    
    container.appendChild(confetti);
    
    // Animar
    const duration = Math.random() * 3 + 2;
    const startX = parseFloat(confetti.style.left);
    const endX = startX + (Math.random() * 40 - 20);
    
    confetti.animate([
      { 
        transform: 'translateY(0) rotate(0deg) translateX(0)',
        opacity: 1
      },
      { 
        transform: `translateY(${window.innerHeight + 50}px) rotate(${Math.random() * 720}deg) translateX(${endX - startX}vw)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
    }).onfinish = () => {
      confetti.remove();
    };
  }
}

/**
 * Cria e anima corações na tela
 * @param {number} count - Número de corações (padrão: 20)
 */
export function createHearts(count = 20) {
  const container = document.body;
  
  for (let i = 0; i < count; i++) {
    const heart = document.createElement('div');
    heart.textContent = '💖';
    heart.style.position = 'fixed';
    heart.style.fontSize = Math.random() * 20 + 20 + 'px';
    heart.style.left = Math.random() * 100 + '%';
    heart.style.top = window.innerHeight + 'px';
    heart.style.opacity = '1';
    heart.style.zIndex = '9999';
    heart.style.pointerEvents = 'none';
    
    container.appendChild(heart);
    
    // Animar subindo
    const duration = Math.random() * 2 + 3;
    const drift = (Math.random() - 0.5) * 100;
    
    heart.animate([
      { 
        transform: 'translateY(0) translateX(0)',
        opacity: 1
      },
      { 
        transform: `translateY(-${window.innerHeight + 100}px) translateX(${drift}px)`,
        opacity: 0
      }
    ], {
      duration: duration * 1000,
      easing: 'ease-out'
    }).onfinish = () => {
      heart.remove();
    };
  }
}

/**
 * Mostra um modal
 * @param {HTMLElement} modal - Elemento do modal
 */
export function showModal(modal) {
  if (!modal) return;
  
  modal.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
  
  // Focar no modal para acessibilidade
  const firstFocusable = modal.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (firstFocusable) {
    setTimeout(() => firstFocusable.focus(), 100);
  }
}

/**
 * Esconde um modal
 * @param {HTMLElement} modal - Elemento do modal
 */
export function hideModal(modal) {
  if (!modal) return;
  
  modal.classList.add('hidden');
  document.body.style.overflow = '';
}

/**
 * Toggle de modal
 * @param {HTMLElement} modal - Elemento do modal
 */
export function toggleModal(modal) {
  if (modal.classList.contains('hidden')) {
    showModal(modal);
  } else {
    hideModal(modal);
  }
}

/**
 * Fecha modal ao clicar no overlay
 * @param {HTMLElement} modal - Elemento do modal
 */
export function setupModalClose(modal) {
  const overlay = modal.querySelector('.modal__overlay');
  if (overlay) {
    overlay.addEventListener('click', () => hideModal(modal));
  }
  
  // Fechar com tecla ESC
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
      hideModal(modal);
    }
  });
}

/**
 * Smooth scroll para um elemento
 * @param {string} selector - Seletor CSS do elemento
 */
export function smoothScrollTo(selector) {
  const element = document.querySelector(selector);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

/**
 * Adiciona animação de fade in aos elementos quando aparecem na tela
 */
export function setupScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fadeInUp');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1
  });
  
  document.querySelectorAll('.card, .stat-card, .menu-card').forEach(el => {
    observer.observe(el);
  });
}

/**
 * Formata um número com separador de milhar
 * @param {number} num - Número a ser formatado
 * @returns {string}
 */
export function formatNumber(num) {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/**
 * Calcula porcentagem
 * @param {number} value - Valor
 * @param {number} total - Total
 * @returns {number}
 */
export function calculatePercentage(value, total) {
  if (total === 0) return 0;
  return Math.round((value / total) * 100);
}

/**
 * Embaralha um array (Fisher-Yates shuffle)
 * @param {Array} array - Array a ser embaralhado
 * @returns {Array}
 */
export function shuffleArray(array) {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

/**
 * Debounce de função
 * @param {Function} func - Função a ser debounced
 * @param {number} wait - Tempo de espera em ms
 * @returns {Function}
 */
export function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

/**
 * Mostra uma mensagem toast (notificação temporária)
 * @param {string} message - Mensagem a ser exibida
 * @param {string} type - Tipo: 'success', 'error', 'info' (padrão: 'info')
 * @param {number} duration - Duração em ms (padrão: 3000)
 */
export function showToast(message, type = 'info', duration = 3000) {
  // Remove toast anterior se existir
  const existingToast = document.querySelector('.toast');
  if (existingToast) {
    existingToast.remove();
  }
  
  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 2rem;
    right: 2rem;
    padding: 1rem 1.5rem;
    background: ${type === 'success' ? '#10b981' : type === 'error' ? '#ef4444' : '#3b82f6'};
    color: white;
    border-radius: 0.5rem;
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
    z-index: 10000;
    animation: fadeInUp 0.3s ease-out;
    max-width: 300px;
    font-weight: 500;
  `;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'fadeOut 0.3s ease-out';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}

/**
 * Carrega dados de um arquivo JSON
 * @param {string} url - URL do arquivo JSON
 * @returns {Promise<any>}
 */
export async function loadJSON(url) {
  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error(`Erro ao carregar ${url}:`, error);
    throw error;
  }
}

/**
 * Obtém uma mensagem motivacional aleatória
 * @returns {string}
 */
export function getRandomMotivationalMessage() {
  const messages = [
    "Você nasceu pra cuidar de vidas, Dra. Liz 💉✨",
    "Cada plantão é uma nova oportunidade de fazer a diferença! 💪",
    "Sua dedicação inspira todos ao seu redor 🌟",
    "Continue estudando, você está no caminho certo! 📚",
    "O mundo precisa de médicos como você 💖",
    "Sua paixão pela medicina é contagiante! 🩺",
    "Cada paciente é uma vida transformada por você ❤️",
    "Você é mais forte do que imagina, Dra. Liz! 💫",
    "O cuidado que você oferece é um presente precioso 🎁",
    "Continue brilhando e salvando vidas! ✨",
    "Sua empatia e conhecimento fazem toda diferença 🌈",
    "Você está construindo um legado incrível! 🏆",
    "Cada desafio vencido te torna mais sábia 📖",
    "O amor que você coloca no que faz é visível em cada gesto 💕",
    "Você é a prova de que dedicação e amor podem mudar o mundo 🌍"
  ];
  
  return messages[Math.floor(Math.random() * messages.length)];
}

/**
 * Anima um número incrementando
 * @param {HTMLElement} element - Elemento que conterá o número
 * @param {number} target - Número alvo
 * @param {number} duration - Duração da animação em ms
 * @param {string} suffix - Sufixo opcional (ex: '%')
 */
export function animateNumber(element, target, duration = 1000, suffix = '') {
  const start = 0;
  const increment = target / (duration / 16); // 60 FPS
  let current = start;
  
  const timer = setInterval(() => {
    current += increment;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    element.textContent = Math.floor(current) + suffix;
  }, 16);
}

