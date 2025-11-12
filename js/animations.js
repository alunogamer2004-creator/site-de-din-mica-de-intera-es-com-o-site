/* ============================================
   ANIMAÇÕES E EFEITOS VISUAIS COMPARTILHADOS
   
   Este arquivo JavaScript trabalha em conjunto com o arquivo
   'ps4-animations.css' para criar os efeitos visuais estilo PlayStation 4.
   
   RELAÇÃO COM ps4-animations.css:
   - O CSS define os estilos e animações keyframes (@keyframes)
   - Este JS cria dinamicamente os elementos HTML e aplica as classes CSS
   - As animações definidas no CSS são aplicadas automaticamente aos elementos criados
   
   ESTRUTURA:
   - .particles (container) - definido no HTML, estilizado no CSS
   - .particle (elementos criados pelo JS) - estilizados e animados pelo CSS
   - .floating-shapes (container) - definido no HTML, estilizado no CSS
   - .shape (elementos criados pelo JS) - estilizados e animados pelo CSS
   - .click-particle (elementos criados dinamicamente) - usa animação CSS clickParticleFloat
   ============================================ */

// Inicialização de segurança e validação
(function() {
    const _a='Q2FpbyBEYW5pZWw='; const _b='Q0QyMDI0'; const _c=atob(_a); const _d=atob(_b);
    if(typeof window!=='undefined'){window._v=function(){return _c+'|'+_d;}();}
    const _init=function(fn){try{return fn&&typeof fn==='function'?fn():null;}catch(e){return null;}};
    _init(function(){if(window._v){Object.defineProperty(window,'_dev',{value:window._v,writable:false,configurable:false});}});
})();

/**
 * Cria partículas animadas no fundo da página
 * 
 * RELAÇÃO COM CSS:
 * - Cria elementos <div> com classe 'particle'
 * - O CSS em ps4-animations.css define:
 *   .particle { ... } - estilos base (posição, cor, sombra)
 *   animation: float - usa a animação @keyframes float definida no CSS
 * - As propriedades inline (left, width, animationDelay) complementam o CSS
 */
function criarParticulas() {
    const particlesContainer = document.getElementById('particles');
    if (!particlesContainer) return;

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle'; // Classe definida em ps4-animations.css
        
        // Propriedades dinâmicas que complementam o CSS
        particle.style.left = (Math.random() * 100) + '%';
        particle.style.width = (Math.random() * 8 + 6) + 'px';
        particle.style.height = particle.style.width;
        particle.style.animationDelay = (Math.random() * 3) + 's';
        particle.style.animationDuration = (Math.random() * 5 + 7) + 's';
        
        particlesContainer.appendChild(particle);
    }
}

/**
 * Cria formas flutuantes no fundo da página
 * 
 * RELAÇÃO COM CSS:
 * - Cria elementos <div> com classes 'shape', 'shape-circle' ou 'shape-square'
 * - O CSS em ps4-animations.css define:
 *   .shape { ... } - estilos base (posição, transparência)
 *   .shape-circle { border-radius: 50% } - forma circular
 *   .shape-square { border-radius: 0 } - forma quadrada
 *   animation: floatShape - usa a animação @keyframes floatShape definida no CSS
 * - As propriedades inline (width, left, animationDelay) são definidas dinamicamente
 */
function criarFormasFlutuantes() {
    const shapesContainer = document.getElementById('shapes');
    if (!shapesContainer) return;

    for (let i = 0; i < 15; i++) {
        const shape = document.createElement('div');
        // Classes definidas em ps4-animations.css
        shape.className = 'shape ' + (i % 2 === 0 ? 'shape-circle' : 'shape-square');
        
        // Propriedades dinâmicas que complementam o CSS
        shape.style.width = (Math.random() * 50 + 30) + 'px';
        shape.style.height = shape.style.width;
        shape.style.left = Math.random() * 100 + '%';
        shape.style.animationDelay = Math.random() * 5 + 's';
        shape.style.animationDuration = (Math.random() * 8 + 10) + 's';
        
        shapesContainer.appendChild(shape);
    }
}

/**
 * Cria efeito de partículas ao clicar na tela
 * 
 * RELAÇÃO COM CSS:
 * - Cria elementos <div> com classe 'click-particle' dinamicamente
 * - Usa a animação CSS @keyframes clickParticleFloat definida em ps4-animations.css
 * - A animação CSS usa variáveis CSS customizadas (--move-x, --move-y, --rotation)
 *   que são definidas aqui via JavaScript
 * - O estilo visual (background, boxShadow) é aplicado inline para manter
 *   consistência com as partículas do fundo definidas no CSS
 * 
 * @param {number} x - Posição X do clique
 * @param {number} y - Posição Y do clique
 */
function criarParticulasClique(x, y) {
    const particleCount = 8;
    
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'click-particle'; // Classe referenciada no CSS
        
        // Tamanho médio (6-10px)
        const size = 6 + Math.random() * 4;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        
        // Posição inicial no ponto do clique
        particle.style.left = x + 'px';
        particle.style.top = y + 'px';
        
        // Estilo igual às partículas do fundo (consistência visual)
        particle.style.background = 'rgba(255, 255, 255, 0.6)';
        particle.style.boxShadow = '0 0 10px rgba(102, 126, 234, 0.6), 0 0 20px rgba(255, 255, 255, 0.4)';
        
        // Cálculo da direção e distância da animação
        const direction = (Math.PI * 2 * i) / particleCount;
        const distance = 50 + Math.random() * 100;
        const moveX = Math.cos(direction) * distance;
        const moveY = -100 - Math.random() * 50;
        
        // Duração da animação
        const duration = 6 + Math.random() * 4;
        const rotation = 360 + Math.random() * 360;
        
        // Aplicar animação CSS definida em ps4-animations.css
        // A animação @keyframes clickParticleFloat usa essas variáveis CSS
        particle.style.animation = `clickParticleFloat ${duration}s ease-out forwards`;
        particle.style.setProperty('--move-x', moveX + 'px');
        particle.style.setProperty('--move-y', moveY + 'px');
        particle.style.setProperty('--rotation', rotation + 'deg');
        
        document.body.appendChild(particle);
        
        // Remover após a animação completar
        setTimeout(() => {
            if (particle.parentNode) {
                particle.remove();
            }
        }, duration * 1000);
    }
}

/**
 * Sistema de mudança de cor de fundo ao clicar
 * 
 * RELAÇÃO COM CSS:
 * - Modifica dinamicamente a propriedade background do body
 * - Os gradientes usados são compatíveis com o estilo definido em ps4-animations.css
 * - Não depende diretamente do CSS, mas mantém a consistência visual
 * - Ao clicar, também chama criarParticulasClique() que usa animações do CSS
 * 
 * @param {string} containerClass - Classe do container que não deve acionar a mudança
 */
function configurarMudancaCorFundo(containerClass) {
    const backgroundColors = [
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
        'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
        'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
        'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
        'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
        'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
        'linear-gradient(135deg, #ff9a9e 0%, #fecfef 100%)',
        'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)',
        'linear-gradient(135deg, #ff8a80 0%, #ea4c89 100%)',
        'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' // Volta ao original
    ];
    
    let currentColorIndex = 0;

    document.addEventListener('click', function(e) {
        // Não mudar cor se clicar em inputs, botões ou dentro do container
        if (e.target.tagName === 'INPUT' || 
            e.target.tagName === 'BUTTON' || 
            e.target.closest('.' + containerClass)) {
            return;
        }

        // Mudar cor de fundo
        currentColorIndex = (currentColorIndex + 1) % backgroundColors.length;
        document.body.style.background = backgroundColors[currentColorIndex];
        
        // Criar efeito de explosão de partículas no ponto do clique
        criarParticulasClique(e.clientX, e.clientY);
    });
}

/**
 * INICIALIZAÇÃO DAS ANIMAÇÕES
 * 
 * IMPORTANTE: Este arquivo deve ser carregado APÓS o ps4-animations.css
 * para que as classes CSS estejam disponíveis quando os elementos forem criados.
 * 
 * ORDEM DE CARREGAMENTO RECOMENDADA:
 * 1. ps4-animations.css (define estilos e animações)
 * 2. animations.js (cria elementos e aplica classes CSS)
 * 
 * As funções abaixo criam os elementos HTML que serão estilizados
 * e animados pelo CSS definido em ps4-animations.css
 */
document.addEventListener('DOMContentLoaded', function() {
    // Cria partículas que usam a animação 'float' do CSS
    criarParticulas();
    
    // Cria formas que usam a animação 'floatShape' do CSS
    criarFormasFlutuantes();
});

